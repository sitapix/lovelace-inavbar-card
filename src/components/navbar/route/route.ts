import { html, nothing, type TemplateResult } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';

import { BaseRoute, Popup } from '@/components/navbar';
import type { InavbarCard } from '@/inavbar-card';
import { eventDetection } from '@/lib/event-detection';
import type { PopupItem, RouteItem } from '@/types';
import { processTemplate } from '@/utils';

export class Route extends BaseRoute {
  private _popupInstance?: Popup;

  constructor(
    _inavbarCard: InavbarCard,
    private readonly _routeData: RouteItem,
  ) {
    super(_inavbarCard, _routeData);
    this._validateRoute();
  }

  get popup(): Popup {
    return (this._popupInstance ??= new Popup(
      this._inavbarCard,
      processTemplate<PopupItem[]>(
        this._inavbarCard._hass,
        this._inavbarCard,
        this._routeData.popup,
      ) ??
        this._routeData.popup ??
        this._routeData.submenu ??
        [],
    ));
  }

  get isSelfOrChildActive(): boolean {
    // If the route is not active, check if any of its children are active (if configured to do so)
    if (
      this._inavbarCard.config?.layout?.reflect_child_state &&
      !this.selected
    ) {
      return this.popup.items.some(item => item.selected);
    }

    return this.selected;
  }

  public render(): TemplateResult | null {
    if (this.hidden) return null;

    const isActive = this.isSelfOrChildActive;

    return html`
      <div
        class=${classMap({
          active: isActive,
          route: true,
        })}
        style=${styleMap({
          '--inavbar-primary-color': this.selected_color ?? null,
        })}
        ${eventDetection({
          context: this._inavbarCard,
          doubleTap: this.double_tap_action,
          hold: this.hold_action,
          route: this,
          tap: this.tap_action ?? {
            action: 'navigate',
            navigation_path: this.url ?? '',
          },
        })}>
        <div class="route-content">
          <div
            class=${classMap({
              active: isActive,
              button: true,
            })}
            style=${styleMap({
              '--inavbar-primary-color': this.selected_color ?? null,
            })}>
            ${this.icon.render()}
            ${this.badge.render()}
          </div>
          ${
            this.label
              ? html`<div
                class=${classMap({
                  active: isActive,
                  label: true,
                })}>
                ${this.label}
              </div>`
              : html``
          }
        </div>
      </div>
    `;
  }

  /**
   * Inert copy of the route in its selected look. The card stacks these over
   * the routes and clips them to the selection lens, so a route is tinted
   * exactly where the lens covers it.
   */
  public renderTint(): TemplateResult | null {
    if (this.hidden) return null;

    const label = this.label;
    return html`
      <div
        class="tint-route"
        style=${styleMap({
          '--inavbar-primary-color': this.selected_color ?? null,
        })}>
        <div class="route-content">
          <div class="button active">
            ${this.icon.render(true)} ${this.badge.render()}
          </div>
          ${label ? html`<div class="label active">${label}</div>` : nothing}
        </div>
      </div>
    `;
  }

  /** Side of the bar the route is detached to, or null if it is a tab */
  get detached(): 'start' | 'end' | null {
    const placement = this._routeData.detached;
    if (placement === 'start') return 'start';
    return placement === true || placement === 'end' ? 'end' : null;
  }

  /**
   * Round glass button shown next to the bar. It is not a tab: it has no
   * label and the selection lens never travels to it.
   */
  public renderDetached(): TemplateResult | null {
    if (this.hidden) return null;

    return html`
      <div
        class=${classMap({
          active: this.isSelfOrChildActive,
          'detached-route': true,
        })}
        role="button"
        aria-label=${this.data.label != null ? String(this.label ?? '') : nothing}
        style=${styleMap({
          '--inavbar-primary-color': this.selected_color ?? null,
        })}
        ${eventDetection({
          context: this._inavbarCard,
          doubleTap: this.double_tap_action,
          hold: this.hold_action,
          route: this,
          tap: this.tap_action ?? {
            action: 'navigate',
            navigation_path: this.url ?? '',
          },
        })}>
        <div class="button">${this.icon.render()} ${this.badge.render()}</div>
      </div>
    `;
  }

  private _validateRoute(): void {
    if (!(this.data.icon || this.data.image)) {
      throw new Error(
        'Each route must have either an "icon" or "image" property configured',
      );
    }

    if (
      !(
        this._routeData.popup ||
        this.tap_action ||
        this.hold_action ||
        this.url ||
        this.double_tap_action
      )
    ) {
      throw new Error(
        'Each route must have at least one actionable property (url, popup, tap_action, hold_action, double_tap_action)',
      );
    }

    if (this.tap_action && !this.tap_action.action) {
      throw new Error('"tap_action" must have an "action" property');
    }
    if (this.hold_action && !this.hold_action.action) {
      throw new Error('"hold_action" must have an "action" property');
    }
    if (this.double_tap_action && !this.double_tap_action.action) {
      throw new Error('"double_tap_action" must have an "action" property');
    }
  }
}
