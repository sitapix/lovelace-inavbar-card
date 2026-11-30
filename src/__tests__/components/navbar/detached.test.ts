import { fixture, html } from '@open-wc/testing';
import type { HomeAssistant } from 'custom-card-helpers';
import { describe, expect, it } from 'vitest';

import type { InavbarCardConfig } from '@/types';
import { NavbarCustomActions } from '@/types';

import { InavbarCard } from '../../../inavbar-card';

if (!customElements.get('inavbar-card')) {
  customElements.define('inavbar-card', InavbarCard);
}

const ROUTES: InavbarCardConfig['routes'] = [
  { icon: 'mdi:home', label: 'Home', url: '/home' },
  { icon: 'mdi:sofa', label: 'Living', url: '/living' },
  {
    detached: true,
    icon: 'mdi:dots-horizontal',
    label: 'More',
    popup: [{ icon: 'mdi:cog', label: 'Settings', url: '/config' }],
    tap_action: { action: NavbarCustomActions.openPopup },
  },
];

const render = async (config: Partial<InavbarCardConfig> = {}) => {
  const card = await fixture<InavbarCard>(html`<inavbar-card></inavbar-card>`);
  card._hass = { states: {}, themes: {}, user: {} } as unknown as HomeAssistant;
  card.setConfig({ routes: ROUTES, ...config });
  await card.updateComplete;
  return card.shadowRoot as ShadowRoot;
};

describe('Detached routes', () => {
  it('are shown next to the bar instead of inside it', async () => {
    const root = await render();

    expect(root.querySelectorAll('.routes > .route').length).toBe(2);
    const detached = root.querySelectorAll('.navbar-row > .detached-route');
    expect(detached.length).toBe(1);
    // After the bar, in the same row
    expect(detached[0].previousElementSibling?.classList).toContain(
      'inavbar-card',
    );
  });

  it('are not tabs: no label, and no tinted copy for the lens', async () => {
    const root = await render();
    const detached = root.querySelector('.detached-route');

    expect(detached?.querySelector('.label')).toBeNull();
    expect(detached?.querySelector('ha-icon')).not.toBeNull();
    expect(detached?.getAttribute('role')).toBe('button');
    expect(detached?.getAttribute('aria-label')).toBe('More');
    expect(root.querySelectorAll('.tint > .tint-route').length).toBe(2);
  });

  it('still run their action', async () => {
    const root = await render();
    root.querySelector<HTMLElement>('.detached-route')?.click();
    const card = root.host as InavbarCard;
    await card.updateComplete;

    expect(root.querySelector('.navbar-popup')).not.toBeNull();
  });

  it('stay inside a docked bar, which leaves no room beside it', async () => {
    // Docked on both layouts, whichever the test window resolves to
    const root = await render({
      desktop: { mode: 'docked' },
      mobile: { mode: 'docked' },
    });

    expect(root.querySelectorAll('.routes > .route').length).toBe(3);
    expect(root.querySelector('.detached-route')).toBeNull();
  });

  it('can sit before the bar', async () => {
    const root = await render({
      routes: [
        { detached: 'start', icon: 'mdi:chevron-left', url: '/back' },
        ROUTES[0],
        { ...ROUTES[2], detached: 'end' },
      ],
    });
    const row = Array.from(root.querySelector('.navbar-row')?.children ?? []);

    expect(row.map(element => element.classList[0])).toEqual([
      'detached-route',
      'inavbar-card',
      'detached-route',
    ]);
  });

  it('follow the hidden option', async () => {
    const root = await render({
      routes: [ROUTES[0], { ...ROUTES[2], hidden: true }],
    });

    expect(root.querySelector('.detached-route')).toBeNull();
  });
});
