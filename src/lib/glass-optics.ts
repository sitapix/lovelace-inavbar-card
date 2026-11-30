/**
 * Liquid Glass optics.
 *
 * Models a glass surface as a slab with a rounded bezel and traces a ray
 * through every point of it with Snell's law, to find which point of the
 * content behind the glass is seen there. The result is a displacement map
 * the compositor applies to the live backdrop through an SVG filter, so the
 * dashboard under the bar is genuinely refracted, not just blurred.
 *
 * Follows the approach described by Chris Feijoo in "Liquid Glass in the
 * Browser: Refraction with CSS and SVG" (https://kube.io/blog/liquid-glass-css-svg/).
 */

export type GlassShape = {
  /** Size of the surface, in px */
  width: number;
  height: number;
  /** Corner radius, in px (clamped to a capsule) */
  radius: number;
};

export type GlassOptics = {
  /** Width of the curved rim, in px (clamped to the corner radius) */
  bezel: number;
  /** Height of the bezel above the flat body of the glass, in px */
  thickness: number;
  /** Depth of the slab under the bezel, in px */
  depth: number;
  /** Refractive index of the glass, air being 1 */
  ior: number;
};

export type DisplacementMap = {
  width: number;
  height: number;
  /** RGBA pixels: R and G hold the x and y offsets, 128 being none */
  data: Uint8ClampedArray;
  /** Largest offset in the map, in px */
  maxDisplacement: number;
};

/**
 * Shape of the selection lens, as measured on the system tab bar: a capsule.
 * Its rounded ends are halves of a superellipse of this exponent (2 being
 * round), each as long as this share of its thickness, with straight sides in
 * between.
 */
export const LENS_EXPONENT = 2;
const LENS_CAP_RATIO = 0.5;

/** Length of each rounded end of a lens of this size, along its long side. */
export const lensCap = (long: number, short: number): number =>
  Math.min(long / 2, short * LENS_CAP_RATIO);

/** Opacity of the rim light on the very edge of the glass */
const SPECULAR_PEAK = 0.31;
/** Opacity of the glow where the rim light ends, and how deep it reaches */
const SPECULAR_GLOW = 0.058;
const SPECULAR_GLOW_DEPTH = 5;

/** Samples of the bezel profile, from the edge of the glass inwards */
const PROFILE_SAMPLES = 128;

/**
 * Height of the bezel, from 0 at the edge of the glass to 1 where it meets
 * the flat body. A convex squircle: it joins the body without a visible crease,
 * which is what gives Liquid Glass its soft, thin looking rim.
 */
export const bezelHeight = (x: number): number => {
  const inverse = 1 - Math.min(1, Math.max(0, x));
  return (1 - inverse ** 4) ** 0.25;
};

/**
 * How far, in px, a ray entering the glass at each point of the bezel lands
 * from where it would have landed without glass. Index 0 is the edge.
 *
 * A ray travelling straight down hits the surface at the angle of its slope,
 * is bent towards the normal on entering the denser glass, then crosses what
 * is left of the glass to the content underneath.
 */
export const traceBezelProfile = (optics: GlassOptics): number[] => {
  const { bezel, thickness, depth, ior } = optics;
  const profile: number[] = [];
  const step = 0.0005;

  for (let i = 0; i < PROFILE_SAMPLES; i++) {
    // Sample the middle of each step, the slope is infinite at the very edge
    const x = (i + 0.5) / PROFILE_SAMPLES;
    const slope =
      ((bezelHeight(x + step) - bezelHeight(x - step)) / (2 * step)) *
      (thickness / bezel);

    const incidence = Math.atan(slope);
    const refraction = Math.asin(Math.sin(incidence) / ior);
    const travel = bezelHeight(x) * thickness + depth;

    // Fresnel: at grazing angles most of the light is reflected, not refracted
    const cosine = Math.cos(incidence);
    const r0 = ((1 - ior) / (1 + ior)) ** 2;
    const transmitted = 1 - (r0 + (1 - r0) * (1 - cosine) ** 5);

    profile.push(Math.tan(incidence - refraction) * travel * transmitted);
  }
  return profile;
};

/**
 * Displacement map of a rounded rectangle of glass. Each point within the
 * bezel is displaced towards the inside of the shape, by the amount traced
 * for its distance to the edge.
 */
export const createDisplacementMap = (
  shape: GlassShape,
  optics: GlassOptics,
): DisplacementMap => {
  const width = Math.max(1, Math.round(shape.width));
  const height = Math.max(1, Math.round(shape.height));
  const radius = Math.min(shape.radius, width / 2, height / 2);
  const bezel = Math.max(1, Math.min(optics.bezel, Math.max(radius, 1)));
  const profile = traceBezelProfile({ ...optics, bezel });
  const maxDisplacement = Math.max(...profile, 0.001);

  const data = new Uint8ClampedArray(width * height * 4);
  const halfW = width / 2;
  const halfH = height / 2;

  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      const index = (py * width + px) * 4;
      data[index] = 128;
      data[index + 1] = 128;
      data[index + 2] = 128;
      data[index + 3] = 255;

      // Position relative to the center, folded into one quadrant
      const cx = px + 0.5 - halfW;
      const cy = py + 0.5 - halfH;
      const qx = Math.abs(cx) - (halfW - radius);
      const qy = Math.abs(cy) - (halfH - radius);

      // Distance to the edge, and the direction pointing away from it
      let inside: number;
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        const length = Math.hypot(qx, qy);
        inside = radius - length;
        nx = (-qx / (length || 1)) * Math.sign(cx);
        ny = (-qy / (length || 1)) * Math.sign(cy);
      } else if (qx > qy) {
        inside = radius - qx;
        nx = -Math.sign(cx);
      } else {
        inside = radius - qy;
        ny = -Math.sign(cy);
      }
      if (inside <= 0 || inside >= bezel) continue;

      const sample = Math.min(
        PROFILE_SAMPLES - 1,
        Math.floor((inside / bezel) * PROFILE_SAMPLES),
      );
      const magnitude = profile[sample] / maxDisplacement;
      data[index] = 128 + nx * magnitude * 127;
      data[index + 1] = 128 + ny * magnitude * 127;
    }
  }

  return { data, height, maxDisplacement, width };
};

export type SpecularMap = {
  width: number;
  height: number;
  /** RGBA pixels: white, the highlight being in the alpha channel */
  data: Uint8ClampedArray;
};

/**
 * Rim light of a rounded rectangle of glass, as measured on the system tab
 * bar: a line one px wide on the edges facing up and down, equally bright on
 * both, that fades out around the corners and is gone where the edge faces
 * sideways. A faint glow continues a few px into the glass.
 *
 * `scale` renders the map at the pixel density of the screen.
 */
export const createSpecularMap = (
  shape: GlassShape,
  scale = 1,
  /** Draw the lens, with ends of this exponent, instead of a rounded rectangle */
  exponent?: number,
): SpecularMap => {
  const width = Math.max(1, Math.round(shape.width * scale));
  const height = Math.max(1, Math.round(shape.height * scale));
  const shapeW = width / scale;
  const shapeH = height / scale;
  const radius = Math.min(shape.radius, shapeW / 2, shapeH / 2);

  const data = new Uint8ClampedArray(width * height * 4);
  const halfW = shapeW / 2;
  const halfH = shapeH / 2;

  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      const cx = (px + 0.5) / scale - halfW;
      const cy = (py + 0.5) / scale - halfH;
      const qx = Math.abs(cx) - (halfW - radius);
      const qy = Math.abs(cy) - (halfH - radius);

      // Distance to the edge, and how much the edge faces up or down
      let inside: number;
      let vertical = 0;
      if (exponent) {
        // Rounded ends of a fixed shape, with straight sides in between
        const wide = shapeW >= shapeH;
        const capX = wide ? lensCap(shapeW, shapeH) : halfW;
        const capY = wide ? halfH : lensCap(shapeH, shapeW);
        const ux = Math.max(0, Math.abs(cx) - (halfW - capX)) / capX;
        const uy = Math.max(0, Math.abs(cy) - (halfH - capY)) / capY;
        const value = ux ** exponent + uy ** exponent;
        const gx = (exponent / capX) * ux ** (exponent - 1);
        const gy = (exponent / capY) * uy ** (exponent - 1);
        const slope = Math.hypot(gx, gy) || 1;
        inside = (1 - value) / slope;
        vertical = gy / slope;
      } else if (qx > 0 && qy > 0) {
        const length = Math.hypot(qx, qy);
        inside = radius - length;
        vertical = qy / (length || 1);
      } else if (qx > qy) {
        inside = radius - qx;
      } else {
        inside = radius - qy;
        vertical = 1;
      }
      if (inside * scale <= -0.5 || inside >= SPECULAR_GLOW_DEPTH) continue;

      // Sharp peak on the flat edges, with a long faint tail around the ends
      const lit = 0.62 * vertical ** 10 + 0.38 * vertical ** 1.2;
      const depth = Math.max(0, inside);
      const line =
        depth < 1 ? SPECULAR_PEAK - (SPECULAR_PEAK - 0.1) * depth : 0;
      const glow =
        depth >= 1
          ? SPECULAR_GLOW * (1 - (depth - 1) / (SPECULAR_GLOW_DEPTH - 1))
          : 0;
      const coverage = Math.min(1, inside * scale + 0.5);

      const index = (py * width + px) * 4;
      data[index] = 255;
      data[index + 1] = 255;
      data[index + 2] = 255;
      data[index + 3] = lit * (line + glow) * coverage * 255;
    }
  }
  return { data, height, width };
};

/** Encode a displacement or specular map as an image. */
export const displacementMapToDataUrl = (
  map: Pick<DisplacementMap, 'width' | 'height' | 'data'>,
): string | null => {
  const canvas = document.createElement('canvas');
  canvas.width = map.width;
  canvas.height = map.height;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const image = context.createImageData(map.width, map.height);
  image.data.set(map.data);
  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
};

/**
 * Whether the browser applies SVG filters to the backdrop of an element.
 * Only Chromium does: WebKit and Gecko accept the declaration and ignore it
 * (https://bugs.webkit.org/show_bug.cgi?id=245510), and it cannot be feature
 * detected, so the engine has to be recognized.
 */
export const supportsBackdropRefraction = (): boolean => {
  if (typeof navigator === 'undefined' || typeof CSS === 'undefined') {
    return false;
  }
  const brands = (
    navigator as Navigator & {
      userAgentData?: { brands?: { brand: string }[] };
    }
  ).userAgentData?.brands;
  const chromium = brands?.length
    ? brands.some(({ brand }) => brand === 'Chromium')
    : /Chrome\/\d+/.test(navigator.userAgent) &&
      !/\b(Edge|OPR)\//.test(navigator.userAgent);
  return chromium && CSS.supports('backdrop-filter', 'blur(1px)');
};
