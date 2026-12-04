import type { LitElement } from 'lit';

import { LENS_EXPONENT, lensCap } from '@/lib/glass-optics';

/**
 * Liquid Glass selection lens.
 *
 * Drives the capsule that sits behind the selected route. Like the iOS tab
 * bar, the lens lifts off the bar when it is touched, follows the finger while
 * dragging, and springs onto the route it is released over. The tinted copy of
 * the routes (`.tint`) is clipped to the lens, so icons and labels take the
 * accent color exactly where the lens covers them.
 *
 * Geometry is expressed in px relative to the `.routes` container.
 */

type Rect = { x: number; y: number; w: number; h: number };
type LensState = Rect & { lift: number };
type Axis = 'x' | 'y';

const KEYS = ['x', 'y', 'w', 'h', 'lift'] as const;

/** Spring driving the position and size of the lens */
// Measured on the system tab bar: the leading edge of the lens reaches a
// tapped route in about 250ms, runs some 1.5% of the trip past it and is
// back within another 200ms
const STIFFNESS = 304.1;
const DAMPING = 29.4;
/** Spring driving how far the lens is lifted off the bar */
const LIFT_STIFFNESS = 420;
const LIFT_DAMPING = 36;
/**
 * Stretch of a travelling lens, in px along the bar. Measured on the system
 * tab bar at 60fps: its trailing edge lags behind, stretching it by about a
 * tenth of the distance it travels, then closes in 6pt too far some 450ms
 * after the tap and eases back by 700ms. The leading edge is not affected.
 *
 * It is a loose spring, kicked by this much speed per px of travel.
 */
const STRETCH_STIFFNESS = 92.5;
const STRETCH_DAMPING = 0.5;
const STRETCH_KICK = 0.491;
const STRETCH_RETURN_STIFFNESS = 81.8;
const STRETCH_RETURN_DAMPING = 12.6;
/**
 * A lens sent on a trip is also lifted for this long, in ms, then let go on
 * a spring of its own that dips under before it settles. Lifted this way it
 * outgrows its route by these many px, more on the trailing side. All fitted
 * to the edges of the lens of the system tab bars of the App Store and Clock
 * apps, tracked at 60fps over twelve trips of one to four routes.
 */
const TRIP_LIFT_MS = 250;
const TRIP_LIFT_STIFFNESS = 652.7;
const TRIP_LIFT_DAMPING = 36.6;
const TRIP_GROW_LEADING = 2.5;
const TRIP_GROW_TRAILING = 8.8;
/** Across the bar it only grows to the height of the bar itself */
const TRIP_GROW_CROSS = 4;
/**
 * A lens leaving a route at one of the ends of the bar, within this many px
 * of it, grows this much more ahead of itself
 */
const END_REACH = 6;
const END_GROW = 4.5;
/** Ahead of itself the lens gives its growth back this slowly, in seconds */
const LEADING_RELEASE_S = 0.09;
/** A touch held for longer than this is a hold, not the start of a trip */
const HOLD_MS = 250;
/** A stretch of this many px shows the lens fully as glass */
const STRETCH_GLASS = 12;
/** The lens never gets narrower than this share of its width */
const MAX_SQUEEZE = 0.25;
/** How close to the ends of the bar the lens can get, in px */
const BAR_WALL = 1;
/** Share of a squeeze the lens gains across the bar */
const SQUEEZE_BULGE = 0.65;
/** Stretch, as a share of its length, at which the lens is an ellipse */
const POINTED_STRETCH = 0.2;

/** How much a lifted lens outgrows its route on each side, in px */
const GROW_MAIN = 9;
const GROW_CROSS = 7.5;
/** How far the resting lens reaches into the neighbouring routes, in px */
const REST_OVERHANG = 9;
const MIN_OVERHANG = 2;
/**
 * Width of the routes the overhang was measured on, in px. On wider routes
 * the lens reaches out less: 6.5px on routes of 84px
 */
const REST_ROUTE = 67.2;
const WIDE_OVERHANG_LOSS = 0.143;
/** Routes narrower than this, in px, have no room for a label */
const COMPACT_ROUTE = 42;
/** How much the routes seen through a lifted lens are magnified */
const MAGNIFICATION = 0.18;
/**
 * The bar itself swells while it is touched, on a spring that overshoots
 * slightly. Measured on the system tab bar at 60fps: it settles 4% larger,
 * after peaking at 4.3% some 170ms into the touch, and dips 0.4% under its
 * size when released.
 */
const BAR_STIFFNESS = 440;
const BAR_DAMPING = 25;
const BAR_SWELL = 0.04;
/** A touch swells the bar for at least this long, so quick taps show too */
const BAR_MIN_PRESS_MS = 60;
/**
 * A dragged bar follows the finger by this share of the drag, up to this many
 * px, and is this much longer once dragged across its whole length
 */
const BAR_FOLLOW = 0.007;
const BAR_MAX_FOLLOW = 3;
const BAR_STRETCH = 0.0045;

/** Squash and stretch applied while the lens moves fast */
const STRETCH_VELOCITY = 3600;
const MAX_STRETCH = 0.22;
/** How far the lens can be pulled past the first/last route */
const RUBBER_BAND = 0.28;

/**
 * Longest frame the springs catch up on, in seconds. When the page is held up
 * for longer the lens stays on its timeline and skips ahead, it does not slow
 * down
 */
const MAX_FRAME_S = 0.25;
/** Pointer travel before a press becomes a drag, in px */
const DRAG_THRESHOLD = 6;
/** Distance to the target at which a travelling lens drops back, in px */
const DROP_DISTANCE = 14;
/** Minimum time the lens stays lifted, so that quick taps still show it */
const MIN_LIFT_MS = 160;
/** Time the lens waits on a released route for its action to select it */
const SETTLE_MS = 450;
/** Trusted clicks are ignored for this long after a drag is released */
const CLICK_SUPPRESS_MS = 400;
/** Maximum age of a lens handed over from a previous card instance */
const HANDOFF_MS = 900;

/**
 * Last lens of any card. Navigating between views replaces the card, so the
 * new instance picks the lens up from here and the slide carries on.
 */
let handoff: {
  state: LensState;
  target: LensState;
  velocity: LensState;
  stretch: { direction: number; glass: boolean; size: number; speed: number };
  trip: {
    active: boolean;
    fromEnd: boolean;
    liftUntil: number;
    mix: number;
    mixV: number;
  };
  /** Time of the last frame the springs were run for, 0 when at rest */
  frame: number;
  leadingLift: number;
  bar: { lean: number; leanV: number; swell: number; swellV: number };
  time: number;
} | null = null;

/** Outline of the lens in a unit square centered on the origin */
const LENS_OUTLINE: ReadonlyArray<readonly [number, number]> = Array.from(
  { length: 72 },
  (_, index) => {
    const angle = (index / 72) * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return [
      Math.sign(cos) * Math.abs(cos) ** (2 / LENS_EXPONENT),
      Math.sign(sin) * Math.abs(sin) ** (2 / LENS_EXPONENT),
    ] as const;
  },
);

/**
 * Length of the rounded ends of a lens along each axis. A stretched lens has
 * longer ends, up to an ellipse when it is fully `pointed`: measured on
 * the system tab bar, a lens in flight tapers towards both ends.
 */
const lensCaps = (w: number, h: number, pointed = 0): [number, number] => {
  const wide = w >= h;
  const cap = wide ? lensCap(w, h) : lensCap(h, w);
  const long = (wide ? w : h) / 2;
  const stretched = cap + (long - cap) * Math.min(1, Math.max(0, pointed));
  return wide ? [stretched, h / 2] : [w / 2, stretched];
};

/**
 * SVG path of the lens filling a rect. Its ends are halves of a superellipse
 * of a fixed shape, joined by straight sides when the lens is longer.
 */
const lensPath = ({ x, y, w, h }: Rect, pointed = 0): string => {
  const [capX, capY] = lensCaps(w, h, pointed);
  const centerX = x + w / 2;
  const centerY = y + h / 2;
  const points: string[] = [];
  const add = (ux: number, uy: number, sideX: number, sideY: number) =>
    points.push(
      `${(centerX + sideX * (w / 2 - capX) + ux * capX).toFixed(2)} ${(centerY + sideY * (h / 2 - capY) + uy * capY).toFixed(2)}`,
    );

  LENS_OUTLINE.forEach(([ux, uy], index) => {
    const [fromX, fromY] =
      LENS_OUTLINE[(index + LENS_OUTLINE.length - 1) % LENS_OUTLINE.length];
    const flatX = Math.abs(ux) < 1e-9;
    const flatY = Math.abs(uy) < 1e-9;
    // Where an end meets a straight side, the side runs from one end to the
    // other
    if (flatX || flatY) {
      const sideX = flatX ? Math.sign(fromX) : Math.sign(ux);
      const sideY = flatY ? Math.sign(fromY) : Math.sign(uy);
      add(ux, uy, sideX, sideY);
      add(ux, uy, flatX ? -sideX : sideX, flatY ? -sideY : sideY);
    } else {
      add(ux, uy, Math.sign(ux), Math.sign(uy));
    }
  });
  return `M${points.join('L')}Z`;
};

const ZERO: LensState = { h: 0, lift: 0, w: 0, x: 0, y: 0 };

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const rectOf = (element: HTMLElement): Rect => ({
  h: element.offsetHeight,
  w: element.offsetWidth,
  x: element.offsetLeft,
  y: element.offsetTop,
});

const prefersReducedMotion = (): boolean =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export class LiquidLens {
  private _routes?: HTMLElement;
  private _lens?: HTMLElement;
  private _tint?: HTMLElement;
  private _abort?: AbortController;
  private _resizeObserver?: ResizeObserver;

  private _current: LensState = { ...ZERO };
  private _velocity: LensState = { ...ZERO };
  private _target: LensState = { ...ZERO };
  private _axis: Axis = 'x';
  private _size = { h: 0, w: 0 };

  private _initialized = false;
  private _visible = false;
  private _frame?: number;
  /** Swell (0 to 1) and shift (px) of the bar, and their velocities */
  private _pressedAt = 0;
  /** Only a finger or a pen moves the bar itself: a mouse click does not */
  private _touching = false;
  private _bar = { lean: 0, leanV: 0, swell: 0, swellV: 0 };
  private _lastFrameTime = 0;
  private _liftedAt = 0;
  private _dropOnArrival = false;
  /** Stretch of the lens, its speed, and the direction it last travelled in */
  private _stretch = { direction: 1, glass: false, size: 0, speed: 0 };
  /** Whether the lens is on a trip, and until when that keeps it lifted */
  /**
   * `mix` is how much of the growth of the lens is that of a trip, the rest
   * being that of a held lens: it eases from one to the other, so a lens held
   * where it lands swells into its held size
   */
  private _trip = {
    active: false,
    fromEnd: false,
    liftUntil: 0,
    mix: 0,
    mixV: 0,
  };
  private _resumeFrom = 0;
  /** Lift of the leading side of the lens: it comes down later */
  private _leadingLift = 0;
  private _animating = false;

  private _pointer?: {
    id: number;
    startX: number;
    startY: number;
    route: HTMLElement;
    dragging: boolean;
  };
  /** Route the lens waits on after a release, until its action settles */
  private _held?: HTMLElement;
  private _settleTimer?: number;
  private _suppressClickUntil = 0;
  /** Labels of the routes in the bar, to notice when they change */
  private _tabs?: string;
  private _pointerPosition?: { x: number; y: number };
  /** Where the pointer was when the routes changed: hover waits for it to move */
  private _hoverBlockedAt?: { x: number; y: number };

  constructor(
    private readonly _host: LitElement,
    /** Told the size of the lens whenever it is drawn */
    private readonly _onResize?: (width: number, height: number) => void,
  ) {}

  /**
   * Bind to the rendered bar and move the lens to the selected route.
   * Called after every render of the card.
   */
  public sync(animate = true): void {
    const routes =
      this._host.shadowRoot?.querySelector<HTMLElement>('.routes') ?? undefined;
    if (routes !== this._routes) this._attach(routes);
    if (!this._routes) return;
    this._watchTabs();
    if (this._pointer) return;

    this._measure();
    const active = this._activeRoute();
    if (this._held) {
      // The released route has not been selected yet, give its action time
      if (active !== this._held) return;
      this._clearHold();
    }
    this._rest(active, animate);
  }

  /** Stop animating and release every listener. */
  public disconnect(): void {
    if (this._visible && this._initialized) {
      this._handOff();
    }
    this._attach(undefined);
    this._initialized = false;
    this._visible = false;
  }

  // ---------- Setup ----------

  private _attach(routes: HTMLElement | undefined): void {
    this._abort?.abort();
    this._abort = undefined;
    this._resizeObserver?.disconnect();
    this._resizeObserver = undefined;
    this._stop();
    this._clearHold();
    this._pointer = undefined;

    this._routes = routes;
    this._lens = routes?.querySelector<HTMLElement>('.lens') ?? undefined;
    this._tint = routes?.querySelector<HTMLElement>('.tint') ?? undefined;
    if (!routes) return;

    this._abort = new AbortController();
    const { signal } = this._abort;
    routes.addEventListener('pointerdown', this._onPointerDown, { signal });
    routes.addEventListener('pointermove', this._onPointerMove, { signal });
    routes.addEventListener('pointerup', this._onPointerUp, { signal });
    routes.addEventListener('pointercancel', this._onPointerCancel, { signal });
    routes.addEventListener('pointerleave', this._onPointerLeave, { signal });
    routes.addEventListener('pointermove', this._onHoverMove, { signal });
    routes.addEventListener('pointerleave', this._clearHover, { signal });
    window.addEventListener('pointermove', this._trackPointer, {
      passive: true,
      signal,
    });
    routes.addEventListener('click', this._onClickCapture, {
      capture: true,
      signal,
    });

    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => {
        // Follow layout changes right away, unless the lens is already moving
        this.sync(this._frame != null);
      });
      this._resizeObserver.observe(routes);
    }
  }

  private _measure(): void {
    if (!this._routes) return;
    this._axis = getComputedStyle(this._routes).flexDirection.startsWith(
      'column',
    )
      ? 'y'
      : 'x';
    this._size = {
      h: this._routes.offsetHeight,
      w: this._routes.offsetWidth,
    };

    // Labels do not fit in routes squeezed by a narrow screen
    const widths = this._routeElements().map(route => route.offsetWidth);
    const narrowest = Math.min(...widths);
    this._routes.parentElement?.toggleAttribute(
      'compact',
      this._axis === 'x' && narrowest > 0 && narrowest < COMPACT_ROUTE,
    );
  }

  private _routeElements(): HTMLElement[] {
    return Array.from(this._routes?.children ?? []).filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement && element.classList.contains('route'),
    );
  }

  private _activeRoute(): HTMLElement | undefined {
    return this._routeElements().find(route =>
      route.classList.contains('active'),
    );
  }

  // ---------- Lens targets ----------

  /** Settle the lens on the selected route, or hide it if there is none. */
  private _rest(active: HTMLElement | undefined, animate: boolean): void {
    const rect = active ? this._restRect(active) : undefined;
    if (!rect || rect.w === 0 || rect.h === 0) {
      this._hide();
      return;
    }

    let resumed = false;
    if (!this._initialized) {
      this._initialized = true;
      const previous = handoff;
      handoff = null;
      if (
        previous &&
        Date.now() - previous.time < HANDOFF_MS &&
        previous.state.x + previous.state.w <= this._size.w + 1 &&
        previous.state.y + previous.state.h <= this._size.h + 1
      ) {
        // Carry on mid-motion: the stretch and the speed come along, and the
        // lens is drawn at once so that it does not blink
        this._current = { ...previous.state };
        this._target = { ...previous.target };
        this._velocity = { ...previous.velocity };
        this._stretch = { ...previous.stretch };
        this._trip = { ...previous.trip };
        // The time it takes to build this card is not lost: the springs
        // catch up on it in their first frame
        this._resumeFrom = previous.frame;
        this._leadingLift = previous.leadingLift;
        this._bar = { ...previous.bar };
        this._visible = true;
        // Even when this first layout was not asked to animate
        resumed = true;
        if (!prefersReducedMotion()) this._apply();
      }
    }

    if (!(this._visible && (animate || resumed)) || prefersReducedMotion()) {
      this._snap(rect);
      return;
    }
    this._travel(rect);
  }

  /** Slide the lens to a rect, stretching on the way. */
  private _travel(rect: Rect): void {
    this._kick(rect);
    this._target = { ...rect, lift: this._pointer ? this._target.lift : 0 };
    this._dropOnArrival = false;

    const resting =
      KEYS.every(
        key => Math.abs(this._current[key] - this._target[key]) < 0.5,
      ) && Math.abs(this._stretch.speed) < 1;
    if (!resting) this._start();
  }

  /**
   * Stretch the lens for a trip to a rect, the further the more. The trip is
   * measured from where the lens was heading, so that it is only stretched
   * once on its way to a route.
   */
  private _kick(rect: Rect): void {
    const main = this._axis;
    const size = main === 'x' ? 'w' : 'h';
    const distance =
      rect[main] +
      rect[size] / 2 -
      (this._target[main] + this._target[size] / 2);
    if (Math.abs(distance) < 1 || prefersReducedMotion()) return;
    this._stretch.direction = Math.sign(distance);
    this._stretch.speed += STRETCH_KICK * Math.abs(distance);
    this._stretch.glass = true;
    // Leaving one of the ends of the bar, it has nowhere to grow behind
    const bar = main === 'x' ? this._size.w : this._size.h;
    const from = this._target[main];
    const fromEnd =
      from <= END_REACH || from + this._target[size] >= bar - END_REACH;
    // A lens at rest has no size to ease from: it leaves as one on a trip
    const lifted = Math.abs(this._current.lift) > 0.02;
    this._trip = {
      active: true,
      fromEnd,
      liftUntil: performance.now() + TRIP_LIFT_MS,
      mix: lifted ? this._trip.mix : 1,
      mixV: lifted ? this._trip.mixV : 0,
    };
  }

  private _snap(rect: Rect): void {
    this._stop();
    this._dropOnArrival = false;
    this._current = { ...rect, lift: 0 };
    this._target = { ...this._current };
    this._velocity = { ...ZERO };
    this._stretch = { direction: 1, glass: false, size: 0, speed: 0 };
    this._visible = true;
    this._apply();
  }

  private _hide(): void {
    this._stop();
    this._dropOnArrival = false;
    this._visible = false;
    this._velocity = { ...ZERO };
    this._current.lift = 0;
    this._lens?.classList.add('hidden');
    this._cutRoutes(undefined);
    this._lens?.classList.remove('lifted');
    if (this._tint) {
      this._tint.style.clipPath = 'inset(50%)';
      this._tint.style.transform = '';
    }
  }

  /**
   * Where the lens rests on a route: slightly wider than the route itself,
   * without leaving the bar.
   */
  private _restRect(route: HTMLElement): Rect {
    const rect = rectOf(route);
    if (rect.w === 0 || rect.h === 0) return rect;
    const routes = this._routeElements();
    const main = this._axis;
    const size = main === 'x' ? 'w' : 'h';
    // As close to the ends of the bar as it is to its sides
    const edge = Math.min(
      rect[main === 'x' ? 'y' : 'x'],
      rectOf(routes[0])[main],
    );
    const bar = this._size[size];
    // Less of it on narrow routes, so it stays clear of the icons next to it
    // None in a vertical bar: its routes are stacked right against each other
    const overhang =
      main === 'y'
        ? 0
        : clamp(
            Math.min(
              (rect[size] - COMPACT_ROUTE) / 2.8,
              REST_OVERHANG - (rect[size] - REST_ROUTE) * WIDE_OVERHANG_LOSS,
            ),
            MIN_OVERHANG,
            REST_OVERHANG,
          );
    const start = Math.max(edge, rect[main] - overhang);
    const end = Math.min(bar - edge, rect[main] + rect[size] + overhang);
    return { ...rect, [main]: start, [size]: end - start };
  }

  private _clearHold(): void {
    window.clearTimeout(this._settleTimer);
    this._settleTimer = undefined;
    this._held = undefined;
  }

  // ---------- Pointer handling ----------

  private _onPointerDown = (ev: PointerEvent): void => {
    if (this._pointer || !ev.isPrimary || ev.button !== 0) return;
    const route = (ev.target as Element | null)?.closest?.('.route');
    if (
      !(route instanceof HTMLElement) ||
      route.parentElement !== this._routes
    ) {
      return;
    }

    this._clearHold();
    this._measure();
    this._pointer = {
      dragging: false,
      id: ev.pointerId,
      route,
      startX: ev.clientX,
      startY: ev.clientY,
    };
    this._setPressed(true);
    this._pressedAt = performance.now();
    this._touching = ev.pointerType !== 'mouse';

    const rect = rectOf(route);
    if (!this._visible) {
      // Nothing selected: the lens appears under the finger
      this._current = { ...rect, lift: 0 };
      this._target = { ...this._current };
      this._velocity = { ...ZERO };
      this._visible = true;
    }
    this._liftedAt = performance.now();
    this._kick(rect);
    this._target = { ...rect, lift: prefersReducedMotion() ? 0 : 1 };
    this._dropOnArrival = false;
    this._start();
  };

  private _onPointerMove = (ev: PointerEvent): void => {
    const pointer = this._pointer;
    if (!pointer || ev.pointerId !== pointer.id || !this._routes) return;

    if (!pointer.dragging) {
      const distance = Math.hypot(
        ev.clientX - pointer.startX,
        ev.clientY - pointer.startY,
      );
      if (distance < DRAG_THRESHOLD) return;
      pointer.dragging = true;
      try {
        this._routes.setPointerCapture(ev.pointerId);
      } catch (_err) {
        // The pointer is already gone, its release will follow
      }
      // A drag is not a hold: cancel the pending hold action of the route
      if (typeof PointerEvent !== 'undefined') {
        pointer.route.dispatchEvent(new PointerEvent('pointercancel'));
      }
    }

    const routes = this._routeElements();
    if (routes.length === 0) return;
    const main = this._axis;
    const bounds = this._routes.getBoundingClientRect();
    const position =
      main === 'x' ? ev.clientX - bounds.left : ev.clientY - bounds.top;

    // The lens takes the shape of the route it hovers
    const shape = rectOf(this._nearestRoute(position) ?? routes[0]);
    const size = main === 'x' ? shape.w : shape.h;
    const min = rectOf(routes[0])[main];
    const max = rectOf(routes[routes.length - 1])[main];
    let start = position - size / 2;
    if (start < min) start = min - (min - start) * RUBBER_BAND;
    if (start > max) start = max + (start - max) * RUBBER_BAND;

    this._target = { ...shape, lift: this._target.lift, [main]: start };
    this._start();
  };

  private _onPointerUp = (ev: PointerEvent): void => {
    const pointer = this._pointer;
    if (!pointer || ev.pointerId !== pointer.id) return;
    const route = pointer.dragging
      ? this._nearestRoute(this._lensCenter())
      : pointer.route;
    this._release(route, pointer.dragging);
  };

  private _onPointerCancel = (ev: PointerEvent): void => {
    const pointer = this._pointer;
    if (!pointer || ev.pointerId !== pointer.id) return;
    this._release(undefined, pointer.dragging);
  };

  private _onPointerLeave = (ev: PointerEvent): void => {
    // While dragging the pointer is captured and cannot leave
    const pointer = this._pointer;
    if (!pointer || ev.pointerId !== pointer.id || pointer.dragging) return;
    this._release(undefined, false);
  };

  // ---------- Hover ----------

  private _trackPointer = (ev: PointerEvent): void => {
    this._pointerPosition = { x: ev.clientX, y: ev.clientY };
  };

  /**
   * Highlight the route a mouse moves over. Driven by movement rather than
   * by `:hover`: when the routes of the bar change, a new one can land under
   * a pointer that is not moving, and lighting it up reads as a selection.
   */
  private _onHoverMove = (ev: PointerEvent): void => {
    if (ev.pointerType !== 'mouse') return;
    const still = this._hoverBlockedAt;
    if (still) {
      if (Math.hypot(ev.clientX - still.x, ev.clientY - still.y) < 3) return;
      this._hoverBlockedAt = undefined;
    }
    const route = (ev.target as Element | null)?.closest?.('.route');
    const hovered =
      route instanceof HTMLElement && route.parentElement === this._routes
        ? route
        : undefined;
    for (const element of this._routeElements()) {
      element.toggleAttribute('hovered', element === hovered);
    }
  };

  private _clearHover = (): void => {
    for (const element of this._routeElements()) {
      element.removeAttribute('hovered');
    }
  };

  /** Drop the hover highlight when the bar shows a different set of routes. */
  private _watchTabs(): void {
    const tabs = this._routeElements()
      .map(route => route.textContent?.trim() ?? '')
      .join('\u0000');
    if (tabs === this._tabs) return;
    const first = this._tabs === undefined;
    this._tabs = tabs;
    if (first) return;
    this._clearHover();
    // Until the pointer leaves the spot it was on when the routes changed
    this._hoverBlockedAt = this._pointerPosition;
  }

  /** Swallow the click the browser fires after a drag is released. */
  private _onClickCapture = (ev: MouseEvent): void => {
    if (!ev.isTrusted) return;
    if (performance.now() < this._suppressClickUntil) {
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }

    // The action of a route often loads a whole view, which holds up every
    // animation of the page while it renders. Let the lens lift off first:
    // one frame, the page still changes right away
    const route = (ev.target as Element | null)?.closest?.('.route');
    const main = this._axis;
    const travelling =
      Math.abs(this._current[main] - this._target[main]) > DROP_DISTANCE;
    if (
      !(route instanceof HTMLElement && travelling) ||
      route.parentElement !== this._routes ||
      prefersReducedMotion()
    ) {
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    requestAnimationFrame(() => window.setTimeout(() => route.click(), 0));
  };

  private _release(route: HTMLElement | undefined, dragged: boolean): void {
    const pointer = this._pointer;
    this._pointer = undefined;
    this._setPressed(false);
    if (pointer?.dragging) {
      try {
        this._routes?.releasePointerCapture(pointer.id);
      } catch (_err) {
        // Capture was already released
      }
    }
    if (dragged) {
      this._suppressClickUntil = performance.now() + CLICK_SUPPRESS_MS;
    }

    if (!route) {
      this._rest(this._activeRoute(), true);
      return;
    }

    // Land on the released route and wait there for its action to select it
    // The lens is let go at once: what is left of its stretch settles it
    const rest = this._restRect(route);
    // Only a drag leaves the lens away from the route it is released on
    if (dragged) this._kick(rest);
    this._target = { ...rest, lift: 0 };
    this._dropOnArrival = false;
    this._held = route;
    this._settleTimer = window.setTimeout(() => {
      this._clearHold();
      this.sync();
    }, SETTLE_MS);
    this._start();

    // Releasing a drag over another route selects it, like tapping it
    if (dragged && route !== this._activeRoute()) route.click();
  }

  private _setPressed(pressed: boolean): void {
    this._routes?.closest('.inavbar-card')?.toggleAttribute('pressed', pressed);
  }

  /**
   * Center the lens is heading to along the main axis. This is where the
   * finger is, the lens itself trails slightly behind it.
   */
  private _lensCenter(): number {
    return this._axis === 'x'
      ? this._target.x + this._target.w / 2
      : this._target.y + this._target.h / 2;
  }

  /** Route whose center is closest to a position along the main axis. */
  private _nearestRoute(position: number): HTMLElement | undefined {
    let nearest: HTMLElement | undefined;
    let nearestDistance = Number.POSITIVE_INFINITY;
    for (const route of this._routeElements()) {
      const rect = rectOf(route);
      const center =
        this._axis === 'x' ? rect.x + rect.w / 2 : rect.y + rect.h / 2;
      const distance = Math.abs(center - position);
      if (distance < nearestDistance) {
        nearest = route;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  // ---------- Animation ----------

  private _start(): void {
    if (
      prefersReducedMotion() ||
      typeof requestAnimationFrame === 'undefined'
    ) {
      this._current = { ...this._target, lift: 0 };
      this._target.lift = 0;
      this._velocity = { ...ZERO };
      this._stretch = { direction: 1, glass: false, size: 0, speed: 0 };
      this._dropOnArrival = false;
      this._apply();
      return;
    }
    if (this._frame != null) return;
    this._lastFrameTime = this._resumeFrom;
    this._resumeFrom = 0;
    this._animating = true;
    this._frame = requestAnimationFrame(this._tick);
  }

  private _stop(): void {
    if (this._frame != null) cancelAnimationFrame(this._frame);
    this._frame = undefined;
    this._animating = false;
  }

  private _tick = (time: number): void => {
    this._frame = undefined;
    const elapsed = this._lastFrameTime
      ? (time - this._lastFrameTime) / 1000
      : 0;
    this._lastFrameTime = time;

    // Fixed sub-steps keep the springs stable when frames are dropped
    const steps = Math.max(
      1,
      Math.ceil(Math.min(elapsed, MAX_FRAME_S) / 0.004),
    );
    const dt = Math.min(elapsed, MAX_FRAME_S) / steps;
    for (let i = 0; i < steps && dt > 0; i++) {
      const now = performance.now();
      const trip = this._trip;
      if (this._pointer && now - this._pressedAt > HOLD_MS) trip.active = false;
      const mix = trip.active ? 1 : 0;
      trip.mixV +=
        (-LIFT_STIFFNESS * (trip.mix - mix) - LIFT_DAMPING * trip.mixV) * dt;
      trip.mix += trip.mixV * dt;
      for (const key of KEYS) {
        const lift = key === 'lift';
        const stiffness = !lift
          ? STIFFNESS
          : trip.active
            ? TRIP_LIFT_STIFFNESS
            : LIFT_STIFFNESS;
        const damping = !lift
          ? DAMPING
          : trip.active
            ? TRIP_LIFT_DAMPING
            : LIFT_DAMPING;
        // On a trip the lens stays lifted for a moment, whatever the touch
        const target =
          lift && trip.active && now < trip.liftUntil ? 1 : this._target[key];
        const acceleration =
          -stiffness * (this._current[key] - target) -
          damping * this._velocity[key];
        this._velocity[key] += acceleration * dt;
        this._current[key] += this._velocity[key] * dt;
      }

      const lifted = Math.max(0, this._current.lift);
      this._leadingLift =
        lifted >= this._leadingLift
          ? lifted
          : this._leadingLift +
            ((lifted - this._leadingLift) * dt) / LEADING_RELEASE_S;

      const stretch = this._stretch;
      // Loose while it closes in, firm on the way back: it does not swing
      // out again
      const returning = stretch.size < 0 && stretch.speed > 0;
      stretch.speed +=
        (-(returning ? STRETCH_RETURN_STIFFNESS : STRETCH_STIFFNESS) *
          stretch.size -
          (returning ? STRETCH_RETURN_DAMPING : STRETCH_DAMPING) *
            stretch.speed) *
        dt;
      stretch.size += stretch.speed * dt;
      // Past its resting size it is the capsule again, not glass
      if (stretch.size <= 0) stretch.glass = false;

      const bar = this._bar;
      const swell =
        this._touching &&
        (this._pointer ||
          performance.now() - this._pressedAt < BAR_MIN_PRESS_MS)
          ? 1
          : 0;
      const lean = clamp(
        (this._touching ? this._dragDistance() : 0) * BAR_FOLLOW,
        -BAR_MAX_FOLLOW,
        BAR_MAX_FOLLOW,
      );
      bar.swellV +=
        (-BAR_STIFFNESS * (bar.swell - swell) - BAR_DAMPING * bar.swellV) * dt;
      bar.swell += bar.swellV * dt;
      bar.leanV +=
        (-BAR_STIFFNESS * (bar.lean - lean) - BAR_DAMPING * bar.leanV) * dt;
      bar.lean += bar.leanV * dt;
    }

    const main = this._axis;
    if (
      this._dropOnArrival &&
      !this._pointer &&
      Math.abs(this._current[main] - this._target[main]) < DROP_DISTANCE &&
      performance.now() - this._liftedAt > MIN_LIFT_MS
    ) {
      this._target.lift = 0;
      this._dropOnArrival = false;
    }

    this._apply();

    const settled =
      !(this._pointer || this._dropOnArrival) &&
      KEYS.every(
        key =>
          Math.abs(this._current[key] - this._target[key]) <
            (key === 'lift' ? 0.005 : 0.25) &&
          Math.abs(this._velocity[key]) < (key === 'lift' ? 0.05 : 4),
      ) &&
      [
        this._bar.lean,
        this._bar.leanV,
        this._bar.swell,
        this._bar.swellV,
      ].every(value => Math.abs(value) < 0.004) &&
      performance.now() >= this._trip.liftUntil &&
      this._leadingLift < 0.02 &&
      Math.abs(this._stretch.size) < 0.15 &&
      Math.abs(this._stretch.speed) < 1.5 &&
      performance.now() - this._pressedAt >= BAR_MIN_PRESS_MS;
    if (settled) {
      this._animating = false;
      this._leadingLift = 0;
      this._current = { ...this._target };
      this._velocity = { ...ZERO };
      this._stretch = { ...this._stretch, glass: false, size: 0, speed: 0 };
      this._bar = { lean: 0, leanV: 0, swell: 0, swellV: 0 };
      this._apply();
      return;
    }
    this._frame = requestAnimationFrame(this._tick);
  };

  /**
   * Cut the lens out of the routes it covers. Their tinted copy is drawn
   * there instead, and would otherwise show the route underneath around its
   * edges (an outlined icon behind its filled variant, for example).
   *
   * Only the content of a route is clipped, so the route itself still takes
   * touches under the lens.
   */
  private _cutRoutes(lens: Rect | undefined, pointed = 0): void {
    for (const route of this._routeElements()) {
      const content =
        route.querySelector<HTMLElement>(':scope > .route-content') ??
        (route.firstElementChild as HTMLElement | null);
      if (!content) continue;

      const left = route.offsetLeft + content.offsetLeft;
      const top = route.offsetTop + content.offsetTop;
      const width = content.offsetWidth;
      const height = content.offsetHeight;
      // Room for what overflows the content, such as badges
      const margin = 24;
      const covered =
        lens &&
        lens.x < left + width + margin &&
        lens.x + lens.w > left - margin &&
        lens.y < top + height + margin &&
        lens.y + lens.h > top - margin;
      if (!covered) {
        if (content.style.clipPath) content.style.clipPath = '';
        continue;
      }

      const f = (value: number) => value.toFixed(2);
      const outer = `M${-margin} ${-margin}H${f(width + margin)}V${f(height + margin)}H${-margin}Z`;
      // Lens in the coordinates of the content
      const hole = lensPath(
        { ...lens, x: lens.x - left, y: lens.y - top },
        pointed,
      );
      content.style.clipPath = `path(evenodd, "${outer}${hole}")`;
    }
  }

  /** How far the pointer has been dragged along the bar, in px. */
  private _dragDistance(): number {
    const pointer = this._pointer;
    const position = this._pointerPosition;
    if (!(pointer?.dragging && position)) return 0;
    return this._axis === 'x'
      ? position.x - pointer.startX
      : position.y - pointer.startY;
  }

  /** Swell the bar while it is touched, and have it follow a drag. */
  private _moveBar(horizontal: boolean): void {
    const card = this._routes?.parentElement;
    if (!card) return;
    const { lean, swell } = this._bar;
    if (Math.abs(lean) < 0.01 && Math.abs(swell) < 0.002) {
      if (card.style.transform) card.style.transform = '';
      return;
    }
    const across = 1 + BAR_SWELL * swell;
    const along = across + (BAR_STRETCH * Math.abs(lean)) / BAR_MAX_FOLLOW;
    const shift = lean.toFixed(2);
    card.style.transform = horizontal
      ? `translate3d(${shift}px, 0, 0) scale(${along.toFixed(4)}, ${across.toFixed(4)})`
      : `translate3d(0, ${shift}px, 0) scale(${across.toFixed(4)}, ${along.toFixed(4)})`;
  }

  /** Write the current lens geometry to the lens and the tint clip. */
  private _apply(): void {
    if (!(this._lens && this._tint && this._visible)) return;

    const horizontal = this._axis === 'x';
    // Under 0 the lens is smaller than at rest: it dips there after a trip
    const lift = clamp(this._current.lift, -0.5, 1.2);
    // A stretched lens is glass too, and as tall as a lifted one
    const stretched = this._stretch.glass
      ? clamp(this._stretch.size / STRETCH_GLASS, 0, 1)
      : 0;
    const glass = Math.max(clamp(lift, 0, 1), stretched);
    // Sizes of a lens on a trip and of a held one, blended as it turns from
    // one into the other
    const mix = this._trip.mix;
    const blend = (held: number, trip: number) => held + (trip - held) * mix;
    const tall = Math.max(clamp(lift, 0, blend(1.2, 1)), stretched);

    let { x, y, w, h } = this._current;
    // Along the bar a lens on a trip grows more behind than ahead of itself
    const forward = this._stretch.direction > 0;
    const leading = blend(
      lift * GROW_MAIN,
      this._leadingLift *
        TRIP_GROW_LEADING *
        (this._trip.fromEnd ? END_GROW : 1),
    );
    const behind = lift * blend(GROW_MAIN, TRIP_GROW_TRAILING);
    const before = forward ? behind : leading;
    const across = tall * blend(GROW_CROSS, TRIP_GROW_CROSS);
    if (horizontal) {
      x -= before;
      w += leading + behind;
      y -= across;
      h += across * 2;
    } else {
      y -= before;
      h += leading + behind;
      x -= across;
      w += across * 2;
    }

    // The stretch is all on the trailing side: the leading edge stays put
    const length = horizontal ? w : h;
    // A held lens does not close in: that is for one that has been let go
    const squeeze = this._stretch.size < 0 ? 1 - clamp(lift, 0, 1) : 1;
    const extra = Math.max(this._stretch.size * squeeze, -MAX_SQUEEZE * length);
    const trailing = this._stretch.direction > 0 ? extra : 0;
    if (horizontal) {
      x -= trailing;
      w += extra;
    } else {
      y -= trailing;
      h += extra;
    }
    // The lens does not leave the bar: against one of its ends, what it
    // would have grown past it goes to its other side
    const bar = horizontal ? this._size.w : this._size.h;
    if (bar > 0) {
      const size = horizontal ? w : h;
      const start = horizontal ? x : y;
      const shift =
        start < BAR_WALL
          ? BAR_WALL - start
          : start + size > bar - BAR_WALL
            ? bar - BAR_WALL - (start + size)
            : 0;
      if (horizontal) x += shift;
      else y += shift;
    }
    // Squeezed shorter than at rest, it bulges across the bar by about two
    // thirds as much
    const rest = horizontal ? this._current.w : this._current.h;
    const bulge = Math.max(0, rest - (horizontal ? w : h)) * SQUEEZE_BULGE;
    if (horizontal) {
      y -= bulge / 2;
      h += bulge;
    } else {
      x -= bulge / 2;
      w += bulge;
    }
    // Stretched, its ends taper
    const pointed = clamp(extra / (POINTED_STRETCH * length), 0, 1);

    // A dragged lens also stretches with its speed, and thins across it
    if (this._pointer?.dragging) {
      const speed = Math.abs(horizontal ? this._velocity.x : this._velocity.y);
      const stretch = clamp(speed / STRETCH_VELOCITY, 0, MAX_STRETCH);
      const extraW = w * stretch * (horizontal ? 1 : -0.3);
      const extraH = h * stretch * (horizontal ? -0.3 : 1);
      x -= extraW / 2;
      y -= extraH / 2;
      w = Math.max(0, w + extraW);
      h = Math.max(0, h + extraH);
    }

    const lens = this._lens;
    lens.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    lens.style.width = `${w.toFixed(2)}px`;
    lens.style.height = `${h.toFixed(2)}px`;
    lens.classList.remove('hidden');
    lens.classList.toggle('lifted', glass > 0.02);
    // How much of the lens is glass, the rest being the resting capsule
    lens.style.setProperty('--inavbar-lens-lift', glass.toFixed(3));
    this._moveBar(horizontal);
    this._onResize?.(w, h);

    this._cutRoutes({ h, w, x, y }, pointed);

    // Routes seen through a lifted lens are magnified around its center. The
    // clip is scaled along with them, so it is shrunk by as much beforehand
    const zoom = 1 + MAGNIFICATION * glass;
    const centerX = x + w / 2;
    const centerY = y + h / 2;
    const clipW = w / zoom;
    const clipH = h / zoom;
    const clipX = centerX - clipW / 2;
    const clipY = centerY - clipH / 2;
    this._tint.style.transformOrigin = `${centerX.toFixed(2)}px ${centerY.toFixed(2)}px`;
    this._tint.style.transform =
      zoom > 1.001 ? `scale(${zoom.toFixed(4)})` : '';
    this._tint.style.clipPath = `path("${lensPath({ h: clipH, w: clipW, x: clipX, y: clipY }, pointed)}")`;
    lens.style.clipPath = `path("${lensPath({ h, w, x: 0, y: 0 }, pointed)}")`;
    // Corners following that outline: anything tighter would cut into the
    // lens and show the opening of the bar around it
    const [capW, capH] = lensCaps(w, h, pointed);
    lens.style.borderRadius = `${capW.toFixed(2)}px / ${capH.toFixed(2)}px`;

    this._handOff();
  }

  /** Leave the lens as it is, moving, for the next card to carry on with. */
  private _handOff(): void {
    handoff = {
      bar: { ...this._bar },
      frame: this._animating ? this._lastFrameTime : 0,
      leadingLift: this._leadingLift,
      state: { ...this._current },
      stretch: { ...this._stretch },
      target: { ...this._target },
      time: Date.now(),
      trip: { ...this._trip },
      velocity: { ...this._velocity },
    };
  }
}
