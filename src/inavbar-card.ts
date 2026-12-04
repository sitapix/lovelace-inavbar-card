import type { HomeAssistant } from 'custom-card-helpers';
import {
  css,
  html,
  LitElement,
  type PropertyValues,
  type TemplateResult,
  unsafeCSS,
} from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';

import { MediaPlayer } from '@/components/media-player';
import { Route } from '@/components/navbar';
import { GlassRefraction } from '@/lib/glass-refraction';
import { LiquidLens } from '@/lib/liquid-lens';
import { getDefaultStyles } from '@/styles';
import {
  DEFAULT_NAVBAR_CONFIG,
  DesktopPosition,
  type InavbarCardConfig,
  STUB_CONFIG,
  WidgetPosition,
} from '@/types';
import {
  deepMergeKeepArrays,
  forceResetRipple,
  getAvailableTemplates,
  getSharedTemplates,
  injectStyles,
  loadSharedTemplates,
  mapStringToEnum,
  onSharedTemplatesChange,
  processTemplate,
  removeDashboardPadding,
  setDashboardPadding,
} from '@/utils';
import { DOCS_LINKS } from '@/utils/docs-links';

import { version } from '../package.json';

declare global {
  interface Window {
    customCards: Array<object>;
  }
}

// Register in HA card list
window.customCards = window.customCards || [];
window.customCards.push({
  description:
    'Liquid Glass tab bar: a floating glass capsule on mobile and a flexible desktop nav that can be placed on any side.',
  documentationURL: 'https://sitapix.github.io/lovelace-inavbar-card/',
  name: 'iNavbar card',
  preview: true,
  type: 'inavbar-card',
});

@customElement('inavbar-card')
export class InavbarCard extends LitElement {
  /** Home Assistant state (provided by HA) */
  @property({ attribute: false }) public _hass!: HomeAssistant;

  /** Edit/preview modes */
  @state() private _inEditDashboardMode?: boolean;
  @state() private _inEditCardMode?: boolean;
  @state() private _inPreviewMode?: boolean;

  /** Current card configuration */
  @state() config?: InavbarCardConfig;

  /** Runtime state */
  private readonly _mediaPlayer: MediaPlayer = new MediaPlayer(this);
  /** Selection lens that lifts, follows the finger and springs between routes */
  private readonly _lens: LiquidLens = new LiquidLens(this, (width, height) =>
    this._refraction.resizeLens(width, height),
  );
  /** Refracts the dashboard behind the glass, where the browser allows it */
  private readonly _refraction: GlassRefraction = new GlassRefraction(this);
  @state() private _routes: Route[] = [];
  @state() focusedPopup: TemplateResult<1> | null = null;
  @state() isDesktop?: boolean;

  /** Tracks desktop/mobile via matchMedia (avoids layout thrash from resize + innerWidth). */
  private _desktopQuery?: MediaQueryList;

  /** Desktop position of the media player while visible, used for dashboard padding */
  private _mediaPlayerPosition: WidgetPosition | null = null;

  /** Whether the navbar is hidden for the current mode (computed on each update) */
  private _isHidden = false;

  /** Space the rendered bar takes from its screen edge, for dashboard padding */
  private _barSpace = 0;

  /** Re-measures the bar when its size changes */
  private _barObserver?: ResizeObserver;
  private _observedBar?: Element;

  /** Configuration as given by HA, before merging its template */
  private _rawConfig?: InavbarCardConfig;

  private _unsubscribeSharedTemplates?: () => void;

  /** Set HA instance (called by HA runtime) */
  set hass(hass: HomeAssistant) {
    this._hass = hass;
    // The glass material is tuned separately for light and dark themes
    this.toggleAttribute(
      'dark',
      !!(hass?.themes as { darkMode?: boolean } | undefined)?.darkMode,
    );

    // Shared templates are only loaded when a card uses a template
    if (this._rawConfig?.template) loadSharedTemplates(hass);

    const { visible } = this._mediaPlayer.isVisible();
    this._mediaPlayerPosition = visible
      ? this._mediaPlayer.desktop_position
      : null;
  }

  /** Returns true if card is in *any* edit or preview mode */
  get isInEditMode(): boolean {
    return (
      !!this._inEditDashboardMode ||
      !!this._inEditCardMode ||
      !!this._inPreviewMode
    );
  }

  /** Get the desktop position of the navbar */
  get desktopPosition(): DesktopPosition {
    return (
      mapStringToEnum(
        DesktopPosition,
        this.config?.desktop?.position as string,
      ) ?? DesktopPosition.bottom
    );
  }

  /** Stub config shown in HA card picker */
  static getStubConfig(): InavbarCardConfig {
    return STUB_CONFIG;
  }

  /** Loads config editor when card is edited */
  static async getConfigElement() {
    await import('./inavbar-card-editor');
    return document.createElement('inavbar-card-editor');
  }

  connectedCallback(): void {
    super.connectedCallback();

    // Quick fix for ripple effects
    forceResetRipple(this);

    this._detectModes();
    this._watchDesktop();

    this._injectStyles();
    this._applyDashboardPadding();

    // Re-apply the config when shared templates load or change
    this._unsubscribeSharedTemplates = onSharedTemplatesChange(
      this._applyTemplate,
    );
    this._applyTemplate();

    // Routes are selected from the current path, follow navigation
    window.addEventListener('location-changed', this._onLocationChanged);
    window.addEventListener('popstate', this._onLocationChanged);
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    window.removeEventListener('location-changed', this._onLocationChanged);
    window.removeEventListener('popstate', this._onLocationChanged);
    this._lens.disconnect();

    this._unsubscribeSharedTemplates?.();
    this._unwatchDesktop();
    this._barObserver?.disconnect();
    this._barObserver = undefined;
    this._observedBar = undefined;
    removeDashboardPadding(this);

    // Force popup closure without animation to prevent memory leaks
    this.focusedPopup = null;
  }

  /**
   * Apply new card configuration
   * @param config Card configuration
   */
  setConfig(config: InavbarCardConfig): void {
    this._rawConfig = config;
    let mergedConfig = config;
    // Check if the configuration has an template defined.
    // If so, merge the template configuration with the card configuration,
    // giving priority to the card configuration.
    if (config?.template) {
      const templateConfig = getAvailableTemplates()[config.template];

      if (templateConfig) {
        mergedConfig = deepMergeKeepArrays(templateConfig, config);
      } else if (getSharedTemplates() === null) {
        // It may be a shared template, applied once they are loaded
        return;
      } else {
        console.warn(
          `[inavbar-card] Template "${config.template}" not found. Please refer to "templates" documentation for more information.` +
            '\n\n' +
            `${DOCS_LINKS.template}\n`,
        );
      }
    }

    if (!mergedConfig.routes) {
      throw new Error('"routes" param is required for iNavbar card');
    }

    // Skip if unchanged (avoid rerenders)
    if (JSON.stringify(mergedConfig) === JSON.stringify(this.config)) return;

    this._routes = mergedConfig.routes.map(route => new Route(this, route));
    this.config = mergedConfig;

    if (this.isConnected) {
      // Re-point breakpoint watcher if min_width changed
      this._watchDesktop();
      // The config may arrive after connecting, e.g. with a shared template
      this._injectStyles();
    }
  }

  /** Inject styles into the card to prevent unnecessary style re-rendering */
  private _injectStyles() {
    injectStyles(
      this,
      getDefaultStyles(),
      this.config?.styles ? unsafeCSS(this.config.styles) : css``,
    );
  }

  /** Re-apply the current config, to pick up shared template changes */
  private _applyTemplate = () => {
    if (!this._rawConfig?.template) return;
    try {
      this.setConfig(this._rawConfig);
    } catch (error) {
      console.error('[inavbar-card]', error);
    }
  };

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);
    this._isHidden = this._shouldHide();
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    this._watchBarSize();
    if (changedProperties.has('config') || changedProperties.has('isDesktop')) {
      this._barSpace = this._measureBarSpace();
    }
    this._applyDashboardPadding();
    this._lens.sync();

    const refract = this._refraction.isEnabled(this.config?.glass?.refraction);
    this.toggleAttribute('refraction', refract);
    this._refraction.sync(refract);
  }

  protected render() {
    if (!this.config || this._isHidden) return html``;

    const deviceClass = this.isDesktop ? 'desktop' : 'mobile';
    const editClass = this.isInEditMode ? 'edit-mode' : '';
    const mobileModeClass =
      (this.config.mobile?.mode ?? DEFAULT_NAVBAR_CONFIG.mobile.mode) ===
      'floating'
        ? 'floating'
        : '';
    const desktopModeClass =
      this.isDesktop && this.config.desktop?.mode === 'docked' ? 'docked' : '';
    const safeAreaClass =
      !this.isDesktop && this.config.mobile?.safe_area ? 'safe-area' : '';

    const shouldRenderMediaPlayerInsideNavbar =
      this._shouldRenderMediaPlayerInsideNavbar();

    // Detached routes sit next to a floating bar. A docked bar spans the
    // whole edge and leaves no room beside it, so they stay inside it
    const floating = this.isDesktop
      ? desktopModeClass !== 'docked'
      : mobileModeClass === 'floating';
    const detached = (side: 'start' | 'end') =>
      floating
        ? this._routes
            .filter(route => route.detached === side)
            .map(route => route.renderDetached())
            .filter(Boolean)
        : [];
    const tabs = floating
      ? this._routes.filter(route => !route.detached)
      : this._routes;

    const startButtons = detached('start');
    const endButtons = detached('end');
    const tabItems = tabs.map(route => route.render()).filter(Boolean);
    // Lets the styles size the bar after what it holds
    const rowStyle = styleMap({
      '--inavbar-detached-count': startButtons.length + endButtons.length,
      '--inavbar-tab-count': tabItems.length,
    });

    return html`
      ${
        !shouldRenderMediaPlayerInsideNavbar
          ? this._mediaPlayer.render({
              isInsideNavbar: false,
            })
          : html``
      }
      <div
        class="navbar ${editClass} ${deviceClass} ${
          this.desktopPosition
        } ${mobileModeClass} ${desktopModeClass} ${safeAreaClass}">
        ${
          shouldRenderMediaPlayerInsideNavbar
            ? this._mediaPlayer.render({
                isInsideNavbar: true,
              })
            : html``
        }
        <div class="navbar-row" style=${rowStyle}>
          ${startButtons}
          <ha-card
            class="inavbar-card ${deviceClass} ${
              this.desktopPosition
            } ${mobileModeClass} ${desktopModeClass}">
            <div class="glass"></div>
            <div class="routes">
              <div class="lens hidden"></div>
              ${tabItems}
              <div class="tint" aria-hidden="true" inert>
                ${tabs.map(route => route.renderTint()).filter(Boolean)}
              </div>
            </div>
          </ha-card>
          ${endButtons}
        </div>
      </div>
      ${this.focusedPopup ?? html``} ${this._refraction.render()}
    `;
  }

  // ---------- Private helpers ----------

  /**
   * Determines if media player should be rendered inside the navbar container.
   * Media player should be inside navbar when:
   * - Navbar is bottom AND media player is bottom-center, OR
   * - Navbar is top AND media player is top-center
   * Otherwise, it should be rendered separately to escape the transform container.
   * Note: This method assumes navbar is not hidden (checked in render()).
   */
  private _shouldRenderMediaPlayerInsideNavbar(): boolean {
    // Only applies to desktop mode - mobile always renders inside navbar
    if (!this.isDesktop) return true;

    // Always render inside navbar in edit mode
    if (this.isInEditMode) return true;

    // If inavbar-card is hidden, media player should always have position absolute
    if (this.hidden) return false;

    const mediaPlayerDesktopPosition = this._mediaPlayer.desktop_position;
    const navbarPosition = this.desktopPosition;

    // Check if positions align - only render inside when positions match
    return (
      (navbarPosition === DesktopPosition.bottom &&
        mediaPlayerDesktopPosition === WidgetPosition.bottomCenter) ||
      (navbarPosition === DesktopPosition.top &&
        mediaPlayerDesktopPosition === WidgetPosition.topCenter)
    );
  }

  /** Start or re-point the desktop breakpoint watcher and sync isDesktop. */
  private _watchDesktop(): void {
    const media = `(min-width: ${this.config?.desktop?.min_width ?? 768}px)`;

    if (this._desktopQuery?.media === media) {
      this.isDesktop = this._desktopQuery.matches;
      return;
    }

    this._unwatchDesktop();
    this._desktopQuery = window.matchMedia(media);
    this._desktopQuery.addEventListener('change', this._onDesktopChange);
    this.isDesktop = this._desktopQuery.matches;
  }

  private _unwatchDesktop(): void {
    this._desktopQuery?.removeEventListener('change', this._onDesktopChange);
    this._desktopQuery = undefined;
  }

  private _onDesktopChange = (event: MediaQueryListEvent): void => {
    this.isDesktop = event.matches;
  };

  private _onLocationChanged = (): void => {
    this.requestUpdate();
  };

  /** Reserve dashboard padding for this card, unless it is hidden or in edit mode */
  private _applyDashboardPadding(): void {
    if (!this.isConnected) return;

    // Disable auto padding when navbar is hidden or in edit mode
    if (this._isHidden || this.isInEditMode) {
      removeDashboardPadding(this);
    } else {
      setDashboardPadding(this, this.config, this._mediaPlayerPosition, {
        [this.isDesktop ? 'desktop' : 'mobile']: this._barSpace,
      });
    }
  }

  /** Follow the size of the bar, so the dashboard padding keeps matching it */
  private _watchBarSize(): void {
    const bar = this.shadowRoot?.querySelector('.navbar-row') ?? undefined;
    if (bar === this._observedBar) return;

    this._observedBar = bar;
    this._barObserver?.disconnect();
    if (!bar || typeof ResizeObserver === 'undefined') return;

    this._barObserver ??= new ResizeObserver(() => {
      this._barSpace = this._measureBarSpace();
      this._applyDashboardPadding();
    });
    this._barObserver.observe(bar);
  }

  /**
   * Space in px the bar takes from the screen edge it sits on: its own size
   * plus the gap to the edge, repeated on the dashboard side. 0 when the bar
   * is not rendered.
   */
  private _measureBarSpace(): number {
    const bar = this.shadowRoot?.querySelector<HTMLElement>('.navbar-row');
    if (!bar) return 0;

    // Compared as strings: with every DesktopPosition member inlined in this
    // file, `bun build --minify` (1.3.9) drops the enum that
    // `desktopPosition` still needs as an object, breaking the docs demos
    const vertical =
      this.isDesktop && ['left', 'right'].includes(this.desktopPosition);
    const size = vertical ? bar.offsetWidth : bar.offsetHeight;
    if (!size) return 0;

    let gap: number;
    if (!this.isDesktop) {
      gap = window.innerHeight - bar.getBoundingClientRect().bottom;
    } else if (this.config?.desktop?.mode === 'docked') {
      gap = 0;
    } else {
      gap = Number.parseFloat(
        getComputedStyle(bar).getPropertyValue('--inavbar-edge-inset'),
      );
    }
    return Math.round(size + Math.max(0, gap || 0) * 2);
  }

  /** Determine if navbar should be hidden */
  private _shouldHide(): boolean {
    if (this.isInEditMode) return false;

    const desktopHidden = processTemplate<boolean>(
      this._hass,
      this,
      this.config?.desktop?.hidden,
    );
    const mobileHidden = processTemplate<boolean>(
      this._hass,
      this,
      this.config?.mobile?.hidden,
    );

    return (
      !this.isInEditMode &&
      ((this.isDesktop && desktopHidden) || (!this.isDesktop && mobileHidden))
    );
  }

  /** Detect edit/preview modes */
  private _detectModes(): void {
    const homeAssistantRoot = document.querySelector('body > home-assistant');

    this._inEditDashboardMode =
      this.parentElement?.closest('hui-card-edit-mode') != null;

    this._inEditCardMode = !!homeAssistantRoot?.shadowRoot
      ?.querySelector('hui-dialog-edit-card')
      ?.shadowRoot?.querySelector('ha-dialog');

    this._inPreviewMode =
      this.parentElement?.closest('.card > .preview') != null;
  }
}

console.info(
  `%c inavbar-card%cv${version} `,
  // Card name styles
  `background-color: #555;
      padding: 6px 8px;
      padding-right: 6px;
      color: #fff;
      font-weight: 800;
      font-family: 'Segoe UI', Roboto, system-ui, sans-serif;
      text-shadow: 0 1px 0 rgba(1, 1, 1, 0.3);
      border-radius: 16px 0 0 16px;`,

  // Card version styles
  `background-color:rgb(0, 135, 197);
      padding: 6px 8px;
      padding-left: 6px;
      color: #fff;
      font-weight: 800;
      font-family: 'Segoe UI', Roboto, system-ui, sans-serif;
      text-shadow: 0 1px 0 rgba(1, 1, 1, 0.3);
      border-radius: 0 16px 16px 0;`,
);
