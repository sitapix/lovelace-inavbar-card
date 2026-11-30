import { type LitElement, nothing, svg, type TemplateResult } from 'lit';

import {
  createDisplacementMap,
  createSpecularMap,
  displacementMapToDataUrl,
  type GlassOptics,
  LENS_EXPONENT,
  supportsBackdropRefraction,
} from '@/lib/glass-optics';

/**
 * Real refraction for the glass surfaces of the card.
 *
 * Builds one SVG filter per surface (the bar and the lifted selection lens)
 * from a ray traced displacement map, and lets the compositor apply it to
 * whatever is behind the surface through `backdrop-filter`. The filters are
 * rendered by the card, and rebuilt when a surface changes size.
 */

export const BAR_FILTER_ID = 'navbar-glass-bar';
export const LENS_FILTER_ID = 'navbar-glass-lens';

/** Glass of the bar: a thick slab with a wide, soft rim */
const BAR_OPTICS: GlassOptics = {
  bezel: 14,
  depth: 10,
  ior: 1.5,
  thickness: 14,
};
/** Glass of the lens: a smaller, rounder drop sitting on the bar */
const LENS_OPTICS: GlassOptics = {
  bezel: 16,
  depth: 10,
  ior: 1.5,
  thickness: 16,
};

/** How much further red is bent than blue, as a fraction of the displacement */
const DISPERSION = 0.14;

type Filter = {
  id: string;
  key: string;
  width: number;
  height: number;
  href: string;
  /** feDisplacementMap scale reaching the largest traced offset, in px */
  scale: number;
  blur: number;
  saturation: number;
};

const CHANNELS = [
  // Red is refracted the most, blue the least
  { matrix: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', spread: 1 },
  { matrix: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', spread: 0.5 },
  { matrix: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', spread: 0 },
] as const;

export class GlassRefraction {
  private _bar?: Filter;
  private _lens?: Filter;
  private _supported = supportsBackdropRefraction();
  /** Size each rim light was drawn for, by surface */
  private _speculars = new WeakMap<HTMLElement, string>();

  constructor(private readonly _host: LitElement) {}

  /** Whether refraction is active for a `glass.refraction` setting. */
  public isEnabled(setting: 'auto' | 'on' | 'off' | undefined): boolean {
    if (setting === 'off') return false;
    return setting === 'on' || this._supported;
  }

  /**
   * Measure the rendered surfaces and rebuild the filters that no longer fit.
   * Called after every render of the card.
   */
  public sync(enabled: boolean): void {
    const root = this._host.shadowRoot;
    const glass = root?.querySelector<HTMLElement>('.glass');
    const route = root?.querySelector<HTMLElement>('.routes > .route');
    const lensElement = root?.querySelector<HTMLElement>('.lens');

    // The rim light does not depend on refraction, every browser draws it
    if (glass) {
      this._light(
        glass,
        glass.offsetWidth,
        glass.offsetHeight,
        Number.parseFloat(getComputedStyle(glass).borderTopLeftRadius) || 0,
      );
    }
    if (lensElement && route) {
      this._light(
        lensElement,
        route.offsetWidth,
        route.offsetHeight,
        route.offsetHeight / 2,
        LENS_EXPONENT,
      );
    }

    for (const button of Array.from(
      root?.querySelectorAll<HTMLElement>('.detached-route') ?? [],
    )) {
      this._light(
        button,
        button.offsetWidth,
        button.offsetHeight,
        Math.min(button.offsetWidth, button.offsetHeight) / 2,
      );
    }

    if (!(enabled && glass)) {
      if (this._bar || this._lens) {
        this._bar = undefined;
        this._lens = undefined;
        this._host.requestUpdate();
      }
      return;
    }

    const radius = Number.parseFloat(
      getComputedStyle(glass).borderTopLeftRadius,
    );
    const bar = this._build(
      BAR_FILTER_ID,
      this._bar,
      glass.offsetWidth,
      glass.offsetHeight,
      Number.isFinite(radius) ? radius : 0,
      BAR_OPTICS,
      { blur: 3.5, saturation: 1.6 },
    );
    // The lens is a capsule the size of a route
    const lens = route
      ? this._build(
          LENS_FILTER_ID,
          this._lens,
          route.offsetWidth,
          route.offsetHeight,
          route.offsetHeight / 2,
          LENS_OPTICS,
          { blur: 0.4, saturation: 1.6 },
        )
      : undefined;

    if (bar !== this._bar || lens !== this._lens) {
      this._bar = bar;
      this._lens = lens;
      this._host.requestUpdate();
    }
  }

  /** Stretch the lens filter over the current size of the lens. */
  public resizeLens(width: number, height: number): void {
    const filter = this._host.shadowRoot?.getElementById(LENS_FILTER_ID);
    filter?.querySelectorAll('feImage').forEach(image => {
      image.setAttribute('width', width.toFixed(1));
      image.setAttribute('height', height.toFixed(1));
    });
  }

  /** SVG holding the filters, rendered inside the card. */
  public render(): TemplateResult | typeof nothing {
    const filters = [this._bar, this._lens].filter(
      (filter): filter is Filter => filter != null,
    );
    if (filters.length === 0) return nothing;

    return svg`
      <svg class="glass-filters" aria-hidden="true" width="0" height="0">
        <defs>
          ${filters.map(
            filter => svg`
              <filter
                id=${filter.id}
                color-interpolation-filters="sRGB"
                x="0"
                y="0"
                width="100%"
                height="100%">
                <feImage
                  href=${filter.href}
                  x="0"
                  y="0"
                  width=${filter.width}
                  height=${filter.height}
                  preserveAspectRatio="none"
                  result="map" />
                ${CHANNELS.map(
                  (channel, index) => svg`
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale=${(filter.scale * (1 + DISPERSION * channel.spread)).toFixed(2)}
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result=${`bent${index}`} />
                    <feColorMatrix
                      in=${`bent${index}`}
                      type="matrix"
                      values=${channel.matrix}
                      result=${`channel${index}`} />
                  `,
                )}
                <feBlend in="channel0" in2="channel1" mode="screen" result="rg" />
                <feBlend in="rg" in2="channel2" mode="screen" result="rgb" />
                <feGaussianBlur in="rgb" stdDeviation=${filter.blur} result="soft" />
                <feColorMatrix in="soft" type="saturate" values=${filter.saturation} />
              </filter>
            `,
          )}
        </defs>
      </svg>
    `;
  }

  /** Draw the rim light of a surface and hand it to its styles. */
  private _light(
    surface: HTMLElement,
    width: number,
    height: number,
    radius: number,
    exponent?: number,
  ): void {
    if (width < 2 || height < 2) return;
    const scale = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    const key = `${width}x${height}r${Math.round(radius)}@${scale}`;
    if (this._speculars.get(surface) === key) return;
    this._speculars.set(surface, key);

    const href = displacementMapToDataUrl(
      createSpecularMap({ height, radius, width }, scale, exponent),
    );
    if (!href) return;
    surface.style.setProperty('--inavbar-glass-specular', `url("${href}")`);
    surface.classList.add('specular');
  }

  private _build(
    id: string,
    current: Filter | undefined,
    width: number,
    height: number,
    radius: number,
    optics: GlassOptics,
    finish: { blur: number; saturation: number },
  ): Filter | undefined {
    if (width < 2 || height < 2) return undefined;
    const key = `${width}x${height}r${Math.round(radius)}`;
    if (current?.key === key) return current;

    const map = createDisplacementMap({ height, radius, width }, optics);
    const href = displacementMapToDataUrl(map);
    if (!href) return undefined;
    return {
      ...finish,
      height: map.height,
      href,
      id,
      key,
      // A full channel moves the backdrop by half the scale
      scale: map.maxDisplacement * 2,
      width: map.width,
    };
  }
}
