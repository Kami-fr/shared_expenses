import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "../components/se-button";
import "../components/se-dialog";
import "../components/se-field";
import "../components/se-title-field";
import { expenseTileStyles, renderExpenseTile } from "../components/expense-tile";
import type { SharedExpensesApi } from "../services/api";
import {
  type AmountCheck,
  type CategoryCheck,
  type CheckKind,
  type Checks,
  type DuplicateCheck,
  type NamesCheck,
  type Spelling,
  leftover,
} from "../services/checks";
import { formatDayDate, formatMoney, formatMoneyRange } from "../services/format";
import { errorMessage, type Key, type Localizer } from "../services/localize";
import { sharedStyles } from "../styles/shared";
import type { Category, Expense, Group, Member } from "../types";

/**
 * The group's expenses looked over for typing slips, one card per question.
 *
 * Grouped by kind of slip, each question on a card of its own with its two
 * answers, the way "To confirm" asks on the group page: "this is right" on
 * the left, the correction on the right, filled. The correction is the one
 * the check found likeliest; anything it cannot guess opens the expense.
 * A card about one expense, or two that look the same, carries them as the
 * group page lists them, so what is asked about is recognised at a glance.
 *
 * Nothing here decides what is wrong — the page hands the checks in, worked
 * out from what it already holds — and nothing changes without a press. Fires
 * `checks-changed` after every answer, for the page to read the group again,
 * and `expense-picked` when an expense is to be opened instead.
 */
@customElement("se-check-dialog")
export class SeCheckDialog extends LitElement {
  @property({ attribute: false }) public api!: SharedExpensesApi;

  @property({ attribute: false }) public localize!: Localizer;

  @property({ attribute: false }) public group!: Group;

  @property({ attribute: false }) public checks!: Checks;

  @property({ attribute: false }) public categories: Category[] = [];

  /** The group's expenses: what the title field offers names from. */
  @property({ attribute: false }) public expenses: Expense[] = [];

  /** Members including those who left: one may still be down as paying. */
  @property({ attribute: false }) public members: Member[] = [];

  /** The expenses this reader may change: the group page's rule. */
  @property({ attribute: false }) public editable: string[] = [];

  @property({ type: String }) public language = "en";

  /** What a spelling is to become, once somebody has touched its fields. */
  @state() private drafts = new Map<string, Draft>();

  /** The question being answered, so it is not answered twice. */
  @state() private busy?: string;

  @state() private error?: string;

  public static styles = [
    sharedStyles,
    expenseTileStyles,
    css`
      /* The list's own month heading: what kind of slip, and how many. */
      .kind {
        margin: 16px 0 8px;
        padding: 0 4px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--secondary-text-color);
      }

      .kind:first-of-type {
        margin-top: 4px;
      }

      /* A question on a surface of its own, as the statistics' sections. */
      .question {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 12px 14px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 12px;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 5%,
          var(--card-background-color, #fff)
        );
      }

      .question + .question {
        margin-top: 8px;
      }

      .line {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 12px;
      }

      .name {
        min-width: 0;
        font-size: 15px;
        font-weight: 500;
        overflow-wrap: anywhere;
      }

      /*
       * A question about expenses: the list's own tiles across the top, edge
       * to edge, and what is asked about them under a hairline.
       */
      .question.tiled {
        gap: 0;
        padding: 0;
        overflow: hidden;
      }

      .tiles {
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .body {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 10px 14px 12px;
      }

      .fact {
        font-size: 13px;
        line-height: 1.4;
        color: var(--secondary-text-color);
      }

      .fact b {
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .answers {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        gap: 8px;
        margin-top: 8px;
      }

      /*
       * One spelling of the shop a row, edge to edge between hairlines as the
       * tiles are, with New expense's own title field and a description.
       */
      .spelled {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 0 -14px;
        padding: 10px 14px 12px;
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .fact + .spelled {
        margin-top: 6px;
      }

      .spelled:not(:has(+ .spelled)) {
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .hint {
        padding-top: 14px;
        font-size: 13px;
        line-height: 1.4;
      }
    `,
  ];

  protected render() {
    const translate = this.localize;
    const { amounts, names, duplicates, categories } = this.checks;
    const none = amounts.length + names.length + duplicates.length + categories.length === 0;

    return html`
      <se-dialog
        open
        heading=${translate("check_expenses")}
        .localize=${this.localize}
        @dialog-closed=${this.close}
      >
        ${this.error ? html`<div class="error">${this.error}</div>` : nothing}
        ${none
          ? html`<div class="empty">${translate("check_nothing")}</div>`
          : html`
              ${this.renderKind("check_names", names, (check) => this.renderNames(check))}
              ${this.renderKind("check_duplicates", duplicates, (check) =>
                this.renderDuplicate(check),
              )}
              ${this.renderKind("check_amounts", amounts, (check) => this.renderAmount(check))}
              ${this.renderKind("check_categories", categories, (check) =>
                this.renderCategory(check),
              )}
              <div class="muted hint">${translate("check_hint")}</div>
            `}

        <se-button slot="actions" variant="text" @click=${this.close}>
          ${translate("close")}
        </se-button>
      </se-dialog>
    `;
  }

  private renderKind<T>(heading: Key, checks: T[], render: (check: T) => unknown) {
    if (checks.length === 0) {
      return nothing;
    }

    return html`
      <div class="kind">${this.localize(heading)} · ${checks.length}</div>
      ${checks.map(render)}
    `;
  }

  private renderAmount(check: AmountCheck) {
    const { expense } = check;
    const translate = this.localize;
    const usual = this.fill(check.fix === null ? "check_usual" : "check_usual_slip", {
      range: `<b>${formatMoneyRange(check.low, check.high, expense.currency, this.language)}</b>`,
      n: String(check.times),
    });

    return html`
      <div class="question tiled">
        ${this.tiles([expense])}
        <div class="body">
          <div class="fact">${this.rich(usual)}</div>
          <div class="answers">
            ${this.right(check)}
            ${this.mine(expense)
              ? check.fix !== null && expense.split_rule
                ? html`<se-button
                    ?disabled=${this.busy !== undefined}
                    @click=${() =>
                      this.answer(check, () =>
                        this.api.correctExpenses(this.group.id, [expense.id], {
                          amount: check.fix!,
                        }),
                      )}
                  >
                    ${translate("check_set_amount").replace(
                      "{amount}",
                      this.money(check.fix, expense.currency),
                    )}
                  </se-button>`
                : html`<se-button @click=${() => this.open(expense)}>
                    ${translate("check_fix")}
                  </se-button>`
              : nothing}
          </div>
        </div>
      </div>
    `;
  }

  /**
   * A shop written several ways: each spelling with the title it should
   * carry, offered from the names already in use, and what it said beyond
   * the shop for its description — "Truffaut sapin" becomes "Truffaut",
   * and "Sapin" its description. Only the rows changed are written.
   */
  private renderNames(check: NamesCheck) {
    const translate = this.localize;
    const kept = check.spellings[0].title;
    const changed = this.changed(check);
    const ids = changed.flatMap(({ spelling }) => spelling.ids);
    const all = check.spellings.reduce((sum, spelling) => sum + spelling.ids.length, 0);
    // Corrected together or not at all: a shop left half renamed is what
    // this is meant to end, so the button is only there when every one is yours.
    const yours = ids.every((id) => this.editable.includes(id));
    const ready = ids.length > 0 && changed.every(({ draft }) => clean(draft.title) !== "");

    return html`
      <div class="question">
        <div class="line">
          <span class="name">${kept}</span>
          <span class="fact">${translate("check_names_count").replace("{n}", String(all))}</span>
        </div>
        <div class="fact">
          ${translate("check_names_hint").replace("{n}", String(check.spellings.length))}
        </div>
        ${check.spellings.map((spelling) => {
          const draft = this.draft(check, spelling);

          return html`
            <div class="spelled">
              <div class="line">
                <span class="fact">
                  ${this.rich(
                    this.fill("check_written", { title: `<b>${this.escape(spelling.title)}</b>` }),
                  )}
                </span>
                <span class="fact">
                  ${spelling.ids.length === 1
                    ? translate("check_names_count_one")
                    : translate("check_names_count").replace("{n}", String(spelling.ids.length))}
                </span>
              </div>
              <se-title-field
                .localize=${this.localize}
                .label=${translate("expense_title")}
                .value=${draft.title}
                required
                .expenses=${this.expenses}
                .categories=${this.categories}
                @value-changed=${(event: CustomEvent) =>
                  this.redraft(check, spelling, { title: event.detail.value })}
              ></se-title-field>
              <se-field
                .label=${translate("description")}
                .value=${draft.description}
                placeholder=${translate("description_placeholder")}
                @value-changed=${(event: CustomEvent) =>
                  this.redraft(check, spelling, { description: event.detail.value })}
              ></se-field>
            </div>
          `;
        })}
        <div class="answers">
          ${this.right(check, "check_leave")}
          ${yours
            ? html`<se-button
                ?disabled=${this.busy !== undefined || !ready}
                @click=${() => this.correctNames(check)}
              >
                ${ids.length === 1 || ids.length === 0
                  ? translate("check_correct_one")
                  : translate("check_correct").replace("{n}", String(ids.length))}
              </se-button>`
            : nothing}
        </div>
      </div>
    `;
  }

  /**
   * What a spelling is to become: what somebody typed, or else the commonest
   * spelling with what this one said beyond it as its description.
   */
  private draft(check: NamesCheck, spelling: Spelling): Draft {
    const kept = check.spellings[0].title;

    return (
      this.drafts.get(draftKey(check, spelling)) ?? {
        title: kept,
        description: leftover(kept, spelling.title),
      }
    );
  }

  private redraft(check: NamesCheck, spelling: Spelling, change: Partial<Draft>) {
    const key = draftKey(check, spelling);

    this.drafts = new Map(this.drafts).set(key, { ...this.draft(check, spelling), ...change });
  }

  /** The spellings whose title or description is to change. */
  private changed(check: NamesCheck): { spelling: Spelling; draft: Draft }[] {
    return check.spellings
      .map((spelling) => ({ spelling, draft: this.draft(check, spelling) }))
      .filter(
        ({ spelling, draft }) =>
          clean(draft.title) !== spelling.title || clean(draft.description) !== "",
      );
  }

  /**
   * Write the rows changed, then take the names left as answered: whoever
   * left a spelling as it was meant it, and asking again at once would nag.
   */
  private correctNames(check: NamesCheck) {
    const changed = this.changed(check);

    this.answer(check, async () => {
      await this.api.renameExpenses(
        this.group.id,
        changed.map(({ spelling, draft }) => ({
          expense_ids: spelling.ids,
          title: clean(draft.title),
          description: clean(draft.description) || null,
        })),
      );

      const left = new Set(
        check.spellings.map((spelling) => {
          const draft = changed.find((one) => one.spelling === spelling)?.draft;

          return draft ? clean(draft.title) : spelling.title;
        }),
      );

      if (left.size > 1) {
        await this.api.dismissCheck(this.group.id, "names", [...left].sort().join("\n"));
      }
    });
  }

  private renderDuplicate(check: DuplicateCheck) {
    const { first, second } = check;
    const translate = this.localize;

    return html`
      <div class="question tiled">
        ${this.tiles([first, second])}
        <div class="body">
          <div class="fact">
            ${this.rich(
              this.fill("check_twice", {
                date: `<b>${this.day(second)}</b>`,
                name: this.escape(this.payerName(second)),
              }),
            )}
          </div>
          <div class="answers">
            ${this.right(check, "check_two_purchases")}
            ${this.mine(second)
              ? html`<se-button
                  ?disabled=${this.busy !== undefined}
                  @click=${() => this.answer(check, () => this.api.deleteExpense(second.id))}
                >
                  ${translate("check_delete_one")}
                </se-button>`
              : nothing}
          </div>
        </div>
      </div>
    `;
  }

  private renderCategory(check: CategoryCheck) {
    const { expense } = check;
    const translate = this.localize;
    const usual = this.categoryName(check.usual);
    const filed = expense.category_id ? this.categoryName(expense.category_id) : null;

    return html`
      <div class="question tiled">
        ${this.tiles([expense])}
        <div class="body">
          <div class="fact">
            ${this.rich(
              this.fill(filed === null ? "check_category_none" : "check_category_usual", {
                date: this.escape(this.day(expense)),
                category: `<b>${this.escape(filed ?? "")}</b>`,
                usual: `<b>${this.escape(usual)}</b>`,
                n: String(check.times),
              }),
            )}
          </div>
          <div class="answers">
            ${this.right(check)}
            ${this.mine(expense)
              ? html`<se-button
                  ?disabled=${this.busy !== undefined}
                  @click=${() =>
                    this.answer(check, () =>
                      this.api.correctExpenses(this.group.id, [expense.id], {
                        category_id: check.usual,
                      }),
                    )}
                >
                  ${translate("check_set_category").replace("{category}", usual)}
                </se-button>`
              : nothing}
          </div>
        </div>
      </div>
    `;
  }

  /**
   * The expenses a question is about, drawn as the group page lists them, so
   * the one being asked about is the one just scrolled past: who paid, what
   * for, what was written, who shares it. Pressed, it opens, as on the page.
   */
  private tiles(expenses: Expense[]) {
    const context = {
      members: this.members,
      categories: this.categories,
      language: this.language,
      localize: this.localize,
      currency: this.group.currency,
    };

    return html`<div class="tiles">
      ${expenses.map((expense) =>
        renderExpenseTile(expense, context, this.mine(expense), () => this.open(expense)),
      )}
    </div>`;
  }

  /** "This is right": kept by the backend, so the question is not asked again. */
  private right(check: { kind: CheckKind; key: string }, label: Key = "check_right") {
    return html`<se-button
      variant="text"
      ?disabled=${this.busy !== undefined}
      @click=${() =>
        this.answer(check, () => this.api.dismissCheck(this.group.id, check.kind, check.key))}
    >
      ${this.localize(label)}
    </se-button>`;
  }

  /**
   * Answer one question, then have the page read the group again: an answer
   * moves expenses, and every other question is worked out from them.
   */
  private async answer(check: { key: string }, call: () => Promise<unknown>) {
    this.busy = check.key;
    this.error = undefined;

    try {
      await call();
    } catch (error) {
      this.error = errorMessage(error, this.localize);
    } finally {
      this.busy = undefined;
    }

    this.dispatchEvent(new CustomEvent("checks-changed", { bubbles: true, composed: true }));
  }

  private open(expense: Expense) {
    this.dispatchEvent(
      new CustomEvent("expense-picked", {
        detail: { expenseId: expense.id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private mine(expense: Expense): boolean {
    return this.editable.includes(expense.id);
  }

  private day(expense: Expense): string {
    return formatDayDate(expense.expense_date, this.language, "UTC");
  }

  private payerName(expense: Expense): string {
    return this.members.find((member) => member.id === expense.paid_by_member_id)?.name ?? "?";
  }

  private categoryName(id: string): string {
    return this.categories.find((category) => category.id === id)?.name ?? "?";
  }

  private money(cents: number, currency: string): string {
    return formatMoney(cents, currency, this.language);
  }

  private fill(key: Key, values: Record<string, string>): string {
    return Object.entries(values).reduce(
      (text, [name, value]) => text.replace(`{${name}}`, value),
      this.localize(key),
    );
  }

  /** A sentence with its figures in bold: the only markup it carries is ours. */
  private rich(text: string) {
    const parts = text.split(/<b>|<\/b>/);

    return parts.map((part, index) => (index % 2 ? html`<b>${part}</b>` : part));
  }

  /** Names are the household's own: kept from reading as our markup. */
  private escape(text: string): string {
    return text.replace(/</g, "‹").replace(/>/g, "›");
  }

  private close = () => {
    this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: true, composed: true }));
  };
}

interface Draft {
  title: string;
  description: string;
}

function draftKey(check: NamesCheck, spelling: Spelling): string {
  return `${check.key}\u0000${spelling.title}`;
}

/** A title as the backend keeps it: single spaces, nothing at the ends. */
function clean(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

declare global {
  interface HTMLElementTagNameMap {
    "se-check-dialog": SeCheckDialog;
  }
}
