---
title: Styles
---

iNavbar Card is drawn as a Liquid Glass tab bar: a translucent capsule with a specular rim, and a selection lens that sits behind the selected route. Touching the bar lifts the lens, dragging moves it across the routes, and releasing it selects the route underneath.

Custom CSS styles can be applied to iNavbar Card to personalize its appearance and adapt it to your dashboard's design. Simply provide a CSS string targeting the relevant classes, or override the [CSS variables](#css-variables) that describe the glass.

```yaml
type: custom:inavbar-card
# ...
styles: |
  .navbar {
    --inavbar-glass-opacity: 30%;
    --inavbar-glass-blur: 24px;
    --inavbar-primary-color: #ff9500;
  }
```

## Refraction

Where the browser allows it, the glass genuinely refracts the dashboard behind it. Every point of the rim is ray traced with Snell's law through a convex squircle bezel (glass at a refractive index of 1.5), which gives a displacement map the browser applies to the live content under the bar, with a slight chromatic dispersion. The lifted selection lens refracts the bar and the dashboard the same way.

```yaml
type: custom:inavbar-card
# ...
glass:
  refraction: auto
```

| Name         | Type                    | Default | Description                                                                 |
| ------------ | ----------------------- | ------- | --------------------------------------------------------------------------- |
| `refraction` | `auto` \| `on` \| `off` | `auto`  | `auto` enables refraction in Chromium based browsers, `on` forces it, `off` keeps the blurred glass |

!!! note "Browser support"

    Refraction needs SVG filters applied to a backdrop (`backdrop-filter: url()`), which only Chromium implements: Chrome, Edge, and the Home Assistant app on Android. Safari and the Home Assistant app on iOS do not support it yet ([WebKit bug 245510](https://bugs.webkit.org/show_bug.cgi?id=245510)), and Firefox does not either. There the bar keeps its blurred glass, with the same lens and gestures. Once your browser supports it, `refraction: on` turns it on.

## Anatomy

<!-- Diagrams share one scale (90% of their natural size): each width is also a
     share of the widest (691px), so they shrink together on narrow screens -->
<div class="nc-anatomy" markdown>

![Parts of iNavbar Card and their CSS classes](../../img/configuration/inavbar-card_anatomy.png#only-light){ style="width: min(454px, 65.7%)" }
![Parts of iNavbar Card and their CSS classes](../../img/configuration/inavbar-card_anatomy_dark.png#only-dark){ style="width: min(454px, 65.7%)" }

![Parts of the popup and their CSS classes](../../img/configuration/inavbar-card_anatomy-popup.png#only-light){ style="width: min(679px, 98.3%)" }
![Parts of the popup and their CSS classes](../../img/configuration/inavbar-card_anatomy-popup_dark.png#only-dark){ style="width: min(679px, 98.3%)" }

![Parts of the media player and their CSS classes](../../img/configuration/inavbar-card_anatomy-media-player.png#only-light){ style="width: min(691px, 100.0%)" }
![Parts of the media player and their CSS classes](../../img/configuration/inavbar-card_anatomy-media-player_dark.png#only-dark){ style="width: min(691px, 100.0%)" }

</div>

!!! tip

    You can check out some examples [**here**](../examples.md) for inspiration.

## Classes

Selectors to copy into `styles`, from the general ones to the specific cases.

### Navbar

| Selector                       | Matches                                                                     |
| ------------------------------ | --------------------------------------------------------------------------- |
| `.navbar`                      | Main wrapper of iNavbar Card and its widgets                                 |
| `.inavbar-card`                 | The card itself (`ha-card` component), transparent: the material is drawn by `.glass` |
| `.glass`                       | Glass surface of the bar (tint, backdrop blur, rim and shadow)              |
| `.routes`                      | Container of the routes, where touches and drags are tracked                |
| `.lens`                        | Selection capsule behind the selected route                                 |
| `.lens.lifted`                 | The lens while it is touched or travelling between routes                   |
| `.glass-filters`               | SVG filters refracting the backdrop, when refraction is enabled             |
| `.navbar-row`                  | Row holding the bar and its detached routes                                 |
| `.detached-route`              | Round glass button of a route with `detached: true`                         |
| `.inavbar-card[pressed]`        | The card while it is being touched                                          |
| `.inavbar-card.desktop`         | The card on desktop                                                         |
| `.inavbar-card.mobile`          | The card on mobile                                                          |
| `.inavbar-card.desktop.left`    | The card placed on the left on desktop (also `.top`, `.bottom` and `.right`) |
| `.inavbar-card.desktop.docked`  | The card on desktop with `mode: docked`                                     |
| `.inavbar-card.mobile.floating` | The card on mobile with `mode: floating`                                    |
| `.navbar.mobile.safe-area`     | The wrapper on mobile with `safe_area: true`                                |

### Routes

| Selector         | Matches                                                                  |
| ---------------- | ------------------------------------------------------------------------ |
| `.route`         | Each route (or item) within the navbar                                   |
| `.button`        | Box around each icon (popup items too, `.route .button` for routes only) |
| `.icon`          | The ha-icon component used for displaying icons (popup items too)       |
| `.image`         | The img component used for displaying route images                       |
| `.label`         | Text label displayed under the icons, if labels are enabled (popup items too) |
| `.button.active` | Button of the selected route (also `.route`, `.icon`, `.image` and `.label`) |
| `.tint`          | Copy of the routes in their selected look, clipped to the lens. A route is tinted where the lens covers it |
| `.tint-route`    | Each route inside `.tint`. Style it to change how selected routes look (color, weight...) |

### Badges

| Selector              | Matches                                                             |
| --------------------- | ------------------------------------------------------------------- |
| `.badge`              | Small indicator or badge that appears over the icon (if configured) |
| `.badge.with-counter` | Badge that displays text or a number                                |
| `.badge.with-icon`    | Badge that displays an icon                                         |
| `.badge-icon`         | The `ha-icon` displayed inside an icon badge                        |
| `.badge.active`       | Badge of the selected route                                         |

### Popup

| Selector                           | Matches                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------- |
| `.navbar-popup`                    | Main container for the popup                                                  |
| `.navbar-popup-backdrop`           | Backdrop of the popup                                                         |
| `.popup-item`                      | Container of each popup item, with both the "button" and the label            |
| `.popup-item .button`              | Button for each popup item, containing just the icon                          |
| `.popup-item .label`               | Label of each popup item                                                      |
| `.popup-item.active`               | Popup item of the current page                                                |
| `.popup-item.label-left`           | Items with the label left of the button (also `.label-right` and `.label-bottom`) |
| `.popup-item.popuplabelbackground` | Items when `show_popup_label_backgrounds` is enabled                          |

### Media player

| Selector                          | Matches                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| `.media-player`                   | The media-player card                                                                      |
| `.media-player-bg`                | Background, with the image of the current media playing, blurred and with very low opacity |
| `.media-player-image`             | Image container of the current song                                                        |
| `.media-player-info`              | Container for the title and artist                                                         |
| `.media-player-title`             | Container for the title                                                                    |
| `.media-player-artist`            | Container for the artist                                                                   |
| `.media-player-button`            | All buttons in the media_player card                                                       |
| `.media-player-button-play-pause` | Play/pause button                                                                          |
| `.media-player-button-skip`       | Skip button                                                                                |
| `.media-player-progress-bar`      | Container for the progress bar of the current playing media                                |
| `.media-player-progress-bar-fill` | Filled section of the progress bar                                                         |
| `.media-player-carousel`          | Container when multiple players are configured                                             |
| `.media-player-dot`               | Each dot of the carousel (`.media-player-dot.active` for the current player)              |

## CSS variables

The `.navbar` component relies on a set of CSS variables to manage its styling. You can customize its appearance by overriding the following variables:

```yaml
styles: |
  .navbar {
    --inavbar-primary-color: red;
    --inavbar-border-radius: 24px;
  }
```

The host element has a `refraction` attribute while refraction is enabled, and a `dark` attribute with a dark theme, so both can be targeted: `:host([refraction]) { --inavbar-glass-opacity: 20%; }`.

### Colors

| Name                        | Default value                | Description                                                              |
| --------------------------- | ---------------------------- | ----------------------------------------------------------------- |
| `--inavbar-primary-color`    | var(--primary-color)         | Accent color of the route under the lens                          |
| `--inavbar-background-color` | var(--card-background-color) | Color the glass is tinted with                                    |
| `--inavbar-text-color`       | var(--primary-text-color)    | Color of the icons and labels outside the lens                    |
| `--inavbar-lens-color`       | 10% of `--inavbar-text-color` | Fill of the lens at rest                                          |
| `--inavbar-lens-lifted-color` | rgba(255, 255, 255, 0.24)   | Fill of the lens while lifted                                     |

### Glass

| Name                          | Default value          | Description                                                        |
| ----------------------------- | ---------------------- | ------------------------------------------------------------------ |
| `--inavbar-glass-opacity`      | 46% (light themes)     | How much of `--inavbar-background-color` tints the glass. Lower is clearer |
| `--inavbar-glass-blur`         | 4px                     | Blur applied to the content behind the glass                       |
| `--inavbar-glass-saturation`   | 180%                   | Saturation boost of the content behind the glass                   |
| `--inavbar-glass-tint`         | derived                | Full background of the glass, overrides opacity and background color |
| `--inavbar-glass-filter`       | derived                | Full `backdrop-filter` of the glass, overrides blur and saturation |
| `--inavbar-glass-rim-strong`   | rgba(255, 255, 255, 0.95) | Specular highlight on the top-left and bottom-right of the rim  |
| `--inavbar-glass-rim-soft`     | rgba(255, 255, 255, 0.18) | Rim color away from the highlights                              |
| `--inavbar-glass-inner-glow`   | rgba(255, 255, 255, 0.22) | Soft glow inside the edge of the glass                          |
| `--inavbar-lens-lifted-filter` | blur(1.5px) saturate(170%) brightness(1.06) | `backdrop-filter` of the lifted lens          |

The glass falls back to an almost opaque surface when the browser does not support `backdrop-filter`, or when the device asks for reduced transparency. With reduced motion enabled the lens moves without springs.

### Sizes

| Name                        | Default value                      | Description                                                             |
| --------------------------- | ---------------------------------- | ---------------------------------------------------------------- |
| `--inavbar-border-radius`    | 999px (capsule)                    | Border radius of the bar. The media player is capped at 30px     |
| `--inavbar-bar-padding`      | 4px                                | Space between the sides of the bar and the routes                |
| `--inavbar-bar-end-padding`  | 12px                               | Space between the ends of a horizontal bar and the first and last routes |
| `--inavbar-route-height`     | 54px                               | Height of each route, and of the lens                            |
| `--inavbar-route-width`      | 76px                               | Minimum width of each route on desktop                           |
| `--inavbar-route-icon-size`  | 27px                                | Size in pixels for each `.icon` element                          |
| `--inavbar-route-image-size` | 28px                               | Size in pixels for each `.image` element                         |
| `--inavbar-label-font-size`  | 10px                               | Font size of the route labels                                    |
| `--inavbar-font-family`      | San Francisco, then the theme font | Font used by the bar                                             |
| `--inavbar-mobile-inset`     | 21px                               | Distance between the floating bar and the edges of the screen on mobile |
| `--inavbar-detached-size` | 48px | Diameter of the buttons of [detached routes](routes.md) |
| `--inavbar-detached-icon-size` | 22px | Size of the icon of a detached route |
| `--inavbar-detached-gap` | 8px | Space between the bar and a detached route |
| `--inavbar-mobile-max-width` | 480px                              | Maximum width of the floating bar on mobile. A bar with more routes than fit in it grows past it, up to `--inavbar-route-width` per route |
| `--inavbar-badge-size`       | 18px                               | Size of badges that contain a count, text, or icon               |
| `--inavbar-badge-icon-size`  | 12px                               | Size of the icon displayed inside an icon badge                  |

### Shadows

| Name                                  | Default value                                                  | Description                             |
| ------------------------------------- | -------------------------------------------------------------- | --------------------------------------- |
| `--inavbar-box-shadow`                 | 0 10px 36px rgba(0, 0, 0, 0.13), 0 2px 6px rgba(0, 0, 0, 0.06) | Shadow cast by every glass surface |
| `--inavbar-lens-lifted-shadow`         | 0 6px 22px rgba(0, 0, 0, 0.16)                                 | Shadow cast by the lifted lens     |

### Position

| Name                   | Default value                                         | Description                                                     |
| ---------------------- | ----------------------------------------------------- | -------------------------------------------------------- |
| `--inavbar-left-margin` | var(--ha-sidebar-width, var(--mdc-drawer-width, 0px)) | Left margin of the navbar on desktop (the HA sidebar width) |
| `--inavbar-edge-inset`  | 16px                                                  | Distance between the navbar and the screen edge on desktop  |

### Z-index

| Name                              | Default value | Description                                                  |
| --------------------------------- | ------------- | ----------------------------------------------------- |
| `--inavbar-z-index`                | 3             | Default z-index for iNavbar Card                       |
| `--inavbar-media-player-z-index`   | 4             | z-index used for the media player widget              |
| `--inavbar-popup-backdrop-z-index` | 900           | z-index used for the `.navbar-popup-backdrop` element |
| `--inavbar-popup-z-index`          | 901           | z-index used for the `.navbar-popup` element          |
