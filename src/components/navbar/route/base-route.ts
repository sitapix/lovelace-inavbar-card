import { Badge, Icon, PopupItem } from '@/components/navbar';
import type { InavbarCard } from '@/inavbar-card';
import type { ActionableElement } from '@/lib/event-detection';
import {
  DEFAULT_NAVBAR_CONFIG,
  type LabelVisibilityConfig,
  type RouteItemBase,
} from '@/types';
import { matchesCurrentNavigationPath, processTemplate } from '@/utils';

export class BaseRoute implements ActionableElement {
  private _iconInstance?: Icon;
  private _badgeInstance?: Badge;

  constructor(
    protected _inavbarCard: InavbarCard,
    public readonly data: RouteItemBase,
  ) {}

  get url() {
    return this.data.url;
  }

  get icon() {
    return (this._iconInstance ??= new Icon(this._inavbarCard, this));
  }

  get badge() {
    return (this._badgeInstance ??= new Badge(this._inavbarCard, this));
  }

  get selected_color(): string | null {
    return processTemplate<string | null>(
      this._inavbarCard._hass,
      this._inavbarCard,
      this.data.selected_color,
      { returnNullIfInvalid: true },
    );
  }

  get label(): string | null {
    if (!this._shouldShowLabels()) return null;
    // Routes without a label keep their icon centered
    if (this.data.label == null || this.data.label === '') return null;
    return (
      processTemplate<string>(
        this._inavbarCard._hass,
        this._inavbarCard,
        this.data.label,
      ) ?? ' '
    );
  }

  get hidden() {
    return processTemplate<boolean>(
      this._inavbarCard._hass,
      this._inavbarCard,
      this.data.hidden,
    );
  }

  get selected() {
    return this.data.selected != null
      ? processTemplate<boolean>(
          this._inavbarCard._hass,
          this._inavbarCard,
          this.data.selected,
        )
      : matchesCurrentNavigationPath(this.url);
  }

  get tap_action() {
    return this.data.tap_action;
  }

  get hold_action() {
    return this.data.hold_action;
  }

  get double_tap_action() {
    return this.data.double_tap_action;
  }

  protected _shouldShowLabels = (): boolean => {
    const device = this._inavbarCard.isDesktop ? 'desktop' : 'mobile';
    const config: LabelVisibilityConfig =
      this._inavbarCard.config?.[device]?.show_labels ??
      DEFAULT_NAVBAR_CONFIG[device].show_labels;

    if (typeof config === 'boolean') return config;

    return (
      (config === 'popup_only' && this instanceof PopupItem) ||
      (config === 'routes_only' && !(this instanceof PopupItem))
    );
  };

  protected _shouldShowLabelBackground = (): boolean => {
    const enabled = this._inavbarCard.isDesktop
      ? this._inavbarCard.config?.desktop?.show_popup_label_backgrounds
      : this._inavbarCard.config?.mobile?.show_popup_label_backgrounds;
    return !!enabled;
  };
}
