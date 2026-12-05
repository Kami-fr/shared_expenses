import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";

import "./se-field";
import type { SeField } from "./se-field";
import type { Localizer } from "../services/localize";
import {
  splitOnMatch,
  suggestTitles,
  type TitleSuggestion,
} from "../services/title-suggestions";
import { sharedStyles } from "../styles/shared";
import type { Category, Expense } from "../types";

/**
 * An expense's title, with the names the group already uses offered under it
 * while it is typed.
 *
 * New expense's own field, and the check's: one shop is written one way when
 * the name already in use is a tap away. The list hangs under the field over
 * whatever follows, as a select's list hangs: there while the title is typed,
 * gone the moment a name is taken or the field is left. Enter takes the first.
 *
 * Fires `value-changed` for every keystroke and every name taken, as a field
 * does, and `name-picked` with the suggestion when a name is taken, for a
 * caller that does more with it: New expense files the expense under the
 * name's category as well.
 */
@customElement("se-title-field")
export class SeTitleField extends LitElement {
  @property({ attribute: false }) public localize!: Localizer;

  @property({ type: String }) public label = "";

  @property({ type: String }) public value = "";

  @property({ type: String }) public placeholder = "";

  @property({ type: Boolean }) public required = false;

  /** What the names are read from: the group's expenses. */
  @property({ attribute: false }) public expenses: Expense[] = [];

  @property({ attribute: false }) public categories: Category[] = [];

  /** Whether names are offered at all: not on a title nobody should rename. */
  @property({ type: Boolean }) public offering = true;

  /** The title has the caret: names already in use may be offered under it. */
  @state() private naming = false;

  @query("se-field") private field?: SeField;

  public static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        position: relative;
      }

      .names {
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        right: 0;
        z-index: 3;
        display: flex;
        flex-direction: column;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 12px;
        overflow: hidden;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 7%,
          var(--card-background-color, #fff)
        );
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
      }

      .name {
        min-height: 48px;
        padding: 6px 14px;
        border: none;
        background: none;
        color: var(--primary-text-color);
        font-family: inherit;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
      }

      .name + .name {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      /* The first is what Enter takes. */
      .name:first-child,
      .name:hover {
        background: rgba(127, 127, 127, 0.1);
      }

      .name b {
        font-weight: 700;
      }

      .name .muted {
        display: block;
        margin-top: 2px;
        font-size: 12px;
      }
    `,
  ];

  /** Put the caret in the title. */
  public override async focus(): Promise<void> {
    await this.updateComplete;
    await this.field?.updateComplete;
    this.field?.shadowRoot?.querySelector("input")?.focus();
  }

  protected render() {
    return html`
      <div
        @focusin=${() => (this.naming = true)}
        @focusout=${() => (this.naming = false)}
        @keydown=${this.takeFirstName}
      >
        <se-field
          .label=${this.label}
          .value=${this.value}
          ?required=${this.required}
          placeholder=${this.placeholder}
          @value-changed=${this.typed}
        ></se-field>
        ${this.renderNames()}
      </div>
    `;
  }

  private names(): TitleSuggestion[] {
    if (!this.naming || !this.offering) {
      return [];
    }

    return suggestTitles(this.expenses, this.value);
  }

  private renderNames() {
    const names = this.names();

    if (names.length === 0) {
      return nothing;
    }

    const translate = this.localize;

    // Held on pointerdown, or the title would lose the caret first and the
    // list go before the tap on it lands.
    return html`
      <div class="names" @pointerdown=${(event: Event) => event.preventDefault()}>
        ${names.map((name) => {
          const [before, typed, after] = splitOnMatch(name.title, this.value);
          const category = this.categories.find((c) => c.id === name.categoryId);
          const used =
            name.count === 1
              ? translate("used_once")
              : translate("used_times").replace("{n}", String(name.count));

          return html`
            <button type="button" class="name" @click=${() => this.takeName(name)}>
              ${before}<b>${typed}</b>${after}
              <span class="muted">${category ? `${category.name} · ${used}` : used}</span>
            </button>
          `;
        })}
      </div>
    `;
  }

  /** The field's own event, stopped here and sent again as this element's. */
  private typed = (event: CustomEvent) => {
    event.stopPropagation();
    this.value = event.detail.value;
    // Typing again after taking a name offers names again.
    this.naming = true;
    this.announce();
  };

  private takeName(name: TitleSuggestion) {
    this.value = name.title;
    this.naming = false;
    this.announce();
    this.dispatchEvent(
      new CustomEvent("name-picked", { detail: { suggestion: name }, bubbles: true, composed: true }),
    );
  }

  private takeFirstName = (event: KeyboardEvent) => {
    const first = this.names()[0];

    if (event.key === "Enter" && first) {
      event.preventDefault();
      this.takeName(first);
    }
  };

  private announce() {
    this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "se-title-field": SeTitleField;
  }
}
