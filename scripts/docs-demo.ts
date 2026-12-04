/// <reference types="bun" />
/**
 * Builds what the docs' live demos need into docs/content/demo/ (committed,
 * the docs CI doesn't build the card):
 * - inavbar-card.js: the card, minified
 * - demos.json: each demo's configuration and stubbed `hass`, the MDI icons
 *   they use and Home Assistant's theme variables
 *
 * Demos are rendered by docs/content/demo/card.html: `hero` on the home page,
 * the others (one per docs/examples/<id>.yaml) in the Examples page panels.
 * They reuse the screenshot definitions in docs-screenshots/shots.ts.
 *
 * Usage: bun run docs:demo
 */
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import { albumCover, exampleShots } from './docs-screenshots/shots';
import {
  DARK_STANDALONE_CARD_BACKGROUND,
  themes,
} from './docs-screenshots/themes';

const ROOT = resolve(import.meta.dir, '..');
const OUT = join(ROOT, 'docs/content/demo');
// Same version and cache as docs-screenshots/index.ts
const MDI_VERSION = '7.4.47';
const ICON_CACHE = join(
  import.meta.dir,
  `docs-screenshots/.cache/mdi-${MDI_VERSION}.json`,
);
/** Icons the card renders itself (media player controls) */
const CARD_ICONS = ['mdi:music', 'mdi:pause', 'mdi:play', 'mdi:skip-next'];

type Demo = {
  /** `phone`: mobile card in a phone, `card`: desktop card, `screen`: a whole desktop dashboard */
  mode: 'phone' | 'card' | 'screen';
  config: Record<string, any>;
  /** Merged into the stubbed `hass` object (states, user, ...) */
  hass?: Record<string, any>;
  /** Page path, for routes selected by path; defaults to the first route's url */
  path?: string;
  /** CSS background behind the card */
  background?: string;
  /** Songs the first media player cycles through: title, artist, duration, cover */
  tracks?: [string, string, number, string][];
};

const fail = (message: string): never => {
  console.error(`docs:demo: ${message}`);
  process.exit(1);
};

const route = (icon: string, label: string, url: string) => ({ icon, label, url });
const HERO_TRACKS: Demo['tracks'] = [
  ['Song Title', 'Artist Name', 214, albumCover('#ff9a5a', '#7b3fa0')],
  ['Another Song', 'Another Artist', 187, albumCover('#4fc3f7', '#1b5e20')],
  ['One More Song', 'Someone Else', 242, albumCover('#f6d365', '#fda085')],
];

const demos: Record<string, Demo> = {
  hero: {
    config: {
      layout: { auto_padding: { enabled: false } },
      media_player: {
        album_cover_background: true,
        players: [{ entity: 'media_player.living_room' }],
      },
      mobile: { safe_area: true, show_labels: true },
      routes: [
        route('mdi:home', 'Home', '/lovelace/home'),
        {
          ...route('mdi:devices', 'Devices', '/lovelace/devices'),
          badge: { count: 2, show: true },
        },
        route('mdi:creation', 'Automations', '/config/automation/dashboard'),
        route('mdi:cog', 'Settings', '/config/dashboard'),
        {
          // Its own round button next to the bar
          detached: true,
          icon: 'mdi:dots-horizontal',
          label: 'More',
          popup: [
            {
              ...route('mdi:cog', 'Settings', '/config/dashboard'),
              badge: { show: true },
            },
            {
              ...route('mdi:hammer', 'DevTools', '/developer-tools/yaml'),
              badge: { show: true },
            },
            route('mdi:power', 'Restart', '/restart'),
          ],
          tap_action: { action: 'open-popup' },
        },
      ],
    },
    hass: {
      states: {
        'media_player.living_room': {
          attributes: { media_position: 96 },
          entity_id: 'media_player.living_room',
          state: 'playing',
        },
      },
    },
    mode: 'phone',
    tracks: HERO_TRACKS,
  },
};

for (const shot of exampleShots) {
  if (!shot.id) fail(`example shot ${shot.name} has no id`);
  const [panel] = shot.panels;
  demos[shot.id as string] = {
    background: shot.background,
    config: panel.config,
    hass: panel.hass,
    mode: shot.phone ? 'phone' : shot.fullscreen ? 'screen' : 'card',
    path: panel.path,
  };
}

/** Path data of every `mdi:*` icon the demos use, fetched from @mdi/svg. */
async function loadIcons(): Promise<Record<string, string>> {
  const cache: Record<string, string> = existsSync(ICON_CACHE)
    ? await Bun.file(ICON_CACHE).json()
    : {};
  const used = [
    ...new Set([
      ...CARD_ICONS,
      ...(JSON.stringify(demos).match(/mdi:[a-z0-9-]+/g) ?? []),
    ]),
  ].sort();
  const missing = used.filter(icon => !cache[icon]);
  if (missing.length) {
    console.log(`fetching ${missing.length} icon(s) from @mdi/svg`);
    await Promise.all(
      missing.map(async icon => {
        const url = `https://cdn.jsdelivr.net/npm/@mdi/svg@${MDI_VERSION}/svg/${icon.slice(4)}.svg`;
        const res = await fetch(url);
        if (!res.ok) fail(`could not fetch ${icon} (${res.status} ${url})`);
        const d = (await res.text()).match(/ d="([^"]+)"/)?.[1];
        if (!d) fail(`no path data in ${url}`);
        cache[icon] = d as string;
      }),
    );
    mkdirSync(dirname(ICON_CACHE), { recursive: true });
    await Bun.write(ICON_CACHE, JSON.stringify(cache, null, 2));
  }
  return Object.fromEntries(used.map(icon => [icon, cache[icon]]));
}

const build = Bun.spawnSync(
  [
    'bun',
    'build',
    'src/inavbar-card.ts',
    `--outfile=${join(OUT, 'inavbar-card.js')}`,
    '--target=browser',
    '--minify',
  ],
  { cwd: ROOT, env: { ...process.env, NODE_ENV: 'production' }, stderr: 'inherit' },
);
if (build.exitCode !== 0) fail('could not build the card');

await Bun.write(
  join(OUT, 'demos.json'),
  `${JSON.stringify({
    darkStandaloneCardBackground: DARK_STANDALONE_CARD_BACKGROUND,
    demos,
    icons: await loadIcons(),
    themes,
  })}\n`,
);
console.log(`${Object.keys(demos).length} demos written to docs/content/demo/`);
