import { type CSSResult, css } from 'lit';

import { DRAGGABLE_ITEM_STYLES, EDITOR_STYLES } from '@/styles/editor';

const HOST_STYLES = css`
  :host {
    /* Sizes */
    --inavbar-border-radius: 999px;
    /* Measured on the system tab bar: 62px tall, routes 12px from its ends */
    --inavbar-bar-padding: 4px;
    --inavbar-bar-end-padding: 12px;
    --inavbar-route-height: 54px;
    --inavbar-route-width: 76px;
    --inavbar-badge-icon-size: 12px;
    --inavbar-badge-size: 18px;
    --inavbar-route-icon-size: 27px;
    --inavbar-route-image-size: 28px;
    --inavbar-label-font-size: 10px;
    --inavbar-mobile-inset: 21px;
    --inavbar-detached-gap: 8px;
    /* Buttons next to the bar: smaller than it, to leave the width to the tabs */
    --inavbar-detached-size: 48px;
    --inavbar-detached-icon-size: 22px;
    --inavbar-mobile-max-width: 480px;

    /* Typography: San Francisco on Apple devices, the theme font elsewhere */
    --inavbar-font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text",
      var(--ha-font-family-body, Roboto), system-ui, sans-serif;

    /* Colors */
    --inavbar-background-color: var(--card-background-color, #fff);
    --inavbar-primary-color: var(--primary-color);
    --inavbar-text-color: var(--primary-text-color);
    --inavbar-badge-color: #ff3b30;

    /* Liquid Glass material */
    --inavbar-glass-blur: 4px;
    --inavbar-glass-saturation: 180%;
    --inavbar-glass-opacity: 46%;
    --inavbar-glass-tint: color-mix(
      in srgb,
      var(--inavbar-background-color) var(--inavbar-glass-opacity),
      transparent
    );
    --inavbar-glass-filter: blur(var(--inavbar-glass-blur))
      saturate(var(--inavbar-glass-saturation));
    /* Specular rim: bright where the light hits, faint on the sides */
    --inavbar-glass-rim-strong: rgba(255, 255, 255, 0.95);
    --inavbar-glass-rim-soft: rgba(255, 255, 255, 0.18);
    --inavbar-glass-inner-glow: rgba(255, 255, 255, 0.22);
    --inavbar-glass-edge: rgba(0, 0, 0, 0.05);
    --inavbar-glass-specular-opacity: 0.95;

    /* Selection lens: a flat capsule at rest, clear glass while lifted */
    --inavbar-lens-color: color-mix(
      in srgb,
      var(--inavbar-text-color) 10%,
      transparent
    );
    /* Darkening of what is under the resting lens: none in light mode */
    --inavbar-lens-dim: 1;
    --inavbar-lens-contrast: 1;
    /* Lifted, it is a swelling of the bar itself: the same glass, catching
       slightly more light */
    --inavbar-lens-lifted-color: rgba(255, 255, 255, 0.16);
    --inavbar-lens-lifted-shadow: 0 6px 22px rgba(0, 0, 0, 0.16);

    /* Box shadow configuration */
    --inavbar-box-shadow: 0 10px 36px rgba(0, 0, 0, 0.13),
      0 2px 6px rgba(0, 0, 0, 0.06);
    --inavbar-box-shadow-desktop: var(--inavbar-box-shadow);
    --inavbar-box-shadow-mobile-floating: var(--inavbar-box-shadow);

    /* Controls the left margin of the navbar when in desktop mode (the width of HA sidebar) */
    --inavbar-left-margin: var(--ha-sidebar-width, var(--mdc-drawer-width, 0px));

    /* Horizontal center of the dashboard view, after the sidebar and auto padding */
    --inavbar-view-center: calc(
      50% +
        (
          var(--inavbar-left-margin, 0px) +
            var(--inavbar-view-padding-left, 0px) -
            var(--inavbar-view-padding-right, 0px)
        ) / 2
    );

    /* Controls the edge inset of the navbar when in desktop mode (the width of HA sidebar) */
    --inavbar-edge-inset: 16px;

    /* Z index configuration */
    --inavbar-z-index: 3;
    --inavbar-media-player-z-index: 4;
    --inavbar-popup-backdrop-z-index: 900;
    --inavbar-popup-z-index: 901;
  }

  /* Dark themes: darker glass, dimmer highlights, deeper shadows */
  :host([dark]) {
    --inavbar-text-color: #f9f9f9;
    /* Neutral grey that lifts dark content and dims bright content */
    --inavbar-glass-tint: rgba(78, 78, 80, 0.4);
    --inavbar-glass-saturation: 220%;
    --inavbar-glass-rim-strong: rgba(255, 255, 255, 0.2);
    --inavbar-glass-rim-soft: rgba(255, 255, 255, 0.04);
    --inavbar-glass-inner-glow: transparent;
    --inavbar-glass-edge: transparent;
    --inavbar-glass-specular-opacity: 1;
    /* The selected capsule darkens the bar under it instead of covering it,
       as measured on the system tab bar: 86% of it, less 7% of white */
    --inavbar-lens-color: transparent;
    --inavbar-lens-dim: 0.754;
    --inavbar-lens-contrast: 1.14;
    --inavbar-lens-lifted-color: rgba(255, 255, 255, 0.02);
    --inavbar-lens-lifted-shadow: 0 6px 22px rgba(0, 0, 0, 0.4);
    --inavbar-box-shadow: 0 10px 36px rgba(0, 0, 0, 0.4),
      0 2px 6px rgba(0, 0, 0, 0.2);
  }

  /*
   * Real refraction: the compositor bends the backdrop through ray traced
   * displacement maps, so the glass is kept clearer to let it show
   */
  :host([refraction]) {
    --inavbar-glass-opacity: 42%;
    --inavbar-lens-refraction: url(#navbar-glass-lens);
  }

  /* Only the bar: the other glass surfaces keep their blur */
  :host([refraction]) .glass {
    -webkit-backdrop-filter: url(#navbar-glass-bar);
    backdrop-filter: url(#navbar-glass-bar);
  }

  .glass-filters {
    position: absolute;
    pointer-events: none;
  }

  /* Without backdrop blur the glass has to carry the contrast on its own */
  @supports not (
    (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))
  ) {
    :host {
      --inavbar-glass-opacity: 94%;
    }
  }

  @media (prefers-reduced-transparency: reduce) {
    :host {
      --inavbar-glass-opacity: 96%;
      --inavbar-glass-filter: none;
    }

    :host([dark]) {
      --inavbar-lens-color: rgba(0, 0, 0, 0.68);
      --inavbar-lens-dim: 1;
      --inavbar-lens-contrast: 1;
    }
  }
`;

/**
 * Shared Liquid Glass surface: tinted, blurred backdrop with a specular rim.
 * Used by the bar, the media player and the popup buttons.
 */
const GLASS_STYLES = css`
  .glass,
  .media-player,
  .detached-route,
  .popup-item .button {
    background: var(--inavbar-glass-tint);
    -webkit-backdrop-filter: var(--inavbar-glass-filter);
    backdrop-filter: var(--inavbar-glass-filter);
    border: none;
    box-shadow:
      var(--inavbar-box-shadow),
      inset 0 0 0 0.5px var(--inavbar-glass-edge),
      inset 0 0 14px 0 var(--inavbar-glass-inner-glow);
  }

  /* Specular rim, drawn as a gradient ring */
  .glass::after,
  .media-player::after,
  .detached-route::after,
  .popup-item .button::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    pointer-events: none;
    /* Lit from above: the top edge catches the light, the sides fade out */
    background: linear-gradient(
      180deg,
      var(--inavbar-glass-rim-strong) 0%,
      var(--inavbar-glass-rim-soft) 30%,
      transparent 62%,
      var(--inavbar-glass-rim-soft) 100%
    );
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask:
      linear-gradient(#000 0 0) content-box exclude,
      linear-gradient(#000 0 0);
  }
`;

const NAVBAR_CONTAINER_STYLES = css`
  .navbar {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    position: fixed;
    gap: 10px;
    left: 0;
    right: 0;
    bottom: 0;
    top: unset;
    z-index: var(--inavbar-z-index);
    font-family: var(--inavbar-font-family);
    /* Only the bar itself takes input, the dashboard stays reachable around it */
    pointer-events: none;
  }

  .navbar > * {
    pointer-events: auto;
  }

  .inavbar-card {
    position: relative;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    flex: 1 1 auto;
    min-width: 0;
    margin: 0;
    padding: 0;
    overflow: visible;
    background: none;
    border: none;
    border-radius: var(--inavbar-border-radius);
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    color: var(--inavbar-text-color);
  }

  /* The bar, and the detached routes next to it */
  .navbar-row {
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: var(--inavbar-detached-gap);
    width: 100%;
    margin: 0 auto;
    pointer-events: none;
  }

  .navbar-row > * {
    pointer-events: auto;
  }

  /* Round glass button for a route that is not a tab */
  .detached-route {
    box-sizing: border-box;
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--inavbar-detached-size);
    height: var(--inavbar-detached-size);
    --inavbar-route-icon-size: var(--inavbar-detached-icon-size);
    --inavbar-route-image-size: var(--inavbar-detached-icon-size);
    border-radius: 999px;
    cursor: pointer;
    color: var(--inavbar-text-color);
    --icon-primary-color: var(--inavbar-text-color);
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
    transition:
      transform 0.45s cubic-bezier(0.3, 1.5, 0.5, 1),
      filter 0.2s ease;
  }

  .detached-route.active {
    color: var(--inavbar-primary-color);
    --icon-primary-color: var(--inavbar-primary-color);
  }

  .detached-route:active {
    transform: scale(1.1);
    filter: brightness(1.25);
  }

  @media (hover: hover) {
    .detached-route:hover {
      filter: brightness(1.15);
    }
  }

  /* Bar material, kept apart from the routes so the lens can sit in between */
  .glass {
    position: absolute;
    inset: 0;
    /* Not inherited: slotted children inherit from the slot, not from ha-card */
    border-radius: var(--inavbar-border-radius);
    pointer-events: none;
  }

  /* Edit mode styles */
  .navbar.edit-mode {
    position: relative !important;
    flex-direction: column !important;
    left: unset !important;
    right: unset !important;
    bottom: unset !important;
    width: auto !important;
    top: unset !important;
    transform: none !important;
    padding: 0 !important;
  }

  .navbar.edit-mode .navbar-row {
    width: 100% !important;
    flex-direction: row !important;
    margin: 0 auto !important;
  }

  .navbar.edit-mode :is(.routes, .tint) {
    flex-direction: row !important;
  }

  /* Mobile floating style: a capsule inset from the edges of the screen */
  .navbar.mobile.floating {
    padding: 0 var(--inavbar-mobile-inset);
  }

  /* Wider than the usual limit when there are more routes than fit in it */
  .navbar.mobile.floating .navbar-row {
    max-width: max(
      var(--inavbar-mobile-max-width),
      calc(
        var(--inavbar-tab-count, 0) * var(--inavbar-route-width) +
          var(--inavbar-bar-end-padding) * 2 +
          var(--inavbar-detached-count, 0) *
          (var(--inavbar-detached-size) + var(--inavbar-detached-gap))
      )
    );
    margin-bottom: var(--inavbar-mobile-inset);
  }

  /* Mobile docked style: full width glass attached to the bottom edge */
  .inavbar-card.mobile:not(.floating) {
    --inavbar-border-radius: 0px;
  }

  /* On a wide screen its routes stay together instead of spreading out */
  .inavbar-card.mobile:not(.floating) :is(.routes, .tint) {
    justify-content: center;
  }

  .inavbar-card.mobile:not(.floating) :is(.route, .tint-route) {
    max-width: calc(var(--inavbar-route-width) + 24px);
  }

  /* Routes too narrow for their labels show their icons only */
  .inavbar-card[compact] .label {
    display: none;
  }

  /* Safe area: padding for "docked", margin for "floating" */
  .navbar.mobile.safe-area:not(.floating) :is(.routes, .tint) {
    padding-bottom: calc(
      var(--inavbar-bar-padding) + var(--safe-area-inset-bottom, 0px)
    );
  }

  /* Desktop mode styles */
  .navbar.desktop {
    width: auto;
    justify-content: space-evenly;
  }

  .navbar.desktop .navbar-row {
    width: auto;
  }

  .navbar.desktop:is(.left, .right) .navbar-row {
    flex-direction: column;
  }

  .navbar.desktop.docked:is(.bottom, .top) .navbar-row {
    width: 100%;
  }

  .navbar.desktop.docked:is(.left, .right) .navbar-row {
    height: 100%;
  }

  .inavbar-card.desktop {
    width: auto;
  }

  .navbar.desktop.bottom {
    flex-direction: column;
    top: unset;
    right: unset;
    bottom: var(--inavbar-edge-inset);
    left: var(--inavbar-view-center);
    transform: translate(-50%, 0);
  }

  .navbar.desktop.top {
    flex-direction: column;
    bottom: unset;
    right: unset;
    top: var(--inavbar-edge-inset);
    left: var(--inavbar-view-center);
    transform: translate(-50%, 0);
  }

  .navbar.desktop.left {
    flex-direction: row-reverse;
    left: calc(var(--inavbar-left-margin, 0px) + var(--inavbar-edge-inset));
    right: unset;
    bottom: unset;
    top: 50%;
    transform: translate(0, -50%);
  }

  .navbar.desktop.right {
    flex-direction: row;
    right: var(--inavbar-edge-inset);
    left: unset;
    bottom: unset;
    top: 50%;
    transform: translate(0, -50%);
  }

  .inavbar-card.desktop:is(.left, .right) :is(.routes, .tint) {
    flex-direction: column;
  }

  /* Vertical bars: corners concentric with the lens instead of a full capsule */
  .inavbar-card.desktop:is(.left, .right) {
    --inavbar-border-radius: calc(
      var(--inavbar-route-height) / 2 + var(--inavbar-bar-padding)
    );
  }

  /* Desktop docked mode styles */
  .inavbar-card.desktop.docked {
    --inavbar-border-radius: 0px;
  }

  .inavbar-card.desktop.docked :is(.routes, .tint) {
    justify-content: center;
  }

  .navbar.desktop.docked.bottom {
    bottom: 0px;
    left: var(--inavbar-left-margin, 0px);
    right: 0px;
    width: auto;
    transform: none;
  }

  .inavbar-card.desktop.docked:is(.bottom, .top) {
    width: 100%;
  }

  .navbar.desktop.docked.top {
    top: 0px;
    left: var(--inavbar-left-margin, 0px);
    right: 0px;
    width: auto;
    transform: none;
  }

  .navbar.desktop.docked.left {
    left: var(--inavbar-left-margin, 0px);
    top: 0px;
    bottom: 0px;
    height: 100%;
    width: auto;
    transform: none;
  }

  .inavbar-card.desktop.docked:is(.left, .right) {
    height: 100%;
  }

  .navbar.desktop.docked.right {
    right: 0px;
    top: 0px;
    bottom: 0px;
    height: 100%;
    width: auto;
    transform: none;
  }
`;

const MEDIA_PLAYER_STYLES = css`
  .media-player.error {
    padding: 0px !important;
  }

  .media-player.error ha-alert {
    width: 100%;
  }

  /* Glass capsule above the bar, like a tab bar accessory */
  .media-player {
    cursor: pointer;
    box-sizing: border-box;
    width: 100%;
    max-width: var(--inavbar-mobile-max-width);
    margin: 0 auto;
    overflow: hidden;
    position: relative;
    border-radius: min(var(--inavbar-border-radius), 30px);
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 8px 10px;
    gap: 8px;
    color: var(--inavbar-text-color);
    font-family: var(--inavbar-font-family);
  }

  :is(.media-player, .media-player-carousel).mobile {
    border: none;
    align-self: center;
  }

  .media-player.desktop {
    width: 100%;
    max-width: 400px;
  }

  /* Center media player when inside navbar (wider than max-width) */
  :is(.media-player, .media-player-carousel).desktop:not(.position-absolute) {
    align-self: center;
  }

  :is(.media-player, .media-player-carousel).desktop.position-absolute {
    position: fixed;
    width: 400px;
    z-index: var(--inavbar-media-player-z-index);
  }

  :is(.media-player, .media-player-carousel).desktop.position-absolute.top-left {
    left: var(--inavbar-edge-inset);
    top: calc(var(--header-height) + var(--inavbar-edge-inset));
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.top-center {
    left: var(--inavbar-view-center);
    top: calc(var(--header-height) + var(--inavbar-edge-inset));
    transform: translateX(-50%);
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.top-right {
    right: var(--inavbar-edge-inset);
    top: calc(var(--header-height) + var(--inavbar-edge-inset));
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.bottom-left {
    left: calc(var(--inavbar-left-margin, 0px) + var(--inavbar-edge-inset));
    bottom: var(--inavbar-edge-inset);
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.bottom-center {
    left: var(--inavbar-view-center);
    bottom: var(--inavbar-edge-inset);
    transform: translateX(-50%);
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.bottom-right {
    right: var(--inavbar-edge-inset);
    bottom: var(--inavbar-edge-inset);
  }

  .media-player .media-player-bg {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    filter: blur(20px);
    opacity: 0.3;
    z-index: 0;
  }

  .media-player > :not(.media-player-bg, .media-player-progress-bar) {
    position: relative;
  }

  .media-player .media-player-image {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    object-fit: cover;
    margin-left: 4px;
  }

  .media-player .media-player-icon-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color-mix(
      in srgb,
      var(--inavbar-text-color) 12%,
      transparent
    );
  }

  .media-player .media-player-info {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .media-player .media-player-title {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }

  .media-player .media-player-artist {
    font-size: 12px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .media-player .media-player-button {
  }

  .media-player .media-player-button.media-player-button-play-pause {
  }

  /* Thin track inset from the rounded ends of the capsule */
  .media-player .media-player-progress-bar {
    position: absolute;
    bottom: 3px;
    left: 26px;
    right: 26px;
    height: 2px;
    border-radius: 1px;
    overflow: hidden;
    background: color-mix(in srgb, var(--inavbar-text-color) 10%, transparent);
  }

  .media-player .media-player-progress-bar-fill {
    background-color: var(--inavbar-primary-color);
    height: 100%;
    transform: scaleX(var(--progress));
    transform-origin: left;
  }

  .media-player .media-player-progress-bar-fill.playing {
    animation: navbar-media-player-progress linear forwards;
  }

  @keyframes navbar-media-player-progress {
    to {
      transform: scaleX(1);
    }
  }

  /* Media player carousel */

  .media-player-carousel {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: var(--inavbar-mobile-max-width);
    margin: 0 auto;
    border: none;
  }

  .media-player-carousel.desktop {
    width: 100%;
    max-width: 400px;
  }

  .media-player-viewport {
    width: 100%;
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    border-radius: min(var(--inavbar-border-radius), 30px);
  }

  .media-player-track {
    display: flex;
    gap: 12px;
    will-change: transform;
  }

  .media-player-carousel .media-player {
    flex: 0 0 100%;
    min-width: 0;
    width: 100%;
    border: none;
  }

  .media-player-dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    padding-top: 6px;
  }

  .media-player-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--disabled-color);
    transition: background 0.2s, transform 0.2s;
  }

  .media-player-dot.active {
    background: var(--inavbar-primary-color);
    transform: scale(1.1);
  }
`;

const ROUTE_STYLES = css`
  /* The routes and their tinted copy share one layout, so they overlap exactly */
  :is(.routes, .tint) {
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    padding: var(--inavbar-bar-padding) var(--inavbar-bar-end-padding);
  }

  /* Vertical bars: the lens does not reach past its route, so the ends are
     padded like the sides and the lens stays concentric with the corners */
  .inavbar-card.desktop:is(.left, .right) :is(.routes, .tint) {
    padding: var(--inavbar-bar-padding);
  }

  .routes {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    border-radius: var(--inavbar-border-radius);
    /* Dragging across the bar moves the lens instead of scrolling the page */
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
  }

  /* Selected look of every route, only visible through the lens */
  .tint {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    clip-path: inset(50%);
  }

  /*
   * Rim light drawn from the shape of the glass: bright where the rim faces
   * the light, fading along the edge. Replaces the gradient ring.
   */
  .glass.specular::after,
  .detached-route.specular::after,
  .lens.specular::after {
    padding: 0;
    -webkit-mask: none;
    mask: none;
    background: var(--inavbar-glass-specular) center / 100% 100% no-repeat;
    opacity: var(--inavbar-glass-specular-opacity);
  }

  .lens.specular::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    /* As bright as the lens is glass: it fades in and out with it, it is
       not switched on and off */
    opacity: calc(
      var(--inavbar-glass-specular-opacity) * var(--inavbar-lens-lift)
    );
  }

  /* Routes are cut away under the lens, where their tinted copy is drawn */
  .route-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1px;
    align-self: stretch;
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
  }

  /* Selection lens */
  .lens {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
    /* The outline is set as a clip path, and the corners along with it */
    border-radius: 30%;
    pointer-events: none;
    /* 0 at rest, 1 when it is lifted glass: set as the lens moves, so it
       turns from one into the other gradually */
    --inavbar-lens-lift: 0;
    --inavbar-lens-rest: calc(1 - var(--inavbar-lens-lift));
    --inavbar-lens-rest-filter: brightness(
        calc(1 - (1 - var(--inavbar-lens-dim)) * var(--inavbar-lens-rest))
      )
      contrast(
        calc(1 + (var(--inavbar-lens-contrast) - 1) * var(--inavbar-lens-rest))
      );
    background:
      linear-gradient(
        color-mix(
          in srgb,
          var(--inavbar-lens-color) calc(var(--inavbar-lens-rest) * 100%),
          transparent
        )
        0 0
      ),
      linear-gradient(
        color-mix(
          in srgb,
          var(--inavbar-lens-lifted-color) calc(var(--inavbar-lens-lift) * 100%),
          transparent
        )
        0 0
      );
    /* Blurs and saturates like the bar as it turns to glass. One list of
       filters for both states, so nothing is swapped on the way */
    --inavbar-lens-glass-filter: blur(
        calc(var(--inavbar-glass-blur) * var(--inavbar-lens-lift))
      )
      saturate(
        calc(
          100% + (var(--inavbar-glass-saturation) - 100%) *
            var(--inavbar-lens-lift)
        )
      );
    -webkit-backdrop-filter: var(--inavbar-lens-glass-filter)
      var(--inavbar-lens-rest-filter);
    backdrop-filter: var(--inavbar-lens-glass-filter)
      var(--inavbar-lens-rest-filter);
    will-change: transform, width, height;
    transition: opacity 0.2s ease;
  }

  .lens.hidden {
    opacity: 0;
  }

  /* Rim and inner glow of the glass, fading in and out with it. Where the
     rim light can be drawn, it replaces the rim made of shadows */
  .lens::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: var(--inavbar-lens-lift);
    box-shadow:
      inset 0 0 0 0.5px var(--inavbar-glass-rim-soft),
      inset 1.5px 1.5px 1px -1px var(--inavbar-glass-rim-strong),
      inset -1.5px -1.5px 1px -1px var(--inavbar-glass-rim-strong),
      inset 0 0 16px 0 var(--inavbar-glass-inner-glow);
  }

  .lens.specular::before {
    box-shadow: inset 0 0 14px 0 var(--inavbar-glass-inner-glow);
  }

  /* Real refraction, where the browser can bend the backdrop */
  :host([refraction]) .lens.lifted {
    backdrop-filter: var(--inavbar-lens-refraction)
      var(--inavbar-lens-rest-filter);
  }

  :is(.route, .tint-route) {
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1px;
    flex: 1 1 0;
    min-width: 0;
    height: var(--inavbar-route-height);
    border-radius: 999px;
    text-decoration: none;
    color: var(--inavbar-text-color);
    --icon-primary-color: var(--inavbar-text-color);
  }

  .route {
    z-index: 1;
    cursor: pointer;
  }

  .tint-route {
    color: var(--inavbar-primary-color);
    --icon-primary-color: var(--inavbar-primary-color);
  }

  /* Pointer hover: the route swells slightly. No highlight is drawn behind
     it, which would crowd the selected capsule next to it */
  @media (hover: hover) {
    .route:not(.active) .route-content > * {
      transition: transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1);
    }

    .route:not(.active)[hovered] .route-content > * {
      transform: scale(1.08);
    }

    /* The lens takes over while the bar is pressed */
    .inavbar-card[pressed] .route[hovered] .route-content > * {
      transform: none;
    }
  }

  /* Icon box */
  .button {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: var(--inavbar-route-icon-size);
    height: var(--inavbar-route-icon-size);
  }

  /* Icon and Image styling */
  .icon {
    display: flex;
    --mdc-icon-size: var(--inavbar-route-icon-size);
  }

  .image {
    width: var(--inavbar-route-image-size);
    height: var(--inavbar-route-image-size);
    object-fit: contain;
  }

  .image.active {
  }

  /* Label styling */
  .label {
    box-sizing: border-box;
    max-width: 100%;
    padding: 0 2px;
    text-align: center;
    font-size: var(--inavbar-label-font-size);
    line-height: 12px;
    font-weight: 500;
    letter-spacing: -0.05px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Badge styling */
  .badge {
    position: absolute;
    top: -2px;
    left: calc(100% - 8px);
    border-radius: 999px;
    width: 10px;
    height: 10px;
    box-sizing: border-box;
  }
  .badge.with-counter {
    display: flex;
    justify-content: center;
    align-items: center;
    top: -5px;
    left: calc(100% - 10px);
    height: var(--inavbar-badge-size);
    width: auto !important;
    min-width: var(--inavbar-badge-size);
    padding: 0px 5px;
    font-weight: 600;
    font-size: 12px;
    line-height: 12px;
    font-variant-numeric: tabular-nums;
  }
  .badge.with-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    top: -5px;
    left: calc(100% - 10px);
    width: var(--inavbar-badge-size);
    height: var(--inavbar-badge-size);
    line-height: 0;
  }
  .badge-icon {
    --icon-primary-color: currentColor;
    --mdc-icon-size: var(--inavbar-badge-icon-size);
  }

  /* Desktop mode styles: routes keep a fixed size */
  .desktop :is(.route, .tint-route) {
    flex: none;
    min-width: var(--inavbar-route-width);
    padding: 0 12px;
  }
`;

const POPUP_STYLES = css`
  /****************************************/
  /* Backdrop */
  /****************************************/
  .navbar-popup-backdrop {
    position: fixed;
    background: rgba(0, 0, 0, 0.18);
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    opacity: 0;
    z-index: var(--inavbar-popup-backdrop-z-index);
    transition: opacity 0.25s ease;
  }

  .navbar-popup-backdrop.visible {
    opacity: 1;
  }

  /****************************************/
  /* Main popup container */
  /****************************************/
  .navbar-popup {
    pointer-events: none;
    position: fixed;
    opacity: 0;
    padding: 6px;
    gap: 10px;
    z-index: var(--inavbar-popup-z-index);
    font-family: var(--inavbar-font-family);

    display: flex;
    justify-content: center;

    transition: all 0.2s ease;
    transform-origin: bottom left;
  }

  .navbar-popup.open-up {
    flex-direction: column-reverse;
    margin-bottom: 32px;
    transform: translate(0, -100%);
  }

  .navbar-popup.open-bottom {
    flex-direction: column;
    margin-top: 32px;
  }

  .navbar-popup.open-right {
    flex-direction: row;
    margin-left: 32px;
  }

  .navbar-popup.open-right.popuplabelbackground {
    gap: 24px;
  }

  .navbar-popup.open-left {
    flex-direction: row-reverse;
    margin-right: 32px;
  }

  .navbar-popup.open-left.popuplabelbackground {
    gap: 24px;
  }

  .navbar-popup.label-right {
    align-items: flex-start;
  }

  .navbar-popup.label-left {
    align-items: flex-end;
  }

  .navbar-popup.visible {
    opacity: 1;
  }

  .navbar-popup.popuplabelbackground {
    padding-left: 0px;
  }

  /****************************************/
  /* Popup item styles */
  /****************************************/

  .popup-item {
    pointer-events: auto;
    cursor: pointer;
    color: var(--inavbar-text-color);
    --icon-primary-color: var(--inavbar-text-color);
    display: flex;
    flex-direction: row-reverse;
    width: fit-content;
    height: fit-content;
    gap: 8px;
    align-items: center;
    -webkit-tap-highlight-color: transparent;

    opacity: 0;
    transform: translateY(10px) scale(0.9);
    transition:
      opacity 0.25s ease,
      transform 0.45s cubic-bezier(0.3, 1.4, 0.5, 1);
  }

  .navbar-popup.visible .popup-item {
    opacity: 1;
    transform: translateY(0) scale(1);
    transition-delay: calc(var(--index) * var(--popup-item-stagger-step, 0.05s));
  }

  .popup-item.label-bottom {
    flex-direction: column;
    max-width: 80px;
  }

  .popup-item.label-left {
    flex-direction: row-reverse;
  }

  .popup-item.label-right {
    flex-direction: row;
  }

  .popup-item .label {
    font-size: 13px;
    line-height: 16px;
    font-weight: 500;
  }

  .popup-item.label-left .label {
    text-align: end;
  }

  .popup-item.label-right .label {
    text-align: start;
  }

  /* Glass buttons */
  .popup-item .button {
    box-sizing: border-box;
    width: 50px;
    height: 50px;
    border-radius: 999px;
    --inavbar-route-icon-size: 24px;
    transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
  }

  .popup-item:active .button {
    transform: scale(1.08);
  }

  .popup-item .button.popuplabelbackground {
    width: 100%;
    max-width: unset;
    padding-left: 14px;
    padding-right: 16px;
    flex-direction: row;
    gap: 6px;
  }

  .popup-item.active {
    color: var(--inavbar-primary-color);
    --icon-primary-color: var(--inavbar-primary-color);
  }

  .popup-item.popuplabelbackground {
    max-width: unset;
  }
`;

export const COMPONENTS_STYLES = css`
  .navbar-icon-button {
    position: relative;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: none;
    background: transparent;
    color: var(--inavbar-text-color, var(--primary-text-color));
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color 0.2s ease,
      transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
  }

  .navbar-icon-button:active {
    transform: scale(0.88);
    background-color: color-mix(in srgb, currentColor 12%, transparent);
  }

  @media (hover: hover) {
    .navbar-icon-button:hover {
      background-color: color-mix(in srgb, currentColor 8%, transparent);
    }
  }
`;

/**
 * Custom function to apply default styles instead of using lit's static
 * styles(), so that we can prioritize user custom styles over the default
 * ones defined in this card
 */
export const getDefaultStyles = (): CSSResult => {
  // Mobile-first css styling
  return css`
    ${HOST_STYLES}
    ${GLASS_STYLES}
    ${NAVBAR_CONTAINER_STYLES}
    ${MEDIA_PLAYER_STYLES}
    ${ROUTE_STYLES}
    ${POPUP_STYLES}
    ${COMPONENTS_STYLES}
  `;
};

export const getEditorStyles = (): CSSResult => {
  return css`
    ${EDITOR_STYLES}
    ${DRAGGABLE_ITEM_STYLES}
  `;
};
