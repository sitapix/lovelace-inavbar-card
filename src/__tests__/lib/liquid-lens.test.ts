import { fixture, html } from '@open-wc/testing';
import type { HomeAssistant } from 'custom-card-helpers';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { InavbarCardConfig } from '@/types';

import { InavbarCard } from '../../inavbar-card';

if (!customElements.get('inavbar-card')) {
  customElements.define('inavbar-card', InavbarCard);
}

const CONFIG: InavbarCardConfig = {
  routes: [
    { icon: 'mdi:home', label: 'Home', url: '/home' },
    { icon: 'mdi:devices', label: 'Devices', url: '/devices' },
    { hidden: true, icon: 'mdi:eye-off', label: 'Hidden', url: '/hidden' },
    { icon: 'mdi:cog', url: '/settings' },
  ],
};

const ROUTE_WIDTH = 100;
const ROUTE_HEIGHT = 54;
const PADDING = 4;

/** jsdom has no layout: give the bar and its routes a geometry */
const layOut = (card: InavbarCard) => {
  const routes = card.shadowRoot?.querySelector<HTMLElement>('.routes');
  if (!routes) throw new Error('routes not rendered');
  const items = Array.from(routes.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child.classList.contains('route'),
  );
  const define = (element: HTMLElement, values: Record<string, number>) => {
    for (const [key, value] of Object.entries(values)) {
      Object.defineProperty(element, key, { configurable: true, value });
    }
  };
  define(routes, {
    offsetHeight: ROUTE_HEIGHT + PADDING * 2,
    offsetWidth: ROUTE_WIDTH * items.length + PADDING * 2,
  });
  items.forEach((item, index) => {
    define(item, {
      offsetHeight: ROUTE_HEIGHT,
      offsetLeft: PADDING + index * ROUTE_WIDTH,
      offsetTop: PADDING,
      offsetWidth: ROUTE_WIDTH,
    });
  });
  return { items, routes };
};

const pointer = (
  target: HTMLElement,
  type: string,
  clientX: number,
  init: PointerEventInit = {},
) =>
  target.dispatchEvent(
    new MouseEvent(type, { bubbles: true, button: 0, clientX, ...init }),
  );

describe('Liquid lens', () => {
  let card: InavbarCard;

  beforeEach(async () => {
    // Pointer events are plain mouse events in jsdom: mark them as primary
    for (const key of ['isPrimary', 'pointerId'] as const) {
      Object.defineProperty(MouseEvent.prototype, key, {
        configurable: true,
        get: () => (key === 'isPrimary' ? true : 1),
      });
    }
    // Reduced motion moves the lens without springs, so it can be asserted
    // right away. Every other query does not match: the card is in mobile mode
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (media: string) =>
        ({
          addEventListener: () => {},
          matches: media.includes('prefers-reduced-motion'),
          media,
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    );
    window.history.replaceState(null, '', '/devices');
    card = await fixture<InavbarCard>(html`<inavbar-card></inavbar-card>`);
    card._hass = {
      states: {},
      themes: {},
      user: {},
    } as unknown as HomeAssistant;
    card.setConfig(CONFIG);
    await card.updateComplete;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    window.history.replaceState(null, '', '/');
  });

  const lens = () => card.shadowRoot?.querySelector<HTMLElement>('.lens');
  const tint = () => card.shadowRoot?.querySelector<HTMLElement>('.tint');
  /** Position and size of the lens, in px relative to the routes */
  const lensRect = () => {
    const style = lens()?.style;
    const [x, y] = (/translate3d\(([-\d.]+)px, ([-\d.]+)px/
      .exec(style?.transform ?? '')
      ?.slice(1) ?? []) as string[];
    return {
      h: Number.parseFloat(style?.height ?? ''),
      w: Number.parseFloat(style?.width ?? ''),
      x: Number.parseFloat(x),
      y: Number.parseFloat(y),
    };
  };
  const sync = async () => {
    card.requestUpdate();
    await card.updateComplete;
  };

  it('renders the glass, the lens and an inert tinted copy of each visible route', () => {
    const shadow = card.shadowRoot;
    expect(shadow?.querySelector('.inavbar-card > .glass')).not.toBeNull();
    expect(lens()).not.toBeNull();
    expect(tint()?.getAttribute('aria-hidden')).toBe('true');
    expect(tint()?.hasAttribute('inert')).toBe(true);
    expect(shadow?.querySelectorAll('.routes > .route').length).toBe(3);
    expect(shadow?.querySelectorAll('.tint > .tint-route').length).toBe(3);
  });

  it('shows labels by default, and none for routes without a label', () => {
    const routes = card.shadowRoot?.querySelectorAll('.routes > .route');
    expect(routes?.[0].querySelector('.label')?.textContent?.trim()).toBe(
      'Home',
    );
    expect(routes?.[2].querySelector('.label')).toBeNull();
  });

  it('floats on mobile by default', () => {
    expect(
      card.shadowRoot
        ?.querySelector('.inavbar-card')
        ?.classList.contains('floating'),
    ).toBe(true);
  });

  it('stays hidden while the bar has no layout', () => {
    expect(lens()?.classList.contains('hidden')).toBe(true);
  });

  it('rests on the selected route and clips the tint to it', async () => {
    layOut(card);
    await sync();

    expect(lens()?.classList.contains('hidden')).toBe(false);
    // Routes this wide have the lens reach 4.31px past them on each side
    expect(lensRect()).toEqual({ h: 54, w: 108.62, x: 99.69, y: 4 });
    // The tint is clipped to the lens: a capsule spanning the same rect
    const clip = tint()?.style.clipPath ?? '';
    expect(clip.startsWith('path("M')).toBe(true);
    expect(clip).toContain('208.31 31.00');
    expect(clip).toContain('99.69 31.00');
  });

  it('drops the labels and tightens the lens on routes too narrow for them', async () => {
    const { items } = layOut(card);
    const bar = card.shadowRoot?.querySelector('.inavbar-card');
    await sync();
    expect(bar?.hasAttribute('compact')).toBe(false);

    items.forEach((item, index) => {
      Object.defineProperty(item, 'offsetWidth', {
        configurable: true,
        value: 40,
      });
      Object.defineProperty(item, 'offsetLeft', {
        configurable: true,
        value: PADDING + index * 40,
      });
    });
    await sync();

    expect(bar?.hasAttribute('compact')).toBe(true);
    expect(lensRect()).toMatchObject({ w: 44, x: 42 });
  });

  it('follows navigation to another route', async () => {
    layOut(card);
    await sync();

    window.history.pushState(null, '', '/home');
    window.dispatchEvent(new Event('location-changed'));
    await card.updateComplete;

    expect(lensRect()).toMatchObject({ x: 4, y: 4 });
  });

  it('hides when no route is selected', async () => {
    layOut(card);
    await sync();

    window.history.pushState(null, '', '/somewhere-else');
    window.dispatchEvent(new Event('location-changed'));
    await card.updateComplete;

    expect(lens()?.classList.contains('hidden')).toBe(true);
    expect(tint()?.style.clipPath).toBe('inset(50%)');
  });

  it('marks the card as pressed while a route is touched', async () => {
    const { items } = layOut(card);
    await sync();
    const bar = card.shadowRoot?.querySelector('.inavbar-card');

    pointer(items[0], 'pointerdown', 50);
    expect(bar?.hasAttribute('pressed')).toBe(true);
    // The lens moves under the finger
    expect(lensRect()).toMatchObject({ x: 4, y: 4 });

    pointer(items[0], 'pointerup', 50);
    expect(bar?.hasAttribute('pressed')).toBe(false);
  });

  it('selects the route a drag is released over', async () => {
    const { items, routes } = layOut(card);
    await sync();
    const clicked = vi.fn();
    items[2].addEventListener('click', clicked);
    routes.setPointerCapture = vi.fn();
    routes.releasePointerCapture = vi.fn();

    pointer(items[1], 'pointerdown', 150);
    pointer(routes, 'pointermove', 200);
    pointer(routes, 'pointermove', 230);
    expect(routes.setPointerCapture).toHaveBeenCalled();
    // Centered under the finger
    expect(lensRect()).toMatchObject({ x: 180, y: 4 });

    pointer(routes, 'pointerup', 230);
    expect(clicked).toHaveBeenCalledTimes(1);
    expect(lensRect()).toMatchObject({ x: 199.69, y: 4 });
  });

  it('does not select anything when a drag ends on the selected route', async () => {
    const { items, routes } = layOut(card);
    await sync();
    const clicked = vi.fn();
    items[1].addEventListener('click', clicked);
    routes.setPointerCapture = vi.fn();
    routes.releasePointerCapture = vi.fn();

    pointer(items[1], 'pointerdown', 150);
    pointer(routes, 'pointermove', 250);
    pointer(routes, 'pointermove', 160);
    pointer(routes, 'pointerup', 160);

    expect(clicked).not.toHaveBeenCalled();
  });

  it('resists being dragged past the last route', async () => {
    const { items, routes } = layOut(card);
    await sync();
    routes.setPointerCapture = vi.fn();
    routes.releasePointerCapture = vi.fn();

    pointer(items[2], 'pointerdown', 250);
    pointer(routes, 'pointermove', 454);

    // 200px past the last route, the lens only gives a fraction of it
    expect(lensRect().x).toBeGreaterThan(204);
    expect(lensRect().x).toBeLessThan(304);
  });

  it('returns to the selected route when the touch is cancelled', async () => {
    const { items, routes } = layOut(card);
    await sync();
    routes.setPointerCapture = vi.fn();
    routes.releasePointerCapture = vi.fn();

    pointer(items[1], 'pointerdown', 150);
    pointer(routes, 'pointermove', 260);
    pointer(routes, 'pointercancel', 260);

    expect(lensRect()).toMatchObject({ x: 99.69, y: 4 });
  });

  it('goes back to the selected route if the released one is not selected', async () => {
    vi.useFakeTimers();
    const { items } = layOut(card);
    card.requestUpdate();
    await card.updateComplete;

    pointer(items[0], 'pointerdown', 50);
    pointer(items[0], 'pointerup', 50);
    expect(lensRect()).toMatchObject({ x: 4, y: 4 });

    vi.advanceTimersByTime(500);
    expect(lensRect()).toMatchObject({ x: 99.69, y: 4 });
  });

  /** With motion: the springs run on fake frames */
  const withMotion = () => {
    vi.mocked(window.matchMedia).mockImplementation(
      (media: string) =>
        ({
          addEventListener: () => {},
          matches: false,
          media,
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    );
    vi.useFakeTimers({
      toFake: [
        'requestAnimationFrame',
        'cancelAnimationFrame',
        'performance',
        'setTimeout',
        'clearTimeout',
        'Date',
      ],
    });
  };
  /** Largest scale the bar itself reaches while a route is pressed */
  const barSwell = (item: HTMLElement, pointerType: string) => {
    const bar = card.shadowRoot?.querySelector<HTMLElement>('.inavbar-card');
    Object.defineProperty(MouseEvent.prototype, 'pointerType', {
      configurable: true,
      get: () => pointerType,
    });
    pointer(item, 'pointerdown', 150);
    let largest = 1;
    for (let frame = 0; frame < 20; frame++) {
      vi.advanceTimersByTime(16);
      const scale = /scale\(([\d.]+)/.exec(bar?.style.transform ?? '')?.[1];
      largest = Math.max(largest, Number.parseFloat(scale ?? '1'));
    }
    pointer(item, 'pointerup', 150);
    Object.defineProperty(MouseEvent.prototype, 'pointerType', {
      configurable: true,
      get: () => undefined,
    });
    return largest;
  };

  it('swells the bar under a finger, not under a mouse click', async () => {
    const { items } = layOut(card);
    await sync();
    withMotion();

    expect(barSwell(items[1], 'touch')).toBeGreaterThan(1.03);
    vi.advanceTimersByTime(2000);
    expect(barSwell(items[1], 'mouse')).toBe(1);
  });

  it('swells into its held size without a jump when a touch is held', async () => {
    const { items } = layOut(card);
    await sync();

    withMotion();

    // Held on another route: the lens travels there, then stays lifted
    pointer(items[0], 'pointerdown', 50);
    let previous = lensRect().h;
    let largestStep = 0;
    for (let frame = 0; frame < 60; frame++) {
      vi.advanceTimersByTime(16);
      const { h } = lensRect();
      largestStep = Math.max(largestStep, Math.abs(h - previous));
      previous = h;
    }

    // It ends as tall as a held lens, having grown there gradually
    expect(previous).toBeGreaterThan(ROUTE_HEIGHT + 14);
    expect(largestStep).toBeLessThan(3);
    pointer(items[0], 'pointerup', 50);
  });

  describe('hover', () => {
    const move = (target: HTMLElement, clientX: number) => {
      const event = new MouseEvent('pointermove', { bubbles: true, clientX });
      Object.defineProperty(event, 'pointerType', { value: 'mouse' });
      target.dispatchEvent(event);
      window.dispatchEvent(new MouseEvent('pointermove', { clientX }));
    };
    const hovered = () =>
      Array.from(
        card.shadowRoot?.querySelectorAll('.routes > .route[hovered]') ?? [],
      ).map(route => route.textContent?.trim());

    it('highlights the route the mouse moves over', async () => {
      const { items, routes } = layOut(card);
      await sync();

      move(items[0], 50);
      expect(hovered()).toEqual(['Home']);

      routes.dispatchEvent(new MouseEvent('pointerleave'));
      expect(hovered()).toEqual([]);
    });

    it('waits for the mouse to move after the routes of the bar change', async () => {
      const { items } = layOut(card);
      await sync();
      move(items[0], 50);

      // Another set of routes lands under the resting pointer
      card.setConfig({
        routes: [
          { icon: 'mdi:door', label: 'Entry', url: '/entry' },
          { icon: 'mdi:desk', label: 'Office', url: '/office' },
        ],
      });
      await card.updateComplete;
      const first = card.shadowRoot?.querySelector<HTMLElement>(
        '.routes > .route',
      ) as HTMLElement;
      expect(hovered()).toEqual([]);

      move(first, 51);
      expect(hovered()).toEqual([]);

      move(first, 80);
      expect(hovered()).toEqual(['Entry']);
    });
  });
});
