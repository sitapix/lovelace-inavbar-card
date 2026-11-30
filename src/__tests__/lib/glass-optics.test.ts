import { fixture, html } from '@open-wc/testing';
import type { HomeAssistant } from 'custom-card-helpers';
import { describe, expect, it } from 'vitest';

import {
  bezelHeight,
  createDisplacementMap,
  type GlassOptics,
  supportsBackdropRefraction,
  traceBezelProfile,
} from '@/lib/glass-optics';

import { InavbarCard } from '../../inavbar-card';

if (!customElements.get('inavbar-card')) {
  customElements.define('inavbar-card', InavbarCard);
}

const OPTICS: GlassOptics = { bezel: 14, depth: 10, ior: 1.5, thickness: 14 };

describe('Glass optics', () => {
  describe('bezelHeight', () => {
    it('rises from the edge to the body of the glass', () => {
      expect(bezelHeight(0)).toBe(0);
      expect(bezelHeight(1)).toBe(1);
      expect(bezelHeight(0.25)).toBeLessThan(bezelHeight(0.5));
    });

    it('is steep at the edge and flat where it joins the body', () => {
      const edge = bezelHeight(0.05) - bezelHeight(0);
      const body = bezelHeight(1) - bezelHeight(0.95);
      expect(edge).toBeGreaterThan(body * 50);
    });
  });

  describe('traceBezelProfile', () => {
    it('bends light the most near the edge and not at all at the body', () => {
      const profile = traceBezelProfile(OPTICS);
      expect(profile.every(value => value >= 0)).toBe(true);
      expect(Math.max(...profile)).toBeGreaterThan(5);
      expect(profile[4]).toBeGreaterThan(profile[64]);
      expect(profile[profile.length - 1]).toBeLessThan(0.05);
    });

    it('does not bend light without a change of refractive index', () => {
      const profile = traceBezelProfile({ ...OPTICS, ior: 1 });
      expect(Math.max(...profile.map(Math.abs))).toBeLessThan(1e-9);
    });

    it('bends light further in denser or thicker glass', () => {
      const peak = (optics: GlassOptics) =>
        Math.max(...traceBezelProfile(optics));
      expect(peak({ ...OPTICS, ior: 1.8 })).toBeGreaterThan(peak(OPTICS));
      expect(peak({ ...OPTICS, depth: 30 })).toBeGreaterThan(peak(OPTICS));
    });
  });

  describe('createDisplacementMap', () => {
    const map = createDisplacementMap(
      { height: 62, radius: 31, width: 348 },
      OPTICS,
    );
    const at = (x: number, y: number) => {
      const index = (y * map.width + x) * 4;
      return { x: map.data[index], y: map.data[index + 1] };
    };

    it('leaves the body of the glass untouched', () => {
      expect(at(174, 31)).toEqual({ x: 128, y: 128 });
    });

    it('displaces the rim towards the inside of the shape', () => {
      // Top and bottom edges pull from below and above
      expect(at(174, 3).y).toBeGreaterThan(128);
      expect(at(174, 3).x).toBe(128);
      expect(at(174, 58).y).toBeLessThan(128);
      // Left and right ends pull from the right and left
      expect(at(3, 31).x).toBeGreaterThan(128);
      expect(at(344, 31).x).toBeLessThan(128);
    });

    it('follows the rounded corners', () => {
      const corner = at(12, 12);
      expect(corner.x).toBeGreaterThan(128);
      expect(corner.y).toBeGreaterThan(128);
      // Outside of the capsule
      expect(at(0, 0)).toEqual({ x: 128, y: 128 });
    });

    it('reports the largest offset, used as the filter scale', () => {
      expect(map.maxDisplacement).toBeCloseTo(
        Math.max(...traceBezelProfile(OPTICS)),
      );
    });

    it('keeps the bezel within the corner radius', () => {
      const square = createDisplacementMap(
        { height: 40, radius: 4, width: 40 },
        OPTICS,
      );
      const index = (20 * square.width + 8) * 4;
      // 8px from the left edge is past a 4px bezel
      expect(square.data[index]).toBe(128);
    });
  });

  describe('refraction setting', () => {
    const render = async (refraction?: 'auto' | 'on' | 'off') => {
      const card = await fixture<InavbarCard>(
        html`<inavbar-card></inavbar-card>`,
      );
      card._hass = {
        states: {},
        themes: {},
        user: {},
      } as unknown as HomeAssistant;
      card.setConfig({
        glass: refraction ? { refraction } : undefined,
        routes: [{ icon: 'mdi:home', url: '/' }],
      });
      await card.updateComplete;
      return card;
    };

    it('is not detected outside of Chromium', () => {
      expect(supportsBackdropRefraction()).toBe(false);
    });

    it('stays off by default where the browser cannot refract a backdrop', async () => {
      expect((await render()).hasAttribute('refraction')).toBe(false);
    });

    it('can be forced on and off', async () => {
      expect((await render('on')).hasAttribute('refraction')).toBe(true);
      expect((await render('off')).hasAttribute('refraction')).toBe(false);
    });
  });
});
