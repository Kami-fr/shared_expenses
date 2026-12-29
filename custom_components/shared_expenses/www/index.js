const xr = {
  coin: "M10.7,3.034A9.5,9.5 0 0 0 10.7,21.966ZM10.7,19.454A7,7 0 0 1 10.7,5.546ZM10.7,7.16A5.4,5.4 0 0 0 10.7,17.84ZM13.3,2.034A9.5,9.5 0 0 1 13.3,20.966ZM13.3,18.454A7,7 0 0 0 13.3,4.546ZM13.3,6.16A5.4,5.4 0 0 1 13.3,16.84Z"
}, Ra = window.customIcons ??= {};
Ra.shared_expenses = {
  getIcon: async (e) => ({ path: xr[e] ?? "" }),
  getIconList: async () => Object.keys(xr).map((e) => ({ name: e, keywords: ["shared expenses", "money"] }))
};
async function oa(e) {
  for (const t of e.querySelectorAll("*")) {
    if (t.shadowRoot && oa(t.shadowRoot), t.localName !== "ha-icon") continue;
    const r = t, a = r.icon;
    !a?.startsWith("shared_expenses:") || !t.shadowRoot?.querySelector("iron-icon") || (r.icon = "mdi:circle-outline", await r.updateComplete, r.icon = a);
  }
}
oa(document);
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const St = globalThis, ar = St.ShadowRoot && (St.ShadyCSS === void 0 || St.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ir = Symbol(), $r = /* @__PURE__ */ new WeakMap();
let la = class {
  constructor(t, r, a) {
    if (this._$cssResult$ = !0, a !== ir) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = r;
  }
  get styleSheet() {
    let t = this.o;
    const r = this.t;
    if (ar && t === void 0) {
      const a = r !== void 0 && r.length === 1;
      a && (t = $r.get(r)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), a && $r.set(r, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Ia = (e) => new la(typeof e == "string" ? e : e + "", void 0, ir), x = (e, ...t) => {
  const r = e.length === 1 ? e[0] : t.reduce((a, i, s) => a + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + e[s + 1], e[0]);
  return new la(r, e, ir);
}, Ma = (e, t) => {
  if (ar) e.adoptedStyleSheets = t.map((r) => r instanceof CSSStyleSheet ? r : r.styleSheet);
  else for (const r of t) {
    const a = document.createElement("style"), i = St.litNonce;
    i !== void 0 && a.setAttribute("nonce", i), a.textContent = r.cssText, e.appendChild(a);
  }
}, kr = ar ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let r = "";
  for (const a of t.cssRules) r += a.cssText;
  return Ia(r);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Na, defineProperty: qa, getOwnPropertyDescriptor: Ua, getOwnPropertyNames: Ga, getOwnPropertySymbols: Ba, getPrototypeOf: Wa } = Object, Nt = globalThis, zr = Nt.trustedTypes, La = zr ? zr.emptyScript : "", Ha = Nt.reactiveElementPolyfillSupport, ot = (e, t) => e, jt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? La : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let r = e;
  switch (t) {
    case Boolean:
      r = e !== null;
      break;
    case Number:
      r = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        r = JSON.parse(e);
      } catch {
        r = null;
      }
  }
  return r;
} }, sr = (e, t) => !Na(e, t), Ar = { attribute: !0, type: String, converter: jt, reflect: !1, useDefault: !1, hasChanged: sr };
Symbol.metadata ??= Symbol("metadata"), Nt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ze = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, r = Ar) {
    if (r.state && (r.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((r = Object.create(r)).wrapped = !0), this.elementProperties.set(t, r), !r.noAccessor) {
      const a = Symbol(), i = this.getPropertyDescriptor(t, a, r);
      i !== void 0 && qa(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, r, a) {
    const { get: i, set: s } = Ua(this.prototype, t) ?? { get() {
      return this[r];
    }, set(n) {
      this[r] = n;
    } };
    return { get: i, set(n) {
      const d = i?.call(this);
      s?.call(this, n), this.requestUpdate(t, d, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ar;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ot("elementProperties"))) return;
    const t = Wa(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ot("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ot("properties"))) {
      const r = this.properties, a = [...Ga(r), ...Ba(r)];
      for (const i of a) this.createProperty(i, r[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const r = litPropertyMetadata.get(t);
      if (r !== void 0) for (const [a, i] of r) this.elementProperties.set(a, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [r, a] of this.elementProperties) {
      const i = this._$Eu(r, a);
      i !== void 0 && this._$Eh.set(i, r);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const r = [];
    if (Array.isArray(t)) {
      const a = new Set(t.flat(1 / 0).reverse());
      for (const i of a) r.unshift(kr(i));
    } else t !== void 0 && r.push(kr(t));
    return r;
  }
  static _$Eu(t, r) {
    const a = r.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), r = this.constructor.elementProperties;
    for (const a of r.keys()) this.hasOwnProperty(a) && (t.set(a, this[a]), delete this[a]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ma(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, r, a) {
    this._$AK(t, a);
  }
  _$ET(t, r) {
    const a = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, a);
    if (i !== void 0 && a.reflect === !0) {
      const s = (a.converter?.toAttribute !== void 0 ? a.converter : jt).toAttribute(r, a.type);
      this._$Em = t, s == null ? this.removeAttribute(i) : this.setAttribute(i, s), this._$Em = null;
    }
  }
  _$AK(t, r) {
    const a = this.constructor, i = a._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const s = a.getPropertyOptions(i), n = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : jt;
      this._$Em = i;
      const d = n.fromAttribute(r, s.type);
      this[i] = d ?? this._$Ej?.get(i) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, r, a, i = !1, s) {
    if (t !== void 0) {
      const n = this.constructor;
      if (i === !1 && (s = this[t]), a ??= n.getPropertyOptions(t), !((a.hasChanged ?? sr)(s, r) || a.useDefault && a.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(n._$Eu(t, a)))) return;
      this.C(t, r, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, r, { useDefault: a, reflect: i, wrapped: s }, n) {
    a && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, n ?? r ?? this[t]), s !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || a || (r = void 0), this._$AL.set(t, r)), i === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (r) {
      Promise.reject(r);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [i, s] of this._$Ep) this[i] = s;
        this._$Ep = void 0;
      }
      const a = this.constructor.elementProperties;
      if (a.size > 0) for (const [i, s] of a) {
        const { wrapped: n } = s, d = this[i];
        n !== !0 || this._$AL.has(i) || d === void 0 || this.C(i, void 0, s, d);
      }
    }
    let t = !1;
    const r = this._$AL;
    try {
      t = this.shouldUpdate(r), t ? (this.willUpdate(r), this._$EO?.forEach((a) => a.hostUpdate?.()), this.update(r)) : this._$EM();
    } catch (a) {
      throw t = !1, this._$EM(), a;
    }
    t && this._$AE(r);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((r) => r.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((r) => this._$ET(r, this[r])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
Ze.elementStyles = [], Ze.shadowRootOptions = { mode: "open" }, Ze[ot("elementProperties")] = /* @__PURE__ */ new Map(), Ze[ot("finalized")] = /* @__PURE__ */ new Map(), Ha?.({ ReactiveElement: Ze }), (Nt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const nr = globalThis, Sr = (e) => e, Dt = nr.trustedTypes, Er = Dt ? Dt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ca = "$lit$", Pe = `lit$${Math.random().toFixed(9).slice(2)}$`, da = "?" + Pe, Ka = `<${da}>`, Ge = document, ht = () => Ge.createComment(""), mt = (e) => e === null || typeof e != "object" && typeof e != "function", or = Array.isArray, Fa = (e) => or(e) || typeof e?.[Symbol.iterator] == "function", Ht = `[ 	
\f\r]`, it = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Cr = /-->/g, jr = />/g, Ne = RegExp(`>|${Ht}(?:([^\\s"'>=/]+)(${Ht}*=${Ht}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Dr = /'/g, Tr = /"/g, ua = /^(?:script|style|textarea|title)$/i, pa = (e) => (t, ...r) => ({ _$litType$: e, strings: t, values: r }), o = pa(1), Tt = pa(2), be = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), Or = /* @__PURE__ */ new WeakMap(), Ue = Ge.createTreeWalker(Ge, 129);
function ha(e, t) {
  if (!or(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Er !== void 0 ? Er.createHTML(t) : t;
}
const Va = (e, t) => {
  const r = e.length - 1, a = [];
  let i, s = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = it;
  for (let d = 0; d < r; d++) {
    const p = e[d];
    let h, m, g = -1, z = 0;
    for (; z < p.length && (n.lastIndex = z, m = n.exec(p), m !== null); ) z = n.lastIndex, n === it ? m[1] === "!--" ? n = Cr : m[1] !== void 0 ? n = jr : m[2] !== void 0 ? (ua.test(m[2]) && (i = RegExp("</" + m[2], "g")), n = Ne) : m[3] !== void 0 && (n = Ne) : n === Ne ? m[0] === ">" ? (n = i ?? it, g = -1) : m[1] === void 0 ? g = -2 : (g = n.lastIndex - m[2].length, h = m[1], n = m[3] === void 0 ? Ne : m[3] === '"' ? Tr : Dr) : n === Tr || n === Dr ? n = Ne : n === Cr || n === jr ? n = it : (n = Ne, i = void 0);
    const v = n === Ne && e[d + 1].startsWith("/>") ? " " : "";
    s += n === it ? p + Ka : g >= 0 ? (a.push(h), p.slice(0, g) + ca + p.slice(g) + Pe + v) : p + Pe + (g === -2 ? d : v);
  }
  return [ha(e, s + (e[r] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), a];
};
class gt {
  constructor({ strings: t, _$litType$: r }, a) {
    let i;
    this.parts = [];
    let s = 0, n = 0;
    const d = t.length - 1, p = this.parts, [h, m] = Va(t, r);
    if (this.el = gt.createElement(h, a), Ue.currentNode = this.el.content, r === 2 || r === 3) {
      const g = this.el.content.firstChild;
      g.replaceWith(...g.childNodes);
    }
    for (; (i = Ue.nextNode()) !== null && p.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const g of i.getAttributeNames()) if (g.endsWith(ca)) {
          const z = m[n++], v = i.getAttribute(g).split(Pe), A = /([.?@])?(.*)/.exec(z);
          p.push({ type: 1, index: s, name: A[2], strings: v, ctor: A[1] === "." ? Ja : A[1] === "?" ? Qa : A[1] === "@" ? Ya : qt }), i.removeAttribute(g);
        } else g.startsWith(Pe) && (p.push({ type: 6, index: s }), i.removeAttribute(g));
        if (ua.test(i.tagName)) {
          const g = i.textContent.split(Pe), z = g.length - 1;
          if (z > 0) {
            i.textContent = Dt ? Dt.emptyScript : "";
            for (let v = 0; v < z; v++) i.append(g[v], ht()), Ue.nextNode(), p.push({ type: 2, index: ++s });
            i.append(g[z], ht());
          }
        }
      } else if (i.nodeType === 8) if (i.data === da) p.push({ type: 2, index: s });
      else {
        let g = -1;
        for (; (g = i.data.indexOf(Pe, g + 1)) !== -1; ) p.push({ type: 7, index: s }), g += Pe.length - 1;
      }
      s++;
    }
  }
  static createElement(t, r) {
    const a = Ge.createElement("template");
    return a.innerHTML = t, a;
  }
}
function Qe(e, t, r = e, a) {
  if (t === be) return t;
  let i = a !== void 0 ? r._$Co?.[a] : r._$Cl;
  const s = mt(t) ? void 0 : t._$litDirective$;
  return i?.constructor !== s && (i?._$AO?.(!1), s === void 0 ? i = void 0 : (i = new s(e), i._$AT(e, r, a)), a !== void 0 ? (r._$Co ??= [])[a] = i : r._$Cl = i), i !== void 0 && (t = Qe(e, i._$AS(e, t.values), i, a)), t;
}
class Za {
  constructor(t, r) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = r;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: r }, parts: a } = this._$AD, i = (t?.creationScope ?? Ge).importNode(r, !0);
    Ue.currentNode = i;
    let s = Ue.nextNode(), n = 0, d = 0, p = a[0];
    for (; p !== void 0; ) {
      if (n === p.index) {
        let h;
        p.type === 2 ? h = new wt(s, s.nextSibling, this, t) : p.type === 1 ? h = new p.ctor(s, p.name, p.strings, this, t) : p.type === 6 && (h = new Xa(s, this, t)), this._$AV.push(h), p = a[++d];
      }
      n !== p?.index && (s = Ue.nextNode(), n++);
    }
    return Ue.currentNode = Ge, i;
  }
  p(t) {
    let r = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(t, a, r), r += a.strings.length - 2) : a._$AI(t[r])), r++;
  }
}
class wt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, r, a, i) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = t, this._$AB = r, this._$AM = a, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const r = this._$AM;
    return r !== void 0 && t?.nodeType === 11 && (t = r.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, r = this) {
    t = Qe(this, t, r), mt(t) ? t === c || t == null || t === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : t !== this._$AH && t !== be && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Fa(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== c && mt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Ge.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: r, _$litType$: a } = t, i = typeof a == "number" ? this._$AC(t) : (a.el === void 0 && (a.el = gt.createElement(ha(a.h, a.h[0]), this.options)), a);
    if (this._$AH?._$AD === i) this._$AH.p(r);
    else {
      const s = new Za(i, this), n = s.u(this.options);
      s.p(r), this.T(n), this._$AH = s;
    }
  }
  _$AC(t) {
    let r = Or.get(t.strings);
    return r === void 0 && Or.set(t.strings, r = new gt(t)), r;
  }
  k(t) {
    or(this._$AH) || (this._$AH = [], this._$AR());
    const r = this._$AH;
    let a, i = 0;
    for (const s of t) i === r.length ? r.push(a = new wt(this.O(ht()), this.O(ht()), this, this.options)) : a = r[i], a._$AI(s), i++;
    i < r.length && (this._$AR(a && a._$AB.nextSibling, i), r.length = i);
  }
  _$AR(t = this._$AA.nextSibling, r) {
    for (this._$AP?.(!1, !0, r); t !== this._$AB; ) {
      const a = Sr(t).nextSibling;
      Sr(t).remove(), t = a;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class qt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, r, a, i, s) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = t, this.name = r, this._$AM = i, this.options = s, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = c;
  }
  _$AI(t, r = this, a, i) {
    const s = this.strings;
    let n = !1;
    if (s === void 0) t = Qe(this, t, r, 0), n = !mt(t) || t !== this._$AH && t !== be, n && (this._$AH = t);
    else {
      const d = t;
      let p, h;
      for (t = s[0], p = 0; p < s.length - 1; p++) h = Qe(this, d[a + p], r, p), h === be && (h = this._$AH[p]), n ||= !mt(h) || h !== this._$AH[p], h === c ? t = c : t !== c && (t += (h ?? "") + s[p + 1]), this._$AH[p] = h;
    }
    n && !i && this.j(t);
  }
  j(t) {
    t === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ja extends qt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === c ? void 0 : t;
  }
}
class Qa extends qt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== c);
  }
}
class Ya extends qt {
  constructor(t, r, a, i, s) {
    super(t, r, a, i, s), this.type = 5;
  }
  _$AI(t, r = this) {
    if ((t = Qe(this, t, r, 0) ?? c) === be) return;
    const a = this._$AH, i = t === c && a !== c || t.capture !== a.capture || t.once !== a.once || t.passive !== a.passive, s = t !== c && (a === c || i);
    i && this.element.removeEventListener(this.name, this, a), s && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Xa {
  constructor(t, r, a) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = r, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Qe(this, t);
  }
}
const ei = nr.litHtmlPolyfillSupport;
ei?.(gt, wt), (nr.litHtmlVersions ??= []).push("3.3.3");
const ti = (e, t, r) => {
  const a = r?.renderBefore ?? t;
  let i = a._$litPart$;
  if (i === void 0) {
    const s = r?.renderBefore ?? null;
    a._$litPart$ = i = new wt(t.insertBefore(ht(), s), s, void 0, r ?? {});
  }
  return i._$AI(e), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const lr = globalThis;
let w = class extends Ze {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const r = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ti(r, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return be;
  }
};
w._$litElement$ = !0, w.finalized = !0, lr.litElementHydrateSupport?.({ LitElement: w });
const ri = lr.litElementPolyfillSupport;
ri?.({ LitElement: w });
(lr.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $ = (e) => (t, r) => {
  r !== void 0 ? r.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ai = { attribute: !0, type: String, converter: jt, reflect: !1, hasChanged: sr }, ii = (e = ai, t, r) => {
  const { kind: a, metadata: i } = r;
  let s = globalThis.litPropertyMetadata.get(i);
  if (s === void 0 && globalThis.litPropertyMetadata.set(i, s = /* @__PURE__ */ new Map()), a === "setter" && ((e = Object.create(e)).wrapped = !0), s.set(r.name, e), a === "accessor") {
    const { name: n } = r;
    return { set(d) {
      const p = t.get.call(this);
      t.set.call(this, d), this.requestUpdate(n, p, e, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(n, void 0, e, d), d;
    } };
  }
  if (a === "setter") {
    const { name: n } = r;
    return function(d) {
      const p = this[n];
      t.call(this, d), this.requestUpdate(n, p, e, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function l(e) {
  return (t, r) => typeof r == "object" ? ii(e, t, r) : ((a, i, s) => {
    const n = i.hasOwnProperty(s);
    return i.constructor.createProperty(s, a), n ? Object.getOwnPropertyDescriptor(i, s) : void 0;
  })(e, t, r);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function u(e) {
  return l({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const si = (e, t, r) => (r.configurable = !0, r.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, r), r);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function cr(e, t) {
  return (r, a, i) => {
    const s = (n) => n.renderRoot?.querySelector(e) ?? null;
    return si(r, a, { get() {
      return s(this);
    } });
  };
}
var ni = Object.defineProperty, oi = Object.getOwnPropertyDescriptor, Ut = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? oi(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && ni(t, r, i), i;
};
let Ye = class extends w {
  constructor() {
    super(...arguments), this.variant = "filled", this.disabled = !1;
  }
  render() {
    return o`
      <button class=${this.variant} ?disabled=${this.disabled} @click=${this.handleClick}>
        ${this.icon ? o`<span aria-hidden="true">${this.icon}</span>` : c}
        <slot></slot>
      </button>
    `;
  }
  handleClick(e) {
    this.disabled && e.stopPropagation();
  }
};
Ye.styles = x`
    :host {
      display: inline-flex;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 16px;
      border: none;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: opacity 0.15s ease;
      width: 100%;
    }

    button:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    button:not(:disabled):hover {
      opacity: 0.85;
    }

    .filled {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }

    .text {
      background: none;
      color: var(--primary-color, #03a9f4);
    }

    .danger {
      background: none;
      color: var(--error-color, #db4437);
    }
  `;
Ut([
  l({ type: String })
], Ye.prototype, "variant", 2);
Ut([
  l({ type: Boolean })
], Ye.prototype, "disabled", 2);
Ut([
  l({ type: String })
], Ye.prototype, "icon", 2);
Ye = Ut([
  $("se-button")
], Ye);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fe = { ATTRIBUTE: 1, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, ma = (e) => (...t) => ({ _$litDirective$: e, values: t });
let ga = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, r, a) {
    this._$Ct = t, this._$AM = r, this._$Ci = a;
  }
  _$AS(t, r) {
    return this.update(t, r);
  }
  update(t, r) {
    return this.render(...r);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const li = (e) => e.strings === void 0, ci = {}, _a = (e, t = ci) => e._$AH = t;
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Jt = ma(class extends ga {
  constructor(e) {
    if (super(e), e.type !== Fe.PROPERTY && e.type !== Fe.ATTRIBUTE && e.type !== Fe.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!li(e)) throw Error("`live` bindings can only contain a single expression");
  }
  render(e) {
    return e;
  }
  update(e, [t]) {
    if (t === be || t === c) return t;
    const r = e.element, a = e.name;
    if (e.type === Fe.PROPERTY) {
      if (t === r[a]) return be;
    } else if (e.type === Fe.BOOLEAN_ATTRIBUTE) {
      if (!!t === r.hasAttribute(a)) return be;
    } else if (e.type === Fe.ATTRIBUTE && r.getAttribute(a) === t + "") return be;
    return _a(e), t;
  }
});
var di = Object.defineProperty, ui = Object.getOwnPropertyDescriptor, Gt = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? ui(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && di(t, r, i), i;
};
const pi = 300;
let Xe = class extends w {
  constructor() {
    super(...arguments), this.heading = "", this.open = !1, this.pressedOnScrim = !1, this.keepInView = (e) => {
      const t = e.composedPath()[0]?.tagName;
      if (t !== "INPUT" && t !== "TEXTAREA")
        return;
      const r = e.target;
      r?.scrollIntoView && window.setTimeout(() => {
        r.scrollIntoView({ block: "center", behavior: "smooth" });
      }, pi);
    }, this.close = () => {
      this.open = !1, this.dispatchEvent(new CustomEvent("dialog-closed", { bubbles: !0, composed: !0 }));
    }, this.handleKeydown = (e) => {
      this.open && e.key === "Escape" && this.close();
    }, this.handleScrimPointerDown = (e) => {
      this.pressedOnScrim = e.target === e.currentTarget;
    }, this.handleScrimClick = (e) => {
      const t = this.pressedOnScrim;
      this.pressedOnScrim = !1, t && e.target === e.currentTarget && this.close();
    };
  }
  render() {
    return o`
      <div
        class="scrim"
        @pointerdown=${this.handleScrimPointerDown}
        @click=${this.handleScrimClick}
      >
        <div class="surface" role="dialog" aria-modal="true" @click=${this.stop}>
          <header>
            <h2>${this.heading}</h2>
            <button class="close" @click=${this.close} aria-label=${this.localize("close")}>×</button>
          </header>
          <div class="content"><slot></slot></div>
          <slot name="banner"></slot>
          <div class="actions"><slot name="actions"></slot></div>
        </div>
      </div>
    `;
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this.handleKeydown), this.addEventListener("focusin", this.keepInView);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("keydown", this.handleKeydown), this.removeEventListener("focusin", this.keepInView);
  }
  stop(e) {
    e.stopPropagation();
  }
};
Xe.styles = x`
    :host {
      display: none;
    }

    :host([open]) {
      display: block;
    }

    /*
     * Swallows the gesture as well as the light.
     *
     * touch-action: none because overscroll-behavior only holds where there is
     * something to scroll: on a dialog shorter than the screen a flick went
     * straight through to the page behind, which on a modal means moving
     * something you cannot see. The content opts back in below.
     */
    .scrim {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 10;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      touch-action: none;
    }

    .surface {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      width: 100%;
      /*
       * A flex item will not shrink below its content on its own, so a single
       * stubborn field inside could widen the dialog past the screen. The
       * dialog is the one that decides: the content fits in it, not the other
       * way round.
       */
      min-width: 0;
      /*
       * dvh, not vh: a keyboard shrinks the visible viewport but not vh, so the
       * dialog stayed its full height and the field being typed into sat under
       * the keyboard. dvh follows what is actually on screen.
       */
      max-height: 92dvh;
      display: flex;
      flex-direction: column;
      border-radius: 16px 16px 0 0;
    }

    header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 500;
      flex: 1;
    }

    .close {
      background: none;
      border: none;
      color: var(--secondary-text-color);
      font-size: 22px;
      line-height: 1;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 50%;
    }

    /*
     * Scrolls on its own, and keeps it to itself.
     *
     * overscroll-behavior stops a flick that reaches the end of the dialog from
     * carrying on into the page behind it — which, on a modal, means scrolling
     * something you cannot even see.
     */
    .content {
      padding: 16px;
      overflow-y: auto;
      overscroll-behavior: contain;
      /* The one place a finger may still scroll, and only up and down. */
      touch-action: pan-y;
      flex: 1;
    }

    /*
     * Sits with the buttons, outside the scrolling content: something said
     * about what a button is about to do has to be on screen next to it. Said
     * up in the content, a long dialog would scroll it out of sight, and
     * whoever saw nothing happen would press again — which is the very thing
     * the message is there to prevent.
     *
     * No wrapper: an empty slot renders nothing, so nothing is spaced away.
     */
    ::slotted([slot="banner"]) {
      display: block;
      margin: 12px 16px 0;
    }

    /*
     * On a phone the dialog rises from the bottom of the screen, which the
     * companion app draws under its navigation bar: the buttons keep clear of
     * it by the height Home Assistant gives in --safe-area-inset-bottom, 0
     * where there is no bar. Centred on a wider screen, nothing touches it.
     */
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      padding: 12px 16px calc(12px + var(--safe-area-inset-bottom, 0px));
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    @media (min-width: 600px) {
      .scrim {
        align-items: center;
      }

      .surface {
        max-width: 520px;
        border-radius: 16px;
      }

      .actions {
        padding-bottom: 12px;
      }
    }
  `;
Gt([
  l({ attribute: !1 })
], Xe.prototype, "localize", 2);
Gt([
  l({ type: String })
], Xe.prototype, "heading", 2);
Gt([
  l({ type: Boolean, reflect: !0 })
], Xe.prototype, "open", 2);
Xe = Gt([
  $("se-dialog")
], Xe);
function k(e, t, r) {
  return new Intl.NumberFormat(r, {
    style: "currency",
    currency: t
  }).format(e / 100);
}
function hi(e, t, r, a) {
  if (e === t)
    return k(e, r, a);
  const i = new Intl.NumberFormat(a, { style: "currency", currency: r });
  return i.formatRange ? i.formatRange(e / 100, t / 100) : `${i.format(e / 100)} – ${i.format(t / 100)}`;
}
function Pr(e, t, r) {
  const a = k(Math.abs(e), t, r);
  return e > 0 ? `+${a}` : e < 0 ? `-${a}` : a;
}
function Rr(e, t, r) {
  const a = k(e, t, r), i = (e / 100).toFixed(2);
  return [
    a,
    // The same, spelled with the space bar rather than with Intl's own.
    a.replace(/\s/gu, " "),
    i,
    i.replace(".", ",")
  ];
}
function Ie(e) {
  const t = e.trim().replace(",", ".").replace(/\s/g, "");
  if (t === "" || !/^-?\d*\.?\d*$/.test(t))
    return null;
  const r = Number(t);
  return Number.isNaN(r) ? null : Math.round(r * 100);
}
function ke(e, t, r) {
  const a = new Intl.DateTimeFormat(t, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: r
  }).format(new Date(e));
  return a.charAt(0).toUpperCase() + a.slice(1);
}
function dr(e, t, r) {
  const a = new Intl.DateTimeFormat(t, {
    weekday: "long",
    day: "numeric",
    month: "long",
    ...e.slice(0, 4) === r.slice(0, 4) ? {} : { year: "numeric" },
    timeZone: "UTC"
  }).format(/* @__PURE__ */ new Date(`${e}T12:00:00Z`));
  return a.charAt(0).toUpperCase() + a.slice(1);
}
function fa(e, t, r) {
  const a = Math.round(
    (Date.parse(`${r}T12:00:00Z`) - Date.parse(`${e}T12:00:00Z`)) / 864e5
  );
  if (a === 0 || a === 1) {
    const i = new Intl.RelativeTimeFormat(t, { numeric: "auto" }).format(-a, "day");
    return i.charAt(0).toUpperCase() + i.slice(1);
  }
  return dr(e, t, r);
}
function Et(e, t) {
  return new Intl.DateTimeFormat(t, { hour: "2-digit", minute: "2-digit" }).format(
    new Date(e)
  );
}
function mi(e, t, r) {
  return Et(e, r) === Et(t, r) ? Et(t, r) : new Intl.DateTimeFormat(r, { hour: "2-digit", minute: "2-digit" }).formatRange(
    new Date(e),
    new Date(t)
  );
}
function gi(e, t) {
  const r = /* @__PURE__ */ new Date(`${e}T12:00:00Z`);
  return Number.isNaN(r.getTime()) ? e : new Intl.DateTimeFormat(t, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC"
  }).format(r);
}
function qe(e, t, r = !0) {
  const [a, i] = e.split("-").map(Number);
  return new Intl.DateTimeFormat(t, {
    month: "long",
    ...r ? { year: "numeric" } : {}
  }).format(new Date(a, i - 1, 1));
}
function ya() {
  const e = /* @__PURE__ */ new Date(), t = `${e.getMonth() + 1}`.padStart(2, "0"), r = `${e.getDate()}`.padStart(2, "0");
  return `${e.getFullYear()}-${t}-${r}`;
}
function ur(e) {
  return (/* @__PURE__ */ new Date(`${e}T12:00:00Z`)).toISOString();
}
function _t(e) {
  const t = new Date(e), r = `${t.getUTCMonth() + 1}`.padStart(2, "0"), a = `${t.getUTCDate()}`.padStart(2, "0");
  return `${t.getUTCFullYear()}-${r}-${a}`;
}
function lt(e, t) {
  return xt(e / 100, 2, t);
}
function xt(e, t, r) {
  return new Intl.NumberFormat(r, {
    minimumFractionDigits: t,
    maximumFractionDigits: t,
    useGrouping: !1
  }).format(e);
}
function _i(e) {
  return e.trim().split(/\s+/)[0] || e;
}
function fi(e) {
  const t = e.trim().split(/\s+/).filter(Boolean);
  return t.length === 0 ? "?" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : (t[0][0] + t[t.length - 1][0]).toUpperCase();
}
function ba(e, t) {
  const r = new Intl.Collator(t);
  return [...e].sort((a, i) => r.compare(a.name, i.name));
}
const ct = [
  "#3f7cac",
  "#c05746",
  "#4a7c59",
  "#8b5fbf",
  "#c98b3e",
  "#3d7e7e",
  "#b0567a",
  "#5c6b8a",
  "#7a5c3d",
  "#4a5f8a",
  "#8a4a6b",
  "#5f7a3d"
];
function ze(e) {
  let t = 0;
  for (let r = 0; r < e.length; r += 1)
    t = t * 31 + e.charCodeAt(r) >>> 0;
  return ct[t % ct.length];
}
function yi(e) {
  const t = new Set(
    e.map((s) => s.color).filter((s) => s !== null)
  ), r = ct.filter((s) => !t.has(s)), a = /* @__PURE__ */ new Map(), i = e.filter((s) => s.color === null).sort((s, n) => s.id.localeCompare(n.id));
  for (const s of i) {
    const n = ze(s.id), d = r.findIndex((g) => ct.indexOf(g) >= ct.indexOf(n)), p = d === -1 ? 0 : d, h = new Set(a.values()), m = r.slice(p).concat(r.slice(0, p)).find((g) => !h.has(g));
    a.set(s.id, m ?? n);
  }
  return a;
}
let Ir = "", Mr = /* @__PURE__ */ new Map();
function $t(e, t) {
  if (e.color !== null)
    return e.color;
  const r = t.map((a) => `${a.id}:${a.color ?? ""}`).join("|");
  return r !== Ir && (Ir = r, Mr = yi(t)), Mr.get(e.id) ?? ze(e.id);
}
var bi = Object.defineProperty, vi = Object.getOwnPropertyDescriptor, ge = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? vi(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && bi(t, r, i), i;
};
let re = class extends w {
  constructor() {
    super(...arguments), this.label = "", this.value = "", this.type = "text", this.placeholder = "", this.required = !1, this.disabled = !1, this.decimal = !1, this.language = "en";
  }
  render() {
    return o`
      ${this.label ? o`<label>${this.label}${this.required ? " *" : ""}</label>` : c}
      <div class="wrapper">
        ${this.type === "date" ? this.renderDay() : this.renderInput()}
        ${this.suffix ? o`<span class="suffix">${this.suffix}</span>` : c}
        <!-- For a suffix that does something, where a word would sit. -->
        <slot name="suffix"></slot>
      </div>
      ${this.helper ? o`<div class="helper">${this.helper}</div>` : c}
    `;
  }
  /**
   * A day, written in the panel's language, over the browser's date input.
   *
   * The browser writes a date input in its own language, not the panel's: a
   * phone set to American English showed 10/24/2026 in a French panel, month
   * first, to somebody reading the day first everywhere else on the page.
   */
  renderDay() {
    return o`
      <div class="day">
        <span>${this.value ? gi(this.value, this.language) : o`&nbsp;`}</span>
        <input
          type="date"
          .value=${this.value}
          aria-label=${this.label}
          ?disabled=${this.disabled}
          @click=${this.openCalendar}
          @input=${this.handleInput}
        />
      </div>
    `;
  }
  /**
   * The calendar, wherever the field is touched.
   *
   * Unseen, the input's own little segments would take a click on a computer
   * and change a figure nobody can see being changed.
   */
  openCalendar(e) {
    const t = e.target;
    try {
      t.showPicker?.();
    } catch {
    }
  }
  renderInput() {
    return o`
      <input
        .type=${this.type}
        .value=${this.value}
        .placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        inputmode=${this.decimal ? "decimal" : c}
        @input=${this.handleInput}
      />
    `;
  }
  handleInput(e) {
    const t = e.target.value;
    this.value = t, this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
re.styles = x`
    :host {
      display: block;
    }

    label {
      display: block;
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-bottom: 6px;
    }

    .wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--input-fill-color, var(--secondary-background-color, #f1f1f1));
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: 8px;
      padding: 0 12px;
      transition: border-color 0.15s ease;
    }

    .wrapper:focus-within {
      border-color: var(--primary-color, #03a9f4);
    }

    input {
      flex: 1;
      min-width: 0;
      border: none;
      outline: none;
      background: none;
      color: var(--primary-text-color);
      font-size: 16px;
      font-family: inherit;
      padding: 10px 0;
    }

    .day {
      position: relative;
      flex: 1;
      min-width: 0;
      font-size: 16px;
      padding: 10px 0;
      color: var(--primary-text-color);
    }

    /* The browser's own date input, unseen over the day it holds: a tap still
       opens its calendar, but what is read is the panel's writing of it. */
    .day input {
      position: absolute;
      inset: 0;
      opacity: 0;
      padding: 0;
      cursor: pointer;
    }

    .suffix {
      color: var(--secondary-text-color);
      font-size: 14px;
      white-space: nowrap;
    }

    .helper {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
  `;
ge([
  l({ type: String })
], re.prototype, "label", 2);
ge([
  l({ type: String })
], re.prototype, "value", 2);
ge([
  l({ type: String })
], re.prototype, "type", 2);
ge([
  l({ type: String })
], re.prototype, "placeholder", 2);
ge([
  l({ type: String })
], re.prototype, "suffix", 2);
ge([
  l({ type: String })
], re.prototype, "helper", 2);
ge([
  l({ type: Boolean })
], re.prototype, "required", 2);
ge([
  l({ type: Boolean })
], re.prototype, "disabled", 2);
ge([
  l({ type: Boolean })
], re.prototype, "decimal", 2);
ge([
  l({ type: String })
], re.prototype, "language", 2);
re = ge([
  $("se-field")
], re);
var wi = Object.defineProperty, xi = Object.getOwnPropertyDescriptor, Le = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? xi(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && wi(t, r, i), i;
};
let Ae = class extends w {
  constructor() {
    super(...arguments), this.label = "", this.value = "", this.options = [], this.disabled = !1;
  }
  /**
   * Say again what is selected, now that there is something to select.
   *
   * The `.value` below is set while the box is still empty — the options are
   * inserted after it — so on the first render it lands on nothing and the
   * browser picks the first option for want of anything better. A value naming
   * no option has to show as no choice at all rather than quietly take up
   * somebody's name: a member field reading a whole sentence over an empty
   * model is how a greyed-out button ends up with nothing on screen explaining
   * itself.
   */
  updated() {
    this.box && this.box.value !== this.value && (this.box.value = this.value);
  }
  render() {
    return o`
      ${this.label ? o`<label>${this.label}</label>` : c}
      <select .value=${this.value} ?disabled=${this.disabled} @change=${this.handleChange}>
        ${this.placeholder ? o`<option value="" ?selected=${!this.value}>${this.placeholder}</option>` : c}
        ${this.options.map(
      (e) => o`
            <option value=${e.value} ?selected=${e.value === this.value}>
              ${e.label}
            </option>
          `
    )}
      </select>
    `;
  }
  handleChange(e) {
    const t = e.target.value;
    this.value = t, this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
Ae.styles = x`
    :host {
      display: block;
    }

    label {
      display: block;
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-bottom: 6px;
    }

    select {
      width: 100%;
      background: var(--input-fill-color, var(--secondary-background-color, #f1f1f1));
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: 8px;
      color: var(--primary-text-color);
      font-size: 16px;
      font-family: inherit;
      padding: 10px 12px;
      outline: none;
    }

    select:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    /*
     * The list that drops down, which is not the box you can see.
     *
     * The popup is painted by the browser, and on a desktop it takes the
     * option's own background — not the select's. An option has none by
     * default, so the popup came out white while the text kept the theme's
     * near-white, and the choices were invisible until you hovered one.
     *
     * Never showed on a phone: there the popup is a system dialog that ignores
     * the page's CSS entirely and follows the OS theme, so it read fine.
     */
    option {
      background-color: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
  `;
Le([
  l({ type: String })
], Ae.prototype, "label", 2);
Le([
  l({ type: String })
], Ae.prototype, "value", 2);
Le([
  l({ attribute: !1 })
], Ae.prototype, "options", 2);
Le([
  l({ type: String })
], Ae.prototype, "placeholder", 2);
Le([
  l({ type: Boolean })
], Ae.prototype, "disabled", 2);
Le([
  cr("select")
], Ae.prototype, "box", 2);
Ae = Le([
  $("se-select")
], Ae);
const oe = 1e6, $i = oe * 1e5, Ot = [
  "AUD",
  "BGN",
  "BRL",
  "CAD",
  "CHF",
  "CNY",
  "CZK",
  "DKK",
  "EUR",
  "GBP",
  "HKD",
  "HUF",
  "IDR",
  "ILS",
  "INR",
  "ISK",
  "JPY",
  "KRW",
  "MXN",
  "MYR",
  "NOK",
  "NZD",
  "PHP",
  "PLN",
  "RON",
  "SEK",
  "SGD",
  "THB",
  "TRY",
  "USD",
  "ZAR"
];
function va(e) {
  return Number.isInteger(e) && e > 0 && e <= $i;
}
function ki(e, t) {
  return !Number.isInteger(e) || e < 0 || !va(t) ? null : Math.floor((e * t + oe / 2) / oe);
}
function wa(e, t) {
  const r = Object.entries(e);
  if (r.length === 0 || !Number.isInteger(t) || r.some(([, h]) => !Number.isInteger(h)))
    return null;
  if (t < 0 || t === 0 && r.some(([, h]) => h < 0)) {
    if (r.some(([, m]) => m > 0))
      return null;
    const h = wa(
      Object.fromEntries(r.map(([m, g]) => [m, -g])),
      -t
    );
    return h === null ? null : Object.fromEntries(
      Object.entries(h).map(([m, g]) => [m, -g])
    );
  }
  if (r.some(([, h]) => h < 0))
    return null;
  const a = r.reduce((h, [, m]) => h + m, 0);
  if (a <= 0)
    return null;
  const i = r.length, s = Math.floor(t / i) % i, n = {};
  r.forEach(([h, m]) => {
    n[h] = Math.floor(m * t / a);
  });
  const d = t - Object.values(n).reduce((h, m) => h + m, 0), p = r.map(([h, m], g) => ({
    id: h,
    remainder: m * t % a,
    rank: (g - s + i) % i
  })).sort((h, m) => m.remainder - h.remainder || h.rank - m.rank);
  for (const { id: h } of p.slice(0, d))
    n[h] += 1;
  return n;
}
function zi(e) {
  const t = e.trim().replace(",", ".");
  if (!t)
    return null;
  const r = /^(\d*)(?:\.(\d*))?$/.exec(t);
  if (!r)
    return null;
  const [, a, i = ""] = r;
  if (!a && !i || i.length > 6)
    return null;
  const s = Number(a || "0") * oe + Number(i.padEnd(6, "0") || "0");
  return va(s) ? s : null;
}
function Nr(e) {
  const t = Math.floor(e / oe), r = e % oe;
  return r === 0 ? String(t) : `${t}.${String(r).padStart(6, "0")}`.replace(/0+$/, "");
}
const Pt = {
  app_title: "Shared Expenses",
  groups: "Groups",
  no_groups: "No group yet. Create one to get started.",
  new_group: "New group",
  edit_group: "Edit group",
  group_details: "Group",
  all_groups: "All groups",
  more: "More",
  delete_group: "Delete this group",
  create_group: "Create group",
  group_name: "Group name",
  description: "Description",
  currency: "Currency",
  archived: "Archived",
  archive: "Archive this group",
  restore: "Restore this group",
  delete: "Delete",
  cancel: "Cancel",
  save: "Save",
  create: "Create",
  statistics: "Statistics",
  period_month: "Month",
  period_year: "Year",
  period_all: "All time",
  stat_previous: "Previous period",
  stat_next: "Next period",
  stat_spent_month: "Spent in {month}",
  stat_spent_year: "Spent in {year}",
  stat_spent_all: "Spent since the start",
  stat_change: "{change} compared with {month}",
  stat_per_month: "{amount} a month on average",
  your_share: "Your share",
  stat_yours: "Your summary",
  stat_mine_paid: "Expenses you paid",
  stat_mine_refunds: "Shop refunds you received",
  stat_mine_given: "Reimbursements you made",
  stat_mine_received: "Reimbursements you received",
  stat_mine_out: "Out of your pocket",
  stat_mine_owed_to: "Debts written down in your favour",
  stat_mine_owed_by: "Debts written down against you",
  stat_balance_up: "Your balance went up by {amount}",
  stat_balance_down: "Your balance went down by {amount}",
  stat_balance_same: "Your balance did not move",
  by_category: "By category",
  stat_where: "Where it went",
  stat_back: "Back to the statistics",
  stat_chart_bars: "Bars",
  stat_chart_pie: "Pie",
  stat_trend: "Month by month",
  stat_average: "Average: {amount} a month",
  stat_who_paid: "Who paid what",
  stat_paid_share: "paid {paid} · share {share}",
  stat_more: "more than their share",
  stat_less: "less than their share",
  stat_exact: "exactly their share",
  stat_not_settling: "Reimbursements between members are not counted here: what is still owed is on the group page.",
  current_balance: "Current balance",
  open_group: "Open group",
  card_group: "Group",
  card_group_last: "The last group opened",
  card_title: "Card title",
  card_add_button: "Show the add-expense button",
  must_receive: "is owed",
  must_pay: "owes",
  you_owe: "You owe",
  you_are_owed: "You are owed",
  owes_you: "owes you",
  you_are_settled: "You are settled up.",
  detailed_balances: "See detailed balances",
  no_activity: "Nothing has happened yet.",
  search: "Expense, person or amount…",
  search_open: "Search",
  search_close: "Close the search",
  no_match: "Nothing matches.",
  a_settlement: "Reimbursement",
  see_all: "See all",
  action_add_expense: "Add expense",
  fab_hint: "Add an expense — drag to reimburse instead",
  categories: "Categories",
  no_categories: "No category yet. A category carries a default split rule.",
  new_category: "New category",
  default_category: "Default category",
  default_category_hint: "A new expense opens on this one. One category per group.",
  default_category_tag: "Default",
  edit_category: "Edit category",
  category_name: "Name",
  color: "Colour",
  pick_color: "Change the colour",
  avatar: "Avatar",
  avatar_photo: "Home Assistant photo",
  avatar_initials: "Initials",
  color_auto: "Automatic",
  color_none: "None",
  color_search: "Search a colour",
  color_blue: "Blue",
  color_teal: "Teal",
  color_green: "Green",
  color_olive: "Olive",
  color_amber: "Amber",
  color_brown: "Brown",
  color_red: "Red",
  color_pink: "Pink",
  color_plum: "Plum",
  color_purple: "Purple",
  color_indigo: "Indigo",
  color_slate: "Slate",
  color_auto_short: "AUTO",
  icon: "Icon",
  icon_color: "Icon colour",
  icon_hint: "Search by name or by what it looks like, for example cart.",
  icon_search: "Search an icon…",
  icon_list_failed: "The icon list could not be loaded. Type an mdi: name by hand.",
  default_split: "Default split",
  split_how: "How is it shared?",
  split_who_pays: "Who pays what",
  split_untouched_hint: "Type over a figure to pin it. The rest share what is left.",
  split_reset: "Reset",
  split_over_amount: "That comes to more than the expense.",
  split_default: "Default rule",
  split_default_example: "e.g. the category says 60 / 40, so this does too.",
  split_equal_example: "e.g. 90 between three: 30 each.",
  split_exact_example: "e.g. Michel 12, André 14, whoever paid takes the rest.",
  split_percent_example: "e.g. 60 / 40 — on 100 that is 60 and 40, on 30 it is 18 and 12.",
  split_partial_example: "e.g. 10 shared on an 85 shop: 5 each, and the other 75 for whoever paid.",
  split_custom_example: "e.g. 10 shared, then 8 for one and 4 for the other.",
  default_from_category: "Whatever the category says, or the group when it says nothing.",
  default_from_group: "Whatever the group says for expenses with no category.",
  split_equal: "Equal shares",
  split_equal_between: "Equal shares between the {count} · {amount} each",
  split_exact: "Exact amounts",
  split_shared_lower: "shared",
  rule_from_group: "Default rule",
  no_category_rule: "Rule with no category",
  no_category_rule_hint: "Applies to an expense with no category, and to any category that has no rule of its own.",
  split_percent: "Percentages",
  split_percent_hint: "What share each one owes. Leave a field empty to take an equal cut of what is left.",
  split_percent_total: "Total",
  split_percent_over: "More than the whole expense.",
  split_partial: "Share part of it",
  split_custom: "Custom",
  split_custom_hint: "Everything the rules can do. Kept for the ones the three above cannot say.",
  split_shared_all: "The whole expense",
  split_shared_all_hint: "Leave empty to share all of it.",
  split_rest_between: "What is left goes to",
  split_rest_between_hint: "Tick who takes it. An amount is exact, an empty field an equal share. Nobody ticked: whoever paid takes it all.",
  split_equal_hint: "Shared equally between those ticked.",
  split_exact_hint: "What each one owes. Leave a field empty to take an equal cut of what is left.",
  split_shared_amount: "Amount to share",
  split_shared_between: "Shared between",
  split_rest_for: "The rest goes to",
  split_rest_payer: "Whoever paid",
  split_the_rest_short: "the rest",
  rule_invalid: "This rule cannot be resolved.",
  balance_settled: "Everything is settled.",
  to: "to",
  settle_up: "Settle up",
  expenses: "Expenses",
  no_expenses: "No expense yet.",
  new_expense: "New expense",
  edit_expense: "Edit expense",
  new_refund: "New shop refund",
  edit_refund: "Edit shop refund",
  refunded_to: "Refunded to",
  confirm_delete: "Confirm?",
  confirm_delete_expense: "Delete this expense? Its shares go with it. The history keeps it, and can bring it back.",
  confirm_delete_refund: "Delete this refund? Its shares go with it. The history keeps it, and can bring it back.",
  confirm_delete_payment: "Delete this reimbursement? The debt it settled comes back.",
  expense_title: "Title",
  expense_title_example: "Weekly groceries",
  refund_title_example: "Returned shoes",
  amount: "Amount",
  currency_label: "Currency",
  rate_heading: "Exchange rate",
  rate_label: "Rate",
  rate_of_day: "Rate of",
  rate_stale: "Not today's rate — this one is from",
  rate_manual: "Typed by hand",
  rate_needed: "A rate is needed.",
  rate_retry: "Try again",
  converts_to: "comes to",
  invalid_exchange_rate: "This rate is not usable.",
  exchange_rate_unavailable: "No rate could be found for these currencies.",
  rate_not_a_rate: "That is not a rate.",
  rate_not_positive: "A rate has to be above zero.",
  rate_implausible: "That rate is far too large. Check the decimal separator.",
  rate_too_precise: "A rate carries at most six decimals.",
  rate_service_unreachable: "The rate service could not be reached. Type a rate to carry on: it will be kept for next time.",
  rate_unknown_currency: "The rate service does not carry this pair of currencies. Type a rate to carry on: it will be kept for next time.",
  paid_by: "Paid by",
  date: "Date",
  category: "Category",
  no_category: "No category",
  refund_of: "Refund of",
  refunds: "Given back",
  expense_amount_zero: "An expense needs an amount.",
  shares_none: "Somebody has to bear this expense.",
  share_negative: "A share cannot be negative.",
  refund_share_positive: "On a refund, every share comes back.",
  shares_do_not_add_up: "The shares do not add up to the amount.",
  payment_amount_positive: "A payment needs an amount above zero.",
  payment_to_self: "Those two are the same person.",
  refund_only: "Only a refund can give money back on another expense.",
  refund_other_project: "That expense belongs to another project.",
  refund_of_refund: "A refund cannot give money back on another refund.",
  refund_exceeds_expense: "This gives back more than the expense it refunds.",
  split_no_members: "This group has nobody to split between.",
  split_payer_not_member: "Whoever paid has to be in the group.",
  split_envelope_negative: "The shared amount cannot be negative.",
  split_unknown_member: "Somebody in this split is no longer in the group.",
  split_fixed_negative: "An amount in the split cannot be negative.",
  split_percent_negative: "A percentage in the split cannot be negative.",
  split_remainder_nobody: "Nobody is left to take the rest.",
  split_both_amount_and_share: "The same person is down for both an amount and a percentage.",
  split_remainder_exceeds: "What is set aside comes to more than there is left.",
  split_remainder_short: "The rest is unaccounted for: nobody takes what the percentages leave.",
  refund_of_nothing: "No expense in particular",
  refund_of_missing: "The expense named here is not on the list",
  refund_of_unlink: "Remove the link",
  payment_expense: "What it was for",
  open_expense: "Open the expense",
  payment_expense_other_project: "That expense belongs to another project.",
  payment_member_other_project: "One of those two is not in this project.",
  open_purchase: "Open the purchase",
  confirm_leave: "Leave anyway?",
  confirm_leave_entry: "Leave this and open that one? What has been typed here is not saved.",
  split: "Split",
  edit_split: "Change",
  done: "Done",
  add_description: "Add a description",
  split_needs_amount: "Enter an amount to see the split.",
  description_placeholder: "Optional",
  split_total: "Split total",
  apply_rule: "Apply the rule of",
  group_rule: "the group",
  shares_mismatch: "The shares must add up to the amount.",
  participants: "Participants",
  members: "Members",
  member_name: "Name",
  remove_member: "Remove from group",
  restore_member: "Bring back",
  confirm_remove: "Confirm?",
  add: "Add",
  close: "Close",
  ha_accounts: "Home Assistant accounts",
  ha_accounts_hint: "Ticked accounts take part in this group and can open it.",
  no_ha_accounts: "No account found.",
  admin_locked: "The admin cannot leave. Hand the group on first, or archive it.",
  cannot_remove_admin: "The admin cannot leave. Hand the group on first, or archive it.",
  make_admin: "Hand the group over",
  confirm_make_admin: "Hand the group to this person? You become an ordinary member, and only they will be able to hand it on or delete it.",
  admin_needs_account: "Only somebody with a Home Assistant account can run a group.",
  dashboard: "Dashboard sensors",
  dashboard_hint: "Off. Home Assistant does not wall entities off: every account in the house would read this group's balances, member or not.",
  dashboard_on: "Put this group on the dashboard",
  dashboard_on_hint: "A sensor per member, and one saying whether anything is still owed. Readable by every account in the house — not only by the people in this group. The balance card does not need this.",
  permissions: "What members may do",
  permissions_hint: "The same for everybody in the group. You and the admins are above these, always.",
  perm_manage_members: "Manage members",
  perm_manage_members_hint: "Add, remove and rename people. Never who is an admin.",
  perm_manage_categories: "Manage categories",
  perm_manage_categories_hint: "Create and change the categories and their rules.",
  perm_manage_group: "Edit the group",
  perm_manage_group_hint: "Rename it, change its default rule, archive it.",
  perm_edit_others: "Edit what is not theirs",
  perm_edit_others_hint: "Change or delete an expense somebody else entered and paid.",
  not_allowed: "The group does not allow you to do this.",
  archived_hint: "This group is archived: nothing new can be added to it.",
  guests: "Without an account",
  guests_hint: "They carry expenses but never log in.",
  no_account: "No account",
  role_admin: "Admin",
  role_member: "Member",
  new_payment: "Record a reimbursement / debt",
  new_debt: "Write down a debt",
  fab_add: "Add",
  fab_refund_hint: "A shop gave money back",
  fab_reimburse: "Pay someone back",
  fab_reimburse_hint: "Money between members",
  fab_debt_hint: "Note what someone owes",
  kind_label: "What is this?",
  kind_reimbursement: "Reimbursement",
  kind_debt: "Debt",
  kind_expense: "Expense",
  kind_shop_refund: "Shop refund",
  debt_who_owes: "Who owes",
  debt_to_whom: "Owes to",
  a_debt: "Debt",
  /* Your own name, on a line about you. See renderPayment. */
  you: "You",
  edit_debt: "Edit debt",
  confirm_delete_debt: "Delete this debt? It stops being owed.",
  edit_payment: "Edit reimbursement",
  from_member: "From",
  to_member: "To",
  history: "History",
  group_history: "Group history",
  no_history: "Nothing recorded yet.",
  history_created: "added",
  history_updated: "changed",
  history_deleted: "deleted",
  history_restored: "brought back",
  restore_entry: "Bring it back",
  the_expense: "the expense",
  the_payment: "the reimbursement",
  the_group: "the group",
  the_category: "the category",
  the_member: "the member",
  field_name: "Name",
  field_role: "Standing",
  permissions_none: "nothing",
  yes: "Yes",
  no: "No",
  someone: "Someone",
  loading: "Loading…",
  error_generic: "Something went wrong.",
  group_not_found: "This group no longer exists.",
  group_archived: "This group is archived.",
  member_not_found: "This member no longer exists.",
  member_already_in_group: "This member is already in the group.",
  category_not_found: "This category no longer exists.",
  expense_not_found: "This expense no longer exists.",
  invalid_expense: "This expense is invalid.",
  invalid_expense_shares: "The shares do not add up to the amount.",
  invalid_split_rule: "This split rule is invalid.",
  payment_not_found: "This reimbursement no longer exists.",
  invalid_payment: "This reimbursement is invalid.",
  recurring_not_found: "This recurring expense no longer exists.",
  invalid_recurring: "This recurring expense is invalid.",
  recurring_every: "It has to repeat at least every 1 day, week or month.",
  recurring_amount: "A recurring expense needs an amount above zero.",
  recurring_ends_before: "A recurring expense cannot end before it starts.",
  recurring_paused: "This recurring expense is paused.",
  occurrence_answered: "Someone has already added or skipped this one.",
  occurrence_incomplete: "This occurrence is missing its recurring expense or its date.",
  currency_locked: "This group already has expenses, so its currency can no longer change.",
  not_loaded: "The integration is not loaded.",
  unknown_error: "Something went wrong.",
  // Recurring expenses.
  to_confirm: "To confirm",
  recurring_pays: "{name} pays",
  recurring_you_pay: "You pay",
  recurring_waiting: "{n} waiting",
  recurring_last: "last time",
  skip: "Skip",
  check_amount: "Check the amount",
  recurring_expenses: "Recurring expenses",
  repeat: "Repeat",
  repeat_never: "Never",
  every: "Every",
  unit_days: "days",
  unit_weeks: "weeks",
  unit_months: "months",
  every_day: "Every day",
  every_days: "Every {n} days",
  every_week: "Every week",
  every_weeks: "Every {n} weeks",
  every_month: "Every month",
  every_months: "Every {n} months",
  until: "Until",
  no_end: "No end",
  on_a_date: "A date",
  repeat_hint: "Next one on {date} — each will be proposed on the group page, to confirm.",
  recurring_next: "Next on {date}",
  recurring_waiting_since: "To confirm since {date}",
  status_paused: "Paused",
  status_ended: "Ended",
  recurring_list_hint: "Tap one to change its amount, how often it comes or who pays it, to pause it or stop it. What has already been added does not move.",
  no_recurring: "Nothing repeats yet. Tick “Repeat” when adding an expense.",
  occurrence_heading: "Due {date} · {rhythm}",
  occurrence_hint: "Last time: {amount}. This only changes this one.",
  skip_this_time: "Skip this time",
  edit_recurring: "Recurring expense",
  next_due: "Next on",
  pause_it: "Paused for now",
  stop: "Stop",
  confirm_stop_recurring: "Stop it for good? It will not be proposed again. What it already added stays.",
  template_hint: "Changes apply from the next one. What has already been added does not move.",
  the_recurring: "the recurring expense",
  history_skipped: "skipped a date of",
  history_count_expense_one: "{n} expense",
  history_count_expense: "{n} expenses",
  history_count_payment_one: "{n} reimbursement",
  history_count_payment: "{n} reimbursements",
  history_count_category_one: "{n} category",
  history_count_category: "{n} categories",
  history_count_member_one: "{n} member",
  history_count_member: "{n} members",
  history_count_recurring_one: "{n} recurring expense",
  history_count_recurring: "{n} recurring expenses",
  history_share_out: "{name} no longer shares",
  history_share_in: "{name} now shares",
  history_share_each: "each {before} → {after}",
  repeats: "Repeats",
  open_recurring: "Change how it repeats",
  recurring_stopped: "No longer repeats",
  fewer: "Less often",
  more_often: "More often",
  view_list: "List",
  view_calendar: "Calendar",
  calendar_spent: "{amount} spent",
  calendar_payments: "Reimbursement",
  calendar_nothing: "Nothing on this day.",
  calendar_previous: "Previous month",
  calendar_next: "Next month",
  used_once: "once",
  used_times: "{n} times",
  expense_title_empty: "An expense needs a title.",
  correction_one_field: "A correction changes one thing at a time.",
  correction_needs_rule: "This expense keeps no split rule to spread a new amount by: open it to correct it.",
  correction_changes_sign: "A correction cannot turn a purchase into a refund.",
  check_expenses: "Check the expenses",
  check_amounts: "Unusual amounts",
  check_names: "Names written differently",
  check_duplicates: "Possible duplicates",
  check_categories: "Unusual category",
  check_usual: "Its {n} other purchases: {range}",
  check_usual_slip: "Its {n} other purchases: {range}. A slipped decimal point?",
  check_right: "That's right",
  check_set_amount: "Make it {amount}",
  check_fix: "Correct…",
  check_names_hint: "Written {n} ways. Correct each one's title:",
  check_names_count: "{n} expenses",
  check_names_count_one: "1 expense",
  check_written: "Written “{title}”",
  check_leave: "Leave it",
  check_correct: "Correct {n}",
  check_correct_one: "Correct it",
  check_twice: "Twice on {date} · {name} paid",
  check_two_purchases: "Two purchases",
  check_delete_one: "Delete one",
  check_category_usual: "{date} in {category}; usually in {usual} ({n} times)",
  check_category_none: "{date} with no category; usually in {usual} ({n} times)",
  check_set_category: "Put in {category}",
  check_hint: "Nothing changes without your say, and every correction stays in the history. “That's right” clears the alert for good.",
  check_nothing: "Nothing to check: no slip found."
}, Ai = {
  app_title: "Dépenses partagées",
  groups: "Groupes",
  no_groups: "Aucun groupe pour l'instant. Créez-en un pour commencer.",
  new_group: "Nouveau groupe",
  edit_group: "Modifier le groupe",
  group_details: "Le groupe",
  all_groups: "Tous les groupes",
  more: "Plus",
  delete_group: "Supprimer ce groupe",
  create_group: "Créer le groupe",
  group_name: "Nom du groupe",
  description: "Description",
  currency: "Devise",
  archived: "Archivé",
  archive: "Archiver ce groupe",
  restore: "Restaurer ce groupe",
  delete: "Supprimer",
  cancel: "Annuler",
  save: "Enregistrer",
  create: "Créer",
  statistics: "Statistiques",
  period_month: "Mois",
  period_year: "Année",
  period_all: "Tout",
  stat_previous: "Période précédente",
  stat_next: "Période suivante",
  stat_spent_month: "Dépensé en {month}",
  stat_spent_year: "Dépensé en {year}",
  stat_spent_all: "Dépensé depuis le début",
  stat_change: "{change} par rapport à {month}",
  stat_per_month: "Soit {amount} par mois en moyenne",
  your_share: "Ta part",
  stat_yours: "Ton bilan",
  stat_mine_paid: "Dépenses que tu as payées",
  stat_mine_refunds: "Remboursements d'enseigne reçus",
  stat_mine_given: "Remboursements que tu as faits",
  stat_mine_received: "Remboursements reçus",
  stat_mine_out: "Sorti de ta poche",
  stat_mine_owed_to: "Dettes inscrites en ta faveur",
  stat_mine_owed_by: "Dettes inscrites à ta charge",
  stat_balance_up: "Ton solde a augmenté de {amount}",
  stat_balance_down: "Ton solde a baissé de {amount}",
  stat_balance_same: "Ton solde n'a pas bougé",
  by_category: "Par catégorie",
  stat_where: "Où est passé l'argent",
  stat_back: "Retour aux statistiques",
  stat_chart_bars: "Barres",
  stat_chart_pie: "Camembert",
  stat_trend: "Mois par mois",
  stat_average: "Moyenne : {amount} par mois",
  stat_who_paid: "Qui a payé quoi",
  stat_paid_share: "a payé {paid} · sa part {share}",
  stat_more: "de plus que sa part",
  stat_less: "de moins que sa part",
  stat_exact: "pile sa part",
  stat_not_settling: "Les remboursements entre membres ne comptent pas ici : ce qui reste dû est sur la page du groupe.",
  current_balance: "Solde actuel",
  open_group: "Ouvrir le groupe",
  card_group: "Groupe",
  card_group_last: "Le dernier groupe ouvert",
  card_title: "Titre de la carte",
  card_add_button: "Afficher le bouton d'ajout de dépense",
  must_receive: "doit recevoir",
  must_pay: "doit payer",
  you_owe: "Tu dois",
  you_are_owed: "On te doit",
  owes_you: "te doit",
  you_are_settled: "Tu es à jour.",
  detailed_balances: "Voir les soldes détaillés",
  no_activity: "Rien ne s'est encore passé.",
  search: "Dépense, personne ou montant…",
  search_open: "Chercher",
  search_close: "Fermer la recherche",
  no_match: "Aucun résultat.",
  a_settlement: "Remboursement",
  see_all: "Voir tout",
  action_add_expense: "Ajouter dépense",
  fab_hint: "Ajouter une dépense — glisser pour rembourser",
  categories: "Catégories",
  no_categories: "Aucune catégorie. Une catégorie porte une règle de répartition par défaut.",
  new_category: "Nouvelle catégorie",
  default_category: "Catégorie par défaut",
  default_category_hint: "Une nouvelle dépense s'ouvrira sur celle-ci. Une seule par groupe.",
  default_category_tag: "Par défaut",
  edit_category: "Modifier la catégorie",
  category_name: "Nom",
  color: "Couleur",
  pick_color: "Changer la couleur",
  avatar: "Avatar",
  avatar_photo: "Photo Home Assistant",
  avatar_initials: "Initiales",
  color_auto: "Automatique",
  color_none: "Aucune",
  color_search: "Chercher une couleur",
  color_blue: "Bleu",
  color_teal: "Sarcelle",
  color_green: "Vert",
  color_olive: "Olive",
  color_amber: "Ambre",
  color_brown: "Marron",
  color_red: "Rouge",
  color_pink: "Rose",
  color_plum: "Prune",
  color_purple: "Violet",
  color_indigo: "Indigo",
  color_slate: "Ardoise",
  color_auto_short: "AUTO",
  icon: "Icône",
  icon_color: "Couleur de l'icône",
  icon_hint: "Cherchez par nom ou par ce que ça représente, par exemple cart.",
  icon_search: "Rechercher une icône…",
  icon_list_failed: "La liste d'icônes n'a pas pu être chargée. Saisissez un nom mdi: à la main.",
  default_split: "Répartition par défaut",
  split_how: "Comment partager ?",
  split_who_pays: "Qui paie quoi",
  split_untouched_hint: "Tapez un montant pour le fixer. Le reste se partage.",
  split_reset: "Réinitialiser",
  split_over_amount: "Cela dépasse le montant de la dépense.",
  split_default: "Règle par défaut",
  split_default_example: "ex. la catégorie dit 60 / 40, donc celle-ci aussi.",
  split_equal_example: "ex. 90 à trois : 30 chacun.",
  split_exact_example: "ex. Michel 12, André 14, le reste pour qui a payé.",
  split_percent_example: "ex. 60 / 40 — sur 100 c'est 60 et 40, sur 30 c'est 18 et 12.",
  split_partial_example: "ex. 10 partagés sur 85 de courses : 5 chacun, et les 75 restants pour qui a payé.",
  split_custom_example: "ex. 10 partagés, puis 8 pour l'un et 4 pour l'autre.",
  default_from_category: "Ce que dit la catégorie, ou le groupe si elle ne dit rien.",
  default_from_group: "Ce que dit le groupe pour les dépenses sans catégorie.",
  split_equal: "Parts égales",
  split_equal_between: "Parts égales entre les {count} · {amount} chacun",
  split_exact: "Montants exacts",
  split_shared_lower: "partagés",
  rule_from_group: "Règle par défaut",
  no_category_rule: "Règle sans catégorie",
  no_category_rule_hint: "S'applique à une dépense sans catégorie, et à toute catégorie qui n'a pas sa propre règle.",
  split_percent: "Pourcentages",
  split_percent_hint: "La part que chacun doit. Laisser vide pour prendre une part égale de ce qui reste.",
  split_percent_total: "Total",
  split_percent_over: "Plus que la dépense entière.",
  split_partial: "Partager une partie",
  split_custom: "Personnalisé",
  split_custom_hint: "Tout ce que les règles savent faire. Gardé pour les cas que les trois ci-dessus ne disent pas.",
  split_shared_all: "Toute la dépense",
  split_shared_all_hint: "Laisser vide pour tout partager.",
  split_rest_between: "Ce qui reste est pour",
  split_rest_between_hint: "Cochez qui le prend. Un montant est exact, un champ vide une part égale. Personne coché : celui qui a payé prend tout.",
  split_equal_hint: "Partagé à parts égales entre les personnes cochées.",
  split_exact_hint: "Ce que chacun doit. Laisser vide pour prendre une part égale de ce qui reste.",
  split_shared_amount: "Montant à partager",
  split_shared_between: "Partagé entre",
  split_rest_for: "Le reste est pour",
  split_rest_payer: "Celui qui a payé",
  split_the_rest_short: "le reste",
  rule_invalid: "Cette règle ne peut pas être résolue.",
  balance_settled: "Tout est réglé.",
  to: "à",
  settle_up: "Rembourser",
  expenses: "Dépenses",
  no_expenses: "Aucune dépense pour l'instant.",
  new_expense: "Nouvelle dépense",
  edit_expense: "Modifier la dépense",
  new_refund: "Nouveau remboursement d'enseigne",
  edit_refund: "Modifier le remboursement d'enseigne",
  refunded_to: "Remboursé à",
  confirm_delete: "Confirmer ?",
  confirm_delete_expense: "Supprimer cette dépense ? Ses parts partent avec elle. L'historique la garde, et peut la restaurer.",
  confirm_delete_refund: "Supprimer ce remboursement ? Ses parts partent avec lui. L'historique le garde, et peut le restaurer.",
  confirm_delete_payment: "Supprimer ce remboursement ? La dette qu'il a soldée réapparaît.",
  expense_title: "Intitulé",
  expense_title_example: "Courses Carrefour",
  refund_title_example: "Retour Decathlon",
  amount: "Montant",
  currency_label: "Devise",
  rate_heading: "Taux de change",
  rate_label: "Taux",
  rate_of_day: "Taux du",
  rate_stale: "Pas le taux du jour — celui-ci date du",
  rate_manual: "Saisi à la main",
  rate_needed: "Un taux est nécessaire.",
  rate_retry: "Réessayer",
  converts_to: "soit",
  invalid_exchange_rate: "Ce taux est inutilisable.",
  exchange_rate_unavailable: "Aucun taux trouvé pour ces devises.",
  rate_not_a_rate: "Ceci n'est pas un taux.",
  rate_not_positive: "Un taux doit être supérieur à zéro.",
  rate_implausible: "Ce taux est bien trop grand. Vérifiez la virgule.",
  rate_too_precise: "Un taux ne porte que six décimales au plus.",
  rate_service_unreachable: "Le service de taux est injoignable. Saisissez un taux pour continuer : il servira de référence.",
  rate_unknown_currency: "Le service de taux ne couvre pas ces deux devises. Saisissez un taux pour continuer : il servira de référence.",
  paid_by: "Payé par",
  date: "Date",
  category: "Catégorie",
  no_category: "Sans catégorie",
  refund_of: "Remboursement de",
  refunds: "Remboursement",
  expense_amount_zero: "Une dépense a besoin d'un montant.",
  shares_none: "Il faut que quelqu'un porte cette dépense.",
  share_negative: "Une part ne peut pas être négative.",
  refund_share_positive: "Sur un remboursement, chaque part revient.",
  shares_do_not_add_up: "Les parts ne totalisent pas le montant.",
  payment_amount_positive: "Un paiement a besoin d'un montant supérieur à zéro.",
  payment_to_self: "Ces deux-là sont la même personne.",
  refund_only: "Seul un remboursement peut rendre de l'argent sur une dépense.",
  refund_other_project: "Cette dépense appartient à un autre projet.",
  refund_of_refund: "Un remboursement ne peut pas en rembourser un autre.",
  refund_exceeds_expense: "Ceci rend plus que la dépense remboursée.",
  split_no_members: "Ce groupe n'a personne entre qui répartir.",
  split_payer_not_member: "Celui qui a payé doit faire partie du groupe.",
  split_envelope_negative: "Le montant partagé ne peut pas être négatif.",
  split_unknown_member: "Quelqu'un dans cette répartition ne fait plus partie du groupe.",
  split_fixed_negative: "Un montant de la répartition ne peut pas être négatif.",
  split_percent_negative: "Un pourcentage de la répartition ne peut pas être négatif.",
  split_remainder_nobody: "Il ne reste personne pour prendre le reste.",
  split_both_amount_and_share: "La même personne est inscrite à la fois pour un montant et pour un pourcentage.",
  split_remainder_exceeds: "Ce qui est réservé dépasse ce qu'il reste.",
  split_remainder_short: "Le reste n'est attribué à personne : nul ne prend ce que les pourcentages laissent.",
  refund_of_nothing: "Aucune dépense en particulier",
  refund_of_missing: "La dépense nommée ici n'est pas dans la liste",
  refund_of_unlink: "Retirer le lien",
  payment_expense: "À quoi il correspond",
  open_expense: "Ouvrir la dépense",
  payment_expense_other_project: "Cette dépense appartient à un autre projet.",
  payment_member_other_project: "L'un des deux ne fait pas partie de ce projet.",
  open_purchase: "Ouvrir l'achat",
  confirm_leave: "Quitter quand même ?",
  confirm_leave_entry: "Quitter et ouvrir celle-là ? Ce qui a été saisi ici n'est pas enregistré.",
  split: "Répartition",
  edit_split: "Modifier",
  done: "Terminé",
  add_description: "Ajouter une description",
  split_needs_amount: "Saisissez un montant pour voir la répartition.",
  description_placeholder: "Facultatif",
  split_total: "Total réparti",
  apply_rule: "Appliquer la règle de",
  group_rule: "du groupe",
  shares_mismatch: "Le total des parts doit égaler le montant.",
  participants: "Participants",
  members: "Membres",
  member_name: "Nom",
  remove_member: "Retirer du groupe",
  restore_member: "Réactiver",
  confirm_remove: "Confirmer ?",
  add: "Ajouter",
  close: "Fermer",
  ha_accounts: "Comptes Home Assistant",
  ha_accounts_hint: "Les comptes cochés participent au groupe et peuvent l'ouvrir.",
  no_ha_accounts: "Aucun compte trouvé.",
  admin_locked: "L'administrateur ne peut pas partir. Cédez le groupe, ou archivez-le.",
  cannot_remove_admin: "L'administrateur ne peut pas partir. Cédez le groupe, ou archivez-le.",
  make_admin: "Céder le groupe",
  confirm_make_admin: "Céder le groupe à cette personne ? Vous redevenez un membre ordinaire, et elle seule pourra le céder ou le supprimer.",
  admin_needs_account: "Seule une personne ayant un compte Home Assistant peut administrer un groupe.",
  dashboard: "Capteurs du tableau de bord",
  dashboard_hint: "Non. Home Assistant ne cloisonne pas les entités : tous les comptes de la maison liraient les soldes de ce groupe, membres ou non.",
  dashboard_on: "Mettre ce groupe sur le tableau de bord",
  dashboard_on_hint: "Un capteur par membre, et un qui dit s'il reste quelque chose dû. Lisibles par tous les comptes de la maison — pas seulement par les gens de ce groupe. La carte de solde n'en a pas besoin.",
  permissions: "Ce que les membres peuvent faire",
  permissions_hint: "Identique pour tout le monde dans le groupe. Vous et les administrateurs passez toujours au-dessus.",
  perm_manage_members: "Gérer les membres",
  perm_manage_members_hint: "Ajouter, retirer et renommer. Jamais qui est administrateur.",
  perm_manage_categories: "Gérer les catégories",
  perm_manage_categories_hint: "Créer et modifier les catégories et leurs règles.",
  perm_manage_group: "Modifier le groupe",
  perm_manage_group_hint: "Le renommer, changer sa règle par défaut, l'archiver.",
  perm_edit_others: "Modifier ce qui n'est pas à eux",
  perm_edit_others_hint: "Changer ou supprimer une dépense qu'un autre a saisie et payée.",
  not_allowed: "Le groupe ne vous autorise pas à faire ça.",
  archived_hint: "Ce groupe est archivé : plus rien ne peut y être ajouté.",
  guests: "Sans compte",
  guests_hint: "Ils portent des dépenses mais ne se connectent jamais.",
  no_account: "Sans compte",
  role_admin: "Administrateur",
  role_member: "Membre",
  new_payment: "Enregistrer un remboursement / dette",
  new_debt: "Inscrire une dette",
  fab_add: "Ajouter",
  fab_refund_hint: "Un magasin rend de l'argent",
  fab_reimburse: "Rembourser quelqu'un",
  fab_reimburse_hint: "De l'argent entre membres",
  fab_debt_hint: "Noter ce que quelqu'un doit",
  kind_label: "De quoi s'agit-il ?",
  kind_reimbursement: "Remboursement",
  kind_debt: "Dette",
  kind_expense: "Dépense",
  kind_shop_refund: "Remboursement d'enseigne",
  debt_who_owes: "Qui doit",
  debt_to_whom: "À qui",
  a_debt: "Dette",
  you: "Toi",
  edit_debt: "Modifier la dette",
  confirm_delete_debt: "Supprimer cette dette ? Elle cesse d'être due.",
  edit_payment: "Modifier le remboursement",
  from_member: "De",
  to_member: "Vers",
  history: "Historique",
  group_history: "Historique du groupe",
  no_history: "Rien d'enregistré pour l'instant.",
  history_created: "a ajouté",
  history_updated: "a modifié",
  history_deleted: "a supprimé",
  history_restored: "a restauré",
  restore_entry: "Restaurer",
  the_expense: "la dépense",
  the_payment: "le remboursement",
  the_group: "le groupe",
  the_category: "la catégorie",
  the_member: "le membre",
  field_name: "Nom",
  field_role: "Statut",
  permissions_none: "rien",
  yes: "Oui",
  no: "Non",
  someone: "Quelqu'un",
  loading: "Chargement…",
  error_generic: "Une erreur est survenue.",
  group_not_found: "Ce groupe n'existe plus.",
  group_archived: "Ce groupe est archivé.",
  member_not_found: "Ce membre n'existe plus.",
  member_already_in_group: "Ce membre fait déjà partie du groupe.",
  category_not_found: "Cette catégorie n'existe plus.",
  expense_not_found: "Cette dépense n'existe plus.",
  invalid_expense: "Cette dépense est invalide.",
  invalid_expense_shares: "Le total des parts ne correspond pas au montant.",
  invalid_split_rule: "Cette règle de répartition est invalide.",
  payment_not_found: "Ce remboursement n'existe plus.",
  invalid_payment: "Ce remboursement est invalide.",
  recurring_not_found: "Cette dépense récurrente n'existe plus.",
  invalid_recurring: "Cette dépense récurrente est invalide.",
  recurring_every: "Elle doit revenir au moins tous les 1 jour, semaine ou mois.",
  recurring_amount: "Une dépense récurrente a besoin d'un montant supérieur à zéro.",
  recurring_ends_before: "Une dépense récurrente ne peut pas se terminer avant de commencer.",
  recurring_paused: "Cette dépense récurrente est en pause.",
  occurrence_answered: "Quelqu'un l'a déjà ajoutée ou passée.",
  occurrence_incomplete: "Il manque à cette échéance sa dépense récurrente ou sa date.",
  currency_locked: "Ce groupe a déjà des dépenses : sa devise ne peut plus changer.",
  not_loaded: "L'intégration n'est pas chargée.",
  unknown_error: "Une erreur est survenue.",
  // Recurring expenses.
  to_confirm: "À confirmer",
  recurring_pays: "{name} paie",
  recurring_you_pay: "Tu paies",
  recurring_waiting: "{n} en attente",
  recurring_last: "la dernière fois",
  skip: "Passer",
  check_amount: "Vérifier le montant",
  recurring_expenses: "Dépenses récurrentes",
  repeat: "Répéter",
  repeat_never: "Jamais",
  every: "Tous les",
  unit_days: "jours",
  unit_weeks: "sem.",
  unit_months: "mois",
  every_day: "Tous les jours",
  every_days: "Tous les {n} jours",
  every_week: "Toutes les semaines",
  every_weeks: "Toutes les {n} semaines",
  every_month: "Tous les mois",
  every_months: "Tous les {n} mois",
  until: "Jusqu'au",
  no_end: "Sans fin",
  on_a_date: "Une date",
  repeat_hint: "Prochaine le {date} — chacune te sera proposée sur la page du groupe, à confirmer.",
  recurring_next: "Prochaine le {date}",
  recurring_waiting_since: "À confirmer depuis le {date}",
  status_paused: "En pause",
  status_ended: "Terminée",
  recurring_list_hint: "Touche une dépense pour changer son montant, sa fréquence ou qui la paie, la mettre en pause ou l'arrêter. Ce qui a déjà été ajouté ne bouge pas.",
  no_recurring: "Rien ne se répète pour l'instant. Coche « Répéter » en ajoutant une dépense.",
  occurrence_heading: "Échéance du {date} · {rhythm}",
  occurrence_hint: "La dernière fois : {amount}. Ce montant ne change que cette échéance.",
  skip_this_time: "Passer cette fois",
  edit_recurring: "Dépense récurrente",
  next_due: "Prochaine le",
  pause_it: "En pause pour l'instant",
  stop: "Arrêter",
  confirm_stop_recurring: "L'arrêter pour de bon ? Elle ne sera plus proposée. Ce qu'elle a déjà ajouté reste.",
  template_hint: "Les changements valent à partir de la prochaine. Ce qui a déjà été ajouté ne bouge pas.",
  the_recurring: "la dépense récurrente",
  history_skipped: "a passé une échéance de",
  history_count_expense_one: "{n} dépense",
  history_count_expense: "{n} dépenses",
  history_count_payment_one: "{n} remboursement",
  history_count_payment: "{n} remboursements",
  history_count_category_one: "{n} catégorie",
  history_count_category: "{n} catégories",
  history_count_member_one: "{n} membre",
  history_count_member: "{n} membres",
  history_count_recurring_one: "{n} dépense récurrente",
  history_count_recurring: "{n} dépenses récurrentes",
  history_share_out: "{name} ne partage plus",
  history_share_in: "{name} partage aussi",
  history_share_each: "chacun {before} → {after}",
  repeats: "Se répète",
  open_recurring: "Modifier la répétition",
  recurring_stopped: "Ne se répète plus",
  fewer: "Moins souvent",
  more_often: "Plus souvent",
  view_list: "Liste",
  view_calendar: "Calendrier",
  calendar_spent: "{amount} dépensés",
  calendar_payments: "Remboursement",
  calendar_nothing: "Rien ce jour-là.",
  calendar_previous: "Mois précédent",
  calendar_next: "Mois suivant",
  used_once: "une fois",
  used_times: "{n} fois",
  expense_title_empty: "Une dépense a besoin d'un intitulé.",
  correction_one_field: "Une correction change une chose à la fois.",
  correction_needs_rule: "Cette dépense n'a pas de règle de répartition pour un nouveau montant : ouvre-la pour la corriger.",
  correction_changes_sign: "Une correction ne peut pas changer un achat en remboursement.",
  check_expenses: "Vérifier les dépenses",
  check_amounts: "Montants inhabituels",
  check_names: "Noms écrits autrement",
  check_duplicates: "Doublons possibles",
  check_categories: "Catégorie inhabituelle",
  check_usual: "Ses {n} autres achats : {range}",
  check_usual_slip: "Ses {n} autres achats : {range}. Une virgule oubliée ?",
  check_right: "C'est juste",
  check_set_amount: "Mettre {amount}",
  check_fix: "Corriger…",
  check_names_hint: "Écrit de {n} façons. Corrige l'intitulé de chacun :",
  check_names_count: "{n} dépenses",
  check_names_count_one: "1 dépense",
  check_written: "Écrit « {title} »",
  check_leave: "Laisser",
  check_correct: "Corriger les {n}",
  check_correct_one: "Corriger",
  check_twice: "Deux fois le {date} · {name} a payé",
  check_two_purchases: "Ce sont deux achats",
  check_delete_one: "Supprimer l'une",
  check_category_usual: "{date} en {category} ; d'habitude en {usual} ({n} fois)",
  check_category_none: "{date} sans catégorie ; d'habitude en {usual} ({n} fois)",
  check_set_category: "Mettre en {category}",
  check_hint: "Rien ne change sans ton accord, et chaque correction reste dans l'historique. « C'est juste » retire l'alerte pour de bon.",
  check_nothing: "Rien à vérifier : aucune erreur trouvée."
}, Si = {
  app_title: "Geteilte Ausgaben",
  groups: "Gruppen",
  no_groups: "Noch keine Gruppe. Erstelle eine, um zu beginnen.",
  new_group: "Neue Gruppe",
  edit_group: "Gruppe bearbeiten",
  group_details: "Gruppe",
  all_groups: "Alle Gruppen",
  more: "Mehr",
  delete_group: "Diese Gruppe löschen",
  create_group: "Gruppe erstellen",
  group_name: "Gruppenname",
  description: "Beschreibung",
  currency: "Währung",
  archived: "Archiviert",
  archive: "Diese Gruppe archivieren",
  restore: "Diese Gruppe wiederherstellen",
  delete: "Löschen",
  cancel: "Abbrechen",
  save: "Speichern",
  create: "Erstellen",
  statistics: "Statistiken",
  period_month: "Monat",
  period_year: "Jahr",
  period_all: "Gesamt",
  stat_previous: "Vorheriger Zeitraum",
  stat_next: "Nächster Zeitraum",
  stat_spent_month: "Ausgegeben im {month}",
  stat_spent_year: "Ausgegeben im Jahr {year}",
  stat_spent_all: "Ausgegeben seit Beginn",
  stat_change: "{change} gegenüber {month}",
  stat_per_month: "Im Schnitt {amount} pro Monat",
  your_share: "Dein Anteil",
  stat_yours: "Deine Bilanz",
  stat_mine_paid: "Von dir bezahlte Ausgaben",
  stat_mine_refunds: "Erhaltene Rückerstattungen",
  stat_mine_given: "Deine Rückzahlungen",
  stat_mine_received: "Erhaltene Rückzahlungen",
  stat_mine_out: "Aus deiner Tasche",
  stat_mine_owed_to: "Zu deinen Gunsten eingetragene Schulden",
  stat_mine_owed_by: "Zu deinen Lasten eingetragene Schulden",
  stat_balance_up: "Dein Saldo ist um {amount} gestiegen",
  stat_balance_down: "Dein Saldo ist um {amount} gesunken",
  stat_balance_same: "Dein Saldo ist gleich geblieben",
  by_category: "Nach Kategorie",
  stat_where: "Wohin das Geld ging",
  stat_back: "Zurück zur Statistik",
  stat_chart_bars: "Balken",
  stat_chart_pie: "Kreis",
  stat_trend: "Monat für Monat",
  stat_average: "Durchschnitt: {amount} pro Monat",
  stat_who_paid: "Wer hat was bezahlt",
  stat_paid_share: "hat {paid} bezahlt · Anteil {share}",
  stat_more: "mehr als der eigene Anteil",
  stat_less: "weniger als der eigene Anteil",
  stat_exact: "genau der eigene Anteil",
  stat_not_settling: "Rückzahlungen zwischen Mitgliedern zählen hier nicht: Was noch offen ist, steht auf der Gruppenseite.",
  current_balance: "Aktueller Saldo",
  open_group: "Gruppe öffnen",
  card_group: "Gruppe",
  card_group_last: "Die zuletzt geöffnete Gruppe",
  card_title: "Kartentitel",
  card_add_button: "Schaltfläche zum Hinzufügen anzeigen",
  must_receive: "erhält",
  must_pay: "zahlt",
  you_owe: "Du schuldest",
  you_are_owed: "Man schuldet dir",
  owes_you: "schuldet dir",
  you_are_settled: "Du bist ausgeglichen.",
  detailed_balances: "Detaillierte Salden anzeigen",
  no_activity: "Es ist noch nichts passiert.",
  search: "Ausgabe, Person oder Betrag suchen…",
  search_open: "Suchen",
  search_close: "Suche schließen",
  no_match: "Kein Treffer.",
  a_settlement: "Rückzahlung",
  see_all: "Alle anzeigen",
  action_add_expense: "Ausgabe hinzufügen",
  fab_hint: "Ausgabe hinzufügen — ziehen zum Zurückzahlen",
  categories: "Kategorien",
  no_categories: "Noch keine Kategorie. Eine Kategorie trägt eine Standard-Aufteilungsregel.",
  new_category: "Neue Kategorie",
  default_category: "Standardkategorie",
  default_category_hint: "Eine neue Ausgabe öffnet sich mit dieser. Nur eine pro Gruppe.",
  default_category_tag: "Standard",
  edit_category: "Kategorie bearbeiten",
  category_name: "Name",
  color: "Farbe",
  pick_color: "Farbe ändern",
  avatar: "Avatar",
  avatar_photo: "Home-Assistant-Foto",
  avatar_initials: "Initialen",
  color_auto: "Automatisch",
  color_none: "Keine",
  color_search: "Farbe suchen",
  color_blue: "Blau",
  color_teal: "Petrol",
  color_green: "Grün",
  color_olive: "Oliv",
  color_amber: "Bernstein",
  color_brown: "Braun",
  color_red: "Rot",
  color_pink: "Rosa",
  color_plum: "Pflaume",
  color_purple: "Lila",
  color_indigo: "Indigo",
  color_slate: "Schiefer",
  color_auto_short: "AUTO",
  icon: "Symbol",
  icon_color: "Symbolfarbe",
  icon_hint: "Suche nach Name oder danach, was es darstellt, zum Beispiel cart.",
  icon_search: "Symbol suchen…",
  icon_list_failed: "Die Symbolliste konnte nicht geladen werden. Gib von Hand einen mdi:-Namen ein.",
  default_split: "Standardaufteilung",
  split_how: "Wie wird geteilt?",
  split_who_pays: "Wer zahlt was",
  split_untouched_hint: "Tippe einen Betrag ein, um ihn festzulegen. Der Rest wird geteilt.",
  split_reset: "Zurücksetzen",
  split_over_amount: "Das übersteigt den Betrag der Ausgabe.",
  split_default: "Standardregel",
  split_default_example: "z. B. die Kategorie sagt 60 / 40, also diese auch.",
  split_equal_example: "z. B. 90 auf drei: 30 pro Person.",
  split_exact_example: "z. B. Michel 12, André 14, der Rest für den, der bezahlt hat.",
  split_percent_example: "z. B. 60 / 40 — bei 100 sind das 60 und 40, bei 30 sind es 18 und 12.",
  split_partial_example: "z. B. 10 geteilt bei 85 Einkauf: 5 pro Person, und die restlichen 75 für den, der bezahlt hat.",
  split_custom_example: "z. B. 10 geteilt, dann 8 für den einen und 4 für den anderen.",
  default_from_category: "Was die Kategorie sagt, oder die Gruppe, wenn sie nichts sagt.",
  default_from_group: "Was die Gruppe für Ausgaben ohne Kategorie sagt.",
  split_equal: "Gleiche Anteile",
  split_equal_between: "Zu gleichen Teilen unter {count} · je {amount}",
  split_exact: "Genaue Beträge",
  split_shared_lower: "geteilt",
  rule_from_group: "Standardregel",
  no_category_rule: "Regel ohne Kategorie",
  no_category_rule_hint: "Gilt für eine Ausgabe ohne Kategorie und für jede Kategorie, die keine eigene Regel hat.",
  split_percent: "Prozentsätze",
  split_percent_hint: "Der Anteil, den jeder schuldet. Leer lassen, um einen gleichen Anteil vom Rest zu nehmen.",
  split_percent_total: "Gesamt",
  split_percent_over: "Mehr als die gesamte Ausgabe.",
  split_partial: "Einen Teil teilen",
  split_custom: "Benutzerdefiniert",
  split_custom_hint: "Alles, was die Regeln können. Für die Fälle, die die drei oben nicht abdecken.",
  split_shared_all: "Die ganze Ausgabe",
  split_shared_all_hint: "Leer lassen, um alles zu teilen.",
  split_rest_between: "Was übrig bleibt, geht an",
  split_rest_between_hint: "Kreuze an, wer es nimmt. Ein Betrag ist genau, ein leeres Feld ein gleicher Anteil. Niemand angekreuzt: Wer bezahlt hat, nimmt alles.",
  split_equal_hint: "Zu gleichen Teilen unter den Angekreuzten geteilt.",
  split_exact_hint: "Was jeder schuldet. Leer lassen, um einen gleichen Anteil vom Rest zu nehmen.",
  split_shared_amount: "Zu teilender Betrag",
  split_shared_between: "Geteilt zwischen",
  split_rest_for: "Der Rest ist für",
  split_rest_payer: "Wer bezahlt hat",
  split_the_rest_short: "der Rest",
  rule_invalid: "Diese Regel kann nicht aufgelöst werden.",
  balance_settled: "Alles ist ausgeglichen.",
  to: "an",
  settle_up: "Ausgleichen",
  expenses: "Ausgaben",
  no_expenses: "Noch keine Ausgabe.",
  new_expense: "Neue Ausgabe",
  edit_expense: "Ausgabe bearbeiten",
  new_refund: "Neue Rückerstattung",
  edit_refund: "Rückerstattung bearbeiten",
  refunded_to: "Erstattet an",
  confirm_delete: "Bestätigen?",
  confirm_delete_expense: "Diese Ausgabe löschen? Ihre Anteile gehen mit. Der Verlauf behält sie und kann sie wiederherstellen.",
  confirm_delete_refund: "Diese Rückerstattung löschen? Ihre Anteile gehen mit. Der Verlauf behält sie und kann sie wiederherstellen.",
  confirm_delete_payment: "Diese Rückzahlung löschen? Die damit beglichene Schuld kommt zurück.",
  expense_title: "Bezeichnung",
  expense_title_example: "Wocheneinkauf",
  refund_title_example: "Rückgabe Schuhe",
  amount: "Betrag",
  currency_label: "Währung",
  rate_heading: "Wechselkurs",
  rate_label: "Kurs",
  rate_of_day: "Kurs vom",
  rate_stale: "Nicht der heutige Kurs — dieser ist vom",
  rate_manual: "Von Hand eingegeben",
  rate_needed: "Ein Kurs wird benötigt.",
  rate_retry: "Erneut versuchen",
  converts_to: "entspricht",
  invalid_exchange_rate: "Dieser Kurs ist unbrauchbar.",
  exchange_rate_unavailable: "Kein Kurs für diese Währungen gefunden.",
  rate_not_a_rate: "Das ist kein Kurs.",
  rate_not_positive: "Ein Kurs muss größer als null sein.",
  rate_implausible: "Dieser Kurs ist viel zu groß. Prüfe das Komma.",
  rate_too_precise: "Ein Kurs hat höchstens sechs Dezimalstellen.",
  rate_service_unreachable: "Der Kursdienst ist nicht erreichbar. Gib einen Kurs ein, um fortzufahren: er dient als Referenz.",
  rate_unknown_currency: "Der Kursdienst führt dieses Währungspaar nicht. Gib einen Kurs ein, um fortzufahren: er dient als Referenz.",
  paid_by: "Bezahlt von",
  date: "Datum",
  category: "Kategorie",
  no_category: "Ohne Kategorie",
  refund_of: "Rückzahlung für",
  refunds: "Zurückerhalten",
  expense_amount_zero: "Eine Ausgabe braucht einen Betrag.",
  shares_none: "Jemand muss diese Ausgabe tragen.",
  share_negative: "Ein Anteil kann nicht negativ sein.",
  refund_share_positive: "Bei einer Rückzahlung kommt jeder Anteil zurück.",
  shares_do_not_add_up: "Die Anteile ergeben nicht den Betrag.",
  payment_amount_positive: "Eine Zahlung braucht einen Betrag über null.",
  payment_to_self: "Das sind dieselben beiden Personen.",
  refund_only: "Nur eine Rückzahlung kann Geld auf eine Ausgabe zurückgeben.",
  refund_other_project: "Diese Ausgabe gehört zu einem anderen Projekt.",
  refund_of_refund: "Eine Rückzahlung kann keine andere Rückzahlung erstatten.",
  refund_exceeds_expense: "Das gibt mehr zurück als die erstattete Ausgabe.",
  split_no_members: "In dieser Gruppe ist niemand, auf den sich das aufteilen ließe.",
  split_payer_not_member: "Wer bezahlt hat, muss zur Gruppe gehören.",
  split_envelope_negative: "Der geteilte Betrag darf nicht negativ sein.",
  split_unknown_member: "Jemand in dieser Aufteilung gehört nicht mehr zur Gruppe.",
  split_fixed_negative: "Ein Betrag der Aufteilung darf nicht negativ sein.",
  split_percent_negative: "Ein Prozentsatz der Aufteilung darf nicht negativ sein.",
  split_remainder_nobody: "Es ist niemand mehr da, der den Rest übernimmt.",
  split_both_amount_and_share: "Dieselbe Person steht sowohl für einen Betrag als auch für einen Prozentsatz.",
  split_remainder_exceeds: "Das Vorgemerkte ist mehr als der Rest.",
  split_remainder_short: "Der Rest bleibt offen: niemand übernimmt, was die Prozentsätze übrig lassen.",
  refund_of_nothing: "Keine bestimmte Ausgabe",
  refund_of_missing: "Die hier genannte Ausgabe steht nicht auf der Liste",
  refund_of_unlink: "Verknüpfung entfernen",
  payment_expense: "Wofür er war",
  open_expense: "Die Ausgabe öffnen",
  payment_expense_other_project: "Diese Ausgabe gehört zu einem anderen Projekt.",
  payment_member_other_project: "Eine dieser beiden Personen gehört nicht zu diesem Projekt.",
  open_purchase: "Den Kauf öffnen",
  confirm_leave: "Trotzdem verlassen?",
  confirm_leave_entry: "Verlassen und jene öffnen? Was hier eingegeben wurde, wird nicht gespeichert.",
  split: "Aufteilung",
  edit_split: "Ändern",
  done: "Fertig",
  add_description: "Beschreibung hinzufügen",
  split_needs_amount: "Gib einen Betrag ein, um die Aufteilung zu sehen.",
  description_placeholder: "Optional",
  split_total: "Aufgeteilt gesamt",
  apply_rule: "Regel anwenden von",
  group_rule: "der Gruppe",
  shares_mismatch: "Die Summe der Anteile muss dem Betrag entsprechen.",
  participants: "Teilnehmer",
  members: "Mitglieder",
  member_name: "Name",
  remove_member: "Aus der Gruppe entfernen",
  restore_member: "Wieder aktivieren",
  confirm_remove: "Bestätigen?",
  add: "Hinzufügen",
  close: "Schließen",
  ha_accounts: "Home-Assistant-Konten",
  ha_accounts_hint: "Die angekreuzten Konten nehmen an der Gruppe teil und können sie öffnen.",
  no_ha_accounts: "Kein Konto gefunden.",
  admin_locked: "Der Administrator kann nicht gehen. Gib die Gruppe zuerst ab oder archiviere sie.",
  cannot_remove_admin: "Der Administrator kann nicht gehen. Gib die Gruppe zuerst ab oder archiviere sie.",
  make_admin: "Gruppe abgeben",
  confirm_make_admin: "Die Gruppe an diese Person abgeben? Du wirst wieder ein gewöhnliches Mitglied, und nur sie kann diese abgeben oder löschen.",
  admin_needs_account: "Nur eine Person mit einem Home-Assistant-Konto kann eine Gruppe verwalten.",
  dashboard: "Dashboard-Sensoren",
  dashboard_hint: "Nein. Home Assistant schottet Entitäten nicht ab: alle Konten im Haus würden die Salden dieser Gruppe lesen, Mitglied oder nicht.",
  dashboard_on: "Diese Gruppe aufs Dashboard bringen",
  dashboard_on_hint: "Ein Sensor pro Mitglied und einer, der sagt, ob noch etwas geschuldet wird. Lesbar für alle Konten im Haus — nicht nur für die Leute in dieser Gruppe. Die Saldo-Karte braucht das nicht.",
  permissions: "Was Mitglieder dürfen",
  permissions_hint: "Für alle in der Gruppe gleich. Du und die Administratoren stehen immer darüber.",
  perm_manage_members: "Mitglieder verwalten",
  perm_manage_members_hint: "Personen hinzufügen, entfernen und umbenennen. Nie, wer Administrator ist.",
  perm_manage_categories: "Kategorien verwalten",
  perm_manage_categories_hint: "Die Kategorien und ihre Regeln erstellen und ändern.",
  perm_manage_group: "Gruppe bearbeiten",
  perm_manage_group_hint: "Es umbenennen, seine Standardregel ändern, es archivieren.",
  perm_edit_others: "Ändern, was nicht ihnen gehört",
  perm_edit_others_hint: "Eine Ausgabe ändern oder löschen, die jemand anderes erfasst und bezahlt hat.",
  not_allowed: "Die Gruppe erlaubt dir das nicht.",
  archived_hint: "Diese Gruppe ist archiviert: es kann nichts mehr hinzugefügt werden.",
  guests: "Ohne Konto",
  guests_hint: "Sie tragen Ausgaben, melden sich aber nie an.",
  no_account: "Ohne Konto",
  role_admin: "Administrator",
  role_member: "Mitglied",
  new_payment: "Rückzahlung / Schuld erfassen",
  new_debt: "Eine Schuld eintragen",
  fab_add: "Hinzufügen",
  fab_refund_hint: "Ein Geschäft erstattet Geld",
  fab_reimburse: "Jemandem Geld zurückgeben",
  fab_reimburse_hint: "Geld zwischen Mitgliedern",
  fab_debt_hint: "Notieren, was jemand schuldet",
  kind_label: "Worum geht es?",
  kind_reimbursement: "Rückzahlung",
  kind_debt: "Schuld",
  kind_expense: "Ausgabe",
  kind_shop_refund: "Rückerstattung",
  debt_who_owes: "Wer schuldet",
  debt_to_whom: "An wen",
  a_debt: "Schuld",
  you: "Du",
  edit_debt: "Schuld bearbeiten",
  confirm_delete_debt: "Diese Schuld löschen? Sie wird nicht mehr geschuldet.",
  edit_payment: "Rückzahlung bearbeiten",
  from_member: "Von",
  to_member: "An",
  history: "Verlauf",
  group_history: "Gruppenverlauf",
  no_history: "Noch nichts aufgezeichnet.",
  history_created: "hat hinzugefügt",
  history_updated: "hat geändert",
  history_deleted: "hat gelöscht",
  history_restored: "hat wiederhergestellt",
  restore_entry: "Wiederherstellen",
  the_expense: "die Ausgabe",
  the_payment: "die Rückzahlung",
  the_group: "die Gruppe",
  the_category: "die Kategorie",
  the_member: "das Mitglied",
  field_name: "Name",
  field_role: "Status",
  permissions_none: "nichts",
  yes: "Ja",
  no: "Nein",
  someone: "Jemand",
  loading: "Wird geladen…",
  error_generic: "Etwas ist schiefgelaufen.",
  group_not_found: "Diese Gruppe existiert nicht mehr.",
  group_archived: "Diese Gruppe ist archiviert.",
  member_not_found: "Dieses Mitglied existiert nicht mehr.",
  member_already_in_group: "Dieses Mitglied gehört bereits zur Gruppe.",
  category_not_found: "Diese Kategorie existiert nicht mehr.",
  expense_not_found: "Diese Ausgabe existiert nicht mehr.",
  invalid_expense: "Diese Ausgabe ist ungültig.",
  invalid_expense_shares: "Die Summe der Anteile entspricht nicht dem Betrag.",
  invalid_split_rule: "Diese Aufteilungsregel ist ungültig.",
  payment_not_found: "Diese Rückzahlung existiert nicht mehr.",
  invalid_payment: "Diese Rückzahlung ist ungültig.",
  recurring_not_found: "Diese wiederkehrende Ausgabe existiert nicht mehr.",
  invalid_recurring: "Diese wiederkehrende Ausgabe ist ungültig.",
  recurring_every: "Sie muss sich mindestens alle 1 Tag, Woche oder Monat wiederholen.",
  recurring_amount: "Eine wiederkehrende Ausgabe braucht einen Betrag über null.",
  recurring_ends_before: "Eine wiederkehrende Ausgabe kann nicht vor ihrem Beginn enden.",
  recurring_paused: "Diese wiederkehrende Ausgabe ist pausiert.",
  occurrence_answered: "Jemand hat sie bereits hinzugefügt oder übersprungen.",
  occurrence_incomplete: "Diesem Termin fehlt seine wiederkehrende Ausgabe oder sein Datum.",
  currency_locked: "Diese Gruppe hat bereits Ausgaben: ihre Währung kann sich nicht mehr ändern.",
  not_loaded: "Die Integration ist nicht geladen.",
  unknown_error: "Etwas ist schiefgelaufen.",
  // Recurring expenses.
  to_confirm: "Zu bestätigen",
  recurring_pays: "{name} zahlt",
  recurring_you_pay: "Du zahlst",
  recurring_waiting: "{n} offen",
  recurring_last: "zuletzt",
  skip: "Überspringen",
  check_amount: "Betrag prüfen",
  recurring_expenses: "Wiederkehrende Ausgaben",
  repeat: "Wiederholen",
  repeat_never: "Nie",
  every: "Alle",
  unit_days: "Tage",
  unit_weeks: "Wo.",
  unit_months: "Monate",
  every_day: "Jeden Tag",
  every_days: "Alle {n} Tage",
  every_week: "Jede Woche",
  every_weeks: "Alle {n} Wochen",
  every_month: "Jeden Monat",
  every_months: "Alle {n} Monate",
  until: "Bis",
  no_end: "Ohne Ende",
  on_a_date: "Ein Datum",
  repeat_hint: "Nächste am {date} — jede wird dir auf der Gruppenseite zum Bestätigen vorgeschlagen.",
  recurring_next: "Nächste am {date}",
  recurring_waiting_since: "Zu bestätigen seit {date}",
  status_paused: "Pausiert",
  status_ended: "Beendet",
  recurring_list_hint: "Tippe auf eine, um Betrag, Häufigkeit oder Zahler zu ändern, sie zu pausieren oder zu beenden. Bereits Hinzugefügtes bleibt, wie es ist.",
  no_recurring: "Noch wiederholt sich nichts. Hake „Wiederholen“ an, wenn du eine Ausgabe hinzufügst.",
  occurrence_heading: "Fällig am {date} · {rhythm}",
  occurrence_hint: "Zuletzt: {amount}. Das ändert nur diesen Termin.",
  skip_this_time: "Diesmal überspringen",
  edit_recurring: "Wiederkehrende Ausgabe",
  next_due: "Nächste am",
  pause_it: "Vorerst pausiert",
  stop: "Beenden",
  confirm_stop_recurring: "Endgültig beenden? Sie wird nicht mehr vorgeschlagen. Was sie bereits hinzugefügt hat, bleibt.",
  template_hint: "Änderungen gelten ab der nächsten. Bereits Hinzugefügtes bleibt, wie es ist.",
  the_recurring: "die wiederkehrende Ausgabe",
  history_skipped: "hat einen Termin übersprungen:",
  history_count_expense_one: "{n} Ausgabe",
  history_count_expense: "{n} Ausgaben",
  history_count_payment_one: "{n} Rückzahlung",
  history_count_payment: "{n} Rückzahlungen",
  history_count_category_one: "{n} Kategorie",
  history_count_category: "{n} Kategorien",
  history_count_member_one: "{n} Mitglied",
  history_count_member: "{n} Mitglieder",
  history_count_recurring_one: "{n} wiederkehrende Ausgabe",
  history_count_recurring: "{n} wiederkehrende Ausgaben",
  history_share_out: "{name} teilt nicht mehr",
  history_share_in: "{name} teilt jetzt mit",
  history_share_each: "je {before} → {after}",
  repeats: "Wiederholt sich",
  open_recurring: "Wiederholung ändern",
  recurring_stopped: "Wiederholt sich nicht mehr",
  fewer: "Seltener",
  more_often: "Öfter",
  view_list: "Liste",
  view_calendar: "Kalender",
  calendar_spent: "{amount} ausgegeben",
  calendar_payments: "Rückzahlung",
  calendar_nothing: "An diesem Tag nichts.",
  calendar_previous: "Vorheriger Monat",
  calendar_next: "Nächster Monat",
  used_once: "einmal",
  used_times: "{n}-mal",
  expense_title_empty: "Eine Ausgabe braucht eine Bezeichnung.",
  correction_one_field: "Eine Korrektur ändert eine Sache auf einmal.",
  correction_needs_rule: "Diese Ausgabe hat keine Aufteilungsregel für einen neuen Betrag: Öffne sie, um sie zu korrigieren.",
  correction_changes_sign: "Eine Korrektur kann keinen Kauf in eine Erstattung verwandeln.",
  check_expenses: "Ausgaben prüfen",
  check_amounts: "Ungewöhnliche Beträge",
  check_names: "Anders geschriebene Namen",
  check_duplicates: "Mögliche Doppelte",
  check_categories: "Ungewöhnliche Kategorie",
  check_usual: "Die {n} anderen Einkäufe: {range}",
  check_usual_slip: "Die {n} anderen Einkäufe: {range}. Ein verrutschtes Komma?",
  check_right: "Stimmt so",
  check_set_amount: "Auf {amount} setzen",
  check_fix: "Korrigieren…",
  check_names_hint: "Auf {n} Arten geschrieben. Korrigiere jeden Titel:",
  check_names_count: "{n} Ausgaben",
  check_names_count_one: "1 Ausgabe",
  check_written: "Geschrieben „{title}“",
  check_leave: "Lassen",
  check_correct: "{n} korrigieren",
  check_correct_one: "Korrigieren",
  check_twice: "Zweimal am {date} · {name} hat bezahlt",
  check_two_purchases: "Zwei Käufe",
  check_delete_one: "Eine löschen",
  check_category_usual: "{date} unter {category}; sonst unter {usual} ({n}-mal)",
  check_category_none: "{date} ohne Kategorie; sonst unter {usual} ({n}-mal)",
  check_set_category: "Unter {category} ablegen",
  check_hint: "Nichts ändert sich ohne deine Zustimmung, und jede Korrektur bleibt im Verlauf. „Stimmt so“ entfernt den Hinweis für immer.",
  check_nothing: "Nichts zu prüfen: kein Fehler gefunden."
}, Ei = {
  app_title: "Gedeelde uitgaven",
  groups: "Groepen",
  no_groups: "Nog geen groep. Maak er een om te beginnen.",
  new_group: "Nieuwe groep",
  edit_group: "Groep bewerken",
  group_details: "Groep",
  all_groups: "Alle groepen",
  more: "Meer",
  delete_group: "Deze groep verwijderen",
  create_group: "Groep aanmaken",
  group_name: "Groepsnaam",
  description: "Beschrijving",
  currency: "Valuta",
  archived: "Gearchiveerd",
  archive: "Deze groep archiveren",
  restore: "Deze groep herstellen",
  delete: "Verwijderen",
  cancel: "Annuleren",
  save: "Opslaan",
  create: "Aanmaken",
  statistics: "Statistieken",
  period_month: "Maand",
  period_year: "Jaar",
  period_all: "Alles",
  stat_previous: "Vorige periode",
  stat_next: "Volgende periode",
  stat_spent_month: "Uitgegeven in {month}",
  stat_spent_year: "Uitgegeven in {year}",
  stat_spent_all: "Uitgegeven sinds het begin",
  stat_change: "{change} ten opzichte van {month}",
  stat_per_month: "Gemiddeld {amount} per maand",
  your_share: "Jouw deel",
  stat_yours: "Jouw overzicht",
  stat_mine_paid: "Uitgaven die jij betaalde",
  stat_mine_refunds: "Terugbetalingen van winkels",
  stat_mine_given: "Terugbetalingen door jou",
  stat_mine_received: "Ontvangen terugbetalingen",
  stat_mine_out: "Uit je eigen zak",
  stat_mine_owed_to: "Schulden genoteerd in jouw voordeel",
  stat_mine_owed_by: "Schulden genoteerd ten laste van jou",
  stat_balance_up: "Je saldo is met {amount} gestegen",
  stat_balance_down: "Je saldo is met {amount} gedaald",
  stat_balance_same: "Je saldo is gelijk gebleven",
  by_category: "Per categorie",
  stat_where: "Waar het geld heenging",
  stat_back: "Terug naar de statistieken",
  stat_chart_bars: "Balken",
  stat_chart_pie: "Taart",
  stat_trend: "Maand per maand",
  stat_average: "Gemiddelde: {amount} per maand",
  stat_who_paid: "Wie heeft wat betaald",
  stat_paid_share: "betaalde {paid} · deel {share}",
  stat_more: "meer dan het eigen deel",
  stat_less: "minder dan het eigen deel",
  stat_exact: "precies het eigen deel",
  stat_not_settling: "Terugbetalingen tussen leden tellen hier niet mee: wat nog openstaat, staat op de groepspagina.",
  current_balance: "Huidig saldo",
  open_group: "Groep openen",
  card_group: "Groep",
  card_group_last: "De laatst geopende groep",
  card_title: "Kaarttitel",
  card_add_button: "Knop voor toevoegen tonen",
  must_receive: "moet ontvangen",
  must_pay: "moet betalen",
  you_owe: "Jij bent schuldig",
  you_are_owed: "Men is jou schuldig",
  owes_you: "is jou schuldig",
  you_are_settled: "Je bent bij.",
  detailed_balances: "Bekijk gedetailleerde saldi",
  no_activity: "Er is nog niets gebeurd.",
  search: "Uitgave, persoon of bedrag…",
  search_open: "Zoeken",
  search_close: "Zoeken sluiten",
  no_match: "Geen resultaten.",
  a_settlement: "Terugbetaling",
  see_all: "Alles bekijken",
  action_add_expense: "Uitgave toevoegen",
  fab_hint: "Voeg een uitgave toe — sleep om terug te betalen",
  categories: "Categorieën",
  no_categories: "Geen categorie. Een categorie draagt een standaard verdeelregel.",
  new_category: "Nieuwe categorie",
  default_category: "Standaardcategorie",
  default_category_hint: "Een nieuwe uitgave opent op deze. Eén per groep.",
  default_category_tag: "Standaard",
  edit_category: "Categorie bewerken",
  category_name: "Naam",
  color: "Kleur",
  pick_color: "Kleur wijzigen",
  avatar: "Avatar",
  avatar_photo: "Home Assistant-foto",
  avatar_initials: "Initialen",
  color_auto: "Automatisch",
  color_none: "Geen",
  color_search: "Kleur zoeken",
  color_blue: "Blauw",
  color_teal: "Blauwgroen",
  color_green: "Groen",
  color_olive: "Olijf",
  color_amber: "Amber",
  color_brown: "Bruin",
  color_red: "Rood",
  color_pink: "Roze",
  color_plum: "Pruim",
  color_purple: "Paars",
  color_indigo: "Indigo",
  color_slate: "Leigrijs",
  color_auto_short: "AUTO",
  icon: "Pictogram",
  icon_color: "Pictogramkleur",
  icon_hint: "Zoek op naam of op wat het voorstelt, bijvoorbeeld cart.",
  icon_search: "Een pictogram zoeken…",
  icon_list_failed: "De lijst met pictogrammen kon niet worden geladen. Typ zelf een mdi:-naam.",
  default_split: "Standaardverdeling",
  split_how: "Hoe verdelen?",
  split_who_pays: "Wie betaalt wat",
  split_untouched_hint: "Typ een bedrag om het vast te zetten. De rest wordt verdeeld.",
  split_reset: "Opnieuw instellen",
  split_over_amount: "Dit gaat het bedrag van de uitgave te boven.",
  split_default: "Standaardregel",
  split_default_example: "bijv. de categorie zegt 60 / 40, dus deze ook.",
  split_equal_example: "bijv. 90 met drie: 30 elk.",
  split_exact_example: "bijv. Michel 12, André 14, de rest voor wie betaald heeft.",
  split_percent_example: "bijv. 60 / 40 — op 100 is dat 60 en 40, op 30 is het 18 en 12.",
  split_partial_example: "bijv. 10 gedeeld op 85 boodschappen: 5 elk, en de overige 75 voor wie betaald heeft.",
  split_custom_example: "bijv. 10 gedeeld, dan 8 voor de een en 4 voor de ander.",
  default_from_category: "Wat de categorie zegt, of de groep als zij niets zegt.",
  default_from_group: "Wat de groep zegt voor uitgaven zonder categorie.",
  split_equal: "Gelijke delen",
  split_equal_between: "Gelijke delen over {count} · {amount} elk",
  split_exact: "Exacte bedragen",
  split_shared_lower: "gedeeld",
  rule_from_group: "Standaardregel",
  no_category_rule: "Regel zonder categorie",
  no_category_rule_hint: "Geldt voor een uitgave zonder categorie, en voor elke categorie die geen eigen regel heeft.",
  split_percent: "Percentages",
  split_percent_hint: "Het deel dat ieder moet. Laat leeg om een gelijk deel van de rest te nemen.",
  split_percent_total: "Totaal",
  split_percent_over: "Meer dan de hele uitgave.",
  split_partial: "Een deel delen",
  split_custom: "Aangepast",
  split_custom_hint: "Alles wat de regels kunnen. Bewaard voor de gevallen die de drie hierboven niet kunnen zeggen.",
  split_shared_all: "De hele uitgave",
  split_shared_all_hint: "Laat leeg om alles te delen.",
  split_rest_between: "Wat overblijft is voor",
  split_rest_between_hint: "Vink aan wie het krijgt. Een bedrag is exact, een leeg veld een gelijk deel. Niemand aangevinkt: wie betaald heeft krijgt alles.",
  split_equal_hint: "Gelijk verdeeld tussen de aangevinkte personen.",
  split_exact_hint: "Wat ieder moet. Laat leeg om een gelijk deel van de rest te nemen.",
  split_shared_amount: "Te delen bedrag",
  split_shared_between: "Verdeeld tussen",
  split_rest_for: "De rest is voor",
  split_rest_payer: "Wie betaald heeft",
  split_the_rest_short: "de rest",
  rule_invalid: "Deze regel kan niet worden opgelost.",
  balance_settled: "Alles is afgerekend.",
  to: "aan",
  settle_up: "Afrekenen",
  expenses: "Uitgaven",
  no_expenses: "Nog geen uitgave.",
  new_expense: "Nieuwe uitgave",
  edit_expense: "Uitgave bewerken",
  new_refund: "Terugbetaling van een winkel",
  edit_refund: "Terugbetaling van winkel bewerken",
  refunded_to: "Terugbetaald aan",
  confirm_delete: "Bevestigen?",
  confirm_delete_expense: "Deze uitgave verwijderen? De delen gaan ermee mee. De geschiedenis bewaart ze, en kan ze terughalen.",
  confirm_delete_refund: "Deze terugbetaling verwijderen? De delen gaan ermee mee. De geschiedenis bewaart ze, en kan ze terughalen.",
  confirm_delete_payment: "Deze terugbetaling verwijderen? De schuld die ze vereffende komt terug.",
  expense_title: "Titel",
  expense_title_example: "Boodschappen",
  refund_title_example: "Retour schoenen",
  amount: "Bedrag",
  currency_label: "Valuta",
  rate_heading: "Wisselkoers",
  rate_label: "Koers",
  rate_of_day: "Koers van",
  rate_stale: "Niet de koers van vandaag — deze is van",
  rate_manual: "Handmatig ingevoerd",
  rate_needed: "Er is een koers nodig.",
  rate_retry: "Opnieuw proberen",
  converts_to: "oftewel",
  invalid_exchange_rate: "Deze koers is onbruikbaar.",
  exchange_rate_unavailable: "Geen koers gevonden voor deze valuta's.",
  rate_not_a_rate: "Dit is geen koers.",
  rate_not_positive: "Een koers moet groter zijn dan nul.",
  rate_implausible: "Deze koers is veel te groot. Controleer de komma.",
  rate_too_precise: "Een koers heeft ten hoogste zes decimalen.",
  rate_service_unreachable: "De koersdienst is niet bereikbaar. Voer een koers in om door te gaan: hij wordt bewaard voor de volgende keer.",
  rate_unknown_currency: "De koersdienst kent dit valutapaar niet. Voer een koers in om door te gaan: hij wordt bewaard voor de volgende keer.",
  paid_by: "Betaald door",
  date: "Datum",
  category: "Categorie",
  no_category: "Zonder categorie",
  refund_of: "Terugbetaling van",
  refunds: "Teruggekregen",
  expense_amount_zero: "Een uitgave heeft een bedrag nodig.",
  shares_none: "Iemand moet deze uitgave dragen.",
  share_negative: "Een aandeel kan niet negatief zijn.",
  refund_share_positive: "Bij een terugbetaling komt elk aandeel terug.",
  shares_do_not_add_up: "De aandelen komen niet uit op het bedrag.",
  payment_amount_positive: "Een betaling heeft een bedrag boven nul nodig.",
  payment_to_self: "Dat zijn dezelfde twee personen.",
  refund_only: "Alleen een terugbetaling kan geld teruggeven op een uitgave.",
  refund_other_project: "Die uitgave hoort bij een ander project.",
  refund_of_refund: "Een terugbetaling kan geen andere terugbetaling vergoeden.",
  refund_exceeds_expense: "Dit geeft meer terug dan de uitgave die het vergoedt.",
  split_no_members: "Deze groep heeft niemand om het over te verdelen.",
  split_payer_not_member: "Wie betaald heeft, moet in de groep zitten.",
  split_envelope_negative: "Het gedeelde bedrag kan niet negatief zijn.",
  split_unknown_member: "Iemand in deze verdeling zit niet meer in de groep.",
  split_fixed_negative: "Een bedrag in de verdeling kan niet negatief zijn.",
  split_percent_negative: "Een percentage in de verdeling kan niet negatief zijn.",
  split_remainder_nobody: "Er is niemand over om de rest te nemen.",
  split_both_amount_and_share: "Dezelfde persoon staat voor zowel een bedrag als een percentage.",
  split_remainder_exceeds: "Wat is vastgelegd, is meer dan er over is.",
  split_remainder_short: "De rest blijft open: niemand neemt wat de percentages overlaten.",
  refund_of_nothing: "Geen specifieke uitgave",
  refund_of_missing: "De hier genoemde uitgave staat niet in de lijst",
  refund_of_unlink: "De koppeling verwijderen",
  payment_expense: "Waarvoor het was",
  open_expense: "De uitgave openen",
  payment_expense_other_project: "Die uitgave hoort bij een ander project.",
  payment_member_other_project: "Een van die twee hoort niet bij dit project.",
  open_purchase: "De aankoop openen",
  confirm_leave: "Toch weggaan?",
  confirm_leave_entry: "Weggaan en die openen? Wat hier is ingevuld, wordt niet bewaard.",
  split: "Verdeling",
  edit_split: "Wijzigen",
  done: "Klaar",
  add_description: "Een beschrijving toevoegen",
  split_needs_amount: "Voer een bedrag in om de verdeling te zien.",
  description_placeholder: "Optioneel",
  split_total: "Totaal verdeeld",
  apply_rule: "Pas de regel toe van",
  group_rule: "de groep",
  shares_mismatch: "Het totaal van de delen moet gelijk zijn aan het bedrag.",
  participants: "Deelnemers",
  members: "Leden",
  member_name: "Naam",
  remove_member: "Uit de groep verwijderen",
  restore_member: "Terughalen",
  confirm_remove: "Bevestigen?",
  add: "Toevoegen",
  close: "Sluiten",
  ha_accounts: "Home Assistant-accounts",
  ha_accounts_hint: "Aangevinkte accounts nemen deel aan deze groep en kunnen deze openen.",
  no_ha_accounts: "Geen account gevonden.",
  admin_locked: "De beheerder kan niet vertrekken. Draag de groep eerst over, of archiveer deze.",
  cannot_remove_admin: "De beheerder kan niet vertrekken. Draag de groep eerst over, of archiveer deze.",
  make_admin: "Groep overdragen",
  confirm_make_admin: "De groep aan deze persoon overdragen? Je wordt een gewoon lid, en alleen zij kan deze overdragen of verwijderen.",
  admin_needs_account: "Alleen iemand met een Home Assistant-account kan een groep beheren.",
  dashboard: "Dashboardsensoren",
  dashboard_hint: "Nee. Home Assistant schermt entiteiten niet af: alle accounts in huis zouden de saldi van deze groep lezen, lid of niet.",
  dashboard_on: "Deze groep op het dashboard zetten",
  dashboard_on_hint: "Een sensor per lid, en een die zegt of er nog iets openstaat. Leesbaar voor alle accounts in huis — niet alleen voor de mensen in deze groep. De saldokaart heeft dit niet nodig.",
  permissions: "Wat leden mogen doen",
  permissions_hint: "Hetzelfde voor iedereen in de groep. Jij en de beheerders staan hier altijd boven.",
  perm_manage_members: "Leden beheren",
  perm_manage_members_hint: "Personen toevoegen, verwijderen en hernoemen. Nooit wie beheerder is.",
  perm_manage_categories: "Categorieën beheren",
  perm_manage_categories_hint: "De categorieën en hun regels aanmaken en wijzigen.",
  perm_manage_group: "De groep bewerken",
  perm_manage_group_hint: "Het hernoemen, zijn standaardregel wijzigen, het archiveren.",
  perm_edit_others: "Wijzigen wat niet van hen is",
  perm_edit_others_hint: "Een uitgave die iemand anders heeft ingevoerd en betaald wijzigen of verwijderen.",
  not_allowed: "De groep staat je dit niet toe.",
  archived_hint: "Deze groep is gearchiveerd: er kan niets nieuws meer aan worden toegevoegd.",
  guests: "Zonder account",
  guests_hint: "Zij dragen uitgaven maar loggen nooit in.",
  no_account: "Zonder account",
  role_admin: "Beheerder",
  role_member: "Lid",
  new_payment: "Een terugbetaling / schuld vastleggen",
  new_debt: "Een schuld noteren",
  fab_add: "Toevoegen",
  fab_refund_hint: "Een winkel geeft geld terug",
  fab_reimburse: "Iemand terugbetalen",
  fab_reimburse_hint: "Geld tussen leden",
  fab_debt_hint: "Noteren wat iemand schuldig is",
  kind_label: "Wat is dit?",
  kind_reimbursement: "Terugbetaling",
  kind_debt: "Schuld",
  kind_expense: "Uitgave",
  kind_shop_refund: "Winkelterugbetaling",
  debt_who_owes: "Wie is schuldig",
  debt_to_whom: "Aan wie",
  a_debt: "Schuld",
  you: "Jij",
  edit_debt: "Schuld bewerken",
  confirm_delete_debt: "Deze schuld verwijderen? Ze wordt niet meer verschuldigd.",
  edit_payment: "Terugbetaling bewerken",
  from_member: "Van",
  to_member: "Naar",
  history: "Geschiedenis",
  group_history: "Groepsgeschiedenis",
  no_history: "Nog niets vastgelegd.",
  history_created: "heeft toegevoegd",
  history_updated: "heeft gewijzigd",
  history_deleted: "heeft verwijderd",
  history_restored: "heeft hersteld",
  restore_entry: "Herstellen",
  the_expense: "de uitgave",
  the_payment: "de terugbetaling",
  the_group: "de groep",
  the_category: "de categorie",
  the_member: "het lid",
  field_name: "Naam",
  field_role: "Status",
  permissions_none: "niets",
  yes: "Ja",
  no: "Nee",
  someone: "Iemand",
  loading: "Laden…",
  error_generic: "Er is iets misgegaan.",
  group_not_found: "Deze groep bestaat niet meer.",
  group_archived: "Deze groep is gearchiveerd.",
  member_not_found: "Dit lid bestaat niet meer.",
  member_already_in_group: "Dit lid maakt al deel uit van de groep.",
  category_not_found: "Deze categorie bestaat niet meer.",
  expense_not_found: "Deze uitgave bestaat niet meer.",
  invalid_expense: "Deze uitgave is ongeldig.",
  invalid_expense_shares: "Het totaal van de delen komt niet overeen met het bedrag.",
  invalid_split_rule: "Deze verdeelregel is ongeldig.",
  payment_not_found: "Deze terugbetaling bestaat niet meer.",
  invalid_payment: "Deze terugbetaling is ongeldig.",
  recurring_not_found: "Deze terugkerende uitgave bestaat niet meer.",
  invalid_recurring: "Deze terugkerende uitgave is ongeldig.",
  recurring_every: "Ze moet minstens elke 1 dag, week of maand terugkomen.",
  recurring_amount: "Een terugkerende uitgave heeft een bedrag boven nul nodig.",
  recurring_ends_before: "Een terugkerende uitgave kan niet eindigen voordat ze begint.",
  recurring_paused: "Deze terugkerende uitgave is gepauzeerd.",
  occurrence_answered: "Iemand heeft deze al toegevoegd of overgeslagen.",
  occurrence_incomplete: "Bij deze termijn ontbreekt de terugkerende uitgave of de datum.",
  currency_locked: "Deze groep heeft al uitgaven: de valuta kan niet meer worden gewijzigd.",
  not_loaded: "De integratie is niet geladen.",
  unknown_error: "Er is iets misgegaan.",
  // Recurring expenses.
  to_confirm: "Te bevestigen",
  recurring_pays: "{name} betaalt",
  recurring_you_pay: "Jij betaalt",
  recurring_waiting: "{n} open",
  recurring_last: "vorige keer",
  skip: "Overslaan",
  check_amount: "Bedrag controleren",
  recurring_expenses: "Terugkerende uitgaven",
  repeat: "Herhalen",
  repeat_never: "Nooit",
  every: "Elke",
  unit_days: "dagen",
  unit_weeks: "weken",
  unit_months: "maanden",
  every_day: "Elke dag",
  every_days: "Elke {n} dagen",
  every_week: "Elke week",
  every_weeks: "Elke {n} weken",
  every_month: "Elke maand",
  every_months: "Elke {n} maanden",
  until: "Tot",
  no_end: "Geen einde",
  on_a_date: "Een datum",
  repeat_hint: "Volgende op {date} — elke keer wordt hij op de groepspagina voorgesteld, om te bevestigen.",
  recurring_next: "Volgende op {date}",
  recurring_waiting_since: "Te bevestigen sinds {date}",
  status_paused: "Gepauzeerd",
  status_ended: "Beëindigd",
  recurring_list_hint: "Tik op een uitgave om het bedrag, hoe vaak ze terugkomt of wie betaalt te wijzigen, of om ze te pauzeren of te stoppen. Wat al is toegevoegd, blijft staan.",
  no_recurring: "Er herhaalt zich nog niets. Vink „Herhalen” aan bij het toevoegen van een uitgave.",
  occurrence_heading: "Vervalt op {date} · {rhythm}",
  occurrence_hint: "Vorige keer: {amount}. Dit wijzigt alleen deze keer.",
  skip_this_time: "Deze keer overslaan",
  edit_recurring: "Terugkerende uitgave",
  next_due: "Volgende op",
  pause_it: "Voorlopig gepauzeerd",
  stop: "Stoppen",
  confirm_stop_recurring: "Voorgoed stoppen? Ze wordt niet meer voorgesteld. Wat ze al heeft toegevoegd, blijft.",
  template_hint: "Wijzigingen gelden vanaf de volgende. Wat al is toegevoegd, blijft staan.",
  the_recurring: "de terugkerende uitgave",
  history_skipped: "heeft een termijn overgeslagen van",
  history_count_expense_one: "{n} uitgave",
  history_count_expense: "{n} uitgaven",
  history_count_payment_one: "{n} terugbetaling",
  history_count_payment: "{n} terugbetalingen",
  history_count_category_one: "{n} categorie",
  history_count_category: "{n} categorieën",
  history_count_member_one: "{n} lid",
  history_count_member: "{n} leden",
  history_count_recurring_one: "{n} terugkerende uitgave",
  history_count_recurring: "{n} terugkerende uitgaven",
  history_share_out: "{name} deelt niet meer mee",
  history_share_in: "{name} deelt nu mee",
  history_share_each: "elk {before} → {after}",
  repeats: "Herhaalt zich",
  open_recurring: "Herhaling wijzigen",
  recurring_stopped: "Herhaalt zich niet meer",
  fewer: "Minder vaak",
  more_often: "Vaker",
  view_list: "Lijst",
  view_calendar: "Kalender",
  calendar_spent: "{amount} uitgegeven",
  calendar_payments: "Terugbetaling",
  calendar_nothing: "Niets op deze dag.",
  calendar_previous: "Vorige maand",
  calendar_next: "Volgende maand",
  used_once: "één keer",
  used_times: "{n} keer",
  expense_title_empty: "Een uitgave heeft een omschrijving nodig.",
  correction_one_field: "Een correctie verandert één ding tegelijk.",
  correction_needs_rule: "Deze uitgave heeft geen verdeelregel voor een nieuw bedrag: open haar om te corrigeren.",
  correction_changes_sign: "Een correctie kan een aankoop niet in een terugbetaling veranderen.",
  check_expenses: "Uitgaven controleren",
  check_amounts: "Ongewone bedragen",
  check_names: "Anders geschreven namen",
  check_duplicates: "Mogelijke dubbele",
  check_categories: "Ongewone categorie",
  check_usual: "De {n} andere aankopen: {range}",
  check_usual_slip: "De {n} andere aankopen: {range}. Een verschoven komma?",
  check_right: "Klopt",
  check_set_amount: "Maak er {amount} van",
  check_fix: "Corrigeren…",
  check_names_hint: "Op {n} manieren geschreven. Corrigeer elke titel:",
  check_names_count: "{n} uitgaven",
  check_names_count_one: "1 uitgave",
  check_written: "Geschreven als ‘{title}’",
  check_leave: "Laten",
  check_correct: "{n} corrigeren",
  check_correct_one: "Corrigeren",
  check_twice: "Twee keer op {date} · {name} betaalde",
  check_two_purchases: "Twee aankopen",
  check_delete_one: "Eén verwijderen",
  check_category_usual: "{date} in {category}; meestal in {usual} ({n} keer)",
  check_category_none: "{date} zonder categorie; meestal in {usual} ({n} keer)",
  check_set_category: "In {category} zetten",
  check_hint: "Niets verandert zonder jouw akkoord, en elke correctie blijft in de geschiedenis. „Klopt” haalt de melding voorgoed weg.",
  check_nothing: "Niets te controleren: geen fout gevonden."
}, Ci = {
  app_title: "Gastos compartidos",
  groups: "Grupos",
  no_groups: "Aún no hay ningún grupo. Crea uno para empezar.",
  new_group: "Nuevo grupo",
  edit_group: "Editar el grupo",
  group_details: "El grupo",
  all_groups: "Todos los grupos",
  more: "Más",
  delete_group: "Eliminar este grupo",
  create_group: "Crear el grupo",
  group_name: "Nombre del grupo",
  description: "Descripción",
  currency: "Moneda",
  archived: "Archivado",
  archive: "Archivar este grupo",
  restore: "Restaurar este grupo",
  delete: "Eliminar",
  cancel: "Cancelar",
  save: "Guardar",
  create: "Crear",
  statistics: "Estadísticas",
  period_month: "Mes",
  period_year: "Año",
  period_all: "Todo",
  stat_previous: "Periodo anterior",
  stat_next: "Periodo siguiente",
  stat_spent_month: "Gastado en {month}",
  stat_spent_year: "Gastado en {year}",
  stat_spent_all: "Gastado desde el principio",
  stat_change: "{change} respecto a {month}",
  stat_per_month: "{amount} al mes de media",
  your_share: "Tu parte",
  stat_yours: "Tu balance",
  stat_mine_paid: "Gastos que pagaste",
  stat_mine_refunds: "Reembolsos de tiendas recibidos",
  stat_mine_given: "Reembolsos que hiciste",
  stat_mine_received: "Reembolsos recibidos",
  stat_mine_out: "De tu bolsillo",
  stat_mine_owed_to: "Deudas anotadas a tu favor",
  stat_mine_owed_by: "Deudas anotadas a tu cargo",
  stat_balance_up: "Tu saldo subió {amount}",
  stat_balance_down: "Tu saldo bajó {amount}",
  stat_balance_same: "Tu saldo no se movió",
  by_category: "Por categoría",
  stat_where: "En qué se fue el dinero",
  stat_back: "Volver a las estadísticas",
  stat_chart_bars: "Barras",
  stat_chart_pie: "Sectores",
  stat_trend: "Mes a mes",
  stat_average: "Media: {amount} al mes",
  stat_who_paid: "Quién pagó qué",
  stat_paid_share: "pagó {paid} · su parte {share}",
  stat_more: "más que su parte",
  stat_less: "menos que su parte",
  stat_exact: "justo su parte",
  stat_not_settling: "Los reembolsos entre miembros no cuentan aquí: lo que queda pendiente está en la página del grupo.",
  current_balance: "Saldo actual",
  open_group: "Abrir el grupo",
  card_group: "Grupo",
  card_group_last: "El último grupo abierto",
  card_title: "Título de la tarjeta",
  card_add_button: "Mostrar el botón de añadir gasto",
  must_receive: "debe recibir",
  must_pay: "debe pagar",
  you_owe: "Debes",
  you_are_owed: "Te deben",
  owes_you: "te debe",
  you_are_settled: "Estás al día.",
  detailed_balances: "Ver los saldos detallados",
  no_activity: "Aún no ha pasado nada.",
  search: "Gasto, persona o importe…",
  search_open: "Buscar",
  search_close: "Cerrar la búsqueda",
  no_match: "Ningún resultado.",
  a_settlement: "Reembolso",
  see_all: "Ver todo",
  action_add_expense: "Añadir gasto",
  fab_hint: "Añadir un gasto — arrastra para reembolsar",
  categories: "Categorías",
  no_categories: "Ninguna categoría. Una categoría lleva una regla de reparto por defecto.",
  new_category: "Nueva categoría",
  default_category: "Categoría por defecto",
  default_category_hint: "Un nuevo gasto se abrirá en esta. Una sola por grupo.",
  default_category_tag: "Por defecto",
  edit_category: "Editar la categoría",
  category_name: "Nombre",
  color: "Color",
  pick_color: "Cambiar el color",
  avatar: "Avatar",
  avatar_photo: "Foto de Home Assistant",
  avatar_initials: "Iniciales",
  color_auto: "Automático",
  color_none: "Ninguno",
  color_search: "Buscar un color",
  color_blue: "Azul",
  color_teal: "Verde azulado",
  color_green: "Verde",
  color_olive: "Oliva",
  color_amber: "Ámbar",
  color_brown: "Marrón",
  color_red: "Rojo",
  color_pink: "Rosa",
  color_plum: "Ciruela",
  color_purple: "Morado",
  color_indigo: "Índigo",
  color_slate: "Pizarra",
  color_auto_short: "AUTO",
  icon: "Icono",
  icon_color: "Color del icono",
  icon_hint: "Busca por nombre o por lo que representa, por ejemplo cart.",
  icon_search: "Buscar un icono…",
  icon_list_failed: "No se pudo cargar la lista de iconos. Escribe un nombre mdi: a mano.",
  default_split: "Reparto por defecto",
  split_how: "¿Cómo se reparte?",
  split_who_pays: "Quién paga qué",
  split_untouched_hint: "Escribe un importe para fijarlo. El resto se reparte.",
  split_reset: "Restablecer",
  split_over_amount: "Eso supera el importe del gasto.",
  split_default: "Regla por defecto",
  split_default_example: "ej. la categoría dice 60 / 40, así que esta también.",
  split_equal_example: "ej. 90 entre tres: 30 cada uno.",
  split_exact_example: "ej. Michel 12, André 14, el resto para quien pagó.",
  split_percent_example: "ej. 60 / 40 — sobre 100 son 60 y 40, sobre 30 son 18 y 12.",
  split_partial_example: "ej. 10 compartidos en una compra de 85: 5 cada uno, y los 75 restantes para quien pagó.",
  split_custom_example: "ej. 10 compartidos, luego 8 para uno y 4 para el otro.",
  default_from_category: "Lo que diga la categoría, o el grupo si ella no dice nada.",
  default_from_group: "Lo que diga el grupo para los gastos sin categoría.",
  split_equal: "Partes iguales",
  split_equal_between: "A partes iguales entre {count} · {amount} cada uno",
  split_exact: "Importes exactos",
  split_shared_lower: "compartidos",
  rule_from_group: "Regla por defecto",
  no_category_rule: "Regla sin categoría",
  no_category_rule_hint: "Se aplica a un gasto sin categoría, y a cualquier categoría que no tenga su propia regla.",
  split_percent: "Porcentajes",
  split_percent_hint: "La parte que le corresponde a cada uno. Deja vacío para tomar una parte igual de lo que queda.",
  split_percent_total: "Total",
  split_percent_over: "Más que el gasto entero.",
  split_partial: "Compartir una parte",
  split_custom: "Personalizado",
  split_custom_hint: "Todo lo que las reglas saben hacer. Reservado para los casos que las tres anteriores no expresan.",
  split_shared_all: "Todo el gasto",
  split_shared_all_hint: "Deja vacío para compartirlo todo.",
  split_rest_between: "Lo que queda es para",
  split_rest_between_hint: "Marca quién lo toma. Un importe es exacto, un campo vacío una parte igual. Nadie marcado: quien pagó se lo lleva todo.",
  split_equal_hint: "Compartido a partes iguales entre las personas marcadas.",
  split_exact_hint: "Lo que debe cada uno. Deja vacío para tomar una parte igual de lo que queda.",
  split_shared_amount: "Importe a compartir",
  split_shared_between: "Compartido entre",
  split_rest_for: "El resto es para",
  split_rest_payer: "Quien pagó",
  split_the_rest_short: "el resto",
  rule_invalid: "Esta regla no se puede resolver.",
  balance_settled: "Todo está saldado.",
  to: "a",
  settle_up: "Saldar",
  expenses: "Gastos",
  no_expenses: "Aún no hay ningún gasto.",
  new_expense: "Nuevo gasto",
  edit_expense: "Editar el gasto",
  new_refund: "Nuevo reembolso de una tienda",
  edit_refund: "Editar el reembolso de la tienda",
  refunded_to: "Reembolsado a",
  confirm_delete: "¿Confirmar?",
  confirm_delete_expense: "¿Eliminar este gasto? Sus partes se van con él. El historial lo conserva, y puede restaurarlo.",
  confirm_delete_refund: "¿Eliminar este reembolso? Sus partes se van con él. El historial lo conserva, y puede restaurarlo.",
  confirm_delete_payment: "¿Eliminar este reembolso? La deuda que saldó vuelve a aparecer.",
  expense_title: "Título",
  expense_title_example: "Compra del súper",
  refund_title_example: "Devolución zapatillas",
  amount: "Importe",
  currency_label: "Moneda",
  rate_heading: "Tipo de cambio",
  rate_label: "Tipo",
  rate_of_day: "Tipo del",
  rate_stale: "No es el tipo de hoy — este es del",
  rate_manual: "Introducido a mano",
  rate_needed: "Se necesita un tipo.",
  rate_retry: "Reintentar",
  converts_to: "es decir",
  invalid_exchange_rate: "Este tipo no es utilizable.",
  exchange_rate_unavailable: "No se encontró ningún tipo para estas monedas.",
  rate_not_a_rate: "Esto no es un tipo.",
  rate_not_positive: "Un tipo tiene que ser mayor que cero.",
  rate_implausible: "Este tipo es demasiado grande. Comprueba la coma.",
  rate_too_precise: "Un tipo lleva como máximo seis decimales.",
  rate_service_unreachable: "No se puede acceder al servicio de tipos. Introduce un tipo para continuar: servirá de referencia.",
  rate_unknown_currency: "El servicio de tipos no cubre este par de monedas. Introduce un tipo para continuar: servirá de referencia.",
  paid_by: "Pagado por",
  date: "Fecha",
  category: "Categoría",
  no_category: "Sin categoría",
  refund_of: "Reembolso de",
  refunds: "Devuelto",
  expense_amount_zero: "Un gasto necesita un importe.",
  shares_none: "Alguien tiene que asumir este gasto.",
  share_negative: "Una parte no puede ser negativa.",
  refund_share_positive: "En un reembolso, cada parte vuelve.",
  shares_do_not_add_up: "Las partes no suman el importe.",
  payment_amount_positive: "Un pago necesita un importe mayor que cero.",
  payment_to_self: "Esas dos son la misma persona.",
  refund_only: "Solo un reembolso puede devolver dinero sobre un gasto.",
  refund_other_project: "Ese gasto pertenece a otro proyecto.",
  refund_of_refund: "Un reembolso no puede reembolsar a otro reembolso.",
  refund_exceeds_expense: "Esto devuelve más que el gasto que reembolsa.",
  split_no_members: "Este grupo no tiene nadie entre quien repartir.",
  split_payer_not_member: "Quien pagó tiene que estar en el grupo.",
  split_envelope_negative: "El importe compartido no puede ser negativo.",
  split_unknown_member: "Alguien de este reparto ya no está en el grupo.",
  split_fixed_negative: "Un importe del reparto no puede ser negativo.",
  split_percent_negative: "Un porcentaje del reparto no puede ser negativo.",
  split_remainder_nobody: "No queda nadie para asumir el resto.",
  split_both_amount_and_share: "La misma persona figura a la vez por un importe y por un porcentaje.",
  split_remainder_exceeds: "Lo reservado supera lo que queda.",
  split_remainder_short: "El resto queda sin asignar: nadie asume lo que dejan los porcentajes.",
  refund_of_nothing: "Ningún gasto en particular",
  refund_of_missing: "El gasto indicado aquí no está en la lista",
  refund_of_unlink: "Quitar el vínculo",
  payment_expense: "A qué corresponde",
  open_expense: "Abrir el gasto",
  payment_expense_other_project: "Ese gasto pertenece a otro proyecto.",
  payment_member_other_project: "Una de esas dos personas no está en este proyecto.",
  open_purchase: "Abrir la compra",
  confirm_leave: "¿Salir de todos modos?",
  confirm_leave_entry: "¿Salir y abrir aquel? Lo que se ha escrito aquí no se guarda.",
  split: "Reparto",
  edit_split: "Modificar",
  done: "Hecho",
  add_description: "Añadir una descripción",
  split_needs_amount: "Introduce un importe para ver el reparto.",
  description_placeholder: "Opcional",
  split_total: "Total repartido",
  apply_rule: "Aplicar la regla de",
  group_rule: "del grupo",
  shares_mismatch: "El total de las partes debe igualar el importe.",
  participants: "Participantes",
  members: "Miembros",
  member_name: "Nombre",
  remove_member: "Quitar del grupo",
  restore_member: "Reactivar",
  confirm_remove: "¿Confirmar?",
  add: "Añadir",
  close: "Cerrar",
  ha_accounts: "Cuentas de Home Assistant",
  ha_accounts_hint: "Las cuentas marcadas participan en el grupo y pueden abrirlo.",
  no_ha_accounts: "No se encontró ninguna cuenta.",
  admin_locked: "El administrador no puede irse. Cede el grupo, o archívalo.",
  cannot_remove_admin: "El administrador no puede irse. Cede el grupo, o archívalo.",
  make_admin: "Ceder el grupo",
  confirm_make_admin: "¿Ceder el grupo a esta persona? Vuelves a ser un miembro ordinario, y solo ella podrá cederlo o eliminarlo.",
  admin_needs_account: "Solo una persona con una cuenta de Home Assistant puede administrar un grupo.",
  dashboard: "Sensores del panel",
  dashboard_hint: "No. Home Assistant no aísla las entidades: todas las cuentas de la casa leerían los saldos de este grupo, sean miembros o no.",
  dashboard_on: "Poner este grupo en el panel de control",
  dashboard_on_hint: "Un sensor por miembro, y uno que dice si queda algo por saldar. Legibles por todas las cuentas de la casa — no solo por la gente de este grupo. La tarjeta de saldo no lo necesita.",
  permissions: "Lo que los miembros pueden hacer",
  permissions_hint: "Igual para todos en el grupo. Tú y los administradores siempre estáis por encima.",
  perm_manage_members: "Gestionar los miembros",
  perm_manage_members_hint: "Añadir, quitar y renombrar personas. Nunca quién es administrador.",
  perm_manage_categories: "Gestionar las categorías",
  perm_manage_categories_hint: "Crear y modificar las categorías y sus reglas.",
  perm_manage_group: "Editar el grupo",
  perm_manage_group_hint: "Renombrarlo, cambiar su regla por defecto, archivarlo.",
  perm_edit_others: "Modificar lo que no es suyo",
  perm_edit_others_hint: "Cambiar o eliminar un gasto que otra persona introdujo y pagó.",
  not_allowed: "El grupo no te permite hacer esto.",
  archived_hint: "Este grupo está archivado: ya no se le puede añadir nada.",
  guests: "Sin cuenta",
  guests_hint: "Cargan con gastos pero nunca inician sesión.",
  no_account: "Sin cuenta",
  role_admin: "Administrador",
  role_member: "Miembro",
  new_payment: "Registrar un reembolso / deuda",
  new_debt: "Anotar una deuda",
  fab_add: "Añadir",
  fab_refund_hint: "Una tienda devuelve dinero",
  fab_reimburse: "Devolver dinero a alguien",
  fab_reimburse_hint: "Dinero entre miembros",
  fab_debt_hint: "Anotar lo que alguien debe",
  kind_label: "¿De qué se trata?",
  kind_reimbursement: "Reembolso",
  kind_debt: "Deuda",
  kind_expense: "Gasto",
  kind_shop_refund: "Reembolso de tienda",
  debt_who_owes: "Quién debe",
  debt_to_whom: "A quién",
  a_debt: "Deuda",
  you: "Tú",
  edit_debt: "Editar la deuda",
  confirm_delete_debt: "¿Eliminar esta deuda? Deja de estar pendiente.",
  edit_payment: "Editar el reembolso",
  from_member: "De",
  to_member: "A",
  history: "Historial",
  group_history: "Historial del grupo",
  no_history: "Nada registrado por ahora.",
  history_created: "añadió",
  history_updated: "modificó",
  history_deleted: "eliminó",
  history_restored: "restauró",
  restore_entry: "Restaurar",
  the_expense: "el gasto",
  the_payment: "el reembolso",
  the_group: "el grupo",
  the_category: "la categoría",
  the_member: "el miembro",
  field_name: "Nombre",
  field_role: "Estatus",
  permissions_none: "nada",
  yes: "Sí",
  no: "No",
  someone: "Alguien",
  loading: "Cargando…",
  error_generic: "Se produjo un error.",
  group_not_found: "Este grupo ya no existe.",
  group_archived: "Este grupo está archivado.",
  member_not_found: "Este miembro ya no existe.",
  member_already_in_group: "Este miembro ya forma parte del grupo.",
  category_not_found: "Esta categoría ya no existe.",
  expense_not_found: "Este gasto ya no existe.",
  invalid_expense: "Este gasto no es válido.",
  invalid_expense_shares: "El total de las partes no corresponde al importe.",
  invalid_split_rule: "Esta regla de reparto no es válida.",
  payment_not_found: "Este reembolso ya no existe.",
  invalid_payment: "Este reembolso no es válido.",
  recurring_not_found: "Este gasto recurrente ya no existe.",
  invalid_recurring: "Este gasto recurrente no es válido.",
  recurring_every: "Debe repetirse al menos cada 1 día, semana o mes.",
  recurring_amount: "Un gasto recurrente necesita un importe mayor que cero.",
  recurring_ends_before: "Un gasto recurrente no puede terminar antes de empezar.",
  recurring_paused: "Este gasto recurrente está en pausa.",
  occurrence_answered: "Alguien ya lo ha añadido u omitido.",
  occurrence_incomplete: "A este vencimiento le falta su gasto recurrente o su fecha.",
  currency_locked: "Este grupo ya tiene gastos: su moneda ya no puede cambiar.",
  not_loaded: "La integración no está cargada.",
  unknown_error: "Se produjo un error.",
  // Recurring expenses.
  to_confirm: "Por confirmar",
  recurring_pays: "Paga {name}",
  recurring_you_pay: "Pagas tú",
  recurring_waiting: "{n} pendientes",
  recurring_last: "la última vez",
  skip: "Omitir",
  check_amount: "Revisar el importe",
  recurring_expenses: "Gastos recurrentes",
  repeat: "Repetir",
  repeat_never: "Nunca",
  every: "Cada",
  unit_days: "días",
  unit_weeks: "sem.",
  unit_months: "meses",
  every_day: "Cada día",
  every_days: "Cada {n} días",
  every_week: "Cada semana",
  every_weeks: "Cada {n} semanas",
  every_month: "Cada mes",
  every_months: "Cada {n} meses",
  until: "Hasta",
  no_end: "Sin fin",
  on_a_date: "Una fecha",
  repeat_hint: "El próximo, el {date} — cada uno se te propondrá en la página del grupo, para confirmar.",
  recurring_next: "Próximo: {date}",
  recurring_waiting_since: "Por confirmar desde el {date}",
  status_paused: "En pausa",
  status_ended: "Terminado",
  recurring_list_hint: "Toca uno para cambiar su importe, su frecuencia o quién lo paga, pausarlo o detenerlo. Lo que ya se añadió no se mueve.",
  no_recurring: "Todavía no se repite nada. Marca «Repetir» al añadir un gasto.",
  occurrence_heading: "Vence el {date} · {rhythm}",
  occurrence_hint: "La última vez: {amount}. Esto solo cambia este vencimiento.",
  skip_this_time: "Omitir esta vez",
  edit_recurring: "Gasto recurrente",
  next_due: "Próximo el",
  pause_it: "En pausa por ahora",
  stop: "Detener",
  confirm_stop_recurring: "¿Detenerlo para siempre? No se volverá a proponer. Lo que ya añadió se queda.",
  template_hint: "Los cambios valen a partir del próximo. Lo que ya se añadió no se mueve.",
  the_recurring: "el gasto recurrente",
  history_skipped: "omitió un vencimiento de",
  history_count_expense_one: "{n} gasto",
  history_count_expense: "{n} gastos",
  history_count_payment_one: "{n} reembolso",
  history_count_payment: "{n} reembolsos",
  history_count_category_one: "{n} categoría",
  history_count_category: "{n} categorías",
  history_count_member_one: "{n} miembro",
  history_count_member: "{n} miembros",
  history_count_recurring_one: "{n} gasto recurrente",
  history_count_recurring: "{n} gastos recurrentes",
  history_share_out: "{name} ya no participa",
  history_share_in: "{name} ahora participa",
  history_share_each: "cada uno {before} → {after}",
  repeats: "Se repite",
  open_recurring: "Cambiar la repetición",
  recurring_stopped: "Ya no se repite",
  fewer: "Menos a menudo",
  more_often: "Más a menudo",
  view_list: "Lista",
  view_calendar: "Calendario",
  calendar_spent: "{amount} gastados",
  calendar_payments: "Reembolso",
  calendar_nothing: "Nada ese día.",
  calendar_previous: "Mes anterior",
  calendar_next: "Mes siguiente",
  used_once: "una vez",
  used_times: "{n} veces",
  expense_title_empty: "Un gasto necesita un título.",
  correction_one_field: "Una corrección cambia una cosa a la vez.",
  correction_needs_rule: "Este gasto no tiene regla de reparto para un nuevo importe: ábrelo para corregirlo.",
  correction_changes_sign: "Una corrección no puede convertir una compra en un reembolso.",
  check_expenses: "Revisar los gastos",
  check_amounts: "Importes inusuales",
  check_names: "Nombres escritos de otra forma",
  check_duplicates: "Posibles duplicados",
  check_categories: "Categoría inusual",
  check_usual: "Sus otras {n} compras: {range}",
  check_usual_slip: "Sus otras {n} compras: {range}. ¿Una coma desplazada?",
  check_right: "Es correcto",
  check_set_amount: "Poner {amount}",
  check_fix: "Corregir…",
  check_names_hint: "Escrito de {n} formas. Corrige cada título:",
  check_names_count: "{n} gastos",
  check_names_count_one: "1 gasto",
  check_written: "Escrito «{title}»",
  check_leave: "Dejar",
  check_correct: "Corregir {n}",
  check_correct_one: "Corregir",
  check_twice: "Dos veces el {date} · pagó {name}",
  check_two_purchases: "Son dos compras",
  check_delete_one: "Borrar una",
  check_category_usual: "{date} en {category}; normalmente en {usual} ({n} veces)",
  check_category_none: "{date} sin categoría; normalmente en {usual} ({n} veces)",
  check_set_category: "Poner en {category}",
  check_hint: "Nada cambia sin tu permiso, y cada corrección queda en el historial. «Es correcto» quita el aviso para siempre.",
  check_nothing: "Nada que revisar: ningún error encontrado."
}, ji = {
  app_title: "Spese condivise",
  groups: "Gruppi",
  no_groups: "Nessun gruppo per ora. Creane uno per iniziare.",
  new_group: "Nuovo gruppo",
  edit_group: "Modifica gruppo",
  group_details: "Il gruppo",
  all_groups: "Tutti i gruppi",
  more: "Altro",
  delete_group: "Elimina questo gruppo",
  create_group: "Crea il gruppo",
  group_name: "Nome del gruppo",
  description: "Descrizione",
  currency: "Valuta",
  archived: "Archiviato",
  archive: "Archivia questo gruppo",
  restore: "Ripristina questo gruppo",
  delete: "Elimina",
  cancel: "Annulla",
  save: "Salva",
  create: "Crea",
  statistics: "Statistiche",
  period_month: "Mese",
  period_year: "Anno",
  period_all: "Tutto",
  stat_previous: "Periodo precedente",
  stat_next: "Periodo successivo",
  stat_spent_month: "Speso a {month}",
  stat_spent_year: "Speso nel {year}",
  stat_spent_all: "Speso dall'inizio",
  stat_change: "{change} rispetto a {month}",
  stat_per_month: "In media {amount} al mese",
  your_share: "La tua parte",
  stat_yours: "Il tuo bilancio",
  stat_mine_paid: "Spese che hai pagato",
  stat_mine_refunds: "Rimborsi da negozi ricevuti",
  stat_mine_given: "Rimborsi che hai fatto",
  stat_mine_received: "Rimborsi ricevuti",
  stat_mine_out: "Dalla tua tasca",
  stat_mine_owed_to: "Debiti annotati a tuo favore",
  stat_mine_owed_by: "Debiti annotati a tuo carico",
  stat_balance_up: "Il tuo saldo è salito di {amount}",
  stat_balance_down: "Il tuo saldo è sceso di {amount}",
  stat_balance_same: "Il tuo saldo non è cambiato",
  by_category: "Per categoria",
  stat_where: "Dove sono andati i soldi",
  stat_back: "Torna alle statistiche",
  stat_chart_bars: "Barre",
  stat_chart_pie: "Torta",
  stat_trend: "Mese per mese",
  stat_average: "Media: {amount} al mese",
  stat_who_paid: "Chi ha pagato cosa",
  stat_paid_share: "ha pagato {paid} · quota {share}",
  stat_more: "più della sua quota",
  stat_less: "meno della sua quota",
  stat_exact: "esattamente la sua quota",
  stat_not_settling: "I rimborsi tra membri non contano qui: ciò che resta dovuto è nella pagina del gruppo.",
  current_balance: "Saldo attuale",
  open_group: "Apri il gruppo",
  card_group: "Gruppo",
  card_group_last: "L'ultimo gruppo aperto",
  card_title: "Titolo della scheda",
  card_add_button: "Mostra il pulsante Aggiungi spesa",
  must_receive: "deve ricevere",
  must_pay: "deve pagare",
  you_owe: "Devi",
  you_are_owed: "Ti devono",
  owes_you: "ti deve",
  you_are_settled: "Sei in pari.",
  detailed_balances: "Vedi i saldi dettagliati",
  no_activity: "Non è ancora successo niente.",
  search: "Spesa, persona o importo…",
  search_open: "Cerca",
  search_close: "Chiudi la ricerca",
  no_match: "Nessun risultato.",
  a_settlement: "Rimborso",
  see_all: "Vedi tutto",
  action_add_expense: "Aggiungi spesa",
  fab_hint: "Aggiungi una spesa — trascina per rimborsare",
  categories: "Categorie",
  no_categories: "Nessuna categoria. Una categoria porta una regola di ripartizione predefinita.",
  new_category: "Nuova categoria",
  default_category: "Categoria predefinita",
  default_category_hint: "Una nuova spesa si aprirà su questa. Una sola per gruppo.",
  default_category_tag: "Predefinita",
  edit_category: "Modifica categoria",
  category_name: "Nome",
  color: "Colore",
  pick_color: "Cambia il colore",
  avatar: "Avatar",
  avatar_photo: "Foto di Home Assistant",
  avatar_initials: "Iniziali",
  color_auto: "Automatico",
  color_none: "Nessuno",
  color_search: "Cerca un colore",
  color_blue: "Blu",
  color_teal: "Verde acqua",
  color_green: "Verde",
  color_olive: "Oliva",
  color_amber: "Ambra",
  color_brown: "Marrone",
  color_red: "Rosso",
  color_pink: "Rosa",
  color_plum: "Prugna",
  color_purple: "Viola",
  color_indigo: "Indaco",
  color_slate: "Ardesia",
  color_auto_short: "AUTO",
  icon: "Icona",
  icon_color: "Colore dell'icona",
  icon_hint: "Cerca per nome o per ciò che rappresenta, per esempio cart.",
  icon_search: "Cerca un'icona…",
  icon_list_failed: "Impossibile caricare l'elenco delle icone. Digita un nome mdi: a mano.",
  default_split: "Ripartizione predefinita",
  split_how: "Come dividere?",
  split_who_pays: "Chi paga cosa",
  split_untouched_hint: "Digita un importo per fissarlo. Il resto si divide.",
  split_reset: "Reimposta",
  split_over_amount: "Supera l'importo della spesa.",
  split_default: "Regola predefinita",
  split_default_example: "es. la categoria dice 60 / 40, quindi anche questa.",
  split_equal_example: "es. 90 in tre: 30 ciascuno.",
  split_exact_example: "es. Michel 12, André 14, il resto a chi ha pagato.",
  split_percent_example: "es. 60 / 40 — su 100 è 60 e 40, su 30 è 18 e 12.",
  split_partial_example: "es. 10 divisi su 85 di spesa: 5 ciascuno, e i 75 restanti a chi ha pagato.",
  split_custom_example: "es. 10 divisi, poi 8 per uno e 4 per l'altro.",
  default_from_category: "Ciò che dice la categoria, o il gruppo se non dice nulla.",
  default_from_group: "Ciò che dice il gruppo per le spese senza categoria.",
  split_equal: "Parti uguali",
  split_equal_between: "In parti uguali tra {count} · {amount} a testa",
  split_exact: "Importi esatti",
  split_shared_lower: "divisi",
  rule_from_group: "Regola predefinita",
  no_category_rule: "Regola senza categoria",
  no_category_rule_hint: "Si applica a una spesa senza categoria, e a qualsiasi categoria che non ha una regola propria.",
  split_percent: "Percentuali",
  split_percent_hint: "La parte che ciascuno deve. Lascia vuoto per prendere una parte uguale di ciò che resta.",
  split_percent_total: "Totale",
  split_percent_over: "Più dell'intera spesa.",
  split_partial: "Dividere una parte",
  split_custom: "Personalizzato",
  split_custom_hint: "Tutto ciò che le regole sanno fare. Tenuto per i casi che le tre qui sopra non dicono.",
  split_shared_all: "Tutta la spesa",
  split_shared_all_hint: "Lascia vuoto per dividere tutto.",
  split_rest_between: "Ciò che resta è per",
  split_rest_between_hint: "Spunta chi lo prende. Un importo è esatto, un campo vuoto una parte uguale. Nessuno spuntato: chi ha pagato prende tutto.",
  split_equal_hint: "Diviso in parti uguali tra le persone spuntate.",
  split_exact_hint: "Ciò che ciascuno deve. Lascia vuoto per prendere una parte uguale di ciò che resta.",
  split_shared_amount: "Importo da dividere",
  split_shared_between: "Diviso tra",
  split_rest_for: "Il resto è per",
  split_rest_payer: "Chi ha pagato",
  split_the_rest_short: "il resto",
  rule_invalid: "Questa regola non può essere risolta.",
  balance_settled: "Tutto è saldato.",
  to: "a",
  settle_up: "Rimborsa",
  expenses: "Spese",
  no_expenses: "Nessuna spesa per ora.",
  new_expense: "Nuova spesa",
  edit_expense: "Modifica spesa",
  new_refund: "Nuovo rimborso da un negozio",
  edit_refund: "Modifica il rimborso del negozio",
  refunded_to: "Rimborsato a",
  confirm_delete: "Confermare?",
  confirm_delete_expense: "Eliminare questa spesa? Le sue parti se ne vanno con lei. La cronologia la conserva, e può ripristinarla.",
  confirm_delete_refund: "Eliminare questo rimborso? Le sue parti se ne vanno con lui. La cronologia lo conserva, e può ripristinarlo.",
  confirm_delete_payment: "Eliminare questo rimborso? Il debito che aveva saldato riappare.",
  expense_title: "Titolo",
  expense_title_example: "Spesa settimanale",
  refund_title_example: "Reso scarpe",
  amount: "Importo",
  currency_label: "Valuta",
  rate_heading: "Tasso di cambio",
  rate_label: "Tasso",
  rate_of_day: "Tasso del",
  rate_stale: "Non il tasso di oggi — questo risale al",
  rate_manual: "Inserito a mano",
  rate_needed: "È necessario un tasso.",
  rate_retry: "Riprova",
  converts_to: "ovvero",
  invalid_exchange_rate: "Questo tasso è inutilizzabile.",
  exchange_rate_unavailable: "Nessun tasso trovato per queste valute.",
  rate_not_a_rate: "Questo non è un tasso.",
  rate_not_positive: "Un tasso deve essere maggiore di zero.",
  rate_implausible: "Questo tasso è troppo grande. Controlla la virgola.",
  rate_too_precise: "Un tasso porta al massimo sei decimali.",
  rate_service_unreachable: "Il servizio dei tassi non è raggiungibile. Inserisci un tasso per continuare: servirà da riferimento.",
  rate_unknown_currency: "Il servizio dei tassi non copre questa coppia di valute. Inserisci un tasso per continuare: servirà da riferimento.",
  paid_by: "Pagato da",
  date: "Data",
  category: "Categoria",
  no_category: "Senza categoria",
  refund_of: "Rimborso di",
  refunds: "Restituito",
  expense_amount_zero: "Una spesa ha bisogno di un importo.",
  shares_none: "Qualcuno deve sostenere questa spesa.",
  share_negative: "Una quota non può essere negativa.",
  refund_share_positive: "In un rimborso, ogni quota torna indietro.",
  shares_do_not_add_up: "Le quote non danno l'importo.",
  payment_amount_positive: "Un pagamento ha bisogno di un importo sopra lo zero.",
  payment_to_self: "Quelle due sono la stessa persona.",
  refund_only: "Solo un rimborso può restituire denaro su una spesa.",
  refund_other_project: "Quella spesa appartiene a un altro progetto.",
  refund_of_refund: "Un rimborso non può rimborsare un altro rimborso.",
  refund_exceeds_expense: "Questo restituisce più della spesa che rimborsa.",
  split_no_members: "Questo gruppo non ha nessuno fra cui dividere.",
  split_payer_not_member: "Chi ha pagato deve fare parte del gruppo.",
  split_envelope_negative: "L'importo condiviso non può essere negativo.",
  split_unknown_member: "Qualcuno in questa divisione non è più nel gruppo.",
  split_fixed_negative: "Un importo della divisione non può essere negativo.",
  split_percent_negative: "Una percentuale della divisione non può essere negativa.",
  split_remainder_nobody: "Non resta nessuno a prendersi il resto.",
  split_both_amount_and_share: "La stessa persona è indicata sia per un importo sia per una percentuale.",
  split_remainder_exceeds: "Quanto è messo da parte supera ciò che resta.",
  split_remainder_short: "Il resto rimane senza destinatario: nessuno prende ciò che le percentuali lasciano.",
  refund_of_nothing: "Nessuna spesa in particolare",
  refund_of_missing: "La spesa indicata qui non è nell'elenco",
  refund_of_unlink: "Rimuovi il collegamento",
  payment_expense: "A cosa si riferisce",
  open_expense: "Apri la spesa",
  payment_expense_other_project: "Quella spesa appartiene a un altro progetto.",
  payment_member_other_project: "Una di quelle due persone non fa parte di questo progetto.",
  open_purchase: "Apri l'acquisto",
  confirm_leave: "Uscire comunque?",
  confirm_leave_entry: "Uscire e aprire quella? Quanto è stato scritto qui non viene salvato.",
  split: "Ripartizione",
  edit_split: "Modifica",
  done: "Fatto",
  add_description: "Aggiungi una descrizione",
  split_needs_amount: "Inserisci un importo per vedere la ripartizione.",
  description_placeholder: "Facoltativo",
  split_total: "Totale ripartito",
  apply_rule: "Applica la regola di",
  group_rule: "del gruppo",
  shares_mismatch: "Il totale delle parti deve corrispondere all'importo.",
  participants: "Partecipanti",
  members: "Membri",
  member_name: "Nome",
  remove_member: "Rimuovi dal gruppo",
  restore_member: "Riattiva",
  confirm_remove: "Confermare?",
  add: "Aggiungi",
  close: "Chiudi",
  ha_accounts: "Account Home Assistant",
  ha_accounts_hint: "Gli account spuntati partecipano al gruppo e possono aprirlo.",
  no_ha_accounts: "Nessun account trovato.",
  admin_locked: "L'amministratore non può andarsene. Cedi il gruppo, o archivialo.",
  cannot_remove_admin: "L'amministratore non può andarsene. Cedi il gruppo, o archivialo.",
  make_admin: "Cedi il gruppo",
  confirm_make_admin: "Cedere il gruppo a questa persona? Tornerai a essere un membro ordinario, e solo lei potrà cederlo o eliminarlo.",
  admin_needs_account: "Solo una persona con un account Home Assistant può amministrare un gruppo.",
  dashboard: "Sensori della dashboard",
  dashboard_hint: "No. Home Assistant non isola le entità: tutti gli account della casa leggerebbero i saldi di questo gruppo, membri o no.",
  dashboard_on: "Metti questo gruppo sulla dashboard",
  dashboard_on_hint: "Un sensore per membro, e uno che dice se resta ancora qualcosa da saldare. Leggibili da tutti gli account della casa — non solo dalle persone di questo gruppo. La scheda del saldo non ne ha bisogno.",
  permissions: "Ciò che i membri possono fare",
  permissions_hint: "Uguale per tutti nel gruppo. Tu e gli amministratori siete sempre al di sopra.",
  perm_manage_members: "Gestire i membri",
  perm_manage_members_hint: "Aggiungere, rimuovere e rinominare. Mai chi è amministratore.",
  perm_manage_categories: "Gestire le categorie",
  perm_manage_categories_hint: "Creare e modificare le categorie e le loro regole.",
  perm_manage_group: "Modificare il gruppo",
  perm_manage_group_hint: "Rinominarlo, cambiare la sua regola predefinita, archiviarlo.",
  perm_edit_others: "Modificare ciò che non è loro",
  perm_edit_others_hint: "Cambiare o eliminare una spesa che un altro ha inserito e pagato.",
  not_allowed: "Il gruppo non ti autorizza a farlo.",
  archived_hint: "Questo gruppo è archiviato: non si può più aggiungere nulla.",
  guests: "Senza account",
  guests_hint: "Portano spese ma non accedono mai.",
  no_account: "Senza account",
  role_admin: "Amministratore",
  role_member: "Membro",
  new_payment: "Registra un rimborso / debito",
  new_debt: "Annota un debito",
  fab_add: "Aggiungi",
  fab_refund_hint: "Un negozio restituisce soldi",
  fab_reimburse: "Rimborsare qualcuno",
  fab_reimburse_hint: "Soldi tra membri",
  fab_debt_hint: "Annotare ciò che qualcuno deve",
  kind_label: "Di cosa si tratta?",
  kind_reimbursement: "Rimborso",
  kind_debt: "Debito",
  kind_expense: "Spesa",
  kind_shop_refund: "Rimborso del negozio",
  debt_who_owes: "Chi deve",
  debt_to_whom: "A chi",
  a_debt: "Debito",
  you: "Tu",
  edit_debt: "Modifica debito",
  confirm_delete_debt: "Eliminare questo debito? Cessa di essere dovuto.",
  edit_payment: "Modifica rimborso",
  from_member: "Da",
  to_member: "A",
  history: "Cronologia",
  group_history: "Cronologia del gruppo",
  no_history: "Niente registrato per ora.",
  history_created: "ha aggiunto",
  history_updated: "ha modificato",
  history_deleted: "ha eliminato",
  history_restored: "ha ripristinato",
  restore_entry: "Ripristina",
  the_expense: "la spesa",
  the_payment: "il rimborso",
  the_group: "il gruppo",
  the_category: "la categoria",
  the_member: "il membro",
  field_name: "Nome",
  field_role: "Stato",
  permissions_none: "niente",
  yes: "Sì",
  no: "No",
  someone: "Qualcuno",
  loading: "Caricamento…",
  error_generic: "Si è verificato un errore.",
  group_not_found: "Questo gruppo non esiste più.",
  group_archived: "Questo gruppo è archiviato.",
  member_not_found: "Questo membro non esiste più.",
  member_already_in_group: "Questo membro fa già parte del gruppo.",
  category_not_found: "Questa categoria non esiste più.",
  expense_not_found: "Questa spesa non esiste più.",
  invalid_expense: "Questa spesa non è valida.",
  invalid_expense_shares: "Il totale delle parti non corrisponde all'importo.",
  invalid_split_rule: "Questa regola di ripartizione non è valida.",
  payment_not_found: "Questo rimborso non esiste più.",
  invalid_payment: "Questo rimborso non è valido.",
  recurring_not_found: "Questa spesa ricorrente non esiste più.",
  invalid_recurring: "Questa spesa ricorrente non è valida.",
  recurring_every: "Deve ripetersi almeno ogni 1 giorno, settimana o mese.",
  recurring_amount: "Una spesa ricorrente ha bisogno di un importo maggiore di zero.",
  recurring_ends_before: "Una spesa ricorrente non può terminare prima di iniziare.",
  recurring_paused: "Questa spesa ricorrente è in pausa.",
  occurrence_answered: "Qualcuno l'ha già aggiunta o saltata.",
  occurrence_incomplete: "A questa scadenza manca la spesa ricorrente o la data.",
  currency_locked: "Questo gruppo ha già delle spese: la sua valuta non può più cambiare.",
  not_loaded: "L'integrazione non è caricata.",
  unknown_error: "Si è verificato un errore.",
  // Recurring expenses.
  to_confirm: "Da confermare",
  recurring_pays: "Paga {name}",
  recurring_you_pay: "Paghi tu",
  recurring_waiting: "{n} in attesa",
  recurring_last: "l'ultima volta",
  skip: "Salta",
  check_amount: "Controlla l'importo",
  recurring_expenses: "Spese ricorrenti",
  repeat: "Ripeti",
  repeat_never: "Mai",
  every: "Ogni",
  unit_days: "giorni",
  unit_weeks: "sett.",
  unit_months: "mesi",
  every_day: "Ogni giorno",
  every_days: "Ogni {n} giorni",
  every_week: "Ogni settimana",
  every_weeks: "Ogni {n} settimane",
  every_month: "Ogni mese",
  every_months: "Ogni {n} mesi",
  until: "Fino al",
  no_end: "Senza fine",
  on_a_date: "Una data",
  repeat_hint: "La prossima il {date} — ognuna ti verrà proposta nella pagina del gruppo, da confermare.",
  recurring_next: "Prossima il {date}",
  recurring_waiting_since: "Da confermare dal {date}",
  status_paused: "In pausa",
  status_ended: "Terminata",
  recurring_list_hint: "Tocca una spesa per cambiarne l'importo, la frequenza o chi la paga, metterla in pausa o fermarla. Ciò che è già stato aggiunto non si sposta.",
  no_recurring: "Ancora niente si ripete. Spunta «Ripeti» quando aggiungi una spesa.",
  occurrence_heading: "Scade il {date} · {rhythm}",
  occurrence_hint: "L'ultima volta: {amount}. Cambia solo questa scadenza.",
  skip_this_time: "Salta questa volta",
  edit_recurring: "Spesa ricorrente",
  next_due: "Prossima il",
  pause_it: "In pausa per ora",
  stop: "Ferma",
  confirm_stop_recurring: "Fermarla per sempre? Non verrà più proposta. Ciò che ha già aggiunto resta.",
  template_hint: "Le modifiche valgono dalla prossima. Ciò che è già stato aggiunto non si sposta.",
  the_recurring: "la spesa ricorrente",
  history_skipped: "ha saltato una scadenza di",
  history_count_expense_one: "{n} spesa",
  history_count_expense: "{n} spese",
  history_count_payment_one: "{n} rimborso",
  history_count_payment: "{n} rimborsi",
  history_count_category_one: "{n} categoria",
  history_count_category: "{n} categorie",
  history_count_member_one: "{n} membro",
  history_count_member: "{n} membri",
  history_count_recurring_one: "{n} spesa ricorrente",
  history_count_recurring: "{n} spese ricorrenti",
  history_share_out: "{name} non partecipa più",
  history_share_in: "{name} ora partecipa",
  history_share_each: "ciascuno {before} → {after}",
  repeats: "Si ripete",
  open_recurring: "Modifica la ripetizione",
  recurring_stopped: "Non si ripete più",
  fewer: "Meno spesso",
  more_often: "Più spesso",
  view_list: "Elenco",
  view_calendar: "Calendario",
  calendar_spent: "{amount} spesi",
  calendar_payments: "Rimborso",
  calendar_nothing: "Niente in questo giorno.",
  calendar_previous: "Mese precedente",
  calendar_next: "Mese successivo",
  used_once: "una volta",
  used_times: "{n} volte",
  expense_title_empty: "Una spesa ha bisogno di un titolo.",
  correction_one_field: "Una correzione cambia una cosa alla volta.",
  correction_needs_rule: "Questa spesa non ha una regola di ripartizione per un nuovo importo: aprila per correggerla.",
  correction_changes_sign: "Una correzione non può trasformare un acquisto in un rimborso.",
  check_expenses: "Controlla le spese",
  check_amounts: "Importi insoliti",
  check_names: "Nomi scritti diversamente",
  check_duplicates: "Possibili doppioni",
  check_categories: "Categoria insolita",
  check_usual: "Gli altri {n} acquisti: {range}",
  check_usual_slip: "Gli altri {n} acquisti: {range}. Una virgola spostata?",
  check_right: "È giusto",
  check_set_amount: "Metti {amount}",
  check_fix: "Correggi…",
  check_names_hint: "Scritto in {n} modi. Correggi ogni titolo:",
  check_names_count: "{n} spese",
  check_names_count_one: "1 spesa",
  check_written: "Scritto «{title}»",
  check_leave: "Lascia",
  check_correct: "Correggi {n}",
  check_correct_one: "Correggi",
  check_twice: "Due volte il {date} · ha pagato {name}",
  check_two_purchases: "Sono due acquisti",
  check_delete_one: "Eliminane una",
  check_category_usual: "{date} in {category}; di solito in {usual} ({n} volte)",
  check_category_none: "{date} senza categoria; di solito in {usual} ({n} volte)",
  check_set_category: "Metti in {category}",
  check_hint: "Niente cambia senza il tuo consenso, e ogni correzione resta nella cronologia. «È giusto» toglie l'avviso per sempre.",
  check_nothing: "Niente da controllare: nessun errore trovato."
}, Di = {
  app_title: "Wspólne wydatki",
  groups: "Grupy",
  no_groups: "Jeszcze żadnej grupy. Utwórz jedną, aby zacząć.",
  new_group: "Nowa grupa",
  edit_group: "Edytuj grupę",
  group_details: "Grupa",
  all_groups: "Wszystkie grupy",
  more: "Więcej",
  delete_group: "Usuń tę grupę",
  create_group: "Utwórz grupę",
  group_name: "Nazwa grupy",
  description: "Opis",
  currency: "Waluta",
  archived: "Zarchiwizowany",
  archive: "Zarchiwizuj tę grupę",
  restore: "Przywróć tę grupę",
  delete: "Usuń",
  cancel: "Anuluj",
  save: "Zapisz",
  create: "Utwórz",
  statistics: "Statystyki",
  period_month: "Miesiąc",
  period_year: "Rok",
  period_all: "Wszystko",
  stat_previous: "Poprzedni okres",
  stat_next: "Następny okres",
  stat_spent_month: "Wydano: {month}",
  stat_spent_year: "Wydano: {year}",
  stat_spent_all: "Wydano od początku",
  stat_change: "{change} wobec poprzedniego miesiąca",
  stat_per_month: "Średnio {amount} miesięcznie",
  your_share: "Twoja część",
  stat_yours: "Twoje podsumowanie",
  stat_mine_paid: "Wydatki zapłacone przez ciebie",
  stat_mine_refunds: "Zwroty ze sklepów",
  stat_mine_given: "Zwroty od ciebie",
  stat_mine_received: "Otrzymane zwroty",
  stat_mine_out: "Z twojej kieszeni",
  stat_mine_owed_to: "Długi zapisane na twoją korzyść",
  stat_mine_owed_by: "Długi zapisane na ciebie",
  stat_balance_up: "Twoje saldo wzrosło o {amount}",
  stat_balance_down: "Twoje saldo spadło o {amount}",
  stat_balance_same: "Twoje saldo się nie zmieniło",
  by_category: "Wg kategorii",
  stat_where: "Na co poszło",
  stat_back: "Wróć do statystyk",
  stat_chart_bars: "Słupki",
  stat_chart_pie: "Kołowy",
  stat_trend: "Miesiąc po miesiącu",
  stat_average: "Średnia: {amount} miesięcznie",
  stat_who_paid: "Kto ile zapłacił",
  stat_paid_share: "zapłacone {paid} · część {share}",
  stat_more: "ponad swoją część",
  stat_less: "poniżej swojej części",
  stat_exact: "dokładnie swoja część",
  stat_not_settling: "Zwroty między członkami nie są tu liczone: to, co pozostaje do oddania, jest na stronie grupy.",
  current_balance: "Bieżące saldo",
  open_group: "Otwórz grupę",
  card_group: "Grupa",
  card_group_last: "Ostatnio otwarta grupa",
  card_title: "Tytuł karty",
  card_add_button: "Pokaż przycisk dodawania wydatku",
  must_receive: "ma dostać",
  must_pay: "jest winien",
  you_owe: "Jesteś winien",
  you_are_owed: "Należy ci się",
  owes_you: "jest ci winien",
  you_are_settled: "Jesteś rozliczony.",
  detailed_balances: "Zobacz szczegółowe salda",
  no_activity: "Jeszcze nic się nie wydarzyło.",
  search: "Wydatek, osoba lub kwota…",
  search_open: "Szukaj",
  search_close: "Zamknij wyszukiwanie",
  no_match: "Brak wyników.",
  a_settlement: "Zwrot",
  see_all: "Zobacz wszystko",
  action_add_expense: "Dodaj wydatek",
  fab_hint: "Dodaj wydatek — przeciągnij, aby zwrócić",
  categories: "Kategorie",
  no_categories: "Jeszcze żadnej kategorii. Kategoria niesie domyślną regułę podziału.",
  new_category: "Nowa kategoria",
  default_category: "Domyślna kategoria",
  default_category_hint: "Nowy wydatek otworzy się na tej. Jedna na grupę.",
  default_category_tag: "Domyślna",
  edit_category: "Edytuj kategorię",
  category_name: "Nazwa",
  color: "Kolor",
  pick_color: "Zmień kolor",
  avatar: "Awatar",
  avatar_photo: "Zdjęcie z Home Assistant",
  avatar_initials: "Inicjały",
  color_auto: "Automatyczny",
  color_none: "Brak",
  color_search: "Szukaj koloru",
  color_blue: "Niebieski",
  color_teal: "Morski",
  color_green: "Zielony",
  color_olive: "Oliwkowy",
  color_amber: "Bursztynowy",
  color_brown: "Brązowy",
  color_red: "Czerwony",
  color_pink: "Różowy",
  color_plum: "Śliwkowy",
  color_purple: "Fioletowy",
  color_indigo: "Indygo",
  color_slate: "Łupkowy",
  color_auto_short: "AUTO",
  icon: "Ikona",
  icon_color: "Kolor ikony",
  icon_hint: "Szukaj po nazwie lub po tym, co przedstawia, na przykład cart.",
  icon_search: "Szukaj ikony…",
  icon_list_failed: "Nie udało się wczytać listy ikon. Wpisz nazwę mdi: ręcznie.",
  default_split: "Domyślny podział",
  split_how: "Jak to podzielić?",
  split_who_pays: "Kto ile płaci",
  split_untouched_hint: "Wpisz kwotę, aby ją ustalić. Reszta dzieli to, co zostaje.",
  split_reset: "Resetuj",
  split_over_amount: "To przekracza kwotę wydatku.",
  split_default: "Domyślna reguła",
  split_default_example: "np. kategoria mówi 60 / 40, więc ta też.",
  split_equal_example: "np. 90 na trzech: po 30.",
  split_exact_example: "np. Michel 12, André 14, resztę bierze ten, kto zapłacił.",
  split_percent_example: "np. 60 / 40 — na 100 to 60 i 40, na 30 to 18 i 12.",
  split_partial_example: "np. 10 dzielone na zakupach za 85: po 5, a pozostałe 75 dla tego, kto zapłacił.",
  split_custom_example: "np. 10 dzielone, potem 8 dla jednego i 4 dla drugiego.",
  default_from_category: "To, co mówi kategoria, albo grupa, gdy ona nic nie mówi.",
  default_from_group: "To, co mówi grupa dla wydatków bez kategorii.",
  split_equal: "Równe części",
  split_equal_between: "Po równo na {count} · po {amount}",
  split_exact: "Dokładne kwoty",
  split_shared_lower: "dzielone",
  rule_from_group: "Domyślna reguła",
  no_category_rule: "Reguła bez kategorii",
  no_category_rule_hint: "Dotyczy wydatku bez kategorii oraz każdej kategorii, która nie ma własnej reguły.",
  split_percent: "Procenty",
  split_percent_hint: "Jaką część każdy jest winien. Zostaw pole puste, by wziąć równą część tego, co zostaje.",
  split_percent_total: "Razem",
  split_percent_over: "Więcej niż cały wydatek.",
  split_partial: "Podziel część",
  split_custom: "Niestandardowy",
  split_custom_hint: "Wszystko, co potrafią reguły. Zachowane dla przypadków, których trzy powyższe nie wyrażą.",
  split_shared_all: "Cały wydatek",
  split_shared_all_hint: "Zostaw puste, by podzielić całość.",
  split_rest_between: "To, co zostaje, idzie do",
  split_rest_between_hint: "Zaznacz, kto to bierze. Kwota jest dokładna, puste pole to równa część. Nikt nie zaznaczony: wszystko bierze ten, kto zapłacił.",
  split_equal_hint: "Dzielone równo między zaznaczonych.",
  split_exact_hint: "Ile każdy jest winien. Zostaw pole puste, by wziąć równą część tego, co zostaje.",
  split_shared_amount: "Kwota do podziału",
  split_shared_between: "Dzielone między",
  split_rest_for: "Reszta idzie do",
  split_rest_payer: "Ten, kto zapłacił",
  split_the_rest_short: "reszta",
  rule_invalid: "Tej reguły nie da się rozwiązać.",
  balance_settled: "Wszystko rozliczone.",
  to: "do",
  settle_up: "Rozlicz się",
  expenses: "Wydatki",
  no_expenses: "Jeszcze żadnego wydatku.",
  new_expense: "Nowy wydatek",
  edit_expense: "Edytuj wydatek",
  new_refund: "Nowy zwrot ze sklepu",
  edit_refund: "Edytuj zwrot ze sklepu",
  refunded_to: "Zwrócono",
  confirm_delete: "Potwierdzić?",
  confirm_delete_expense: "Usunąć ten wydatek? Jego części znikają razem z nim. Historia go zachowuje i może przywrócić.",
  confirm_delete_refund: "Usunąć ten zwrot? Jego części znikają razem z nim. Historia go zachowuje i może przywrócić.",
  confirm_delete_payment: "Usunąć ten zwrot? Dług, który rozliczył, wraca.",
  expense_title: "Tytuł",
  expense_title_example: "Zakupy spożywcze",
  refund_title_example: "Zwrot butów",
  amount: "Kwota",
  currency_label: "Waluta",
  rate_heading: "Kurs wymiany",
  rate_label: "Kurs",
  rate_of_day: "Kurs z",
  rate_stale: "To nie dzisiejszy kurs — ten pochodzi z",
  rate_manual: "Wpisany ręcznie",
  rate_needed: "Potrzebny jest kurs.",
  rate_retry: "Spróbuj ponownie",
  converts_to: "czyli",
  invalid_exchange_rate: "Ten kurs jest nieużyteczny.",
  exchange_rate_unavailable: "Nie znaleziono kursu dla tych walut.",
  rate_not_a_rate: "To nie jest kurs.",
  rate_not_positive: "Kurs musi być większy od zera.",
  rate_implausible: "Ten kurs jest o wiele za duży. Sprawdź przecinek.",
  rate_too_precise: "Kurs ma najwyżej sześć miejsc po przecinku.",
  rate_service_unreachable: "Serwis kursów jest nieosiągalny. Wpisz kurs, aby kontynuować: zostanie zachowany na następny raz.",
  rate_unknown_currency: "Serwis kursów nie obsługuje tej pary walut. Wpisz kurs, aby kontynuować: zostanie zachowany na następny raz.",
  paid_by: "Zapłacone przez",
  date: "Data",
  category: "Kategoria",
  no_category: "Bez kategorii",
  refund_of: "Zwrot za",
  refunds: "Zwrócono",
  expense_amount_zero: "Wydatek wymaga kwoty.",
  shares_none: "Ktoś musi ponieść ten wydatek.",
  share_negative: "Udział nie może być ujemny.",
  refund_share_positive: "Przy zwrocie każdy udział wraca.",
  shares_do_not_add_up: "Udziały nie sumują się do kwoty.",
  payment_amount_positive: "Płatność wymaga kwoty większej od zera.",
  payment_to_self: "To ta sama osoba.",
  refund_only: "Tylko zwrot może oddać pieniądze za wydatek.",
  refund_other_project: "Ten wydatek należy do innego projektu.",
  refund_of_refund: "Zwrot nie może dotyczyć innego zwrotu.",
  refund_exceeds_expense: "To oddaje więcej niż wydatek, którego dotyczy.",
  split_no_members: "W tej grupie nie ma nikogo, między kogo można to podzielić.",
  split_payer_not_member: "Ten, kto zapłacił, musi należeć do grupy.",
  split_envelope_negative: "Dzielona kwota nie może być ujemna.",
  split_unknown_member: "Ktoś w tym podziale nie należy już do grupy.",
  split_fixed_negative: "Kwota w podziale nie może być ujemna.",
  split_percent_negative: "Udział procentowy w podziale nie może być ujemny.",
  split_remainder_nobody: "Nie został nikt, kto weźmie resztę.",
  split_both_amount_and_share: "Ta sama osoba jest wpisana i na kwotę, i na udział procentowy.",
  split_remainder_exceeds: "Zarezerwowane kwoty przekraczają to, co zostało.",
  split_remainder_short: "Reszta nie jest przypisana: nikt nie bierze tego, co zostawiają udziały procentowe.",
  refund_of_nothing: "Żaden konkretny wydatek",
  refund_of_missing: "Wskazanego tu wydatku nie ma na liście",
  refund_of_unlink: "Usuń powiązanie",
  payment_expense: "Czego dotyczy",
  open_expense: "Otwórz wydatek",
  payment_expense_other_project: "Ten wydatek należy do innego projektu.",
  payment_member_other_project: "Jedna z tych dwóch osób nie należy do tego projektu.",
  open_purchase: "Otwórz zakup",
  confirm_leave: "Wyjść mimo to?",
  confirm_leave_entry: "Wyjść i otworzyć tamten? To, co tu wpisano, nie zostanie zapisane.",
  split: "Podział",
  edit_split: "Zmień",
  done: "Gotowe",
  add_description: "Dodaj opis",
  split_needs_amount: "Wpisz kwotę, aby zobaczyć podział.",
  description_placeholder: "Opcjonalnie",
  split_total: "Suma podziału",
  apply_rule: "Zastosuj regułę",
  group_rule: "grupy",
  shares_mismatch: "Suma części musi równać się kwocie.",
  participants: "Uczestnicy",
  members: "Członkowie",
  member_name: "Imię",
  remove_member: "Usuń z grupy",
  restore_member: "Przywróć",
  confirm_remove: "Potwierdzić?",
  add: "Dodaj",
  close: "Zamknij",
  ha_accounts: "Konta Home Assistant",
  ha_accounts_hint: "Zaznaczone konta biorą udział w tej grupie i mogą ją otworzyć.",
  no_ha_accounts: "Nie znaleziono konta.",
  admin_locked: "Administrator nie może odejść. Najpierw przekaż grupę albo ją zarchiwizuj.",
  cannot_remove_admin: "Administrator nie może odejść. Najpierw przekaż grupę albo ją zarchiwizuj.",
  make_admin: "Przekaż grupę",
  confirm_make_admin: "Przekazać grupę tej osobie? Stajesz się zwykłym członkiem, a tylko ona będzie mogła ją przekazać lub usunąć.",
  admin_needs_account: "Tylko osoba z kontem Home Assistant może zarządzać grupą.",
  dashboard: "Czujniki na pulpicie",
  dashboard_hint: "Wyłączone. Home Assistant nie oddziela encji: każde konto w domu odczytałoby salda tej grupy, członek czy nie.",
  dashboard_on: "Umieść tę grupę na pulpicie",
  dashboard_on_hint: "Jeden czujnik na członka i jeden mówiący, czy coś jest jeszcze do oddania. Widoczne dla każdego konta w domu — nie tylko dla osób z tej grupy. Karta salda tego nie potrzebuje.",
  permissions: "Co członkowie mogą robić",
  permissions_hint: "Takie same dla wszystkich w grupie. Ty i administratorzy jesteście zawsze ponad nimi.",
  perm_manage_members: "Zarządzaj członkami",
  perm_manage_members_hint: "Dodawaj, usuwaj i zmieniaj nazwy osób. Nigdy tego, kto jest administratorem.",
  perm_manage_categories: "Zarządzaj kategoriami",
  perm_manage_categories_hint: "Twórz i zmieniaj kategorie oraz ich reguły.",
  perm_manage_group: "Edytuj grupę",
  perm_manage_group_hint: "Zmień jego nazwę, zmień domyślną regułę, zarchiwizuj go.",
  perm_edit_others: "Edytuj to, co nie jest ich",
  perm_edit_others_hint: "Zmieniaj lub usuwaj wydatek, który ktoś inny wprowadził i zapłacił.",
  not_allowed: "Grupa nie pozwala ci tego zrobić.",
  archived_hint: "Ta grupa jest zarchiwizowana: nie można nic do niej dodać.",
  guests: "Bez konta",
  guests_hint: "Noszą wydatki, ale nigdy się nie logują.",
  no_account: "Bez konta",
  role_admin: "Administrator",
  role_member: "Członek",
  new_payment: "Zapisz zwrot / dług",
  new_debt: "Zapisz dług",
  fab_add: "Dodaj",
  fab_refund_hint: "Sklep oddaje pieniądze",
  fab_reimburse: "Oddać komuś pieniądze",
  fab_reimburse_hint: "Pieniądze między członkami",
  fab_debt_hint: "Zapisać, ile ktoś jest winien",
  kind_label: "Co to jest?",
  kind_reimbursement: "Zwrot",
  kind_debt: "Dług",
  kind_expense: "Wydatek",
  kind_shop_refund: "Zwrot ze sklepu",
  debt_who_owes: "Kto jest winien",
  debt_to_whom: "Komu",
  a_debt: "Dług",
  you: "Ty",
  edit_debt: "Edytuj dług",
  confirm_delete_debt: "Usunąć ten dług? Przestaje być należny.",
  edit_payment: "Edytuj zwrot",
  from_member: "Od",
  to_member: "Do",
  history: "Historia",
  group_history: "Historia grupy",
  no_history: "Jeszcze nic nie zapisano.",
  history_created: "dodał",
  history_updated: "zmienił",
  history_deleted: "usunął",
  history_restored: "przywrócił",
  restore_entry: "Przywróć",
  the_expense: "wydatek",
  the_payment: "zwrot",
  the_group: "grupę",
  the_category: "kategorię",
  the_member: "członka",
  field_name: "Nazwa",
  field_role: "Status",
  permissions_none: "nic",
  yes: "Tak",
  no: "Nie",
  someone: "Ktoś",
  loading: "Ładowanie…",
  error_generic: "Coś poszło nie tak.",
  group_not_found: "Ta grupa już nie istnieje.",
  group_archived: "Ta grupa jest zarchiwizowana.",
  member_not_found: "Ten członek już nie istnieje.",
  member_already_in_group: "Ten członek już jest w grupie.",
  category_not_found: "Ta kategoria już nie istnieje.",
  expense_not_found: "Ten wydatek już nie istnieje.",
  invalid_expense: "Ten wydatek jest nieprawidłowy.",
  invalid_expense_shares: "Części nie sumują się do kwoty.",
  invalid_split_rule: "Ta reguła podziału jest nieprawidłowa.",
  payment_not_found: "Ten zwrot już nie istnieje.",
  invalid_payment: "Ten zwrot jest nieprawidłowy.",
  recurring_not_found: "Ten wydatek cykliczny już nie istnieje.",
  invalid_recurring: "Ten wydatek cykliczny jest nieprawidłowy.",
  recurring_every: "Musi powtarzać się co najmniej co 1 dzień, tydzień lub miesiąc.",
  recurring_amount: "Wydatek cykliczny potrzebuje kwoty większej od zera.",
  recurring_ends_before: "Wydatek cykliczny nie może się skończyć, zanim się zacznie.",
  recurring_paused: "Ten wydatek cykliczny jest wstrzymany.",
  occurrence_answered: "Ktoś już go dodał lub pominął.",
  occurrence_incomplete: "Temu terminowi brakuje wydatku cyklicznego lub daty.",
  currency_locked: "Ta grupa ma już wydatki, więc jej waluty nie można już zmienić.",
  not_loaded: "Integracja nie jest wczytana.",
  unknown_error: "Coś poszło nie tak.",
  // Recurring expenses.
  to_confirm: "Do potwierdzenia",
  recurring_pays: "Płaci {name}",
  recurring_you_pay: "Płacisz ty",
  recurring_waiting: "Oczekujące: {n}",
  recurring_last: "ostatnio",
  skip: "Pomiń",
  check_amount: "Sprawdź kwotę",
  recurring_expenses: "Wydatki cykliczne",
  repeat: "Powtarzaj",
  repeat_never: "Nigdy",
  every: "Co",
  unit_days: "dni",
  unit_weeks: "tyg.",
  unit_months: "mies.",
  every_day: "Codziennie",
  every_days: "Co {n} dni",
  every_week: "Co tydzień",
  every_weeks: "Co {n} tyg.",
  every_month: "Co miesiąc",
  every_months: "Co {n} mies.",
  until: "Do",
  no_end: "Bez końca",
  on_a_date: "Data",
  repeat_hint: "Następny: {date} — każdy zostanie zaproponowany na stronie grupy do potwierdzenia.",
  recurring_next: "Następny: {date}",
  recurring_waiting_since: "Do potwierdzenia od {date}",
  status_paused: "Wstrzymany",
  status_ended: "Zakończony",
  recurring_list_hint: "Dotknij wydatku, aby zmienić kwotę, częstotliwość lub płatnika, wstrzymać go albo zatrzymać. To, co już dodano, się nie zmienia.",
  no_recurring: "Nic się jeszcze nie powtarza. Zaznacz „Powtarzaj” przy dodawaniu wydatku.",
  occurrence_heading: "Termin: {date} · {rhythm}",
  occurrence_hint: "Ostatnio: {amount}. To zmienia tylko ten termin.",
  skip_this_time: "Pomiń tym razem",
  edit_recurring: "Wydatek cykliczny",
  next_due: "Następny",
  pause_it: "Na razie wstrzymany",
  stop: "Zatrzymaj",
  confirm_stop_recurring: "Zatrzymać na dobre? Nie będzie już proponowany. To, co już dodał, zostaje.",
  template_hint: "Zmiany obowiązują od następnego. To, co już dodano, się nie zmienia.",
  the_recurring: "wydatek cykliczny",
  history_skipped: "pominął termin:",
  history_count_expense_one: "{n} wydatek",
  history_count_expense: "wydatki ({n})",
  history_count_payment_one: "{n} zwrot",
  history_count_payment: "zwroty ({n})",
  history_count_category_one: "{n} kategorię",
  history_count_category: "kategorie ({n})",
  history_count_member_one: "{n} członka",
  history_count_member: "członków ({n})",
  history_count_recurring_one: "{n} wydatek cykliczny",
  history_count_recurring: "wydatki cykliczne ({n})",
  history_share_out: "{name} już nie uczestniczy",
  history_share_in: "{name} teraz uczestniczy",
  history_share_each: "każdy {before} → {after}",
  repeats: "Powtarza się",
  open_recurring: "Zmień powtarzanie",
  recurring_stopped: "Już się nie powtarza",
  fewer: "Rzadziej",
  more_often: "Częściej",
  view_list: "Lista",
  view_calendar: "Kalendarz",
  calendar_spent: "Wydano {amount}",
  calendar_payments: "Zwrot",
  calendar_nothing: "Nic tego dnia.",
  calendar_previous: "Poprzedni miesiąc",
  calendar_next: "Następny miesiąc",
  used_once: "raz",
  used_times: "{n} razy",
  expense_title_empty: "Wydatek wymaga tytułu.",
  correction_one_field: "Korekta zmienia jedną rzecz naraz.",
  correction_needs_rule: "Ten wydatek nie ma reguły podziału dla nowej kwoty: otwórz go, aby poprawić.",
  correction_changes_sign: "Korekta nie może zamienić zakupu w zwrot.",
  check_expenses: "Sprawdź wydatki",
  check_amounts: "Nietypowe kwoty",
  check_names: "Nazwy pisane inaczej",
  check_duplicates: "Możliwe duplikaty",
  check_categories: "Nietypowa kategoria",
  check_usual: "Pozostałe zakupy ({n}): {range}",
  check_usual_slip: "Pozostałe zakupy ({n}): {range}. Przesunięty przecinek?",
  check_right: "Jest dobrze",
  check_set_amount: "Ustaw {amount}",
  check_fix: "Popraw…",
  check_names_hint: "Zapisane na {n} sposoby. Popraw każdy tytuł:",
  check_names_count: "Wydatki: {n}",
  check_names_count_one: "Wydatki: 1",
  check_written: "Zapisane: „{title}”",
  check_leave: "Zostaw",
  check_correct: "Popraw ({n})",
  check_correct_one: "Popraw",
  check_twice: "Dwa razy {date} · zapłacił(a) {name}",
  check_two_purchases: "To dwa zakupy",
  check_delete_one: "Usuń jeden",
  check_category_usual: "{date} w {category}; zwykle w {usual} ({n} razy)",
  check_category_none: "{date} bez kategorii; zwykle w {usual} ({n} razy)",
  check_set_category: "Przenieś do {category}",
  check_hint: "Nic się nie zmienia bez twojej zgody, a każda korekta zostaje w historii. „Jest dobrze” usuwa ostrzeżenie na stałe.",
  check_nothing: "Nic do sprawdzenia: nie znaleziono błędów."
}, Ti = {
  app_title: "Despesas compartilhadas",
  groups: "Grupos",
  no_groups: "Nenhum grupo ainda. Crie um para começar.",
  new_group: "Novo grupo",
  edit_group: "Editar grupo",
  group_details: "O grupo",
  all_groups: "Todos os grupos",
  more: "Mais",
  delete_group: "Excluir este grupo",
  create_group: "Criar grupo",
  group_name: "Nome do grupo",
  description: "Descrição",
  currency: "Moeda",
  archived: "Arquivado",
  archive: "Arquivar este grupo",
  restore: "Restaurar este grupo",
  delete: "Excluir",
  cancel: "Cancelar",
  save: "Salvar",
  create: "Criar",
  statistics: "Estatísticas",
  period_month: "Mês",
  period_year: "Ano",
  period_all: "Tudo",
  stat_previous: "Período anterior",
  stat_next: "Próximo período",
  stat_spent_month: "Gasto em {month}",
  stat_spent_year: "Gasto em {year}",
  stat_spent_all: "Gasto desde o início",
  stat_change: "{change} em relação a {month}",
  stat_per_month: "Em média {amount} por mês",
  your_share: "Sua parte",
  stat_yours: "Seu balanço",
  stat_mine_paid: "Despesas que você pagou",
  stat_mine_refunds: "Reembolsos de lojas recebidos",
  stat_mine_given: "Reembolsos que você fez",
  stat_mine_received: "Reembolsos recebidos",
  stat_mine_out: "Do seu bolso",
  stat_mine_owed_to: "Dívidas anotadas a seu favor",
  stat_mine_owed_by: "Dívidas anotadas contra você",
  stat_balance_up: "Seu saldo subiu {amount}",
  stat_balance_down: "Seu saldo caiu {amount}",
  stat_balance_same: "Seu saldo não mudou",
  by_category: "Por categoria",
  stat_where: "Para onde foi o dinheiro",
  stat_back: "Voltar às estatísticas",
  stat_chart_bars: "Barras",
  stat_chart_pie: "Pizza",
  stat_trend: "Mês a mês",
  stat_average: "Média: {amount} por mês",
  stat_who_paid: "Quem pagou o quê",
  stat_paid_share: "pagou {paid} · parte {share}",
  stat_more: "mais que a sua parte",
  stat_less: "menos que a sua parte",
  stat_exact: "exatamente a sua parte",
  stat_not_settling: "Reembolsos entre membros não contam aqui: o que ainda é devido está na página do grupo.",
  current_balance: "Saldo atual",
  open_group: "Abrir o grupo",
  card_group: "Grupo",
  card_group_last: "O último grupo aberto",
  card_title: "Título do cartão",
  card_add_button: "Mostrar o botão de adicionar despesa",
  must_receive: "deve receber",
  must_pay: "deve pagar",
  you_owe: "Você deve",
  you_are_owed: "Devem a você",
  owes_you: "deve a você",
  you_are_settled: "Você está em dia.",
  detailed_balances: "Ver saldos detalhados",
  no_activity: "Nada aconteceu ainda.",
  search: "Despesa, pessoa ou valor…",
  search_open: "Buscar",
  search_close: "Fechar a busca",
  no_match: "Nenhum resultado.",
  a_settlement: "Reembolso",
  see_all: "Ver tudo",
  action_add_expense: "Adicionar despesa",
  fab_hint: "Adicionar uma despesa — arraste para reembolsar",
  categories: "Categorias",
  no_categories: "Nenhuma categoria ainda. Uma categoria carrega uma regra de divisão padrão.",
  new_category: "Nova categoria",
  default_category: "Categoria padrão",
  default_category_hint: "Uma nova despesa abre nesta. Uma por grupo.",
  default_category_tag: "Padrão",
  edit_category: "Editar categoria",
  category_name: "Nome",
  color: "Cor",
  pick_color: "Mudar a cor",
  avatar: "Avatar",
  avatar_photo: "Foto do Home Assistant",
  avatar_initials: "Iniciais",
  color_auto: "Automática",
  color_none: "Nenhuma",
  color_search: "Buscar uma cor",
  color_blue: "Azul",
  color_teal: "Verde-azulado",
  color_green: "Verde",
  color_olive: "Oliva",
  color_amber: "Âmbar",
  color_brown: "Marrom",
  color_red: "Vermelho",
  color_pink: "Rosa",
  color_plum: "Ameixa",
  color_purple: "Roxo",
  color_indigo: "Índigo",
  color_slate: "Ardósia",
  color_auto_short: "AUTO",
  icon: "Ícone",
  icon_color: "Cor do ícone",
  icon_hint: "Busque pelo nome ou pelo que representa, por exemplo cart.",
  icon_search: "Buscar um ícone…",
  icon_list_failed: "A lista de ícones não pôde ser carregada. Digite um nome mdi: à mão.",
  default_split: "Divisão padrão",
  split_how: "Como dividir?",
  split_who_pays: "Quem paga o quê",
  split_untouched_hint: "Digite sobre um valor para fixá-lo. O restante divide o que sobra.",
  split_reset: "Redefinir",
  split_over_amount: "Isso ultrapassa o valor da despesa.",
  split_default: "Regra padrão",
  split_default_example: "ex. a categoria diz 60 / 40, então esta também.",
  split_equal_example: "ex. 90 entre três: 30 cada.",
  split_exact_example: "ex. Michel 12, André 14, quem pagou fica com o resto.",
  split_percent_example: "ex. 60 / 40 — sobre 100 é 60 e 40, sobre 30 é 18 e 12.",
  split_partial_example: "ex. 10 divididos numa compra de 85: 5 cada, e os outros 75 para quem pagou.",
  split_custom_example: "ex. 10 divididos, depois 8 para um e 4 para o outro.",
  default_from_category: "O que a categoria diz, ou o grupo quando ela não diz nada.",
  default_from_group: "O que o grupo diz para despesas sem categoria.",
  split_equal: "Partes iguais",
  split_equal_between: "Partes iguais entre {count} · {amount} cada",
  split_exact: "Valores exatos",
  split_shared_lower: "divididos",
  rule_from_group: "Regra padrão",
  no_category_rule: "Regra sem categoria",
  no_category_rule_hint: "Aplica-se a uma despesa sem categoria, e a qualquer categoria que não tenha regra própria.",
  split_percent: "Porcentagens",
  split_percent_hint: "A parte que cada um deve. Deixe vazio para pegar uma parte igual do que sobra.",
  split_percent_total: "Total",
  split_percent_over: "Mais que a despesa inteira.",
  split_partial: "Dividir uma parte",
  split_custom: "Personalizado",
  split_custom_hint: "Tudo o que as regras sabem fazer. Guardado para os casos que as três acima não dizem.",
  split_shared_all: "A despesa inteira",
  split_shared_all_hint: "Deixe vazio para dividir tudo.",
  split_rest_between: "O que sobra vai para",
  split_rest_between_hint: "Marque quem fica com isso. Um valor é exato, um campo vazio uma parte igual. Ninguém marcado: quem pagou fica com tudo.",
  split_equal_hint: "Dividido em partes iguais entre os marcados.",
  split_exact_hint: "O que cada um deve. Deixe vazio para pegar uma parte igual do que sobra.",
  split_shared_amount: "Valor a dividir",
  split_shared_between: "Dividido entre",
  split_rest_for: "O resto vai para",
  split_rest_payer: "Quem pagou",
  split_the_rest_short: "o resto",
  rule_invalid: "Esta regra não pode ser resolvida.",
  balance_settled: "Está tudo acertado.",
  to: "para",
  settle_up: "Acertar contas",
  expenses: "Despesas",
  no_expenses: "Nenhuma despesa ainda.",
  new_expense: "Nova despesa",
  edit_expense: "Editar despesa",
  new_refund: "Novo reembolso de uma loja",
  edit_refund: "Editar reembolso da loja",
  refunded_to: "Reembolsado a",
  confirm_delete: "Confirmar?",
  confirm_delete_expense: "Excluir esta despesa? Suas partes vão junto. O histórico a guarda, e pode trazê-la de volta.",
  confirm_delete_refund: "Excluir este reembolso? Suas partes vão junto. O histórico o guarda, e pode trazê-lo de volta.",
  confirm_delete_payment: "Excluir este reembolso? A dívida que ele quitou reaparece.",
  expense_title: "Título",
  expense_title_example: "Compras do mercado",
  refund_title_example: "Devolução do tênis",
  amount: "Valor",
  currency_label: "Moeda",
  rate_heading: "Taxa de câmbio",
  rate_label: "Taxa",
  rate_of_day: "Taxa de",
  rate_stale: "Não é a taxa de hoje — esta é de",
  rate_manual: "Digitada à mão",
  rate_needed: "Uma taxa é necessária.",
  rate_retry: "Tentar de novo",
  converts_to: "equivale a",
  invalid_exchange_rate: "Esta taxa não é utilizável.",
  exchange_rate_unavailable: "Nenhuma taxa encontrada para essas moedas.",
  rate_not_a_rate: "Isto não é uma taxa.",
  rate_not_positive: "Uma taxa tem de ser maior que zero.",
  rate_implausible: "Esta taxa é grande demais. Confira a vírgula.",
  rate_too_precise: "Uma taxa leva no máximo seis casas decimais.",
  rate_service_unreachable: "O serviço de taxas está inacessível. Digite uma taxa para continuar: ela será guardada para a próxima vez.",
  rate_unknown_currency: "O serviço de taxas não cobre esse par de moedas. Digite uma taxa para continuar: ela será guardada para a próxima vez.",
  paid_by: "Pago por",
  date: "Data",
  category: "Categoria",
  no_category: "Sem categoria",
  refund_of: "Reembolso de",
  refunds: "Devolvido",
  expense_amount_zero: "Uma despesa precisa de um valor.",
  shares_none: "Alguém tem de suportar esta despesa.",
  share_negative: "Uma parte não pode ser negativa.",
  refund_share_positive: "Num reembolso, cada parte volta.",
  shares_do_not_add_up: "As partes não somam o valor.",
  payment_amount_positive: "Um pagamento precisa de um valor acima de zero.",
  payment_to_self: "Essas duas são a mesma pessoa.",
  refund_only: "Só um reembolso pode devolver dinheiro sobre uma despesa.",
  refund_other_project: "Essa despesa pertence a outro projeto.",
  refund_of_refund: "Um reembolso não pode reembolsar outro reembolso.",
  refund_exceeds_expense: "Isto devolve mais do que a despesa que reembolsa.",
  split_no_members: "Este grupo não tem ninguém entre quem dividir.",
  split_payer_not_member: "Quem pagou tem de estar no grupo.",
  split_envelope_negative: "O valor partilhado não pode ser negativo.",
  split_unknown_member: "Alguém desta divisão já não está no grupo.",
  split_fixed_negative: "Um valor da divisão não pode ser negativo.",
  split_percent_negative: "Uma percentagem da divisão não pode ser negativa.",
  split_remainder_nobody: "Não sobra ninguém para assumir o resto.",
  split_both_amount_and_share: "A mesma pessoa está inscrita para um valor e para uma percentagem.",
  split_remainder_exceeds: "O que está reservado passa do que resta.",
  split_remainder_short: "O resto fica sem destino: ninguém assume o que as percentagens deixam.",
  refund_of_nothing: "Nenhuma despesa em particular",
  refund_of_missing: "A despesa indicada aqui não está na lista",
  refund_of_unlink: "Remover a ligação",
  payment_expense: "A que se refere",
  open_expense: "Abrir a despesa",
  payment_expense_other_project: "Essa despesa pertence a outro projeto.",
  payment_member_other_project: "Uma dessas duas pessoas não pertence a este projeto.",
  open_purchase: "Abrir a compra",
  confirm_leave: "Sair mesmo assim?",
  confirm_leave_entry: "Sair e abrir aquela? O que foi digitado aqui não é salvo.",
  split: "Divisão",
  edit_split: "Alterar",
  done: "Concluído",
  add_description: "Adicionar uma descrição",
  split_needs_amount: "Informe um valor para ver a divisão.",
  description_placeholder: "Opcional",
  split_total: "Total dividido",
  apply_rule: "Aplicar a regra de",
  group_rule: "do grupo",
  shares_mismatch: "O total das partes deve ser igual ao valor.",
  participants: "Participantes",
  members: "Membros",
  member_name: "Nome",
  remove_member: "Remover do grupo",
  restore_member: "Trazer de volta",
  confirm_remove: "Confirmar?",
  add: "Adicionar",
  close: "Fechar",
  ha_accounts: "Contas Home Assistant",
  ha_accounts_hint: "As contas marcadas participam deste grupo e podem abri-lo.",
  no_ha_accounts: "Nenhuma conta encontrada.",
  admin_locked: "O administrador não pode sair. Passe o grupo adiante primeiro, ou arquive-o.",
  cannot_remove_admin: "O administrador não pode sair. Passe o grupo adiante primeiro, ou arquive-o.",
  make_admin: "Passar o grupo adiante",
  confirm_make_admin: "Passar o grupo para esta pessoa? Você se torna um membro comum, e só ela poderá passá-lo adiante ou excluí-lo.",
  admin_needs_account: "Só alguém com uma conta Home Assistant pode administrar um grupo.",
  dashboard: "Sensores do painel",
  dashboard_hint: "Não. O Home Assistant não isola as entidades: toda conta da casa leria os saldos deste grupo, sendo membro ou não.",
  dashboard_on: "Colocar este grupo no painel de controle",
  dashboard_on_hint: "Um sensor por membro, e um que diz se ainda há algo devido. Legível por toda conta da casa — não só pelas pessoas deste grupo. O cartão de saldo não precisa disso.",
  permissions: "O que os membros podem fazer",
  permissions_hint: "O mesmo para todo mundo no grupo. Você e os administradores estão sempre acima disso.",
  perm_manage_members: "Gerenciar membros",
  perm_manage_members_hint: "Adicionar, remover e renomear pessoas. Nunca quem é administrador.",
  perm_manage_categories: "Gerenciar categorias",
  perm_manage_categories_hint: "Criar e alterar as categorias e suas regras.",
  perm_manage_group: "Editar o grupo",
  perm_manage_group_hint: "Renomeá-lo, mudar sua regra padrão, arquivá-lo.",
  perm_edit_others: "Editar o que não é seu",
  perm_edit_others_hint: "Alterar ou excluir uma despesa que outra pessoa lançou e pagou.",
  not_allowed: "O grupo não permite que você faça isso.",
  archived_hint: "Este grupo está arquivado: nada novo pode ser adicionado a ele.",
  guests: "Sem conta",
  guests_hint: "Carregam despesas mas nunca fazem login.",
  no_account: "Sem conta",
  role_admin: "Administrador",
  role_member: "Membro",
  new_payment: "Registrar um reembolso / dívida",
  new_debt: "Anotar uma dívida",
  fab_add: "Adicionar",
  fab_refund_hint: "Uma loja devolve dinheiro",
  fab_reimburse: "Reembolsar alguém",
  fab_reimburse_hint: "Dinheiro entre membros",
  fab_debt_hint: "Anotar o que alguém deve",
  kind_label: "Do que se trata?",
  kind_reimbursement: "Reembolso",
  kind_debt: "Dívida",
  kind_expense: "Despesa",
  kind_shop_refund: "Reembolso de loja",
  debt_who_owes: "Quem deve",
  debt_to_whom: "Deve a",
  a_debt: "Dívida",
  you: "Você",
  edit_debt: "Editar dívida",
  confirm_delete_debt: "Excluir esta dívida? Ela deixa de ser devida.",
  edit_payment: "Editar reembolso",
  from_member: "De",
  to_member: "Para",
  history: "Histórico",
  group_history: "Histórico do grupo",
  no_history: "Nada registrado ainda.",
  history_created: "adicionou",
  history_updated: "alterou",
  history_deleted: "excluiu",
  history_restored: "restaurou",
  restore_entry: "Restaurar",
  the_expense: "a despesa",
  the_payment: "o reembolso",
  the_group: "o grupo",
  the_category: "a categoria",
  the_member: "o membro",
  field_name: "Nome",
  field_role: "Situação",
  permissions_none: "nada",
  yes: "Sim",
  no: "Não",
  someone: "Alguém",
  loading: "Carregando…",
  error_generic: "Algo deu errado.",
  group_not_found: "Este grupo não existe mais.",
  group_archived: "Este grupo está arquivado.",
  member_not_found: "Este membro não existe mais.",
  member_already_in_group: "Este membro já faz parte do grupo.",
  category_not_found: "Esta categoria não existe mais.",
  expense_not_found: "Esta despesa não existe mais.",
  invalid_expense: "Esta despesa é inválida.",
  invalid_expense_shares: "O total das partes não corresponde ao valor.",
  invalid_split_rule: "Esta regra de divisão é inválida.",
  payment_not_found: "Este reembolso não existe mais.",
  invalid_payment: "Este reembolso é inválido.",
  recurring_not_found: "Esta despesa recorrente não existe mais.",
  invalid_recurring: "Esta despesa recorrente é inválida.",
  recurring_every: "Ela precisa se repetir pelo menos a cada 1 dia, semana ou mês.",
  recurring_amount: "Uma despesa recorrente precisa de um valor acima de zero.",
  recurring_ends_before: "Uma despesa recorrente não pode terminar antes de começar.",
  recurring_paused: "Esta despesa recorrente está pausada.",
  occurrence_answered: "Alguém já a adicionou ou pulou.",
  occurrence_incomplete: "Falta a esta ocorrência sua despesa recorrente ou sua data.",
  currency_locked: "Este grupo já tem despesas: sua moeda não pode mais mudar.",
  not_loaded: "A integração não está carregada.",
  unknown_error: "Algo deu errado.",
  // Recurring expenses.
  to_confirm: "A confirmar",
  recurring_pays: "{name} paga",
  recurring_you_pay: "Você paga",
  recurring_waiting: "{n} pendentes",
  recurring_last: "da última vez",
  skip: "Pular",
  check_amount: "Conferir o valor",
  recurring_expenses: "Despesas recorrentes",
  repeat: "Repetir",
  repeat_never: "Nunca",
  every: "A cada",
  unit_days: "dias",
  unit_weeks: "sem.",
  unit_months: "meses",
  every_day: "Todo dia",
  every_days: "A cada {n} dias",
  every_week: "Toda semana",
  every_weeks: "A cada {n} semanas",
  every_month: "Todo mês",
  every_months: "A cada {n} meses",
  until: "Até",
  no_end: "Sem fim",
  on_a_date: "Uma data",
  repeat_hint: "A próxima em {date} — cada uma será proposta na página do grupo, para confirmar.",
  recurring_next: "Próxima em {date}",
  recurring_waiting_since: "A confirmar desde {date}",
  status_paused: "Pausada",
  status_ended: "Encerrada",
  recurring_list_hint: "Toque em uma para mudar o valor, a frequência ou quem paga, pausá-la ou pará-la. O que já foi adicionado não muda.",
  no_recurring: "Nada se repete ainda. Marque “Repetir” ao adicionar uma despesa.",
  occurrence_heading: "Vence em {date} · {rhythm}",
  occurrence_hint: "Da última vez: {amount}. Isso só muda este vencimento.",
  skip_this_time: "Pular desta vez",
  edit_recurring: "Despesa recorrente",
  next_due: "Próxima em",
  pause_it: "Pausada por enquanto",
  stop: "Parar",
  confirm_stop_recurring: "Parar de vez? Ela não será mais proposta. O que já adicionou fica.",
  template_hint: "As mudanças valem a partir da próxima. O que já foi adicionado não muda.",
  the_recurring: "a despesa recorrente",
  history_skipped: "pulou um vencimento de",
  history_count_expense_one: "{n} despesa",
  history_count_expense: "{n} despesas",
  history_count_payment_one: "{n} reembolso",
  history_count_payment: "{n} reembolsos",
  history_count_category_one: "{n} categoria",
  history_count_category: "{n} categorias",
  history_count_member_one: "{n} membro",
  history_count_member: "{n} membros",
  history_count_recurring_one: "{n} despesa recorrente",
  history_count_recurring: "{n} despesas recorrentes",
  history_share_out: "{name} deixou de participar",
  history_share_in: "{name} passou a participar",
  history_share_each: "cada um {before} → {after}",
  repeats: "Repete-se",
  open_recurring: "Alterar a repetição",
  recurring_stopped: "Já não se repete",
  fewer: "Menos vezes",
  more_often: "Mais vezes",
  view_list: "Lista",
  view_calendar: "Calendário",
  calendar_spent: "{amount} gastos",
  calendar_payments: "Reembolso",
  calendar_nothing: "Nada neste dia.",
  calendar_previous: "Mês anterior",
  calendar_next: "Próximo mês",
  used_once: "uma vez",
  used_times: "{n} vezes",
  expense_title_empty: "Uma despesa precisa de um título.",
  correction_one_field: "Uma correção muda uma coisa por vez.",
  correction_needs_rule: "Esta despesa não tem regra de divisão para um novo valor: abra-a para corrigir.",
  correction_changes_sign: "Uma correção não pode transformar uma compra em reembolso.",
  check_expenses: "Verificar as despesas",
  check_amounts: "Valores incomuns",
  check_names: "Nomes escritos de outro jeito",
  check_duplicates: "Possíveis duplicadas",
  check_categories: "Categoria incomum",
  check_usual: "As outras {n} compras: {range}",
  check_usual_slip: "As outras {n} compras: {range}. Uma vírgula deslocada?",
  check_right: "Está certo",
  check_set_amount: "Pôr {amount}",
  check_fix: "Corrigir…",
  check_names_hint: "Escrito de {n} jeitos. Corrija cada título:",
  check_names_count: "{n} despesas",
  check_names_count_one: "1 despesa",
  check_written: "Escrito “{title}”",
  check_leave: "Deixar",
  check_correct: "Corrigir {n}",
  check_correct_one: "Corrigir",
  check_twice: "Duas vezes em {date} · {name} pagou",
  check_two_purchases: "São duas compras",
  check_delete_one: "Excluir uma",
  check_category_usual: "{date} em {category}; normalmente em {usual} ({n} vezes)",
  check_category_none: "{date} sem categoria; normalmente em {usual} ({n} vezes)",
  check_set_category: "Pôr em {category}",
  check_hint: "Nada muda sem o seu acordo, e cada correção fica no histórico. “Está certo” tira o aviso de vez.",
  check_nothing: "Nada a verificar: nenhum erro encontrado."
}, Oi = {
  en: Pt,
  fr: Ai,
  de: Si,
  nl: Ei,
  es: Ci,
  it: ji,
  pl: Di,
  // Registered under "pt": the localizer strips the region, so pt-BR and
  // pt-PT both land here. Brazilian, the larger Home Assistant community.
  pt: Ti
};
function rt(e) {
  const t = Oi[e.split("-")[0]] ?? Pt;
  return (r) => t[r] ?? Pt[r] ?? r;
}
function C(e, t) {
  const r = e?.code;
  return r && r in Pt ? t(r) : e?.message || t("error_generic");
}
const j = x`
  :host {
    --se-gap: 16px;
    --se-radius: 12px;
    --se-positive: var(--success-color, #0f9d58);
    --se-negative: var(--error-color, #db4437);
  }

  * {
    box-sizing: border-box;
  }

  .card {
    background: var(--card-background-color, #fff);
    border-radius: var(--se-radius);
    box-shadow: var(--ha-card-box-shadow, 0 2px 4px rgba(0, 0, 0, 0.08));
    overflow: hidden;
  }

  /*
   * A currency picker slotted into an amount field, where the code used to be
   * merely written. It has to pass for part of that field rather than a control
   * parked alongside: no frame, no fill, and the muted colour a written suffix
   * had. A number and its unit are one thing.
   */
  .currency {
    background: none;
    border: none;
    outline: none;
    color: var(--secondary-text-color);
    font-size: 14px;
    font-family: inherit;
    cursor: pointer;
    padding: 0;
  }

  .currency:focus-visible {
    color: var(--primary-color, #03a9f4);
  }

  /*
   * The list it drops, which the rules above have nothing to do with.
   *
   * A desktop browser paints the popup from the option's own background, and an
   * option has none — so the popup came out white, wearing the muted grey this
   * select gives its face, and the currencies were barely legible. The face is
   * a suffix and stays muted; the list is a list and reads like one.
   *
   * A phone never saw it: the popup there is a system dialog that ignores the
   * page's CSS.
   */
  .currency option {
    background-color: var(--card-background-color, #fff);
    color: var(--primary-text-color);
  }

  /*
   * A button that asks to be read as a link: "+ add a description", "see all",
   * "try again". Always a button, never an anchor — it goes nowhere.
   */
  .link {
    background: none;
    border: none;
    color: var(--primary-color, #03a9f4);
    font-size: 13px;
    cursor: pointer;
    font-family: inherit;
    padding: 0;
  }

  /*
   * Two fields per row, on every screen: phones differ more by their display
   * zoom than by their glass, and the pair collapsing on one and not the other
   * read as a bug rather than as care.
   *
   * minmax(0, …) rather than 1fr: a bare 1fr keeps an automatic minimum of the
   * content's own width, and a date input asks for more than half a phone. The
   * column would grow to grant it and take the dialog with it.
   */
  .pair {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 12px;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--se-gap);
  }

  .row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .spacer {
    flex: 1;
  }

  h1,
  h2,
  h3 {
    margin: 0;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  h1 {
    font-size: 22px;
  }

  h2 {
    font-size: 18px;
  }

  h3 {
    font-size: 15px;
  }

  .muted {
    color: var(--secondary-text-color);
    font-size: 14px;
  }

  .positive {
    color: var(--se-positive);
  }

  .negative {
    color: var(--se-negative);
  }

  .amount {
    font-variant-numeric: tabular-nums;
    font-weight: 500;
  }

  .avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    flex: 0 0 auto;
  }

  /* A photo wears the same circle as the initials, cropped to fill it rather
     than stretched. Whatever size a host gives .avatar, the image takes it. */
  img.avatar {
    object-fit: cover;
  }

  .empty {
    padding: 40px 24px;
    text-align: center;
    color: var(--secondary-text-color);
  }

  .error {
    background: var(--error-color, #db4437);
    color: #fff;
    padding: 12px 16px;
    border-radius: var(--se-radius);
    font-size: 14px;
  }

  /*
   * What is about to happen, spelled out before it does. Outlined rather than
   * filled like .error: nothing has gone wrong yet, and it must not be mistaken
   * for something that has.
   */
  .warning {
    border: 1px solid var(--error-color, #db4437);
    color: var(--error-color, #db4437);
    padding: 12px 16px;
    border-radius: var(--se-radius);
    font-size: 14px;
  }

  button {
    font-family: inherit;
  }

  /*
   * One box, the same in every dialog. Each drew its own — 20px here, 18px
   * there, the browser's 13px in the group's settings — and side by side they
   * read as three different kinds of choice.
   */
  input[type="checkbox"] {
    width: 20px;
    height: 20px;
    margin: 0;
    flex: 0 0 auto;
    accent-color: var(--primary-color, #03a9f4);
  }

  /*
   * A word about a row rather than part of its name: "Administrator" beside a
   * member, "Default" beside a category. Framed, so "No category Default" is
   * never read as one name.
   */
  .tag {
    font-size: 11px;
    font-weight: 400;
    color: var(--secondary-text-color);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: 4px;
    padding: 1px 5px;
    margin-left: 6px;
    vertical-align: 1px;
    white-space: nowrap;
  }
`, Pi = [
  "manage_members",
  "manage_categories",
  "manage_group",
  "edit_others"
];
var Ri = Object.defineProperty, Ii = Object.getOwnPropertyDescriptor, X = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Ii(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Ri(t, r, i), i;
};
let B = class extends w {
  constructor() {
    super(...arguments), this.role = null, this.mayManage = !1, this.name = "", this.description = "", this.currency = "EUR", this.permissions = /* @__PURE__ */ new Set(), this.exposed = !1, this.busy = !1, this.cancel = () => {
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    }, this.submit = async () => {
      this.busy = !0, this.error = void 0;
      const e = {
        name: this.name.trim(),
        description: this.description.trim() || null
      };
      try {
        const t = this.group ? await this.api.updateGroup(this.group.id, {
          ...e,
          ...this.role === "admin" ? { permissions: [...this.permissions], exposed: this.exposed } : {}
        }) : await this.api.createGroup({ ...e, currency: this.currency });
        this.dispatchEvent(
          new CustomEvent(this.group ? "group-saved" : "group-created", {
            detail: { group: t },
            bubbles: !0,
            composed: !0
          })
        );
      } catch (t) {
        this.error = C(t, this.localize);
      } finally {
        this.busy = !1;
      }
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.group ? (this.name = this.group.name, this.description = this.group.description ?? "", this.currency = this.group.currency, this.permissions = new Set(this.group.permissions), this.exposed = this.group.exposed) : this.defaultCurrency && Ot.includes(this.defaultCurrency) && (this.currency = this.defaultCurrency);
  }
  render() {
    const e = this.localize, t = !this.group || this.mayManage, r = this.group ? e(t ? "edit_group" : "group_details") : e("new_group");
    return o`
      <se-dialog
        open
        heading=${r}
        .localize=${this.localize}
        @dialog-closed=${this.cancel}
      >
        <div class="stack">
          ${this.error ? o`<div class="error">${this.error}</div>` : c}
          ${t ? o`<se-field
                  .label=${e("group_name")}
                  .value=${this.name}
                  required
                  placeholder="Appartement"
                  @value-changed=${(a) => this.name = a.detail.value}
                ></se-field>
                <se-field
                  .label=${e("description")}
                  .value=${this.description}
                  @value-changed=${(a) => this.description = a.detail.value}
                ></se-field>` : o`<div>
                  <label class="muted">${e("group_name")}</label>
                  <div>${this.name}</div>
                </div>
                ${this.description ? o`<div>
                      <label class="muted">${e("description")}</label>
                      <div>${this.description}</div>
                    </div>` : c}`}

          <!--
            Picked, never typed: a rate can only be had for a currency the rate
            service knows, and "EURO" went in happily and left every foreign
            expense unsaveable.

            Offered on a creation only, and shown as a plain fact afterwards.
            What a group counts in is the unit its whole history is written in
            — every share, every balance, every converted amount. Changing it
            later converts nothing, so the same figures would simply be read in
            another currency, silently.
          -->
          ${this.group ? o`<div>
                <label class="muted">${e("currency")}</label>
                <div>${this.currency}</div>
              </div>` : o`<se-select
                .label=${e("currency")}
                .value=${this.currency}
                .options=${Ot.map((a) => ({ value: a, label: a }))}
                @value-changed=${(a) => this.currency = a.detail.value}
              ></se-select>`}

          ${this.renderPermissions()} ${this.renderDashboard()}
        </div>

        <!--
          Nothing to cancel when there was nothing to change: the pair becomes
          one button that shuts the page. Leaving "Save" there greyed out would
          only say the project is broken rather than closed.
        -->
        <se-button slot="actions" variant="text" @click=${this.cancel}>
          ${e(t ? "cancel" : "close")}
        </se-button>
        ${t ? o`<se-button
              slot="actions"
              ?disabled=${this.busy || this.name.trim() === ""}
              @click=${this.submit}
            >
              ${this.group ? e("save") : e("create")}
            </se-button>` : c}
      </se-dialog>
    `;
  }
  /**
   * What the project lets its members do.
   *
   * The admin's alone, and shown to nobody else — not even greyed out. A member
   * has no say and no reason to study the list; what they may do, they find out
   * by the panel offering it or not.
   *
   * On a creation there is nothing to show: a new project allows everything,
   * and asking four questions before the first expense is asking them of
   * somebody who has no idea yet.
   */
  renderPermissions() {
    if (!this.group || this.role !== "admin")
      return c;
    const e = this.localize;
    return o`
      <div class="section">
        <h3>${e("permissions")}</h3>
        <div class="muted">${e("permissions_hint")}</div>

        ${Pi.map(
      (t) => o`
            <label class="switch">
              <input
                type="checkbox"
                .checked=${this.permissions.has(t)}
                @change=${(r) => this.toggle(t, r)}
              />
              <span class="body">
                <span class="title">${e(`perm_${t}`)}</span>
                <span class="hint"
                  >${e(`perm_${t}_hint`)}</span
                >
              </span>
            </label>
          `
    )}
      </div>
    `;
  }
  /**
   * Whether this project's figures go on the dashboard.
   *
   * The admin's alone, like the permissions, and for a heavier reason: this one
   * takes a wall down rather than moving one. So it says what it does before
   * anybody touches it, rather than after somebody notices.
   *
   * Home Assistant has no wall around entities. The machinery is there — an
   * entity policy per account — but nothing sets it and there is no interface
   * for it, so every account in the house reads every entity's state whatever
   * this integration thinks about who is in which project.
   */
  renderDashboard() {
    if (!this.group || this.role !== "admin")
      return c;
    const e = this.localize;
    return o`
      <div class="section">
        <h3>${e("dashboard")}</h3>

        <label class="switch">
          <input
            type="checkbox"
            .checked=${Jt(this.exposed)}
            @change=${(t) => this.exposed = t.target.checked}
          />
          <span class="body">
            <span class="title">${e("dashboard_on")}</span>
            <span class="hint">${e("dashboard_on_hint")}</span>
          </span>
        </label>

        ${this.exposed ? c : o`<div class="muted">${e("dashboard_hint")}</div>`}
      </div>
    `;
  }
  toggle(e, t) {
    const r = new Set(this.permissions);
    t.target.checked ? r.add(e) : r.delete(e), this.permissions = r;
  }
};
B.styles = [
  j,
  x`
      .switch {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 8px 0;
      }

      .switch input {
        margin-top: 2px;
        flex: 0 0 auto;
      }

      .switch .body {
        min-width: 0;
      }

      .switch .title {
        font-size: 14px;
      }

      .switch .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .section {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        padding-top: 12px;
      }
    `
];
X([
  l({ attribute: !1 })
], B.prototype, "api", 2);
X([
  l({ attribute: !1 })
], B.prototype, "localize", 2);
X([
  l({ attribute: !1 })
], B.prototype, "group", 2);
X([
  l({ attribute: !1 })
], B.prototype, "role", 2);
X([
  l({ type: Boolean })
], B.prototype, "mayManage", 2);
X([
  l({ attribute: !1 })
], B.prototype, "defaultCurrency", 2);
X([
  u()
], B.prototype, "name", 2);
X([
  u()
], B.prototype, "description", 2);
X([
  u()
], B.prototype, "currency", 2);
X([
  u()
], B.prototype, "permissions", 2);
X([
  u()
], B.prototype, "exposed", 2);
X([
  u()
], B.prototype, "busy", 2);
X([
  u()
], B.prototype, "error", 2);
B = X([
  $("se-group-dialog")
], B);
var Mi = Object.defineProperty, Ni = Object.getOwnPropertyDescriptor, je = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Ni(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Mi(t, r, i), i;
};
let ue = class extends w {
  constructor() {
    super(...arguments), this.narrow = !1, this.groups = [], this.loading = !0, this.dialogOpen = !1, this.handleCreated = (e) => {
      this.dialogOpen = !1, this.select(e.detail.group);
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.load();
  }
  render() {
    const e = this.localize;
    return this.loading ? o`<div class="empty">${e("loading")}</div>` : o`
      <div class="toolbar">
        <div class="header">
          <!-- Home Assistant's own, see the group page's header. -->
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
          <h1>${e("groups")}</h1>
        </div>
      </div>

      <div class="page">
        <div class="stack">
          ${this.error ? o`<div class="error">${this.error}</div>` : c}

          ${this.groups.length === 0 ? o`<div class="card">
                <div class="empty">${e("no_groups")}</div>
              </div>` : o`<div class="card">
                ${this.groups.map((t) => this.renderGroup(t))}
              </div>`}

          <div class="fab">
            <se-button @click=${() => this.dialogOpen = !0}>
              ${e("new_group")}
            </se-button>
          </div>
        </div>
      </div>

      ${this.dialogOpen ? o`
            <se-group-dialog
              .api=${this.api}
              .localize=${this.localize}
              .defaultCurrency=${this.hass.config?.currency}
              @dialog-cancelled=${() => this.dialogOpen = !1}
              @group-created=${this.handleCreated}
            ></se-group-dialog>
          ` : c}
    `;
  }
  renderGroup(e) {
    return o`
      <button class="group" @click=${() => this.select(e)}>
        <div class="badge" style=${e.color ? `background:${e.color}` : ""}>
          ${e.name.charAt(0).toUpperCase()}
        </div>
        <div class="info">
          <div class="name">${e.name}</div>
          ${e.description ? o`<div class="muted">${e.description}</div>` : c}
        </div>
        ${e.archived ? o`<span class="archived-tag">${this.localize("archived")}</span>` : c}
        <span class="chevron">›</span>
      </button>
    `;
  }
  async load() {
    this.loading = !0, this.error = void 0;
    try {
      this.groups = await this.api.listGroups();
    } catch (e) {
      this.error = C(e, this.localize);
    } finally {
      this.loading = !1;
    }
  }
  select(e) {
    this.dispatchEvent(
      new CustomEvent("group-selected", {
        detail: { groupId: e.id },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
ue.styles = [
  j,
  x`
      :host {
        display: block;
      }

      /* The same banner the group page wears, from the same theme variables. */
      .toolbar {
        background: var(--app-header-background-color, var(--primary-color, #03a9f4));
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        position: sticky;
        top: 0;
        z-index: 3;
      }

      .page {
        padding: 16px;
        max-width: 720px;
        margin: 0 auto;
      }

      .group {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 16px;
        cursor: pointer;
        border: none;
        background: none;
        width: 100%;
        text-align: left;
        color: inherit;
      }

      .group + .group {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .group:hover {
        background: var(--secondary-background-color, #f6f6f6);
      }

      .badge {
        width: 42px;
        height: 42px;
        border-radius: 10px;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        flex: 0 0 auto;
      }

      .info {
        flex: 1;
        min-width: 0;
      }

      .name {
        font-size: 16px;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .chevron {
        color: var(--secondary-text-color);
      }

      .archived-tag {
        font-size: 11px;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 4px;
        padding: 1px 5px;
      }

      /*
       * Full width and standard height, like the group page's and like Home
       * Assistant's own. Both come from there, see the group page's header.
       */
      .header {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 16px;
        min-height: var(--header-height, 56px);
        box-sizing: border-box;
      }

      .header h1 {
        font-size: 18px;
        color: inherit;
      }

      .fab {
        margin-top: 20px;
        display: flex;
        justify-content: center;
      }
    `
];
je([
  l({ attribute: !1 })
], ue.prototype, "api", 2);
je([
  l({ attribute: !1 })
], ue.prototype, "hass", 2);
je([
  l({ type: Boolean })
], ue.prototype, "narrow", 2);
je([
  l({ attribute: !1 })
], ue.prototype, "localize", 2);
je([
  u()
], ue.prototype, "groups", 2);
je([
  u()
], ue.prototype, "loading", 2);
je([
  u()
], ue.prototype, "error", 2);
je([
  u()
], ue.prototype, "dialogOpen", 2);
ue = je([
  $("se-dashboard-page")
], ue);
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xa = ma(class extends ga {
  constructor() {
    super(...arguments), this.key = c;
  }
  render(e, t) {
    return this.key = e, t;
  }
  update(e, [t, r]) {
    return t !== this.key && (_a(e), this.key = t), r;
  }
});
var qi = Object.defineProperty, Ui = Object.getOwnPropertyDescriptor, He = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Ui(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && qi(t, r, i), i;
};
let Se = class extends w {
  constructor() {
    super(...arguments), this.fallback = "?", this.color = "#5c6b8a", this.size = 40, this.plain = !1, this.glyph = 0.55;
  }
  render() {
    if (this.plain)
      return o`
        <div
          class="bare"
          style=${`--mdc-icon-size: ${this.size}px; font-size: ${this.size}px;`}
        >
          ${this.renderContent()}
        </div>
      `;
    const e = `
      background: ${this.color};
      width: ${this.size}px;
      height: ${this.size}px;
      font-size: ${Math.round(this.size * this.glyph * 0.64)}px;
      --mdc-icon-size: ${Math.round(this.size * this.glyph)}px;
    `;
    return o`
      <div class="pill" style=${e}>${this.renderContent()}</div>
    `;
  }
  renderContent() {
    return this.icon && this.hasHaIcon() ? o`<ha-icon .icon=${this.icon}></ha-icon>` : o`<span>${this.fallback}</span>`;
  }
  /** `ha-icon` belongs to the Home Assistant frontend, not to this bundle. */
  hasHaIcon() {
    return customElements.get("ha-icon") !== void 0;
  }
};
Se.styles = x`
    :host {
      display: block;
      flex: 0 0 auto;
    }

    .pill {
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: 600;
    }

    ha-icon {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .bare {
      display: flex;
      align-items: center;
      justify-content: center;
      color: inherit;
      line-height: 1;
    }
  `;
He([
  l({ type: String })
], Se.prototype, "icon", 2);
He([
  l({ type: String })
], Se.prototype, "fallback", 2);
He([
  l({ type: String })
], Se.prototype, "color", 2);
He([
  l({ type: Number })
], Se.prototype, "size", 2);
He([
  l({ type: Boolean })
], Se.prototype, "plain", 2);
He([
  l({ type: Number })
], Se.prototype, "glyph", 2);
Se = He([
  $("se-icon")
], Se);
function F(e, t, r, a = "", i = t) {
  const s = a ? `avatar ${a}` : "avatar";
  if (e?.picture)
    return o`<img
      class=${s}
      src=${e.picture}
      alt=${t}
      title=${i}
    />`;
  const n = e?.color ?? ze(r);
  return o`<div class=${s} style=${`background:${n}`} title=${i}>
    ${fi(t)}
  </div>`;
}
function pr(e, t, r, a, i = !0, s) {
  const n = t.members.find((v) => v.id === e.paid_by_member_id), d = t.categories.find((v) => v.id === e.category_id), p = (v) => s !== void 0 && s[v] !== e[v], h = (v) => t.categories.find((A) => A.id === v)?.name ?? t.localize("no_category"), m = (v) => ke(v, t.language, "UTC"), g = e.amount < 0, z = n?.name ?? "?";
  return o`
    <button
      class=${`item ${r ? "item-button" : "item-fixed"}`}
      style=${`border-left-color:${n?.color ?? ze(e.paid_by_member_id)}`}
      ?disabled=${!r}
      @click=${a}
    >
      <span class="face">
        ${F(
    n,
    z,
    e.paid_by_member_id,
    "",
    `${t.localize(g ? "refunded_to" : "paid_by")} ${z}`
  )}
        <!--
          What it was, on the corner of who paid for it, exactly as the journal
          marks the face that wrote a line. The category was a word in grey
          under the title and nothing else, so telling the bread from the
          weekly shopping meant reading every row — while the icon and colour
          it was given when it was created were only ever seen in the dialog
          where they were chosen.

          Hidden from screen readers: the name is still written underneath, in
          the reader's own language, and hearing it twice is not hearing it
          better.

          A glyph nearly filling the badge, as the journal's does. The default
          ratio is measured for a 34px pill and would leave a mark this small
          with a glyph too faint to tell a loaf from a barcode.
        -->
        ${d ? o`<se-icon
              class="pip"
              aria-hidden="true"
              .icon=${d.icon}
              .fallback=${d.name.charAt(0).toUpperCase()}
              .color=${$t(d, t.categories)}
              .size=${18}
              .glyph=${0.82}
            ></se-icon>` : c}
      </span>
      <div class="info">
        <div class="title">
          ${p("title") ? o`<span class="was">${s.title}</span><span class="now">${e.title}</span>` : e.title}
          <!--
            An occurrence of something that comes back: the rent, the
            subscription. Said by a mark rather than a word, the way the corner
            of the avatar says the category, and kept when the recurring
            expense has since been stopped — this one did come back.
          -->
          ${e.recurring_id ? o`<span
                class="repeat"
                role="img"
                aria-label=${t.localize("repeats")}
                title=${t.localize("repeats")}
                ><se-icon plain .icon=${"mdi:repeat"} fallback="↻" .size=${15}></se-icon
              ></span>` : c}
          <!--
            After the shop, on its line, and running on to the next like the
            rest of a sentence where the width runs out. It sat on a line of
            its own from October to December, so that "Two tickets" never
            broke in the middle; a list a line shorter per described expense
            is worth that, and on a computer it seldom has to break at all.

            A dot tells the two apart. It is glued to the first word, so it
            never stays behind at the end of a line, and drawn out of sight
            when that word starts one (see .lead).
          -->
          ${p("description") ? o`<span class="gap"></span><span class="desc"
                >${s.description ? o`<span class="was">${Kt(s.description)}</span>
                      <span class="now">${e.description ?? "—"}</span>` : o`<span class="now">${Kt(e.description ?? "—")}</span>`}</span
              >` : e.description ? o`<span class="gap"></span><span class="desc">${Kt(e.description)}</span>` : c}
        </div>
        <!--
          Nothing where there is no category. "No category" is a fact about
          the form, not about the shop: it named an absence, on every row that
          had one, and said nothing anybody needed.
        -->
        ${p("category_id") ? o`<div class="muted">
              ${Rt(h(s.category_id), h(e.category_id))}
            </div>` : d ? o`<div class="muted">${d.name}</div>` : c}
        ${p("expense_date") && m(s.expense_date) !== m(e.expense_date) ? o`<div class="muted">
              ${Rt(m(s.expense_date), m(e.expense_date))}
            </div>` : i ? o`<div class="muted">
                ${ke(e.expense_date, t.language, "UTC")}
              </div>` : c}
      </div>
      <div class="tail">
        <!--
          Money that left the group, or came back to it. Red on a purchase and
          green on a refund, for whoever is reading: this row is not a movement
          between two of you and so it has no side to be on. A reimbursement is
          the other case and takes its colour from the reader, which is what
          toneFor is for.

          So the two colours answer two different questions in the same list,
          and that is the point rather than an inconsistency: crossing the
          group's edge is a direction, moving inside it is a position.
        -->
        <span class="amount ${g ? "positive" : "negative"}">
          <!--
            Without its minus. Only a refund is ever negative here, so the sign
            carried nothing the green was not already saying, and said it in the
            one place a figure is read for its size. Math.abs rather than a
            branch: a purchase is never negative, so there is nothing for it to
            do on one.
          -->
          ${p("amount") || p("currency") ? o`<span class="was"
                >${k(Math.abs(s.amount), s.currency, t.language)}</span
              >` : c}
          ${k(Math.abs(e.amount), e.currency, t.language)}
        </span>
        <!--
          What it weighs in the group, under what was handed over at the till.
          Both, because both are true and neither answers the other: 100 USD
          is what was paid, 87,68 EUR is what it costs whoever shares it.
        -->
        ${e.currency === t.currency ? c : o`<span class="converted">
              ${k(
    Math.abs(e.converted_amount),
    t.currency,
    t.language
  )}
            </span>`}
        ${Bi(e, t, s)}
      </div>
    </button>
  `;
}
function Rt(e, t) {
  return o`<s>${e}</s> → <span class="now">${t}</span>`;
}
function Kt(e) {
  const t = e.trim(), r = t.search(/\s/);
  return r < 0 ? o`<span class="lead">${t}</span>` : o`<span class="lead">${t.slice(0, r)}</span>${t.slice(r)}`;
}
function $a(e, t, r, a, i = !0, s) {
  const n = e.kind === "debt", d = (Y) => s !== void 0 && s[Y] !== e[Y], p = (Y) => ke(Y, t.language, "UTC"), h = n ? e.to_member_id : e.from_member_id, m = n ? e.from_member_id : e.to_member_id, g = Qt(h, t), z = g?.color ?? ze(h), v = Qt(m, t), A = (Y) => Y.description || t.localize(Y.kind === "debt" ? "a_debt" : "a_settlement");
  return o`
    <button
      class=${`item ${r ? "item-button" : "item-fixed"}`}
      style=${`border-left-color:${z}`}
      ?disabled=${!r}
      @click=${a}
    >
      <span class="face">
        <!--
          Whose line it is, wearing the same face the expenses above and below
          it show. This was the kind's own icon at 36px and nothing else, so
          the one list where money moves between two people was the one list
          neither of them had a face in.
        -->
        ${F(g, g?.name ?? "?", h, "", g?.name ?? "?")}
        <!--
          Reimbursement or debt on the corner, exactly as an expense wears its
          category. It keeps the payer's colour, which the avatar behind it
          carries as well: the ring is what holds the two apart, and holding a
          mark apart from an avatar of its own colour is the whole reason that
          ring exists. Which of the two it is, the glyph says — a hand holding
          a coin for money still owed, two arrows for money that moved.

          Hidden from screen readers: the line underneath already says
          "Reimbursement" or "Debt" in the reader's own language.
        -->
        <se-icon
          class="pip"
          aria-hidden="true"
          .icon=${n ? "mdi:hand-coin-outline" : "mdi:swap-horizontal"}
          .fallback=${n ? "→" : "⇄"}
          .color=${z}
          .size=${18}
          .glyph=${0.82}
        ></se-icon>
      </span>
      <div class="info">
        <div class="title">
          ${qr(t, h)} → ${qr(t, m)}
        </div>
        <!--
          Where an expense shows its category: same grid, same reading. What
          somebody wrote about it wins the line — "Dette" is already said by
          the icon and the colour, and a note is only ever there because it
          said something they were not.
        -->
        <div class="muted">
          ${s && A(s) !== A(e) ? Rt(A(s), A(e)) : A(e)}
        </div>
        ${d("payment_date") && p(s.payment_date) !== p(e.payment_date) ? o`<div class="muted">
              ${Rt(p(s.payment_date), p(e.payment_date))}
            </div>` : i ? o`<div class="muted">
                ${ke(e.payment_date, t.language, "UTC")}
              </div>` : c}
      </div>
      <div class="tail">
        <span class="amount ${Gi(t, h, m)}">
          ${d("amount") || d("currency") ? o`<span class="was"
                >${k(s.amount, s.currency, t.language)}</span
              >` : c}
          ${k(e.amount, e.currency, t.language)}
        </span>
        <!-- What it weighs in the group, exactly as on an expense. -->
        ${e.currency === t.currency ? c : o`<span class="converted">
              ${k(
    e.converted_amount,
    t.currency,
    t.language
  )}
            </span>`}
        <!--
          Who it reaches, where an expense keeps the people who share it. The
          same stack and the same 26px, holding one face rather than several:
          a payment has one other end, and putting it anywhere else on the row
          would have been a fourth column for a list that reads in three.
        -->
        <div class="stack-avatars">
          ${F(v, v?.name ?? "?", m, "small")}
        </div>
      </div>
    </button>
  `;
}
function qr(e, t) {
  return t === e.me ? e.localize("you") : Qt(t, e)?.name ?? "?";
}
function Gi(e, t, r) {
  const a = e.me;
  return a === r ? "positive" : a === t ? "negative" : "neutral";
}
function Qt(e, t) {
  return t.members.find((r) => r.id === e);
}
function Bi(e, t, r) {
  const a = (d) => (d.shares ?? []).filter((p) => p.amount !== 0).map((p) => p.member_id), i = a(e), s = r ? a(r) : i, n = [...s, ...i.filter((d) => !s.includes(d))];
  return n.length === 0 ? c : o`
    <div class="stack-avatars">
      ${n.map((d) => {
    const p = t.members.find((m) => m.id === d), h = i.includes(d) ? s.includes(d) ? "" : " in" : " out";
    return F(p, p?.name ?? "?", d, `small${h}`);
  })}
    </div>
  `;
}
const hr = x`
  /*
   * A row, with whose money left drawn down its side.
   *
   * The avatar already carries the colour, but it is a 36px circle among
   * others: the list reads as a run of rows, not as a run of people. A rule
   * the height of the row groups them at a glance, without adding a word to
   * a line that has three already.
   *
   * The colour is never the only thing saying it — the avatar and its
   * tooltip stay, which matters to anyone who reads colour poorly.
   */
  .item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px 14px 12px;
    border-left: 4px solid transparent;
  }

  .item + .item {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }

  .item .info {
    flex: 1;
    min-width: 0;
  }

  .item .title {
    font-size: 15px;
    font-weight: 500;
  }

  .converted {
    display: block;
    font-size: 12px;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }

  /*
   * A row you can press. Only the button's own borders go: a blanket
   * "border: none" would take the payer's colour with them, .item carrying
   * it as a border and this rule coming after.
   */
  .item-button {
    border-top: none;
    border-right: none;
    border-bottom: none;
    background: none;
    color: inherit;
    width: 100%;
    text-align: left;
    cursor: pointer;
    font-family: inherit;
  }

  .item-button:hover {
    background: var(--secondary-background-color, #f6f6f6);
  }

  /*
   * A row you may read but not rewrite: somebody else's, in a project that
   * does not let its members touch what is not theirs.
   *
   * Never greyed out. The line is true, it is somebody's money and it is
   * worth reading — it is simply not yours to change. Dimming it would say
   * it mattered less, which is a different thing and a false one. Only the
   * pointer and the hover go, so nothing invites a press that would do
   * nothing.
   */
  .item-fixed {
    border-top: none;
    border-right: none;
    border-bottom: none;
    background: none;
    color: inherit;
    opacity: 1;
    width: 100%;
    text-align: left;
    font-family: inherit;
    cursor: default;
  }

  /*
   * The description after the shop. The dot sits in a 14 px gap left after
   * the title: the first word is pulled back over it by its negative margin
   * and draws the dot in the room its padding makes. When that word starts a
   * line instead, the same margin puts the dot left of the title's edge,
   * where the clip below hides it; the gap left at the end of the line above
   * is empty and shows nothing.
   */
  .item .title {
    overflow-x: clip;
    overflow-wrap: break-word;
  }

  .gap {
    display: inline-block;
    width: 14px;
  }

  .desc {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
    overflow-wrap: anywhere;
  }

  .lead {
    white-space: nowrap;
    margin-left: -14px;
    padding-left: 14px;
  }

  .lead::before {
    content: "·";
    display: inline-block;
    width: 14px;
    margin-left: -14px;
    text-align: center;
  }

  .desc .was {
    display: inline;
    margin-right: 4px;
  }

  .tail {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
  }

  /* Holds the face and its mark together, so the pair scrolls as one. */
  .face {
    position: relative;
    flex: 0 0 auto;
    line-height: 0;
  }

  /*
   * The category on the corner of the face rather than in a column of its
   * own — the journal's arrangement, see se-history. Who paid and what for
   * are one glance, and a third circle in the row would have been paid for
   * by the width of the title.
   *
   * It also settles the row with no category: nothing is drawn and nothing
   * has to be held open for it, where a column would have needed a blank
   * kept in it to stop the titles going ragged.
   *
   * The ring is the card's own background and not a colour: it is what keeps
   * an orange mark on an orange avatar from reading as one shape.
   */
  .face .pip {
    position: absolute;
    right: -5px;
    bottom: -5px;
    border-radius: 50%;
    border: 2px solid var(--card-background-color, #fff);
  }

  .stack-avatars {
    display: flex;
  }

  /* Inline-flex, not inline: se-icon is a block, and a block inside an
     inline span breaks the line — the mark fell under the title. */
  .repeat {
    display: inline-flex;
    color: var(--secondary-text-color);
    margin-left: 4px;
    vertical-align: middle;
  }

  .stack-avatars .avatar.small {
    width: 26px;
    height: 26px;
    font-size: 10px;
    border: 2px solid var(--card-background-color, #fff);
  }

  .stack-avatars .avatar.small + .avatar.small {
    margin-left: -8px;
  }

  /*
   * The journal's reading of a change, on the tile as it now stands. What a
   * part was sits struck through above it, in grey and smaller, so the eye
   * lands on what it became; the new value takes the accent, the one colour
   * this panel keeps for "this is the one".
   */
  .was {
    display: block;
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
    text-decoration: line-through;
  }

  .now {
    color: var(--primary-color, #03a9f4);
  }

  .stack-avatars .avatar.small.out {
    opacity: 0.3;
  }

  .stack-avatars .avatar.small.in {
    box-shadow: 0 0 0 2px var(--primary-color, #03a9f4);
  }
`;
function ka(e, t) {
  if (!e || !t?.states)
    return null;
  for (const r of Object.values(t.states))
    if (r.entity_id.startsWith("person.") && r.attributes.user_id === e)
      return r.attributes.entity_picture ?? null;
  return null;
}
function ft(e, t) {
  return e.map((r) => ({
    ...r,
    picture: r.use_ha_avatar ? ka(r.user_id, t) : null
  }));
}
var Wi = Object.defineProperty, Li = Object.getOwnPropertyDescriptor, _e = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Li(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Wi(t, r, i), i;
};
let ae = class extends w {
  constructor() {
    super(...arguments), this.balances = [], this.settlements = [], this.members = [], this.meId = null, this.currency = "EUR", this.language = "en", this.heading = "", this.linked = !1, this.addButton = !0, this.open = () => {
      this.dispatchEvent(
        new CustomEvent("open-group", { bubbles: !0, composed: !0 })
      );
    }, this.add = () => {
      this.dispatchEvent(
        new CustomEvent("add-expense", { bubbles: !0, composed: !0 })
      );
    };
  }
  render() {
    const e = this.localize, t = this.heading || e("current_balance");
    return o`
      <div class="card">
        <div class="head">
          ${this.linked ? o`
                <button class="open" title=${e("open_group")} @click=${this.open}>
                  <h3>${t}</h3>
                </button>
                ${this.addButton ? o`<button class="add" @click=${this.add}>
                      + ${e("action_add_expense")}
                    </button>` : c}
              ` : o`<h3>${t}</h3>
                <slot name="action"></slot>`}
        </div>
        ${this.renderBody()}
      </div>
    `;
  }
  renderBody() {
    const e = this.balances.filter((a) => a.amount !== 0);
    if (e.length === 0)
      return o`<div class="settled muted">${this.localize("balance_settled")}</div>`;
    if (this.settlements.length === 0)
      return o`<div>${e.map((a) => this.renderRow(a))}</div>`;
    if (e.length === 2)
      return this.renderDuel(e);
    if (this.meId === null)
      return this.renderGroupView();
    const t = this.settlements.filter(
      (a) => a.from_member_id === this.meId || a.to_member_id === this.meId
    ), r = this.settlements.filter((a) => !t.includes(a));
    return o`
      ${t.length === 0 ? o`<div class="settled muted">${this.localize("you_are_settled")}</div>` : t.map((a) => this.renderMine(a))}
      ${r.length === 0 ? c : o`
            <div class="others">
              ${r.map((a) => this.renderTransfer(a))}
            </div>
          `}
    `;
  }
  /** No "you" to speak from: show the transfers as the group's own business. */
  renderGroupView() {
    return o`
      <div>${this.settlements.map((e) => this.renderTransfer(e))}</div>
    `;
  }
  /**
   * Ask to record the reimbursement a line stands for.
   *
   * The dialog opens filled in with it, which is the whole trick: the figure
   * you are looking at is the one you are about to pay, so nothing needs
   * retyping — and nothing can be mistyped either.
   */
  settle(e) {
    this.dispatchEvent(
      new CustomEvent("settle-up", {
        detail: { settlement: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /** Your own line, as a sentence: the one thing you came to find out. */
  renderMine(e) {
    const t = this.localize, r = e.from_member_id === this.meId, a = r ? e.to_member_id : e.from_member_id, i = this.memberById(a), s = i?.name ?? "?", n = o`
      <strong class=${`figure ${r ? "negative" : "positive"}`}>
        ${k(e.amount, this.currency, this.language)}
      </strong>
    `;
    return o`
      <button
        class="mine line-button"
        title=${t("settle_up")}
        @click=${() => this.settle(e)}
      >
        ${F(i, s, a)}
        <div class="sentence">
          ${r ? o`${t("you_owe")} ${n} ${t("to")} ${s}` : o`${s} ${t("owes_you")} ${n}`}
        </div>
        <span class="chevron">›</span>
      </button>
    `;
  }
  /** One transfer, as a gesture to make: who pays, to whom, how much. */
  renderTransfer(e) {
    return o`
      <button
        class="transfer line-button"
        title=${this.localize("settle_up")}
        @click=${() => this.settle(e)}
      >
        ${this.renderParty(e.from_member_id)}
        <span class="arrow">→</span>
        ${this.renderParty(e.to_member_id)}
        <span class="amount">
          ${k(e.amount, this.currency, this.language)}
        </span>
      </button>
    `;
  }
  renderParty(e) {
    const t = this.memberById(e), r = t?.name ?? "?";
    return o`
      <span class="party" title=${r}>
        ${F(t, r, e)}
        <span class="name">${r}</span>
      </span>
    `;
  }
  /**
   * The two of you, facing each other.
   *
   * You go on the left, where reading starts, so the side you look at first is
   * yours whichever way the money goes. Without a "you" — a tablet in the
   * kitchen — whoever is owed leads, as the group's own way of putting it.
   */
  renderDuel(e) {
    const t = e.find((s) => s.member_id === this.meId), [r, a] = t ? [t, e.find((s) => s !== t)] : [...e].sort((s, n) => n.amount - s.amount), i = this.settlements[0];
    return o`
      <button
        class="duel line-button"
        title=${this.localize("settle_up")}
        ?disabled=${i === void 0}
        @click=${() => i && this.settle(i)}
      >
        ${this.renderSide(r, !1)}
        <div class="swap">⇄</div>
        ${this.renderSide(a, !0)}
      </button>
    `;
  }
  renderSide(e, t) {
    const r = this.memberById(e.member_id), a = e.amount > 0, i = a ? "positive" : "negative", s = F(r, r?.name ?? "?", e.member_id), n = k(Math.abs(e.amount), this.currency, this.language), d = o`
      <div class="body">
        <div class="name">${r?.name ?? "?"}</div>
        <div class=${`verdict ${i}`}>${this.verdict(e, a)}</div>
        <div class=${`figure ${i}`} style=${`--chars:${n.length}`}>${n}</div>
      </div>
    `;
    return o`
      <div class=${`side ${t ? "right" : ""}`}>
        ${t ? c : s}${d}${t ? s : c}
      </div>
    `;
  }
  /**
   * What a side of the duel is about, addressed to whoever is reading.
   *
   * Your own side speaks to you — "You owe" rather than "Antonin owes" about
   * yourself, which is how a balance sheet talks, not a person.
   */
  verdict(e, t) {
    const r = this.localize;
    return e.member_id === this.meId ? r(t ? "you_are_owed" : "you_owe") : r(t ? "must_receive" : "must_pay");
  }
  renderRow(e) {
    const t = this.memberById(e.member_id), r = e.amount > 0, a = r ? "positive" : "negative";
    return o`
      <div class="row">
        ${F(t, t?.name ?? "?", e.member_id)}
        <span class="name">${t?.name ?? "?"}</span>
        <div>
          <div class=${`verdict ${a}`}>
            ${r ? this.localize("must_receive") : this.localize("must_pay")}
          </div>
          <div class=${`amount ${a}`}>
            ${k(Math.abs(e.amount), this.currency, this.language)}
          </div>
        </div>
      </div>
    `;
  }
  memberById(e) {
    return this.members.find((t) => t.id === e);
  }
};
ae.styles = [
  j,
  x`
      :host {
        display: block;
      }

      /* On a dashboard the card stands on its own, so it wears the hairline a
         native Home Assistant card does; in the panel it sits among others that
         already have their frame, so only the linked one takes it. Themed, so a
         border-less theme keeps it border-less. */
      :host([linked]) .card {
        border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      }

      .head {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 16px 16px 8px;
      }

      /* On a dashboard the title is a link out to the group; it keeps looking
         like the heading it replaced, and takes the width so the button sits
         at the far end. */
      .head > h3 {
        flex: 1;
        min-width: 0;
      }

      /* Whatever the page puts at the heading's far end — the panel's List |
         Calendar — draws taller than the title and is held to its line, so the
         card does not grow by its height. */
      ::slotted([slot="action"]) {
        flex: none;
        margin: -9px 0;
      }

      .head .open {
        flex: 1;
        min-width: 0;
        border: none;
        background: none;
        padding: 0;
        margin: 0;
        text-align: left;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }

      .head .open h3 {
        margin: 0;
      }

      .head .add {
        flex: 0 0 auto;
        border: none;
        border-radius: 8px;
        padding: 6px 12px;
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
      }

      .duel {
        display: flex;
        align-items: stretch;
        padding: 8px 12px 16px;
      }

      /*
       * Half the card each, and a container so the figure can size itself to
       * what it actually got.
       *
       * Safe to contain: this is flex 1 1 0%, so its width already comes from
       * the layout and never from what is inside it.
       */
      .side {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        container-type: inline-size;
      }

      .side.right {
        justify-content: flex-end;
        text-align: right;
      }

      .side .body {
        min-width: 0;
      }

      .name {
        font-size: 15px;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }

      .verdict {
        font-size: 13px;
      }

      /*
       * As big as it can be and still fit the half of the card it was given.
       *
       * An amount is one unbreakable token: Intl separates the thousands with a
       * non-breaking space, so there is no break to take, no ellipsis worth
       * putting on a number, and nothing in CSS to catch it. At a fixed 22px it
       * simply ran over the divider and onto the other side — and not only in
       * theory: 2 238,77 € spilled 8px on a 380px phone, which is an ordinary
       * balance on an ordinary phone.
       *
       * So the type gives way to the figure rather than the figure to the type.
       * tabular-nums makes every digit the same width, so the count of
       * characters is what the width is proportional to; 46px is the avatar and
       * the gap it sits behind, the only other claim on the side. The factor
       * was measured, and leaves a margin: a 22px figure runs about 0.47px per
       * character per pixel of type.
       *
       * min(), so nothing is ever shrunk that had the room: a phone shrinks,
       * a desktop keeps its 22px.
       */
      .figure {
        font-size: min(22px, calc((100cqw - 46px) * 2 / var(--chars, 10)));
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        margin-top: 2px;
        white-space: nowrap;
      }

      .swap {
        display: flex;
        align-items: center;
        padding: 0 12px;
        color: var(--secondary-text-color);
        font-size: 20px;
        border-left: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-right: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      /*
       * A line of the balance is also the way to clear it.
       *
       * Every one of them stands for a transfer someone has to make, so it
       * opens the reimbursement filled in with itself: the figure you are
       * looking at is the one you are about to pay.
       */
      .line-button {
        width: 100%;
        border: none;
        background: none;
        color: inherit;
        font-family: inherit;
        font-size: inherit;
        text-align: left;
        cursor: pointer;
      }

      .line-button:hover:not([disabled]) {
        background: var(--secondary-background-color, #f6f6f6);
      }

      .line-button[disabled] {
        cursor: default;
      }

      .mine {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 16px 14px;
      }

      .mine .chevron {
        margin-left: auto;
        color: var(--secondary-text-color);
      }

      .sentence {
        font-size: 15px;
        line-height: 1.5;
      }

      .sentence .figure {
        font-size: 18px;
        margin: 0 2px;
      }

      /*
       * The rest of the group, set back from yours: still there to read, never
       * competing with the line you opened the card for.
       */
      .others {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        padding: 4px 0 4px;
        font-size: 13px;
      }

      .others .party .avatar {
        width: 24px;
        height: 24px;
        font-size: 10px;
      }

      .others .transfer {
        padding: 8px 16px;
      }

      .others .transfer + .transfer {
        border-top: none;
      }

      .others .name,
      .others .amount {
        font-size: 13px;
      }

      .transfer {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
      }

      .transfer + .transfer {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      /* Both names share what is left once the amount has its room. */
      .party {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        min-width: 0;
      }

      .party .avatar {
        width: 28px;
        height: 28px;
        font-size: 11px;
      }

      .arrow {
        color: var(--secondary-text-color);
        flex: 0 0 auto;
      }

      .transfer .amount {
        font-size: 15px;
        font-weight: 600;
        white-space: nowrap;
        flex: 0 0 auto;
      }

      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 16px;
      }

      .row .name {
        flex: 1;
      }

      .row .verdict {
        text-align: right;
      }

      .settled {
        padding: 8px 16px 20px;
        text-align: center;
      }
    `
];
_e([
  l({ attribute: !1 })
], ae.prototype, "localize", 2);
_e([
  l({ attribute: !1 })
], ae.prototype, "balances", 2);
_e([
  l({ attribute: !1 })
], ae.prototype, "settlements", 2);
_e([
  l({ attribute: !1 })
], ae.prototype, "members", 2);
_e([
  l({ type: String })
], ae.prototype, "meId", 2);
_e([
  l({ type: String })
], ae.prototype, "currency", 2);
_e([
  l({ type: String })
], ae.prototype, "language", 2);
_e([
  l({ type: String })
], ae.prototype, "heading", 2);
_e([
  l({ type: Boolean })
], ae.prototype, "linked", 2);
_e([
  l({ type: Boolean })
], ae.prototype, "addButton", 2);
ae = _e([
  $("se-balance-card")
], ae);
const Hi = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
function Ki(e, t) {
  const r = Hi.indexOf(t ?? "");
  if (r >= 0)
    return r;
  try {
    const a = new Intl.Locale(e), i = a.getWeekInfo?.() ?? a.weekInfo;
    if (i)
      return i.firstDay % 7;
  } catch {
  }
  return 1;
}
function Fi(e, t) {
  const [r, a] = e.split("-").map(Number), i = new Date(Date.UTC(r, a - 1, 1)).getUTCDay(), s = new Date(Date.UTC(r, a, 0)).getUTCDate(), n = Array((i - t + 7) % 7).fill(null);
  for (let d = 1; d <= s; d++)
    n.push(`${e}-${String(d).padStart(2, "0")}`);
  for (; n.length % 7; )
    n.push(null);
  return n;
}
function Vi(e, t) {
  const r = new Intl.DateTimeFormat(e, { weekday: "narrow", timeZone: "UTC" });
  return Array.from(
    { length: 7 },
    (a, i) => r.format(new Date(Date.UTC(2023, 0, 1 + (t + i) % 7)))
  );
}
function It(e = /* @__PURE__ */ new Date()) {
  return [
    String(e.getFullYear()).padStart(4, "0"),
    String(e.getMonth() + 1).padStart(2, "0"),
    String(e.getDate()).padStart(2, "0")
  ].join("-");
}
const za = "shared_expenses.view";
function Zi() {
  try {
    return window.localStorage.getItem(za) === "calendar" ? "calendar" : "list";
  } catch {
    return "list";
  }
}
function Ji(e) {
  try {
    window.localStorage.setItem(za, e);
  } catch {
  }
}
const Qi = 12;
function Re(e, t) {
  const [r, a] = e.split("-").map(Number), i = r * 12 + (a - 1) + t, s = Math.floor(i / 12);
  return `${String(s).padStart(4, "0")}-${String(i - s * 12 + 1).padStart(2, "0")}`;
}
function Ct(e) {
  const t = new Date(e);
  return `${String(t.getUTCFullYear()).padStart(4, "0")}-${String(t.getUTCMonth() + 1).padStart(2, "0")}`;
}
function Ur(e, t) {
  const [r, a] = e.split("-").map(Number), [i, s] = t.split("-").map(Number);
  return (i - r) * 12 + (s - a) + 1;
}
function Yt(e, t) {
  return e.find((r) => r.month === t)?.total ?? 0;
}
function Gr(e) {
  const t = e.at(-1);
  return t ? { kind: "month", month: t.month } : { kind: "all" };
}
function Br(e, t, r, a) {
  if (e.kind === "month") {
    const i = r[0]?.month, s = r.at(-1)?.month, n = Re(e.month, t);
    return !i || !s || n < i || n > s ? null : { kind: "month", month: n };
  }
  if (e.kind === "year") {
    const i = [...a].sort((n, d) => n - d), s = i[i.indexOf(e.year) + t];
    return s === void 0 ? null : { kind: "year", year: s };
  }
  return null;
}
function zt(e, t) {
  return t.kind === "month" ? e === t.month : t.kind === "year" ? e.startsWith(`${String(t.year).padStart(4, "0")}-`) : !0;
}
function Yi(e, t) {
  const r = t[0]?.month, a = t.at(-1)?.month;
  if (e.kind === "month" || !r || !a)
    return 1;
  if (e.kind === "year") {
    const i = String(e.year).padStart(4, "0"), s = `${i}-01` > r ? `${i}-01` : r, n = `${i}-12` < a ? `${i}-12` : a;
    return Math.max(1, Ur(s, n));
  }
  return Ur(r, a);
}
function Xi(e, t) {
  return t <= 0 ? null : (e - t) / t;
}
function es(e, t, r = Qi) {
  const a = e[0]?.month, i = e.at(-1)?.month;
  if (!a || !i)
    return [];
  let s = i;
  if (t.kind === "month" && t.month < Re(i, -(r - 1)))
    s = Re(t.month, r - 1);
  else if (t.kind === "year") {
    const p = `${String(t.year).padStart(4, "0")}-12`;
    s = p < i ? p : i;
  }
  const n = Re(s, -(r - 1)) > a ? Re(s, -(r - 1)) : a, d = [];
  for (let p = n; p <= s; p = Re(p, 1))
    d.push({ month: p, total: Yt(e, p) });
  return d;
}
function ts(e) {
  return e.length === 0 ? 0 : Math.round(e.reduce((t, r) => t + r.total, 0) / e.length);
}
var rs = Object.defineProperty, as = Object.getOwnPropertyDescriptor, fe = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? as(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && rs(t, r, i), i;
};
const Wr = 3;
let ie = class extends w {
  constructor() {
    super(...arguments), this.language = "en", this.month = "", this.earliest = "", this.latest = "", this.today = "", this.selected = null, this.firstDay = 1, this.marks = /* @__PURE__ */ new Map(), this.spent = "";
  }
  render() {
    const e = this.localize, t = qe(this.month, this.language), r = this.month > this.earliest, a = this.month < this.latest;
    return o`
      <div class="calendar">
        <div class="stepper">
          <button
            class="step"
            aria-label=${e("calendar_previous")}
            title=${e("calendar_previous")}
            ?disabled=${!r}
            @click=${() => this.step(-1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div class="now">
            <div class="name">${t.charAt(0).toUpperCase() + t.slice(1)}</div>
            ${this.spent ? o`<div class="spent">
                  ${e("calendar_spent").replace("{amount}", this.spent)}
                </div>` : c}
          </div>
          <button
            class="step"
            aria-label=${e("calendar_next")}
            title=${e("calendar_next")}
            ?disabled=${!a}
            @click=${() => this.step(1)}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>

        <div class="week" aria-hidden="true">
          ${Vi(this.language, this.firstDay).map((i) => o`<span>${i}</span>`)}
        </div>

        <div class="grid">
          ${Fi(this.month, this.firstDay).map(
      (i) => i === null ? o`<span></span>` : this.renderDay(i)
    )}
        </div>

        <div class="foot">
          <span class="legend"><span class="dot"></span>${e("kind_expense")}</span>
          <span class="legend"><span class="ring"></span>${e("calendar_payments")}</span>
        </div>
      </div>
    `;
  }
  renderDay(e) {
    const t = this.marks.get(e) ?? [], r = [
      "day",
      t.length > 0 ? "busy" : "",
      e === this.today ? "today" : "",
      e > this.today ? "ahead" : ""
    ];
    return o`
      <button
        class=${r.join(" ")}
        aria-pressed=${e === this.selected ? "true" : "false"}
        aria-label=${dr(e, this.language, this.today)}
        @click=${() => this.fire("day-picked", e)}
      >
        <span class="number">${Number(e.slice(8))}</span>
        <span class="marks" aria-hidden="true">
          ${t.slice(0, Wr).map(
      (a) => a.payment ? o`<span class="ring" style=${`border-color:${a.colour}`}></span>` : o`<span class="dot" style=${`background:${a.colour}`}></span>`
    )}
          ${t.length > Wr ? o`<span class="more">+</span>` : c}
        </span>
      </button>
    `;
  }
  step(e) {
    this.fire("month-changed", Re(this.month, e));
  }
  fire(e, t) {
    this.dispatchEvent(
      new CustomEvent(e, { detail: { value: t }, bubbles: !0, composed: !0 })
    );
  }
};
ie.styles = x`
    :host {
      display: block;
    }

    .calendar {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px 10px 10px;
    }

    /* The statistics' stepper, down to its round 40px targets. */
    .stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 2px;
    }

    .now {
      min-width: 0;
      text-align: center;
    }

    .name {
      font-size: 16px;
      font-weight: 600;
    }

    .spent {
      margin-top: 2px;
      font-size: 13px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }

    .step {
      width: 40px;
      height: 40px;
      flex: none;
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 0 3px;
      background: var(--divider-color, rgba(0, 0, 0, 0.08));
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
    }

    .step:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .week,
    .grid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 2px;
    }

    .week span {
      padding: 4px 0 2px;
      text-align: center;
      font-size: 12px;
      font-weight: 700;
      color: var(--secondary-text-color);
    }

    /* A day is a target: a seventh of the card wide, 52px tall. */
    .day {
      height: 52px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 6px 0 0;
      border: none;
      border-radius: 10px;
      background: none;
      color: var(--disabled-text-color, #9e9e9e);
      font-family: inherit;
      cursor: pointer;
    }

    .number {
      width: 22px;
      border-radius: 50%;
      font-size: 14px;
      line-height: 22px;
      font-variant-numeric: tabular-nums;
    }

    .day.busy {
      color: var(--primary-text-color);
      font-weight: 500;
    }

    .day.ahead {
      opacity: 0.6;
    }

    /* Today, ringed in grey: where you are, not what you picked. */
    .day.today .number {
      box-shadow: 0 0 0 1px var(--secondary-text-color);
    }

    /* The one day picked, and the only thing here in the theme's colour. */
    .day[aria-pressed="true"] {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 26%, transparent);
      color: var(--primary-color, #03a9f4);
      font-weight: 700;
    }

    .day:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -2px;
    }

    .marks {
      display: flex;
      align-items: center;
      gap: 3px;
      height: 7px;
    }

    .dot,
    .ring {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      box-sizing: border-box;
    }

    .ring {
      border: 1.5px solid;
    }

    .more {
      font-size: 10px;
      line-height: 7px;
      color: var(--secondary-text-color);
    }

    /*
     * What the two marks mean. The reimbursements used to sit in a button
     * that hid them; it went, so their ring is read here like the dot.
     */
    .foot {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px 16px;
      margin-top: 2px;
      padding: 10px 4px 0;
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    .legend {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    .legend .dot,
    .legend .ring {
      flex: none;
    }

    .legend .dot {
      background: var(--secondary-text-color);
    }

    .legend .ring {
      border-color: var(--secondary-text-color);
    }
  `;
fe([
  l({ attribute: !1 })
], ie.prototype, "localize", 2);
fe([
  l({ type: String })
], ie.prototype, "language", 2);
fe([
  l({ type: String })
], ie.prototype, "month", 2);
fe([
  l({ type: String })
], ie.prototype, "earliest", 2);
fe([
  l({ type: String })
], ie.prototype, "latest", 2);
fe([
  l({ type: String })
], ie.prototype, "today", 2);
fe([
  l({ type: String })
], ie.prototype, "selected", 2);
fe([
  l({ type: Number })
], ie.prototype, "firstDay", 2);
fe([
  l({ attribute: !1 })
], ie.prototype, "marks", 2);
fe([
  l({ type: String })
], ie.prototype, "spent", 2);
ie = fe([
  $("se-calendar")
], ie);
var is = Object.defineProperty, ss = Object.getOwnPropertyDescriptor, De = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? ss(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && is(t, r, i), i;
};
const dt = "none", Lr = [
  { key: "color_blue", value: "#3f7cac" },
  { key: "color_teal", value: "#3d7e7e" },
  { key: "color_green", value: "#4a7c59" },
  { key: "color_olive", value: "#5f7a3d" },
  { key: "color_amber", value: "#c98b3e" },
  { key: "color_brown", value: "#7a5c3d" },
  { key: "color_red", value: "#c05746" },
  { key: "color_pink", value: "#b0567a" },
  { key: "color_plum", value: "#8a4a6b" },
  { key: "color_purple", value: "#8b5fbf" },
  { key: "color_indigo", value: "#4a5f8a" },
  { key: "color_slate", value: "#5c6b8a" }
];
let pe = class extends w {
  constructor() {
    super(...arguments), this.label = "", this.value = null, this.fallback = "#5c6b8a", this.allowNone = !1, this.open = !1, this.query = "", this.toggle = () => {
      this.open = !this.open, this.query = "";
    }, this.onKey = (e) => {
      if (e.key === "Escape") {
        this.open = !1;
        return;
      }
      if (e.key === "Enter") {
        if (e.preventDefault(), !this.query.trim())
          return;
        const t = this.choices()[0];
        t && this.pick(t.value);
      }
    }, this.onOutside = (e) => {
      this.open && !e.composedPath().includes(this) && (this.open = !1);
    };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("mousedown", this.onOutside);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("mousedown", this.onOutside);
  }
  updated(e) {
    e.has("open") && this.open && this.searchBox?.focus();
  }
  name(e) {
    const t = Lr.find(
      (r) => r.value.toLowerCase() === e.toLowerCase()
    );
    return t ? this.localize(t.key) : e;
  }
  /**
   * What the search leaves standing, in the order the menu shows it: automatic
   * first, then none, then the colours. One list for both the rows and Enter,
   * so the key takes the item at the top rather than the first colour under it.
   */
  choices() {
    const e = this.localize, t = this.query.trim().toLowerCase(), r = (i) => !t || i.toLowerCase().includes(t), a = [];
    r(e("color_auto")) && a.push({ value: null, name: e("color_auto") }), this.allowNone && r(e("color_none")) && a.push({ value: dt, name: e("color_none") });
    for (const i of Lr)
      r(e(i.key)) && a.push({ value: i.value, name: e(i.key) });
    return a;
  }
  render() {
    const e = this.localize, t = this.value === null ? e("color_auto") : this.value === dt ? e("color_none") : this.name(this.value), r = this.choices();
    return o`
      ${this.label ? o`<label @click=${this.toggle}>${this.label}</label>` : c}

      <button
        type="button"
        class="trigger"
        aria-expanded=${this.open}
        @click=${this.toggle}
      >
        ${this.dot(this.value)}
        <span class="current">${t}</span>
        <span class="caret ${this.open ? "up" : ""}">▾</span>
      </button>

      ${this.open ? o`
            <div class="menu">
              <input
                class="search"
                .value=${this.query}
                placeholder=${e("color_search")}
                @input=${(a) => this.query = a.target.value}
                @keydown=${this.onKey}
              />
              <div class="list">
                ${r.map((a) => this.renderItem(a.value, a.name))}
                ${r.length === 0 ? o`<div class="none">${e("no_match")}</div>` : c}
              </div>
            </div>
          ` : c}
    `;
  }
  /** The swatch for a value: a colour, the fallback for auto, a bare ring for none. */
  dot(e) {
    return e === dt ? o`<span class="dot bare" title=${this.localize("color_none")}></span>` : o`<span class="dot" style=${`background:${e ?? this.fallback}`}></span>`;
  }
  renderItem(e, t) {
    const r = e === this.value;
    return o`
      <button
        type="button"
        class="item ${r ? "on" : ""}"
        @click=${() => this.pick(e)}
      >
        ${this.dot(e)}
        <span class="name">${t}</span>
        ${r ? o`<span class="check">✓</span>` : c}
      </button>
    `;
  }
  pick(e) {
    this.value = e, this.open = !1, this.query = "", this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
pe.styles = [
  j,
  x`
      :host {
        display: block;
        position: relative;
      }

      label {
        display: block;
        font-size: 13px;
        color: var(--secondary-text-color);
        margin-bottom: 6px;
        cursor: pointer;
      }

      .dot {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        flex: 0 0 auto;
      }

      /* "None": a bare ring in the neutral surface, so it reads as no fill. */
      .dot.bare {
        background: var(--card-background-color, var(--secondary-background-color, #fff));
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.3));
      }

      .trigger {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        padding: 10px 12px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
        border-radius: 8px;
        background: var(--card-background-color, var(--secondary-background-color, #fff));
        color: var(--primary-text-color);
        font: inherit;
        font-size: 14px;
        cursor: pointer;
        text-align: left;
      }

      .current {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .caret {
        color: var(--secondary-text-color);
        transition: transform 0.15s ease;
      }

      .caret.up {
        transform: rotate(180deg);
      }

      .menu {
        margin-top: 6px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
        border-radius: 8px;
        background: var(--card-background-color, var(--secondary-background-color, #fff));
        box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgba(0, 0, 0, 0.2));
        overflow: hidden;
      }

      .search {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border: none;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        background: transparent;
        color: var(--primary-text-color);
        font: inherit;
        font-size: 14px;
        outline: none;
      }

      .list {
        max-height: 240px;
        overflow-y: auto;
      }

      .item {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        padding: 9px 12px;
        border: none;
        background: none;
        color: var(--primary-text-color);
        font: inherit;
        font-size: 14px;
        cursor: pointer;
        text-align: left;
      }

      .item:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
      }

      .item.on {
        font-weight: 600;
      }

      .item .name {
        flex: 1;
        min-width: 0;
      }

      .check {
        color: var(--primary-color, #03a9f4);
      }

      .none {
        padding: 10px 12px;
        color: var(--secondary-text-color);
        font-size: 13px;
      }
    `
];
De([
  l({ attribute: !1 })
], pe.prototype, "localize", 2);
De([
  l({ type: String })
], pe.prototype, "label", 2);
De([
  l({ type: String })
], pe.prototype, "value", 2);
De([
  l({ type: String })
], pe.prototype, "fallback", 2);
De([
  l({ type: Boolean, attribute: "allow-none" })
], pe.prototype, "allowNone", 2);
De([
  u()
], pe.prototype, "open", 2);
De([
  u()
], pe.prototype, "query", 2);
De([
  cr(".search")
], pe.prototype, "searchBox", 2);
pe = De([
  $("se-color-picker")
], pe);
var ns = Object.defineProperty, os = Object.getOwnPropertyDescriptor, Te = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? os(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && ns(t, r, i), i;
};
const Hr = "/static/mdi/iconList.json", Ft = 48;
let At = null;
function ls() {
  return At === null && (At = fetch(Hr).then((e) => {
    if (!e.ok)
      throw new Error(`${e.status} on ${Hr}`);
    return e.json();
  }).catch((e) => {
    throw At = null, e;
  })), At;
}
let he = class extends w {
  constructor() {
    super(...arguments), this.label = "", this.value = "", this.color = "#5c6b8a", this.icons = [], this.suggestions = [], this.open = !1, this.failed = !1, this.focused = !1, this.handleFocus = async () => {
      this.focused = !0, await this.ensureLoaded(), this.focused && (this.search(this.stripPrefix(this.value)), this.open = !0);
    }, this.handleInput = async (e) => {
      const t = e.target.value;
      this.emit(t), await this.ensureLoaded(), this.focused && (this.search(this.stripPrefix(t)), this.open = !0);
    }, this.handleBlur = () => {
      this.focused = !1, this.open = !1, this.commit();
    }, this.clear = () => {
      this.emit(""), this.suggestions = [];
    };
  }
  render() {
    return o`
      ${this.label ? o`<label>${this.label}</label>` : c}

      <div class="field">
        <se-icon
          .icon=${this.value || null}
          .color=${this.color}
          .size=${32}
          fallback="?"
        ></se-icon>
        <input
          .value=${this.value}
          placeholder=${this.localize("icon_search")}
          @focus=${this.handleFocus}
          @input=${this.handleInput}
          @blur=${this.handleBlur}
        />
        ${this.value ? o`<button class="clear" @click=${this.clear} aria-label="×">×</button>` : c}
      </div>

      ${this.renderHint()} ${this.open ? this.renderGrid() : c}
    `;
  }
  renderHint() {
    return this.failed ? o`<div class="hint">${this.localize("icon_list_failed")}</div>` : o`<div class="hint">${this.localize("icon_hint")}</div>`;
  }
  renderGrid() {
    return this.suggestions.length === 0 ? c : o`
      <div class="grid">
        ${this.suggestions.map(
      (e) => o`
            <button
              class="choice"
              title=${e.name}
              @mousedown=${(t) => this.choose(t, e.name)}
            >
              <se-icon
                .icon=${`mdi:${e.name}`}
                .color=${this.color}
                .size=${34}
                fallback="•"
              ></se-icon>
              <span class="name">${e.name}</span>
            </button>
          `
    )}
      </div>
    `;
  }
  /**
   * Turn what was typed into a value on the way out.
   *
   * Typing leaves the raw text in the field, since a name is only half written
   * most of the time. The hint invites a bare `cart`, so on leaving, a name
   * without a prefix becomes `mdi:cart` — and one no icon answers to is dropped
   * rather than stored, because a value that resolves to nothing draws an empty
   * pill instead of the fallback letter.
   */
  commit() {
    const e = this.value.trim();
    if (e.includes(":")) {
      e !== this.value && this.emit(e);
      return;
    }
    const t = this.icons.length === 0 || this.icons.some((a) => a.name === e), r = e !== "" && t ? `mdi:${e}` : "";
    r !== this.value && this.emit(r);
  }
  choose(e, t) {
    e.preventDefault(), this.emit(`mdi:${t}`), this.open = !1;
  }
  async ensureLoaded() {
    if (!(this.icons.length > 0 || this.failed))
      try {
        this.icons = await ls();
      } catch {
        this.failed = !0;
      }
  }
  /** Rank exact prefixes first, then any substring, then keyword matches. */
  search(e) {
    const t = e.trim().toLowerCase();
    if (t === "") {
      this.suggestions = this.icons.slice(0, Ft);
      return;
    }
    const r = [], a = [], i = [];
    for (const s of this.icons)
      if (s.name.startsWith(t) ? r.push(s) : s.name.includes(t) ? a.push(s) : s.keywords?.some((n) => n.includes(t)) && i.push(s), r.length >= Ft)
        break;
    this.suggestions = [...r, ...a, ...i].slice(0, Ft);
  }
  stripPrefix(e) {
    return e.startsWith("mdi:") ? e.slice(4) : e;
  }
  emit(e) {
    this.value = e, this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
he.styles = [
  j,
  x`
      :host {
        display: block;
        position: relative;
      }

      label {
        display: block;
        font-size: 13px;
        color: var(--secondary-text-color);
        margin-bottom: 6px;
      }

      .field {
        display: flex;
        align-items: center;
        gap: 10px;
        background: var(--input-fill-color, var(--secondary-background-color, #f1f1f1));
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        padding: 6px 10px;
      }

      .field:focus-within {
        border-color: var(--primary-color, #03a9f4);
      }

      input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        background: none;
        color: var(--primary-text-color);
        font-size: 16px;
        font-family: inherit;
        padding: 6px 0;
      }

      .clear {
        background: none;
        border: none;
        color: var(--secondary-text-color);
        cursor: pointer;
        font-size: 18px;
        padding: 0 4px;
      }

      .grid {
        position: absolute;
        z-index: 5;
        left: 0;
        right: 0;
        max-height: 232px;
        overflow-y: auto;
        margin-top: 4px;
        padding: 8px;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
        gap: 4px;
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
      }

      .choice {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 6px 2px;
        border: none;
        background: none;
        border-radius: 6px;
        cursor: pointer;
        color: var(--secondary-text-color);
        font-family: inherit;
      }

      .choice:hover {
        background: var(--secondary-background-color, #f1f1f1);
      }

      .choice .name {
        font-size: 9px;
        line-height: 1.1;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        width: 100%;
        white-space: nowrap;
      }

      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 4px;
      }
    `
];
Te([
  l({ attribute: !1 })
], he.prototype, "localize", 2);
Te([
  l({ type: String })
], he.prototype, "label", 2);
Te([
  l({ type: String })
], he.prototype, "value", 2);
Te([
  l({ type: String })
], he.prototype, "color", 2);
Te([
  u()
], he.prototype, "icons", 2);
Te([
  u()
], he.prototype, "suggestions", 2);
Te([
  u()
], he.prototype, "open", 2);
Te([
  u()
], he.prototype, "failed", 2);
he = Te([
  $("se-icon-picker")
], he);
function mr(e) {
  const { amount: t, payerId: r, memberIds: a } = e;
  if (!Number.isInteger(t) || t === 0)
    return null;
  if (t < 0) {
    const v = mr({ ...e, amount: -t });
    if (v === null)
      return null;
    const A = {};
    for (const [Y, at] of Object.entries(v))
      A[Y] = -at;
    return A;
  }
  const i = [...new Set(a)];
  if (i.length === 0 || !i.includes(r))
    return null;
  const s = e.rule ?? {}, n = cs(s, t);
  if (n === null)
    return null;
  const d = s.participants == null ? i : [...new Set(s.participants)];
  if (d.some((v) => !i.includes(v)))
    return null;
  const p = d.length === 0 ? 0 : n, h = Xt(p, d), m = t - p;
  if (m > 0) {
    const v = ds(s.remainder, m, r, i);
    if (v === null)
      return null;
    for (const [A, Y] of Object.entries(v))
      h[A] = (h[A] ?? 0) + Y;
  }
  const g = {};
  for (const [v, A] of Object.entries(h))
    A !== 0 && (g[v] = A);
  return Object.values(g).reduce((v, A) => v + A, 0) === t ? g : null;
}
function cs(e, t) {
  return e.envelope == null ? t : e.envelope < 0 ? null : Math.min(e.envelope, t);
}
const Vt = 1e4;
function ds(e, t, r, a) {
  const i = e ?? {}, s = i.fixed ?? {}, n = i.percent ?? {};
  for (const [S, O] of Object.entries(s))
    if (!a.includes(S) || O < 0)
      return null;
  for (const [S, O] of Object.entries(n))
    if (!a.includes(S) || O < 0)
      return null;
  const d = i.members == null ? [r] : [...new Set(i.members)];
  if (d.length === 0 || d.some((S) => !a.includes(S)))
    return null;
  const p = {}, h = {};
  for (const [S, O] of Object.entries(s))
    d.includes(S) && (p[S] = O);
  for (const [S, O] of Object.entries(n))
    d.includes(S) && (h[S] = O);
  if (Object.keys(p).some((S) => S in h))
    return null;
  const m = Object.values(h).reduce((S, O) => S + O, 0);
  if (m > Vt)
    return null;
  const g = {};
  for (const [S, O] of Object.entries(h))
    g[S] = Math.floor(t * O / Vt);
  const v = Object.values(p).reduce((S, O) => S + O, 0) + Object.values(g).reduce((S, O) => S + O, 0);
  if (v > t)
    return null;
  const A = { ...p, ...g }, Y = d.filter(
    (S) => !(S in p) && !(S in h)
  ), at = t - v;
  if (Y.length > 0) {
    for (const [S, O] of Object.entries(Xt(at, Y)))
      A[S] = (A[S] ?? 0) + O;
    return A;
  }
  if (at === 0)
    return A;
  if (m === Vt && Object.keys(h).length > 0) {
    for (const [S, O] of Object.entries(
      Xt(at, Object.keys(g))
    ))
      A[S] = (A[S] ?? 0) + O;
    return A;
  }
  return null;
}
function Xt(e, t) {
  if (e <= 0 || t.length === 0)
    return {};
  const r = t.length, a = Math.floor(e / r), i = e % r, s = {};
  for (const d of t)
    s[d] = a;
  const n = a % r;
  for (let d = 0; d < i; d += 1)
    s[t[(n + d) % r]] += 1;
  return s;
}
const Kr = 1e4;
function gr(e) {
  if (e === null)
    return "default";
  const t = Object.keys(e.remainder?.percent ?? {}), r = Object.keys(e.remainder?.fixed ?? {});
  if (t.length > 0 && r.length > 0)
    return "custom";
  if (e.envelope === 0)
    return "exact";
  if (t.length > 0)
    return "custom";
  const a = e.remainder?.members ?? [], i = Object.keys(e.remainder?.fixed ?? {});
  return e.envelope == null && i.length === 0 ? "equal" : a.length <= 1 && i.length === 0 ? "partial" : "custom";
}
function us(e, t) {
  if (e === "default")
    return null;
  if (e === "equal")
    return {
      envelope: null,
      participants: t.participants.size === t.memberIds.length ? null : [...t.participants],
      remainder: {}
    };
  if (e === "exact")
    return {
      envelope: 0,
      remainder: t.unit === "percent" ? { members: [...t.participants], percent: Vr(t) } : { members: [...t.participants], fixed: Fr(t) }
    };
  const r = t.envelopeInput.trim() === "" ? null : Ie(t.envelopeInput.trim()), a = t.participants.size === t.memberIds.length ? null : [...t.participants];
  return e === "custom" ? {
    envelope: r,
    participants: a,
    remainder: {
      // Nobody ticked: whoever paid takes it, which the model says with null.
      members: t.takers.size === 0 ? null : [...t.takers],
      fixed: Fr(t, t.takers),
      // Written back untouched. The panel offers no way to type a share here
      // — the `percent` mode is where that lives — but a rule that arrived
      // with some keeps them: dropping what an editor cannot show is how a
      // save quietly rewrites what people owe.
      percent: Vr(t, t.takers)
    }
  } : {
    envelope: r,
    participants: a,
    // Nobody named: whoever paid takes it, which the model says with null.
    remainder: { members: t.restTo ? [t.restTo] : null, fixed: {} }
  };
}
function ps(e, t, r) {
  const a = gr(e), i = new Set(t), s = (e?.remainder?.members ?? (r ? [r] : [])).filter(
    (d) => i.has(d)
  );
  return {
    participants: a === "exact" ? new Set(s) : new Set(
      (e?.participants ?? t).filter((d) => i.has(d))
    ),
    takers: new Set(s),
    envelopeInput: e?.envelope != null ? Zr(e.envelope) : "",
    amounts: Object.fromEntries(
      Object.entries(e?.remainder?.fixed ?? {}).map(([d, p]) => [
        d,
        Zr(p)
      ])
    ),
    percents: Object.fromEntries(
      Object.entries(e?.remainder?.percent ?? {}).map(([d, p]) => [
        d,
        hs(p)
      ])
    ),
    // One taker is a person to name. Several is a shape this editor has no room
    // for, so the rest falls back to whoever paid — as `partial` reads it.
    restTo: a === "partial" && s.length === 1 ? s[0] : r ?? "",
    // Whichever the rule was written in. A rule with neither is an equal split
    // dressed as `exact`, and money is the one to offer first.
    unit: Object.keys(e?.remainder?.percent ?? {}).length > 0 ? "percent" : "money",
    memberIds: t
  };
}
function Fr(e, t = e.participants) {
  const r = {};
  for (const [a, i] of Object.entries(e.amounts)) {
    if (!t.has(a) || i.trim() === "")
      continue;
    const s = Ie(i);
    s !== null && (r[a] = s);
  }
  return r;
}
function Vr(e, t = e.participants) {
  const r = {};
  for (const [a, i] of Object.entries(e.percents)) {
    if (!t.has(a) || i.trim() === "")
      continue;
    const s = Aa(i);
    s !== null && (r[a] = s);
  }
  return r;
}
function Aa(e) {
  const t = e.trim().replace(",", ".");
  if (t === "")
    return null;
  const r = Number(t);
  return Number.isFinite(r) ? Math.round(r * 100) : null;
}
function hs(e) {
  return e % 100 === 0 ? String(e / 100) : (e / 100).toFixed(2);
}
function Zr(e) {
  return (e / 100).toFixed(2);
}
var ms = Object.defineProperty, gs = Object.getOwnPropertyDescriptor, G = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? gs(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && ms(t, r, i), i;
};
const _s = 8542, Jr = ["equal", "exact", "partial", "custom"];
let P = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.rule = null, this.currency = "EUR", this.language = "en", this.amount = null, this.payerId = null, this.mode = "equal", this.participants = /* @__PURE__ */ new Set(), this.envelopeInput = "", this.amounts = {}, this.percents = {}, this.unit = "money", this.restTo = "", this.takers = /* @__PURE__ */ new Set();
  }
  connectedCallback() {
    super.connectedCallback(), this.mode = gr(this.rule);
    const e = ps(
      this.rule,
      this.members.map((t) => t.id),
      this.payerId
    );
    this.participants = e.participants, this.envelopeInput = e.envelopeInput, this.amounts = e.amounts, this.percents = e.percents, this.unit = e.unit, this.takers = e.takers, this.restTo = this.mode === "partial" ? e.restTo : "";
  }
  willUpdate(e) {
    if (!e.has("payerId"))
      return;
    const t = e.get("payerId");
    t != null && this.restTo === t && (this.restTo = this.payerId ?? "");
  }
  firstUpdated() {
    this.emit(!1);
  }
  updated(e) {
    e.has("payerId") && this.emit(!1);
  }
  render() {
    return this.renderPanel();
  }
  /** What the panel works on: the real expense, or a sample to stand for one. */
  get previewAmount() {
    return this.amount != null && this.amount > 0 ? this.amount : _s;
  }
  renderPanel() {
    const e = this.localize, t = this.shares();
    return o`
      <div class="panel">
        <se-select
          .label=${e("split_how")}
          .value=${this.mode}
          .options=${this.offered().map((r) => ({
      value: r,
      label: e(`split_${r}`)
    }))}
          @value-changed=${(r) => this.pick(r.detail.value)}
        ></se-select>

        ${this.mode === "default" ? this.renderDefault() : c}
        ${this.mode === "equal" ? this.renderEqual(t) : c}
        ${this.mode === "exact" ? this.renderExact(t) : c}
        ${this.mode === "partial" ? this.renderPartial(t) : c}
        ${this.mode === "custom" ? this.renderCustom(t) : c}
        ${t === null ? o`<div class="warn">${e("rule_invalid")}</div>` : c}
      </div>
    `;
  }
  /** What can be picked here, and what this rule already happens to be. */
  offered() {
    const e = this.inherits ? ["default", ...Jr] : [...Jr];
    return e.includes(this.mode) ? e : [...e, this.mode];
  }
  /** Nothing to fill in: the rule is somebody else's. */
  renderDefault() {
    return o`
      <div>
        <div class="muted">
          ${this.localize(
      this.inherits === "category" ? "default_from_category" : "default_from_group"
    )}
        </div>
        <div class="muted example">${this.localize("split_default_example")}</div>
      </div>
    `;
  }
  /** Tick who is in. What each pays shows next to them, live. */
  renderEqual(e) {
    return o`
      <div>
        <div class="muted">${this.localize("split_equal_hint")}</div>
        <div class="muted example">${this.localize("split_equal_example")}</div>
        ${this.members.map(
      (t) => o`
            <div class="member-row">
              <input
                type="checkbox"
                .checked=${this.participants.has(t.id)}
                @change=${() => this.toggleParticipant(t.id)}
              />
              ${this.renderAvatar(t)}
              <span class="name">${t.name}</span>
              <span class="share">${this.shareOf(e, t.id)}</span>
            </div>
          `
    )}
      </div>
    `;
  }
  /**
   * What each one owes, in money or as a share.
   *
   * One panel, one switch. "Antonin owes 5" and "Antonin owes 40%" are the same
   * sentence about the same person; only the unit differs, and that is a switch,
   * not a second thing to go and find in a list.
   *
   * They do behave apart — a share follows the amount, a figure does not — which
   * is why the rule keeps them apart. That is the rule's business, not yours.
   */
  renderExact(e) {
    const t = this.localize, r = this.unit === "percent", a = this.percentTotal();
    return o`
      <div>
        <div class="head">
          <div>
            <div class="muted">
              ${t(r ? "split_percent_hint" : "split_exact_hint")}
            </div>
            <div class="muted example">
              ${t(r ? "split_percent_example" : "split_exact_example")}
            </div>
          </div>
          <div class="units" role="group">
            <button
              aria-pressed=${!r}
              @click=${() => this.setUnit("money")}
            >
              ${this.currency}
            </button>
            <button
              aria-pressed=${r}
              @click=${() => this.setUnit("percent")}
            >
              %
            </button>
          </div>
        </div>

        ${this.members.map(
      (i) => o`
            <div class="member-row">
              <input
                type="checkbox"
                .checked=${this.participants.has(i.id)}
                @change=${() => this.toggleParticipant(i.id)}
              />
              ${this.renderAvatar(i)}
              <span class="name">${i.name}</span>
              ${r ? o`<span class="share">${this.shareOf(e, i.id)}</span>` : c}
              <!--
                In money, an empty field says in grey what it would come to:
                that is what a placeholder is for, and it answers the only
                question the mode raises. In percent the figure needs its own
                column, the field being the share itself.
              -->
              <se-field
                .value=${(r ? this.percents : this.amounts)[i.id] ?? ""}
                .suffix=${r ? "%" : this.currency}
                .disabled=${!this.participants.has(i.id)}
                decimal
                placeholder=${r ? "—" : this.shareOf(e, i.id) || this.localize("split_the_rest_short")}
                @value-changed=${(s) => r ? this.setPercent(i.id, s.detail.value) : this.setAmount(i.id, s.detail.value)}
              ></se-field>
            </div>
          `
    )}

        ${r ? o`
              <div class="total">
                <span class="muted">${t("split_percent_total")}</span>
                <strong class=${a > Kr ? "negative" : ""}>
                  ${(a / 100).toFixed(a % 100 === 0 ? 0 : 2)} %
                </strong>
              </div>
              ${a > Kr ? o`<div class="warn">${t("split_percent_over")}</div>` : c}
            ` : c}
      </div>
    `;
  }
  /**
   * Switch the unit, dropping what was typed in the other.
   *
   * 40 EUR is not 40%, and carrying the figures across would turn one into the
   * other without a word — a different expense, silently.
   */
  setUnit(e) {
    e !== this.unit && (this.unit = e, this.amounts = {}, this.percents = {}, this.emit());
  }
  /** What has been claimed so far, in hundredths of a percent. */
  percentTotal() {
    let e = 0;
    for (const [t, r] of Object.entries(this.percents))
      this.participants.has(t) && (e += Aa(r) ?? 0);
    return e;
  }
  setPercent(e, t) {
    this.percents = { ...this.percents, [e]: t }, this.emit();
  }
  /** An amount shared between some; whatever is left goes to one person. */
  renderPartial(e) {
    const t = this.localize, r = Ie(this.envelopeInput), a = r === null || this.participants.size === 0 ? 0 : Math.min(r, this.previewAmount), i = r === null ? null : this.previewAmount - a;
    return o`
      <div>
        <div class="muted example">${t("split_partial_example")}</div>
        <se-field
          .label=${t("split_shared_amount")}
          .value=${this.envelopeInput}
          .suffix=${this.currency}
          decimal
          placeholder=${xt(5, 2, this.language)}
          @value-changed=${(s) => this.setEnvelope(s.detail.value)}
        ></se-field>

        <div class="muted" style="margin-top:10px">
          ${t("split_shared_between")}
        </div>
        ${this.members.map(
      (s) => o`
            <div class="member-row">
              <input
                type="checkbox"
                .checked=${this.participants.has(s.id)}
                @change=${() => this.toggleParticipant(s.id)}
              />
              ${this.renderAvatar(s)}
              <span class="name">${s.name}</span>
              <span class="share">${this.shareOf(e, s.id)}</span>
            </div>
          `
    )}
      </div>

      <div class="rest">
        <span>
          ${t("split_rest_for")}
          ${i === null ? c : o`<span class="figure">(${this.money(i)})</span>`}
        </span>
        <!--
          "Whoever paid" only where nobody has yet. On an expense the payer is
          picked two fields up, so the phrase names a person already on screen —
          say their name. On a lasting rule it is the whole point: it applies to
          expenses whose payer is not known and will not always be the same.
        -->
        <se-select
          .value=${this.restTo || this.payerId || ""}
          .placeholder=${this.payerId ? void 0 : t("split_rest_payer")}
          .options=${this.members.map((s) => ({ value: s.id, label: s.name }))}
          @value-changed=${(s) => this.setRestTo(s.detail.value)}
        ></se-select>
      </div>
    `;
  }
  /**
   * The model in full: an amount shared, and what is left, to whoever and by
   * however much.
   *
   * Only reached by opening a rule that needs it. This is the editor as it was,
   * kept because such rules exist — a category rule written before the modes,
   * say — and rewriting one as something simpler would move real money.
   */
  renderCustom(e) {
    const t = this.localize;
    return o`
      <div>
        <div class="muted">${t("split_custom_hint")}</div>
        <div class="muted example">${t("split_custom_example")}</div>
      </div>

      <se-field
        .label=${t("split_shared_amount")}
        .value=${this.envelopeInput}
        .suffix=${this.currency}
        .helper=${t("split_shared_all_hint")}
        decimal
        placeholder=${t("split_shared_all")}
        @value-changed=${(r) => this.setEnvelope(r.detail.value)}
      ></se-field>

      <div>
        <div class="muted">${t("split_shared_between")}</div>
        ${this.members.map(
      (r) => o`
            <div class="member-row">
              <input
                type="checkbox"
                .checked=${this.participants.has(r.id)}
                @change=${() => this.toggleParticipant(r.id)}
              />
              ${this.renderAvatar(r)}
              <span class="name">${r.name}</span>
              <span class="share">${this.shareOf(e, r.id)}</span>
            </div>
          `
    )}
      </div>

      <div>
        <div class="muted">${t("split_rest_between")}</div>
        <div class="muted">${t("split_rest_between_hint")}</div>
        ${this.members.map(
      (r) => o`
            <div class="member-row">
              <input
                type="checkbox"
                .checked=${this.takers.has(r.id)}
                @change=${() => this.toggleTaker(r.id)}
              />
              ${this.renderAvatar(r)}
              <span class="name">${r.name}</span>
              <se-field
                .value=${this.amounts[r.id] ?? ""}
                .suffix=${this.currency}
                .disabled=${!this.takers.has(r.id)}
                decimal
                placeholder="—"
                @value-changed=${(a) => this.setAmount(r.id, a.detail.value)}
              ></se-field>
            </div>
          `
    )}
      </div>
    `;
  }
  toggleTaker(e) {
    const t = new Set(this.takers);
    if (t.has(e)) {
      t.delete(e);
      const { [e]: r, ...a } = this.amounts;
      this.amounts = a;
    } else
      t.add(e);
    this.takers = t, this.emit();
  }
  /** The rule as filled in, for the caller to store alongside the shares. */
  currentRule() {
    return this.build();
  }
  /** The shares this rule resolves to, for the caller to store. */
  resolved() {
    return this.amount == null ? null : this.shares(this.amount);
  }
  /**
   * What the rule comes to, run through the resolver the backend mirrors.
   *
   * Never worked out by hand here: these figures are the ones that get stored,
   * and a second opinion on them is exactly how a panel starts lying.
   */
  shares(e = this.previewAmount) {
    const t = this.members.find((r) => r.id === this.payerId) ?? this.members[0];
    return t ? mr({
      amount: e,
      payerId: t.id,
      memberIds: this.members.map((r) => r.id),
      rule: this.build()
    }) : null;
  }
  shareOf(e, t) {
    return e === null ? "" : e[t] ? this.money(e[t]) : "—";
  }
  money(e) {
    return k(e, this.currency, this.language);
  }
  renderAvatar(e) {
    return F(e, e.name, e.id);
  }
  /**
   * Switch mode, carrying over what the next one can still use.
   *
   * An amount shared up front means something to `partial` and to `custom`, so
   * it survives between them; the figures typed mean the whole expense in
   * `exact` and only what is left in `custom`, so they never cross. Anything a
   * mode cannot hold is dropped rather than kept out of sight, where it would
   * come back unasked in a rule that no longer mentions it.
   */
  pick(e) {
    if (e === this.mode)
      return;
    const t = this.mode;
    if (this.mode = e, e !== "partial" && e !== "custom" && (this.envelopeInput = ""), e !== "exact" && e !== "custom" && (this.amounts = {}), e !== "exact" && (this.percents = {}), e === "exact" != (t === "exact") && (this.amounts = {}), e === "exact" && this.participants.size === 0 && (this.participants = new Set(this.members.map((r) => r.id))), e === "partial" && (this.restTo = this.restTo || [...this.takers][0] || this.payerId || ""), e === "custom" && this.takers.size === 0) {
      const r = this.restTo || this.payerId;
      this.takers = r ? /* @__PURE__ */ new Set([r]) : /* @__PURE__ */ new Set();
    }
    e !== "partial" && (this.restTo = ""), this.emit();
  }
  setEnvelope(e) {
    this.envelopeInput = e, this.emit();
  }
  setRestTo(e) {
    this.restTo = e, this.emit();
  }
  toggleParticipant(e) {
    const t = new Set(this.participants);
    if (t.has(e)) {
      if (t.delete(e), this.mode === "exact") {
        const { [e]: r, ...a } = this.amounts;
        this.amounts = a;
        const { [e]: i, ...s } = this.percents;
        this.percents = s;
      }
    } else
      t.add(e);
    this.participants = t, this.emit();
  }
  setAmount(e, t) {
    this.amounts = { ...this.amounts, [e]: t }, this.emit();
  }
  /**
   * Report the rule, saying whether somebody chose it.
   *
   * The two announcements this editor makes on its own — the one on mounting and
   * the one that follows the payer — carry `byUser` false. They are the same
   * rule in the editor's own words, not a decision, and a caller that treats
   * them as one would take a panel nobody has touched for a panel somebody has
   * filled in.
   */
  emit(e = !0) {
    this.dispatchEvent(
      new CustomEvent("rule-changed", {
        detail: { rule: this.build(), byUser: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  build() {
    return us(this.mode, {
      participants: this.participants,
      envelopeInput: this.envelopeInput,
      amounts: this.amounts,
      percents: this.percents,
      unit: this.unit,
      restTo: this.restTo,
      takers: this.takers,
      memberIds: this.members.map((e) => e.id)
    });
  }
};
P.styles = [
  j,
  x`
      .toggle {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
      }

      .toggle .label {
        flex: 1;
      }

      .panel {
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .member-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 3px 0;
      }

      .member-row .name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
      }

      /* What this row comes to, next to the person it happens to. */
      .member-row .share {
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      .member-row se-field {
        width: 116px;
      }

      .head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
      }

      .units {
        display: flex;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        overflow: hidden;
        flex: 0 0 auto;
      }

      .units button {
        background: none;
        border: none;
        color: var(--secondary-text-color);
        font-family: inherit;
        font-size: 13px;
        padding: 5px 12px;
        cursor: pointer;
      }

      .units button[aria-pressed="true"] {
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
      }

      /* An example, set apart from the rule it is an example of. */
      .example {
        font-size: 12px;
        font-style: italic;
        padding: 4px 0 6px;
      }

      .total {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        padding: 8px 0 0;
        font-size: 14px;
        font-variant-numeric: tabular-nums;
      }

      .rest {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
        font-size: 14px;
      }

      .rest se-select {
        min-width: 150px;
        flex: 1;
      }

      .rest .figure {
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }

      .warn {
        font-size: 13px;
        color: var(--error-color, #db4437);
      }
    `
];
G([
  l({ attribute: !1 })
], P.prototype, "localize", 2);
G([
  l({ attribute: !1 })
], P.prototype, "members", 2);
G([
  l({ attribute: !1 })
], P.prototype, "rule", 2);
G([
  l({ type: String })
], P.prototype, "currency", 2);
G([
  l({ type: String })
], P.prototype, "language", 2);
G([
  l({ type: Number })
], P.prototype, "amount", 2);
G([
  l({ type: String })
], P.prototype, "payerId", 2);
G([
  l({ type: String })
], P.prototype, "inherits", 2);
G([
  u()
], P.prototype, "mode", 2);
G([
  u()
], P.prototype, "participants", 2);
G([
  u()
], P.prototype, "envelopeInput", 2);
G([
  u()
], P.prototype, "amounts", 2);
G([
  u()
], P.prototype, "percents", 2);
G([
  u()
], P.prototype, "unit", 2);
G([
  u()
], P.prototype, "restTo", 2);
G([
  u()
], P.prototype, "takers", 2);
P = G([
  $("se-split-rule-editor")
], P);
var fs = Object.defineProperty, ys = Object.getOwnPropertyDescriptor, H = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? ys(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && fs(t, r, i), i;
};
let I = class extends w {
  constructor() {
    super(...arguments), this.mayManageGroup = !1, this.members = [], this.categories = [], this.language = "en", this.name = "", this.icon = "", this.color = null, this.rule = null, this.isDefault = !1, this.busy = !1, this.saved = !1, this.cancel = () => {
      if (this.saved) {
        this.dispatchEvent(
          new CustomEvent("category-saved", {
            detail: { category: this.category },
            bubbles: !0,
            composed: !0
          })
        );
        return;
      }
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    }, this.submit = async () => {
      this.busy = !0, this.error = void 0;
      const e = {
        name: this.name.trim(),
        icon: this.icon.trim() || null,
        color: this.color,
        split_rule: this.rule
      };
      try {
        const t = this.category ? await this.api.updateCategory(this.category.id, e) : await this.api.createCategory({ group_id: this.group.id, ...e });
        this.category = t, this.saved = !0, await this.saveDefault(t.id), this.dispatchEvent(
          new CustomEvent("category-saved", {
            detail: { category: t },
            bubbles: !0,
            composed: !0
          })
        );
      } catch (t) {
        this.error = C(t, this.localize);
      } finally {
        this.busy = !1;
      }
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.isDefault = this.category !== void 0 && this.group.default_category_id === this.category.id, this.category && (this.name = this.category.name, this.icon = this.category.icon ?? "", this.color = this.category.color, this.rule = this.category.split_rule);
  }
  render() {
    const e = this.localize, t = this.category ? e("edit_category") : e("new_category");
    return o`
      <se-dialog
        open
        heading=${t}
        .localize=${this.localize}
        @dialog-closed=${this.cancel}
      >
        <div class="stack">
          ${this.error ? o`<div class="error">${this.error}</div>` : c}

          <se-field
            .label=${e("category_name")}
            .value=${this.name}
            required
            placeholder="Courses"
            @value-changed=${(r) => this.name = r.detail.value}
          ></se-field>

          <se-icon-picker
            .localize=${this.localize}
            .label=${e("icon")}
            .value=${this.icon}
            .color=${this.effectiveColor()}
            @value-changed=${(r) => this.icon = r.detail.value}
          ></se-icon-picker>

          <se-color-picker
            .localize=${this.localize}
            .label=${e("color")}
            .value=${this.color}
            .fallback=${this.autoColor()}
            @value-changed=${(r) => this.color = r.detail.value}
          ></se-color-picker>

          ${this.mayManageGroup ? o`<div>
                <label class="switch">
                  <input
                    type="checkbox"
                    .checked=${this.isDefault}
                    @change=${(r) => this.isDefault = r.target.checked}
                  />
                  <span>${e("default_category")}</span>
                </label>
                <div class="muted hint">${e("default_category_hint")}</div>
              </div>` : c}

          <div>
            <label class="muted">${e("default_split")}</label>
            <se-split-rule-editor
              inherits="group"
              .localize=${this.localize}
              .members=${this.members}
              .rule=${this.rule}
              .currency=${this.group.currency}
              .language=${this.language}
              @rule-changed=${(r) => this.rule = r.detail.rule}
            ></se-split-rule-editor>
          </div>

        </div>

        <se-button slot="actions" variant="text" @click=${this.cancel}>
          ${e("cancel")}
        </se-button>
        <se-button
          slot="actions"
          ?disabled=${this.busy || this.name.trim() === ""}
          @click=${this.submit}
        >
          ${this.category ? e("save") : e("create")}
        </se-button>
      </se-dialog>
    `;
  }
  /** What the category is shown in: the chosen colour, or the automatic one. */
  effectiveColor() {
    return this.color ?? this.autoColor();
  }
  /**
   * The colour the app would pick on its own: one no other category is wearing.
   *
   * A category being created is not in the list yet, so it is dealt in as it
   * would be — under its name, having no id until it is saved. That the colour
   * moves while somebody types the name is the same as it ever was; what it can
   * no longer do is land on the green the shopping already has.
   */
  autoColor() {
    const e = { id: this.category?.id ?? this.name, color: null }, t = this.categories.filter((r) => r.id !== e.id);
    return $t(e, [...t, e]);
  }
  /**
   * Say whether this is the group's default, if that changed.
   *
   * The flag lives on the group, not the category — there is one of it, and a
   * category cannot know it is the chosen one. Saved after the category itself,
   * because a category being created has no id until then.
   */
  async saveDefault(e) {
    this.group.default_category_id === e !== this.isDefault && await this.api.updateGroup(this.group.id, {
      default_category_id: this.isDefault ? e : null
    });
  }
};
I.styles = j;
H([
  l({ attribute: !1 })
], I.prototype, "api", 2);
H([
  l({ attribute: !1 })
], I.prototype, "localize", 2);
H([
  l({ attribute: !1 })
], I.prototype, "group", 2);
H([
  l({ type: Boolean })
], I.prototype, "mayManageGroup", 2);
H([
  l({ attribute: !1 })
], I.prototype, "members", 2);
H([
  l({ attribute: !1 })
], I.prototype, "category", 2);
H([
  l({ attribute: !1 })
], I.prototype, "categories", 2);
H([
  l({ type: String })
], I.prototype, "language", 2);
H([
  u()
], I.prototype, "name", 2);
H([
  u()
], I.prototype, "icon", 2);
H([
  u()
], I.prototype, "color", 2);
H([
  u()
], I.prototype, "rule", 2);
H([
  u()
], I.prototype, "isDefault", 2);
H([
  u()
], I.prototype, "busy", 2);
H([
  u()
], I.prototype, "error", 2);
I = H([
  $("se-category-dialog")
], I);
var bs = Object.defineProperty, vs = Object.getOwnPropertyDescriptor, we = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? vs(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && bs(t, r, i), i;
};
const ws = { envelope: null, participants: null, remainder: {} };
let le = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.language = "en", this.rule = null, this.isDefault = !1, this.wasDefault = !1, this.busy = !1, this.cancel = () => {
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    }, this.submit = async () => {
      this.busy = !0, this.error = void 0;
      try {
        await this.api.updateGroup(this.group.id, {
          split_rule: this.rule,
          ...this.isDefault && !this.wasDefault ? { default_category_id: null } : {}
        }), this.dispatchEvent(
          new CustomEvent("rule-saved", { bubbles: !0, composed: !0 })
        );
      } catch (e) {
        this.error = C(e, this.localize);
      } finally {
        this.busy = !1;
      }
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.rule = this.group.split_rule, this.isDefault = this.group.default_category_id === null, this.wasDefault = this.isDefault;
  }
  render() {
    const e = this.localize;
    return o`
      <se-dialog
        open
        heading=${e("no_category_rule")}
        .localize=${this.localize}
        @dialog-closed=${this.cancel}
      >
        <div class="stack">
          ${this.error ? o`<div class="error">${this.error}</div>` : c}

          <div>
            <label class="switch">
              <input
                type="checkbox"
                .checked=${this.isDefault}
                ?disabled=${this.group.default_category_id === null}
                @change=${(t) => this.isDefault = t.target.checked}
              />
              <span>${e("default_category")}</span>
            </label>
            <div class="muted hint">${e("default_category_hint")}</div>
          </div>

          <div class="muted">${e("no_category_rule_hint")}</div>

          <se-split-rule-editor
            .localize=${this.localize}
            .members=${this.members}
            .rule=${this.group.split_rule ?? ws}
            .currency=${this.group.currency}
            .language=${this.language}
            @rule-changed=${(t) => this.rule = t.detail.rule}
          ></se-split-rule-editor>
        </div>

        <se-button slot="actions" variant="text" @click=${this.cancel}>
          ${e("cancel")}
        </se-button>
        <se-button slot="actions" ?disabled=${this.busy} @click=${this.submit}>
          ${e("save")}
        </se-button>
      </se-dialog>
    `;
  }
};
le.styles = [
  j,
  x`
      .switch {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        font-size: 14px;
      }

      .switch input[disabled] {
        cursor: default;
      }

      .hint {
        font-size: 12px;
        padding: 4px 0 0 32px;
      }
    `
];
we([
  l({ attribute: !1 })
], le.prototype, "api", 2);
we([
  l({ attribute: !1 })
], le.prototype, "localize", 2);
we([
  l({ attribute: !1 })
], le.prototype, "group", 2);
we([
  l({ attribute: !1 })
], le.prototype, "members", 2);
we([
  l({ type: String })
], le.prototype, "language", 2);
we([
  u()
], le.prototype, "rule", 2);
we([
  u()
], le.prototype, "isDefault", 2);
we([
  u()
], le.prototype, "busy", 2);
we([
  u()
], le.prototype, "error", 2);
le = we([
  $("se-group-rule-dialog")
], le);
function er(e, t, r, a) {
  if (e === null)
    return t("split_equal");
  const i = gr(e);
  if (i === "equal") {
    const s = e.participants?.length;
    return s ? `${t("split_equal")} · ${s}` : t("split_equal");
  }
  return i === "exact" ? Object.keys(e.remainder?.percent ?? {}).length > 0 ? xs(e, t) : t("split_exact") : i === "partial" ? e.envelope == null ? t("split_partial") : `${k(e.envelope, r, a)} ${t("split_shared_lower")}` : t("split_custom");
}
function xs(e, t) {
  const r = Object.values(e.remainder?.percent ?? {});
  return r.length === 0 ? t("split_percent") : r.map((a) => a % 100 === 0 ? String(a / 100) : (a / 100).toFixed(2)).join(" / ").concat(" %");
}
var $s = Object.defineProperty, ks = Object.getOwnPropertyDescriptor, Z = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? ks(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && $s(t, r, i), i;
};
let N = class extends w {
  constructor() {
    super(...arguments), this.mayManageGroup = !1, this.members = [], this.language = "en", this.categories = [], this.creating = !1, this.editingGroupRule = !1, this.loading = !0, this.dirty = !1, this.handleGroupRuleSaved = () => {
      this.editingGroupRule = !1, this.dispatchEvent(
        new CustomEvent("categories-changed", { bubbles: !0, composed: !0 })
      );
    }, this.closeEditor = () => {
      this.creating = !1, this.editing = void 0;
    }, this.handleSaved = async () => {
      this.dirty = !0, this.closeEditor(), await this.load();
    }, this.close = () => {
      this.dispatchEvent(
        new CustomEvent(this.dirty ? "categories-changed" : "dialog-cancelled", {
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.load();
  }
  /** The group everything here reads from: the reloaded copy once there is one. */
  get shown() {
    return this.current ?? this.group;
  }
  render() {
    const e = this.localize;
    return this.editingGroupRule ? o`
        <se-group-rule-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.shown}
          .members=${this.members}
          .language=${this.language}
          @dialog-cancelled=${() => this.editingGroupRule = !1}
          @rule-saved=${this.handleGroupRuleSaved}
        ></se-group-rule-dialog>
      ` : this.creating || this.editing ? o`
        <se-category-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.shown}
          .mayManageGroup=${this.mayManageGroup}
          .members=${this.members}
          .category=${this.editing}
          .categories=${this.categories}
          .language=${this.language}
          @dialog-cancelled=${this.closeEditor}
          @category-saved=${this.handleSaved}
        ></se-category-dialog>
      ` : o`
      <se-dialog
        open
        heading=${e("categories")}
        .localize=${this.localize}
        @dialog-closed=${this.close}
      >
        ${this.loading ? o`<div class="empty">${e("loading")}</div>` : o`
              <div>
                ${this.error ? o`<div class="error">${this.error}</div>` : c}
                ${this.renderNoCategory()}
                ${this.categories.map((t) => this.renderRow(t))}
                ${this.categories.length === 0 ? o`<div class="empty">${e("no_categories")}</div>` : c}
              </div>
            `}

        <se-button slot="actions" variant="text" @click=${this.close}>
          ${e("close")}
        </se-button>
        <se-button slot="actions" @click=${() => this.creating = !0}>
          ${e("new_category")}
        </se-button>
      </se-dialog>
    `;
  }
  renderRow(e) {
    return o`
      <button class="row" @click=${() => this.editing = e}>
        <se-icon
          .icon=${e.icon}
          .fallback=${e.name.charAt(0).toUpperCase()}
          .color=${$t(e, this.categories)}
          .size=${34}
        ></se-icon>
        <div class="info">
          <div class="name">
            ${e.name}
            ${this.shown.default_category_id === e.id ? o`<span class="tag">${this.localize("default_category_tag")}</span>` : c}
          </div>
          <div class="muted">${this.describe(e)}</div>
        </div>
        <span class="chevron">›</span>
      </button>
    `;
  }
  /**
   * The rule an expense with no category falls back on.
   *
   * Sits with the categories because that is what it is: the rule for the ones
   * that have none, and the one every category without its own defers to. It
   * was stored from the first day and nothing could ever set it.
   *
   * Opened only by a reader who may change the group: that rule lives on the
   * group, and managing the categories does not grant it. Shown all the same,
   * because what an uncategorised expense does is worth knowing either way.
   */
  renderNoCategory() {
    const e = o`
      <se-icon
        .icon=${"mdi:tag-off-outline"}
        fallback="—"
        .color=${"var(--secondary-text-color, #727272)"}
        .size=${34}
      ></se-icon>
      <div class="info">
        <div class="name">
          ${this.localize("no_category")}
          ${this.shown.default_category_id === null ? o`<span class="tag">${this.localize("default_category_tag")}</span>` : c}
        </div>
        <div class="muted">
          ${er(
      this.shown.split_rule,
      this.localize,
      this.shown.currency,
      this.language
    )}
        </div>
      </div>
      ${this.mayManageGroup ? o`<span class="chevron">›</span>` : c}
    `;
    return this.mayManageGroup ? o`<button class="row" @click=${() => this.editingGroupRule = !0}>
          ${e}
        </button>` : o`<div class="row row-fixed">${e}</div>`;
  }
  /**
   * What a category does to an expense, in one line.
   *
   * A category with no rule of its own is not an equal split: it hands the
   * expense to the group's rule, which may be anything. Saying "equal shares"
   * there was a guess, and a wrong one the moment the group rule was not that.
   */
  describe(e) {
    return e.split_rule === null ? this.localize("rule_from_group") : er(
      e.split_rule,
      this.localize,
      this.shown.currency,
      this.language
    );
  }
  /**
   * The categories, and the group they hang off.
   *
   * The group comes back too because the default category is stored on it, and
   * saving a category is what moves it. A copy that missed the move would tag
   * the wrong row here, and tell the rule dialog that a new expense still opens
   * on no category when another one has taken that over.
   */
  async load() {
    this.error = void 0;
    try {
      const [e, t] = await Promise.all([
        this.api.getGroup(this.group.id),
        this.api.listCategories(this.group.id)
      ]);
      this.current = e, this.categories = ba(t, this.language);
    } catch (e) {
      this.error = C(e, this.localize);
    } finally {
      this.loading = !1;
    }
  }
};
N.styles = [
  j,
  x`
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 0;
        width: 100%;
        background: none;
        border: none;
        cursor: pointer;
        color: inherit;
        text-align: left;
        font-family: inherit;
      }

      .row + .row {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .row .info {
        flex: 1;
        min-width: 0;
      }

      .row .name {
        font-size: 14px;
        font-weight: 500;
      }

      /*
       * A row you may read but not rewrite.
       *
       * Never greyed out: the rule is true and worth reading, it is simply not
       * yours to change. Only the pointer goes, so nothing invites a press that
       * would do nothing.
       */
      .row-fixed {
        cursor: default;
      }

      .chevron {
        color: var(--secondary-text-color);
      }
    `
];
Z([
  l({ attribute: !1 })
], N.prototype, "api", 2);
Z([
  l({ attribute: !1 })
], N.prototype, "localize", 2);
Z([
  l({ attribute: !1 })
], N.prototype, "group", 2);
Z([
  l({ type: Boolean })
], N.prototype, "mayManageGroup", 2);
Z([
  l({ attribute: !1 })
], N.prototype, "members", 2);
Z([
  l({ type: String })
], N.prototype, "language", 2);
Z([
  u()
], N.prototype, "categories", 2);
Z([
  u()
], N.prototype, "current", 2);
Z([
  u()
], N.prototype, "editing", 2);
Z([
  u()
], N.prototype, "creating", 2);
Z([
  u()
], N.prototype, "editingGroupRule", 2);
Z([
  u()
], N.prototype, "loading", 2);
Z([
  u()
], N.prototype, "error", 2);
Z([
  u()
], N.prototype, "dirty", 2);
N = Z([
  $("se-categories-dialog")
], N);
const zs = 2;
function Ee(e) {
  return e.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/\s+/g, " ").trim();
}
function As(e, t, r = 3) {
  const a = Ee(t);
  if (a.length < zs)
    return [];
  const i = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (s.amount < 0)
      continue;
    const n = Ee(s.title), d = i.get(n) ?? { spellings: /* @__PURE__ */ new Map(), count: 0, latest: s }, p = s.title.trim().replace(/\s+/g, " ");
    d.spellings.set(p, (d.spellings.get(p) ?? 0) + 1), d.count += 1, s.expense_date > d.latest.expense_date && (d.latest = s), i.set(n, d);
  }
  return i.has(a) ? [] : [...i.entries()].filter(([s]) => s.includes(a)).sort(
    ([s, n], [d, p]) => Number(d.startsWith(a)) - Number(s.startsWith(a)) || p.count - n.count || p.latest.expense_date.localeCompare(n.latest.expense_date)
  ).slice(0, r).map(([, s]) => ({
    title: [...s.spellings.entries()].sort((n, d) => d[1] - n[1])[0][0],
    count: s.count,
    categoryId: s.latest.category_id ?? null
  }));
}
function Ss(e, t) {
  const r = [...e].map((s) => Ee(s) || s).join(""), a = Ee(t), i = r.toLowerCase().indexOf(a);
  return i < 0 || r.length !== e.length ? [e, "", ""] : [e.slice(0, i), e.slice(i, i + a.length), e.slice(i + a.length)];
}
var Es = Object.defineProperty, Cs = Object.getOwnPropertyDescriptor, ye = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Cs(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Es(t, r, i), i;
};
let se = class extends w {
  constructor() {
    super(...arguments), this.label = "", this.value = "", this.placeholder = "", this.required = !1, this.expenses = [], this.categories = [], this.offering = !0, this.naming = !1, this.typed = (e) => {
      e.stopPropagation(), this.value = e.detail.value, this.naming = !0, this.announce();
    }, this.takeFirstName = (e) => {
      const t = this.names()[0];
      e.key === "Enter" && t && (e.preventDefault(), this.takeName(t));
    };
  }
  /** Put the caret in the title. */
  async focus() {
    await this.updateComplete, await this.field?.updateComplete, this.field?.shadowRoot?.querySelector("input")?.focus();
  }
  render() {
    return o`
      <div
        @focusin=${() => this.naming = !0}
        @focusout=${() => this.naming = !1}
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
  names() {
    return !this.naming || !this.offering ? [] : As(this.expenses, this.value);
  }
  renderNames() {
    const e = this.names();
    if (e.length === 0)
      return c;
    const t = this.localize;
    return o`
      <div class="names" @pointerdown=${(r) => r.preventDefault()}>
        ${e.map((r) => {
      const [a, i, s] = Ss(r.title, this.value), n = this.categories.find((p) => p.id === r.categoryId), d = r.count === 1 ? t("used_once") : t("used_times").replace("{n}", String(r.count));
      return o`
            <button type="button" class="name" @click=${() => this.takeName(r)}>
              ${a}<b>${i}</b>${s}
              <span class="muted">${n ? `${n.name} · ${d}` : d}</span>
            </button>
          `;
    })}
      </div>
    `;
  }
  takeName(e) {
    this.value = e.title, this.naming = !1, this.announce(), this.dispatchEvent(
      new CustomEvent("name-picked", { detail: { suggestion: e }, bubbles: !0, composed: !0 })
    );
  }
  announce() {
    this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: this.value },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
se.styles = [
  j,
  x`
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
    `
];
ye([
  l({ attribute: !1 })
], se.prototype, "localize", 2);
ye([
  l({ type: String })
], se.prototype, "label", 2);
ye([
  l({ type: String })
], se.prototype, "value", 2);
ye([
  l({ type: String })
], se.prototype, "placeholder", 2);
ye([
  l({ type: Boolean })
], se.prototype, "required", 2);
ye([
  l({ attribute: !1 })
], se.prototype, "expenses", 2);
ye([
  l({ attribute: !1 })
], se.prototype, "categories", 2);
ye([
  l({ type: Boolean })
], se.prototype, "offering", 2);
ye([
  u()
], se.prototype, "naming", 2);
ye([
  cr("se-field")
], se.prototype, "field", 2);
se = ye([
  $("se-title-field")
], se);
const Qr = 5, Sa = 3, js = 0.75;
function Ds(e, t) {
  return `${e}|${t}`;
}
function Ts(e) {
  return e.amounts.length + e.names.length + e.duplicates.length + e.categories.length;
}
function Os(e, t) {
  const r = e.filter((i) => i.amount > 0), a = (i) => i.filter((s) => !t.has(Ds(s.kind, s.key)));
  return {
    amounts: a(Is(r)),
    names: a(qs(r)),
    duplicates: a(Gs(r)),
    categories: a(Bs(r))
  };
}
function Bt(e, t) {
  return t.expense_date.localeCompare(e.expense_date) || t.created_at.localeCompare(e.created_at);
}
function Ea(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) {
    const a = Ee(r.title);
    t.set(a, [...t.get(a) ?? [], r]);
  }
  return t;
}
function Ps(e) {
  const t = [...e].sort((a, i) => a - i), r = Math.floor(t.length / 2);
  return t.length % 2 ? t[r] : Math.round((t[r - 1] + t[r]) / 2);
}
function Rs(e) {
  const t = [...e].sort((a, i) => a - i), r = t.length - 1;
  return [t[Math.floor(r / 4)], t[Math.ceil(r * 3 / 4)]];
}
function Is(e) {
  const t = [];
  for (const r of Ea(e).values())
    for (const a of r) {
      const i = r.filter((m) => m.id !== a.id && m.currency === a.currency).map((m) => m.amount);
      if (i.length < Sa)
        continue;
      const s = Ps(i), n = a.amount / s;
      if (n < Qr && n > 1 / Qr)
        continue;
      const d = [a.amount / 10, a.amount / 100, a.amount * 10, a.amount * 100].filter((m) => Number.isInteger(m) && m >= s * 0.8 && m <= s * 1.25).sort((m, g) => Math.abs(m - s) - Math.abs(g - s))[0] ?? null, [p, h] = Rs(i);
      t.push({
        kind: "amount",
        key: `${a.id}:${a.amount}`,
        expense: a,
        usual: s,
        low: p,
        high: h,
        times: i.length,
        fix: d
      });
    }
  return t.sort((r, a) => Bt(r.expense, a.expense));
}
function Ms(e, t, r) {
  if (Math.abs(e.length - t.length) > r)
    return r + 1;
  let a = Array.from({ length: t.length + 1 }, (i, s) => s);
  for (let i = 1; i <= e.length; i++) {
    const s = [i];
    for (let n = 1; n <= t.length; n++)
      s[n] = Math.min(
        a[n] + 1,
        s[n - 1] + 1,
        a[n - 1] + (e[i - 1] === t[n - 1] ? 0 : 1)
      );
    a = s;
  }
  return a[t.length];
}
function Ns(e, t) {
  if (e.replace(/ /g, "") === t.replace(/ /g, ""))
    return !0;
  const [r, a] = e.length <= t.length ? [e, t] : [t, e];
  if (r.length >= 3 && (a.startsWith(`${r} `) || a.endsWith(` ${r}`)))
    return !0;
  const i = e.split(" "), s = t.split(" ");
  if (i.length !== s.length)
    return !1;
  const n = i.map((g, z) => [g, s[z]]).filter(([g, z]) => g !== z);
  if (n.length !== 1)
    return !1;
  const [[d, p]] = n, h = Math.min(d.length, p.length), m = h >= 8 ? 2 : h >= 5 ? 1 : 0;
  return m > 0 && Ms(d, p, m) <= m;
}
function qs(e) {
  const t = /* @__PURE__ */ new Map();
  for (const d of [...e].sort(Bt)) {
    const p = d.title.trim().replace(/\s+/g, " "), h = t.get(p) ?? { title: p, ids: [] };
    h.ids.push(d.id), t.set(p, h);
  }
  const r = [...t.values()], a = r.map((d) => Ee(d.title)), i = r.map((d, p) => p), s = (d) => i[d] === d ? d : i[d] = s(i[d]);
  for (let d = 0; d < r.length; d++)
    for (let p = d + 1; p < r.length; p++)
      (a[d] === a[p] || Ns(a[d], a[p])) && (i[s(d)] = s(p));
  const n = /* @__PURE__ */ new Map();
  return r.forEach((d, p) => {
    n.set(s(p), [...n.get(s(p)) ?? [], d]);
  }), [...n.values()].filter((d) => d.length > 1).map((d) => {
    const p = [...d].sort((h, m) => m.ids.length - h.ids.length);
    return {
      kind: "names",
      key: p.map((h) => h.title).sort().join(`
`),
      spellings: p
    };
  }).sort((d, p) => Yr(p) - Yr(d));
}
function Us(e, t) {
  const r = Ee(e).split(" ").filter(Boolean), a = t.trim().split(/\s+/), i = a.map(Ee);
  if (r.length === 0 || r.length >= a.length)
    return "";
  const s = (p) => r.every((h, m) => i[p + m] === h);
  let n = [];
  s(0) ? n = a.slice(r.length) : s(a.length - r.length) && (n = a.slice(0, a.length - r.length));
  const d = n.join(" ");
  return d.charAt(0).toLocaleUpperCase() + d.slice(1);
}
function Yr(e) {
  return e.spellings.reduce((t, r) => t + r.ids.length, 0);
}
function Gs(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) {
    const i = [
      Ee(a.title),
      a.amount,
      a.currency,
      _t(a.expense_date),
      a.paid_by_member_id
    ].join("|");
    t.set(i, [...t.get(i) ?? [], a]);
  }
  const r = [];
  for (const a of t.values()) {
    const i = [...a].sort((s, n) => s.created_at.localeCompare(n.created_at));
    for (let s = 1; s < i.length; s++)
      r.push({
        kind: "duplicate",
        key: [i[s - 1].id, i[s].id].sort().join(":"),
        first: i[s - 1],
        second: i[s]
      });
  }
  return r.sort((a, i) => Bt(a.second, i.second));
}
function Bs(e) {
  const t = [];
  for (const r of Ea(e).values()) {
    const a = /* @__PURE__ */ new Map();
    for (const n of r)
      n.category_id && a.set(n.category_id, (a.get(n.category_id) ?? 0) + 1);
    const [i, s] = [...a.entries()].sort((n, d) => d[1] - n[1])[0] ?? ["", 0];
    if (!(s < Sa || s / r.length < js))
      for (const n of r)
        n.category_id !== i && t.push({
          kind: "category",
          key: `${n.id}:${n.category_id ?? ""}`,
          expense: n,
          usual: i,
          times: s
        });
  }
  return t.sort((r, a) => Bt(r.expense, a.expense));
}
var Ws = Object.defineProperty, Ls = Object.getOwnPropertyDescriptor, ne = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Ls(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Ws(t, r, i), i;
};
let V = class extends w {
  constructor() {
    super(...arguments), this.categories = [], this.expenses = [], this.members = [], this.editable = [], this.language = "en", this.drafts = /* @__PURE__ */ new Map(), this.close = () => {
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    };
  }
  render() {
    const e = this.localize, { amounts: t, names: r, duplicates: a, categories: i } = this.checks, s = t.length + r.length + a.length + i.length === 0;
    return o`
      <se-dialog
        open
        heading=${e("check_expenses")}
        .localize=${this.localize}
        @dialog-closed=${this.close}
      >
        ${this.error ? o`<div class="error">${this.error}</div>` : c}
        ${s ? o`<div class="empty">${e("check_nothing")}</div>` : o`
              ${this.renderKind("check_names", r, (n) => this.renderNames(n))}
              ${this.renderKind(
      "check_duplicates",
      a,
      (n) => this.renderDuplicate(n)
    )}
              ${this.renderKind("check_amounts", t, (n) => this.renderAmount(n))}
              ${this.renderKind(
      "check_categories",
      i,
      (n) => this.renderCategory(n)
    )}
              <div class="muted hint">${e("check_hint")}</div>
            `}

        <se-button slot="actions" variant="text" @click=${this.close}>
          ${e("close")}
        </se-button>
      </se-dialog>
    `;
  }
  renderKind(e, t, r) {
    return t.length === 0 ? c : o`
      <div class="kind">${this.localize(e)} · ${t.length}</div>
      ${t.map(r)}
    `;
  }
  renderAmount(e) {
    const { expense: t } = e, r = this.localize, a = this.fill(e.fix === null ? "check_usual" : "check_usual_slip", {
      range: `<b>${hi(e.low, e.high, t.currency, this.language)}</b>`,
      n: String(e.times)
    });
    return o`
      <div class="question tiled">
        ${this.tiles([t])}
        <div class="body">
          <div class="fact">${this.rich(a)}</div>
          <div class="answers">
            ${this.right(e)}
            ${this.mine(t) ? e.fix !== null && t.split_rule ? o`<se-button
                    ?disabled=${this.busy !== void 0}
                    @click=${() => this.answer(
      e,
      () => this.api.correctExpenses(this.group.id, [t.id], {
        amount: e.fix
      })
    )}
                  >
                    ${r("check_set_amount").replace(
      "{amount}",
      this.money(e.fix, t.currency)
    )}
                  </se-button>` : o`<se-button @click=${() => this.open(t)}>
                    ${r("check_fix")}
                  </se-button>` : c}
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
  renderNames(e) {
    const t = this.localize, r = e.spellings[0].title, a = this.changed(e), i = a.flatMap(({ spelling: p }) => p.ids), s = e.spellings.reduce((p, h) => p + h.ids.length, 0), n = i.every((p) => this.editable.includes(p)), d = i.length > 0 && a.every(({ draft: p }) => Ve(p.title) !== "");
    return o`
      <div class="question">
        <div class="line">
          <span class="name">${r}</span>
          <span class="fact">${t("check_names_count").replace("{n}", String(s))}</span>
        </div>
        <div class="fact">
          ${t("check_names_hint").replace("{n}", String(e.spellings.length))}
        </div>
        ${e.spellings.map((p) => {
      const h = this.draft(e, p);
      return o`
            <div class="spelled">
              <div class="line">
                <span class="fact">
                  ${this.rich(
        this.fill("check_written", { title: `<b>${this.escape(p.title)}</b>` })
      )}
                </span>
                <span class="fact">
                  ${p.ids.length === 1 ? t("check_names_count_one") : t("check_names_count").replace("{n}", String(p.ids.length))}
                </span>
              </div>
              <se-title-field
                .localize=${this.localize}
                .label=${t("expense_title")}
                .value=${h.title}
                required
                .expenses=${this.expenses}
                .categories=${this.categories}
                @value-changed=${(m) => this.redraft(e, p, { title: m.detail.value })}
              ></se-title-field>
              <se-field
                .label=${t("description")}
                .value=${h.description}
                placeholder=${t("description_placeholder")}
                @value-changed=${(m) => this.redraft(e, p, { description: m.detail.value })}
              ></se-field>
            </div>
          `;
    })}
        <div class="answers">
          ${this.right(e, "check_leave")}
          ${n ? o`<se-button
                ?disabled=${this.busy !== void 0 || !d}
                @click=${() => this.correctNames(e)}
              >
                ${i.length === 1 || i.length === 0 ? t("check_correct_one") : t("check_correct").replace("{n}", String(i.length))}
              </se-button>` : c}
        </div>
      </div>
    `;
  }
  /**
   * What a spelling is to become: what somebody typed, or else the commonest
   * spelling with what this one said beyond it as its description.
   */
  draft(e, t) {
    const r = e.spellings[0].title;
    return this.drafts.get(Xr(e, t)) ?? {
      title: r,
      description: Us(r, t.title)
    };
  }
  redraft(e, t, r) {
    const a = Xr(e, t);
    this.drafts = new Map(this.drafts).set(a, { ...this.draft(e, t), ...r });
  }
  /** The spellings whose title or description is to change. */
  changed(e) {
    return e.spellings.map((t) => ({ spelling: t, draft: this.draft(e, t) })).filter(
      ({ spelling: t, draft: r }) => Ve(r.title) !== t.title || Ve(r.description) !== ""
    );
  }
  /**
   * Write the rows changed, then take the names left as answered: whoever
   * left a spelling as it was meant it, and asking again at once would nag.
   */
  correctNames(e) {
    const t = this.changed(e);
    this.answer(e, async () => {
      await this.api.renameExpenses(
        this.group.id,
        t.map(({ spelling: a, draft: i }) => ({
          expense_ids: a.ids,
          title: Ve(i.title),
          description: Ve(i.description) || null
        }))
      );
      const r = new Set(
        e.spellings.map((a) => {
          const i = t.find((s) => s.spelling === a)?.draft;
          return i ? Ve(i.title) : a.title;
        })
      );
      r.size > 1 && await this.api.dismissCheck(this.group.id, "names", [...r].sort().join(`
`));
    });
  }
  renderDuplicate(e) {
    const { first: t, second: r } = e, a = this.localize;
    return o`
      <div class="question tiled">
        ${this.tiles([t, r])}
        <div class="body">
          <div class="fact">
            ${this.rich(
      this.fill("check_twice", {
        date: `<b>${this.day(r)}</b>`,
        name: this.escape(this.payerName(r))
      })
    )}
          </div>
          <div class="answers">
            ${this.right(e, "check_two_purchases")}
            ${this.mine(r) ? o`<se-button
                  ?disabled=${this.busy !== void 0}
                  @click=${() => this.answer(e, () => this.api.deleteExpense(r.id))}
                >
                  ${a("check_delete_one")}
                </se-button>` : c}
          </div>
        </div>
      </div>
    `;
  }
  renderCategory(e) {
    const { expense: t } = e, r = this.localize, a = this.categoryName(e.usual), i = t.category_id ? this.categoryName(t.category_id) : null;
    return o`
      <div class="question tiled">
        ${this.tiles([t])}
        <div class="body">
          <div class="fact">
            ${this.rich(
      this.fill(i === null ? "check_category_none" : "check_category_usual", {
        date: this.escape(this.day(t)),
        category: `<b>${this.escape(i ?? "")}</b>`,
        usual: `<b>${this.escape(a)}</b>`,
        n: String(e.times)
      })
    )}
          </div>
          <div class="answers">
            ${this.right(e)}
            ${this.mine(t) ? o`<se-button
                  ?disabled=${this.busy !== void 0}
                  @click=${() => this.answer(
      e,
      () => this.api.correctExpenses(this.group.id, [t.id], {
        category_id: e.usual
      })
    )}
                >
                  ${r("check_set_category").replace("{category}", a)}
                </se-button>` : c}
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
  tiles(e) {
    const t = {
      members: this.members,
      categories: this.categories,
      language: this.language,
      localize: this.localize,
      currency: this.group.currency
    };
    return o`<div class="tiles">
      ${e.map(
      (r) => pr(r, t, this.mine(r), () => this.open(r))
    )}
    </div>`;
  }
  /** "This is right": kept by the backend, so the question is not asked again. */
  right(e, t = "check_right") {
    return o`<se-button
      variant="text"
      ?disabled=${this.busy !== void 0}
      @click=${() => this.answer(e, () => this.api.dismissCheck(this.group.id, e.kind, e.key))}
    >
      ${this.localize(t)}
    </se-button>`;
  }
  /**
   * Answer one question, then have the page read the group again: an answer
   * moves expenses, and every other question is worked out from them.
   */
  async answer(e, t) {
    this.busy = e.key, this.error = void 0;
    try {
      await t();
    } catch (r) {
      this.error = C(r, this.localize);
    } finally {
      this.busy = void 0;
    }
    this.dispatchEvent(new CustomEvent("checks-changed", { bubbles: !0, composed: !0 }));
  }
  open(e) {
    this.dispatchEvent(
      new CustomEvent("expense-picked", {
        detail: { expenseId: e.id },
        bubbles: !0,
        composed: !0
      })
    );
  }
  mine(e) {
    return this.editable.includes(e.id);
  }
  day(e) {
    return ke(e.expense_date, this.language, "UTC");
  }
  payerName(e) {
    return this.members.find((t) => t.id === e.paid_by_member_id)?.name ?? "?";
  }
  categoryName(e) {
    return this.categories.find((t) => t.id === e)?.name ?? "?";
  }
  money(e, t) {
    return k(e, t, this.language);
  }
  fill(e, t) {
    return Object.entries(t).reduce(
      (r, [a, i]) => r.replace(`{${a}}`, i),
      this.localize(e)
    );
  }
  /** A sentence with its figures in bold: the only markup it carries is ours. */
  rich(e) {
    return e.split(/<b>|<\/b>/).map((r, a) => a % 2 ? o`<b>${r}</b>` : r);
  }
  /** Names are the household's own: kept from reading as our markup. */
  escape(e) {
    return e.replace(/</g, "‹").replace(/>/g, "›");
  }
};
V.styles = [
  j,
  hr,
  x`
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
    `
];
ne([
  l({ attribute: !1 })
], V.prototype, "api", 2);
ne([
  l({ attribute: !1 })
], V.prototype, "localize", 2);
ne([
  l({ attribute: !1 })
], V.prototype, "group", 2);
ne([
  l({ attribute: !1 })
], V.prototype, "checks", 2);
ne([
  l({ attribute: !1 })
], V.prototype, "categories", 2);
ne([
  l({ attribute: !1 })
], V.prototype, "expenses", 2);
ne([
  l({ attribute: !1 })
], V.prototype, "members", 2);
ne([
  l({ attribute: !1 })
], V.prototype, "editable", 2);
ne([
  l({ type: String })
], V.prototype, "language", 2);
ne([
  u()
], V.prototype, "drafts", 2);
ne([
  u()
], V.prototype, "busy", 2);
ne([
  u()
], V.prototype, "error", 2);
V = ne([
  $("se-check-dialog")
], V);
function Xr(e, t) {
  return `${e.key}\0${t.title}`;
}
function Ve(e) {
  return e.trim().replace(/\s+/g, " ");
}
var Hs = Object.defineProperty, Ks = Object.getOwnPropertyDescriptor, J = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Ks(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Hs(t, r, i), i;
};
let q = class extends w {
  constructor() {
    super(...arguments), this.groupCurrency = "EUR", this.currency = "EUR", this.on = "", this.amount = null, this.language = "en", this.initialRate = null, this.frozen = null, this.hydrated = !1, this.typed = "", this.busy = !1;
  }
  connectedCallback() {
    if (super.connectedCallback(), this.initialRate !== null && this.currency !== this.groupCurrency) {
      this.frozen = this.initialRate, this.hydrated = !0;
      return;
    }
    this.load();
  }
  updated(e) {
    if (this.hydrated) {
      this.hydrated = !1, this.emit();
      return;
    }
    e.has("currency") && (this.typed = "", this.fetched = void 0, this.frozen = null, this.error = void 0), (e.has("currency") || e.has("on")) && this.load(), e.has("amount") && this.emit();
  }
  render() {
    return this.currency === this.groupCurrency ? c : this.renderRate();
  }
  renderRate() {
    const e = this.localize, t = this.rate();
    return o`
      <div>
        <div class="row">
          <label class="muted">${e("rate_heading")}</label>
          ${this.busy ? c : o`<button class="link" @click=${() => this.load(!0)}>
                ${e("rate_retry")}
              </button>`}
        </div>

        ${this.busy ? o`<div class="muted">${e("loading")}</div>` : c}
        ${this.error ? o`<div class="warning">${this.error}</div>` : c}

        <div class="rate">
          <div class="says">${this.renderSays(t)}</div>
          <se-field
            .label=${e("rate_label")}
            .value=${this.typed || (t === null ? "" : Nr(t))}
            decimal
            placeholder=${xt(0.87681, 5, this.language)}
            @value-changed=${(r) => this.type(r.detail.value)}
          ></se-field>
        </div>
      </div>
    `;
  }
  /** What the rate is, where it comes from, and what the amount comes to. */
  renderSays(e) {
    const t = this.localize;
    if (e === null)
      return o`<span class="muted">${t("rate_needed")}</span>`;
    const r = this.amount === null ? null : ki(this.amount, e);
    return o`
      ${this.fetched?.stale && !this.typed ? o`<div class="stale">
            ${t("rate_stale")}
            ${ke(this.fetched.as_of, this.language, "UTC")}
          </div>` : c}
      <div>
        1 ${this.currency} = ${Nr(e)} ${this.groupCurrency}
        ${r === null ? c : o`<br />${t("converts_to")}
              <strong>
                ${k(r, this.groupCurrency, this.language)}
              </strong>`}
      </div>
    `;
  }
  /**
   * The rate in force: what was typed, else what was fetched.
   *
   * Typing always wins, and it is why the field is there at all — the service
   * being down must never be the end of it.
   */
  rate() {
    return this.typed.trim() ? zi(this.typed) : this.currency === this.groupCurrency ? 1e6 : this.frozen !== null ? this.frozen : this.fetched?.rate ?? null;
  }
  type(e) {
    this.typed = e, this.emit();
  }
  async load(e = !1) {
    if (this.currency === this.groupCurrency || !this.on) {
      this.error = void 0, this.emit();
      return;
    }
    e && (this.typed = ""), this.frozen = null;
    const t = this.currency, r = this.on;
    this.busy = !0, this.error = void 0;
    let a, i;
    try {
      a = await this.api.getExchangeRate(
        this.groupId,
        t,
        this.groupCurrency,
        r
      );
    } catch (s) {
      i = C(s, this.localize);
    }
    t !== this.currency || r !== this.on || (this.fetched = a, this.error = i, this.busy = !1, this.emit());
  }
  /**
   * Say where things stand.
   *
   * A null rate means the expense cannot be saved: the dialog disables its
   * button on it rather than sending something that would be refused.
   */
  emit() {
    this.dispatchEvent(
      new CustomEvent("rate-changed", {
        detail: { currency: this.currency, rate: this.rate() },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
q.styles = [
  j,
  x`
      /*
       * No box of our own. Nearly every expense is in the group's own currency
       * and this field shows nothing at all — but an empty flex item still
       * counts for its parent's gap, so it opened a second gap above whatever
       * came next, and the description below sat too far down. display: contents
       * lets the rate block, when there is one, stand as the column's own child,
       * and lets nothing take up no room.
       */
      :host {
        display: contents;
      }

      /* The heading, and the retry pushed out to the far end. */
      .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .rate {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 130px;
        gap: 12px;
        align-items: end;
        margin-top: 6px;
      }

      .says {
        font-size: 13px;
        padding-top: 6px;
      }

      .says strong {
        font-variant-numeric: tabular-nums;
      }

      .stale {
        color: var(--warning-color, #ffa600);
      }

    `
];
J([
  l({ attribute: !1 })
], q.prototype, "api", 2);
J([
  l({ attribute: !1 })
], q.prototype, "localize", 2);
J([
  l({ type: String })
], q.prototype, "groupId", 2);
J([
  l({ type: String })
], q.prototype, "groupCurrency", 2);
J([
  l({ type: String })
], q.prototype, "currency", 2);
J([
  l({ type: String })
], q.prototype, "on", 2);
J([
  l({ type: Number })
], q.prototype, "amount", 2);
J([
  l({ type: String })
], q.prototype, "language", 2);
J([
  l({ type: Number })
], q.prototype, "initialRate", 2);
J([
  u()
], q.prototype, "fetched", 2);
J([
  u()
], q.prototype, "frozen", 2);
J([
  u()
], q.prototype, "typed", 2);
J([
  u()
], q.prototype, "busy", 2);
J([
  u()
], q.prototype, "error", 2);
q = J([
  $("se-currency-field")
], q);
function Mt(e, t) {
  const r = t.members.find(
    (s) => s.id === e.paid_by_member_id
  ), a = t.categories.find((s) => s.id === e.category_id), i = e.amount < 0;
  return o`
    <span class="face">
      ${F(
    r,
    r?.name ?? "?",
    e.paid_by_member_id,
    "",
    `${t.localize(i ? "refunded_to" : "paid_by")} ${r?.name ?? "?"}`
  )}
      ${a ? o`<se-icon
            class="pip"
            aria-hidden="true"
            .icon=${a.icon}
            .fallback=${a.name.charAt(0).toUpperCase()}
            .color=${$t(a, t.categories)}
            .size=${14}
            .glyph=${0.82}
          ></se-icon>` : c}
    </span>
    <!--
      The shop, then what was written about it, then the day — the group page's
      own order, and kept deliberately. A row that reordered the same facts
      would make somebody read it twice: once to find it, once to be sure it is
      the one they just scrolled past.

      The description is here because the group page shows it too, and because
      two visits to the same shop in one week are told apart by nothing else.
    -->
    <span class="info">
      <span class="what">${e.title}</span>
      ${e.description ? o`<span class="note">${e.description}</span>` : c}
      <span class="when">${ke(e.expense_date, t.language, "UTC")}</span>
    </span>
    <!--
      The size, and the group page's green on the money that came back. Still
      no minus, for the reason the group page has none either: the sign says
      what the colour has already said, in the one place a figure is read for
      how big it is. Nothing on a purchase, because a purchase is what a list
      of expenses is made of — red on every row of one would be a decoration
      rather than a fact, and the green would stop standing out of it.
    -->
    <span class=${`figure ${i ? "positive" : ""}`}>
      ${k(Math.abs(e.amount), e.currency, t.language)}
    </span>
  `;
}
const _r = x`
  .expense-row {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    text-align: left;
  }

  /* The pair the group page draws: a face, with what it was on its corner. */
  .expense-row .face {
    position: relative;
    flex: 0 0 auto;
    line-height: 0;
  }

  .expense-row .avatar {
    width: 28px;
    height: 28px;
    font-size: 11px;
  }

  .expense-row .pip {
    position: absolute;
    right: -4px;
    bottom: -4px;
    border-radius: 50%;
    border: 2px solid var(--card-background-color, #fff);
  }

  /* A line each — the shop, what was written, the day — so none fights another for room. */
  .expense-row .info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  /* What it was, carrying the line, exactly as on the group page. */
  .expense-row .what {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .expense-row .when {
    font-size: 12px;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /*
   * What somebody wrote about it, in the group page's own note: on its own line
   * under the shop, smaller and quieter, so the two are told apart without
   * either being decorated. One line here, where the row is a compact one.
   */
  .expense-row .note {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .expense-row .figure {
    flex: 0 0 auto;
    font-variant-numeric: tabular-nums;
  }
`;
var Fs = Object.defineProperty, Vs = Object.getOwnPropertyDescriptor, xe = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Vs(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Fs(t, r, i), i;
};
let ce = class extends w {
  constructor() {
    super(...arguments), this.label = "", this.value = "", this.expenses = [], this.members = [], this.categories = [], this.language = "en", this.placeholder = "", this.open = !1;
  }
  render() {
    const e = this.expenses.find((r) => r.id === this.value), t = e === void 0 && this.value !== "";
    return o`
      ${this.label ? o`<label>${this.label}</label>` : c}

      <button
        class="field expense-row"
        aria-haspopup="listbox"
        aria-expanded=${this.open ? "true" : "false"}
        @click=${() => this.open = !this.open}
      >
        ${e ? Mt(e, this) : o`<span class=${t ? "gone" : "none"}>
              ${t ? this.localize("refund_of_missing") : this.placeholder}
            </span>`}
      </button>

      ${this.open ? o`
            <div class="list" role="listbox">
              <button class="row none" role="option" @click=${() => this.choose("")}>
                ${this.placeholder}
              </button>
              ${this.expenses.map(
      (r) => o`
                  <button
                    class=${`row expense-row ${r.id === this.value ? "chosen" : ""}`}
                    role="option"
                    aria-selected=${r.id === this.value ? "true" : "false"}
                    style=${`border-left-color:${this.colourOf(r)}`}
                    @click=${() => this.choose(r.id)}
                  >
                    ${Mt(r, this)}
                  </button>
                `
    )}
            </div>
          ` : c}

      <!--
        The way to cut a link nothing else can reach. Opening the list and
        picking "no expense in particular" does the same thing, but a reader
        told the purchase is not there has no reason to go looking through a
        list of purchases for the way to say so. The value is left alone until
        they press it: a deleted purchase that gets restored is meant to find
        its refund still naming it.
      -->
      ${t ? o`
            <button class="link cut" @click=${() => this.choose("")}>
              ${this.localize("refund_of_unlink")}
            </button>
          ` : c}
    `;
  }
  colourOf(e) {
    return this.members.find(
      (r) => r.id === e.paid_by_member_id
    )?.color ?? ze(e.paid_by_member_id);
  }
  choose(e) {
    this.open = !1, e !== this.value && (this.value = e, this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: e },
        bubbles: !0,
        composed: !0
      })
    ));
  }
};
ce.styles = [
  j,
  _r,
  x`
      :host {
        display: block;
        position: relative;
      }

      label {
        display: block;
        font-size: 13px;
        color: var(--secondary-text-color);
        margin-bottom: 6px;
      }

      .field {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        box-sizing: border-box;
        background: var(--input-fill-color, var(--secondary-background-color, #f1f1f1));
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        padding: 6px 10px;
        color: inherit;
        font-family: inherit;
        font-size: 16px;
        text-align: left;
        cursor: pointer;
      }

      .field:focus-visible {
        outline: none;
        border-color: var(--primary-color, #03a9f4);
      }

      /*
       * Over the dialog's own content, and scrollable: a household has hundreds
       * of expenses and the newest is the one being refunded, so the list opens
       * on them and never grows past a phone's screen.
       */
      .list {
        position: absolute;
        z-index: 5;
        left: 0;
        right: 0;
        max-height: 264px;
        overflow-y: auto;
        margin-top: 4px;
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.24);
      }

      /* The frame around the row: a button with the payer's colour down it. */
      .row {
        width: 100%;
        box-sizing: border-box;
        background: none;
        border: none;
        border-left: 3px solid transparent;
        color: inherit;
        font-family: inherit;
        padding: 8px 10px;
        cursor: pointer;
      }

      .row + .row {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .row:hover,
      .row.chosen {
        background: var(--secondary-background-color, #f1f1f1);
      }

      .none {
        color: var(--secondary-text-color);
      }

      /*
       * A link that is held over a purchase the list does not offer. Never the
       * placeholder's grey: grey says there is nothing here, and there is
       * something here — the id is still the value, and still goes out on the
       * next save. The colour a warning is written in, for the same reason.
       */
      .gone {
        color: var(--error-color, #db4437);
      }

      /* Under the field, where the way through to the purchase also sits. */
      .cut {
        margin-top: 6px;
      }
    `
];
xe([
  l({ attribute: !1 })
], ce.prototype, "localize", 2);
xe([
  l({ type: String })
], ce.prototype, "label", 2);
xe([
  l({ type: String })
], ce.prototype, "value", 2);
xe([
  l({ attribute: !1 })
], ce.prototype, "expenses", 2);
xe([
  l({ attribute: !1 })
], ce.prototype, "members", 2);
xe([
  l({ attribute: !1 })
], ce.prototype, "categories", 2);
xe([
  l({ type: String })
], ce.prototype, "language", 2);
xe([
  l({ type: String })
], ce.prototype, "placeholder", 2);
xe([
  u()
], ce.prototype, "open", 2);
ce = xe([
  $("se-expense-picker")
], ce);
function Zs(e, t, r, a) {
  const [i, s, n] = e.split("-").map(Number);
  if (r === "month") {
    const p = s - 1 + a * t, h = i + Math.floor(p / 12), m = p % 12 + 1, g = new Date(Date.UTC(h, m, 0)).getUTCDate();
    return ea(new Date(Date.UTC(h, m - 1, Math.min(n, g))));
  }
  const d = r === "week" ? 7 * t : t;
  return ea(new Date(Date.UTC(i, s - 1, n + a * d)));
}
function ea(e) {
  return e.toISOString().slice(0, 10);
}
function ut(e, t, r) {
  return e === 1 ? r(`every_${t}`) : r(`every_${t}s`).replace("{n}", String(e));
}
function Je(e, t, r = /* @__PURE__ */ new Date()) {
  const a = /* @__PURE__ */ new Date(`${e}T12:00:00Z`);
  return new Intl.DateTimeFormat(t, {
    weekday: "short",
    day: "numeric",
    month: "short",
    ...a.getUTCFullYear() === r.getFullYear() ? {} : { year: "numeric" },
    timeZone: "UTC"
  }).format(a);
}
function Ca(e, t, r, a) {
  return e.paid_by_member_id === r ? a("recurring_you_pay") : a("recurring_pays").replace("{name}", t);
}
function ja(e) {
  return e.latest_amount !== null && e.latest_amount !== e.amount;
}
function Js(e, t, r) {
  const a = {
    title: e.title,
    description: e.description,
    amount: e.amount,
    currency: e.currency,
    paid_by_member_id: e.paid_by_member_id,
    category_id: e.category_id,
    every: e.every,
    unit: e.unit,
    ends_on: e.ends_on,
    paused: e.paused,
    next_due: e.next_due ?? e.anchor
  }, i = Object.fromEntries(
    Object.entries(t).filter(
      ([s, n]) => n !== a[s]
    )
  );
  return r.own ? JSON.stringify(r.rule) !== JSON.stringify(e.split_rule) && (i.split_rule = r.rule) : e.split_rule !== null && (i.split_rule = null), i;
}
const Qs = {
  title: "expense_title",
  description: "description",
  amount: "amount",
  currency: "currency",
  paid_by_member_id: "paid_by",
  expense_date: "date",
  payment_date: "date",
  category_id: "category",
  from_member_id: "from_member",
  to_member_id: "to_member",
  shares: "split",
  kind: "kind_label",
  // The project, its categories and its people.
  name: "field_name",
  icon: "icon",
  color: "color",
  use_ha_avatar: "avatar",
  archived: "archived",
  exposed: "dashboard",
  default_category_id: "default_category",
  split_rule: "default_split",
  permissions: "permissions",
  role: "field_role",
  // A recurring expense's rhythm.
  every: "every",
  unit: "repeat",
  next_due: "next_due",
  ends_on: "until",
  paused: "status_paused"
};
function ta(e, t) {
  const r = Qs[e.field];
  return r ? {
    label: t.localize(r),
    before: ra(e.field, e.before, t, "before"),
    after: ra(e.field, e.after, t, "after")
  } : null;
}
function ra(e, t, r, a) {
  return t == null ? null : e === "amount" && typeof t == "number" ? k(t, r.amountCurrency[a], r.language) : e === "expense_date" || e === "payment_date" ? ke(String(t), r.language, "UTC") : e === "category_id" || e === "default_category_id" ? r.categories.find((i) => i.id === t)?.name ?? r.localize("no_category") : e === "paid_by_member_id" || e === "from_member_id" || e === "to_member_id" ? Da(String(t), r) : e === "shares" && Xs(t) ? Ys(t, r) : e === "kind" ? r.localize(
    t === "debt" ? "kind_debt" : "kind_reimbursement"
  ) : e === "unit" ? r.localize(
    t === "day" ? "unit_days" : t === "week" ? "unit_weeks" : "unit_months"
  ) : e === "next_due" || e === "ends_on" ? Je(String(t), r.language) : e === "paused" ? r.localize(t ? "yes" : "no") : e === "role" ? r.localize(t === "admin" ? "role_admin" : "role_member") : e === "archived" || e === "exposed" ? r.localize(t ? "yes" : "no") : e === "use_ha_avatar" ? r.localize(t ? "avatar_photo" : "avatar_initials") : e === "split_rule" ? er(
    t,
    r.localize,
    r.currency,
    r.language
  ) : e === "permissions" && Array.isArray(t) ? t.length === 0 ? r.localize("permissions_none") : t.map((i) => r.localize(`perm_${i}`)).join(" · ") : String(t);
}
function Ys(e, t) {
  const r = Object.entries(e).filter(([, a]) => a !== 0);
  return r.length === 0 ? "—" : r.map(
    ([a, i]) => `${Da(a, t)} ${k(i, t.currency, t.language)}`
  ).join(" · ");
}
function Da(e, t) {
  return t.members.find((r) => r.id === e)?.name ?? "?";
}
function Xs(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && Object.values(e).every((t) => typeof t == "number");
}
function en(e) {
  return {
    ...e,
    shares: Object.fromEntries(
      (e.shares ?? []).map((t) => [t.member_id, t.amount])
    )
  };
}
function tn(e) {
  return { ...e };
}
function rn(e, t, r) {
  const a = e.find(
    (n) => n.entity_id === t.entity_id && n.action === "deleted"
  ), i = r ?? (a ? st(a, {}, "before") : null);
  if (i === null || r === null && typeof i.amount != "number")
    return { before: null, after: null };
  const s = { id: t.entity_id, ...i };
  for (const n of e.slice(0, e.indexOf(t)))
    if (n.entity_id === t.entity_id && n.action === "updated")
      for (const d of n.changes)
        s[d.field] = d.before;
  switch (t.action) {
    case "updated":
      return { before: st(t, s, "before"), after: st(t, s, "after") };
    case "deleted":
      return { before: st(t, s, "before"), after: null };
    default:
      return { before: null, after: st(t, s, "after") };
  }
}
function st(e, t, r) {
  const a = { ...t };
  for (const i of e.changes)
    a[i.field] = i[r];
  return a;
}
function aa(e, t, r) {
  const a = Number(e.amount), i = String(e.currency ?? t?.currency ?? r), s = e.shares ?? {};
  return {
    id: String(e.id ?? t?.id ?? ""),
    group_id: t?.group_id ?? "",
    category_id: e.category_id ?? null,
    title: String(e.title ?? t?.title ?? ""),
    description: e.description ?? null,
    amount: a,
    currency: i,
    converted_amount: Ta(a, i, r, t),
    exchange_rate: t?.exchange_rate ?? 1,
    rate_as_of: t?.rate_as_of ?? null,
    refund_of: e.refund_of ?? null,
    paid_by_member_id: String(e.paid_by_member_id ?? t?.paid_by_member_id ?? ""),
    created_by_member_id: t?.created_by_member_id ?? null,
    expense_date: String(e.expense_date ?? t?.expense_date ?? ""),
    created_at: t?.created_at ?? "",
    shares: Object.entries(s).map(([n, d]) => ({
      id: "",
      expense_id: "",
      member_id: n,
      amount: d,
      created_at: ""
    })),
    split_rule: t?.split_rule ?? null,
    recurring_id: t?.recurring_id ?? null
  };
}
function ia(e, t, r) {
  const a = Number(e.amount), i = String(e.currency ?? t?.currency ?? r);
  return {
    id: String(e.id ?? t?.id ?? ""),
    group_id: t?.group_id ?? "",
    description: e.description ?? null,
    from_member_id: String(e.from_member_id ?? t?.from_member_id ?? ""),
    to_member_id: String(e.to_member_id ?? t?.to_member_id ?? ""),
    kind: e.kind ?? t?.kind ?? "reimbursement",
    created_by_member_id: t?.created_by_member_id ?? null,
    amount: a,
    currency: i,
    payment_date: String(e.payment_date ?? t?.payment_date ?? ""),
    created_at: t?.created_at ?? "",
    converted_amount: Ta(a, i, r, t),
    exchange_rate: t?.exchange_rate ?? 1,
    rate_as_of: t?.rate_as_of ?? null,
    expense_id: e.expense_id ?? null
  };
}
function Ta(e, t, r, a) {
  return t === r || !a || a.amount === 0 ? e : Math.round(a.converted_amount * e / a.amount);
}
function an(e, t) {
  const r = (h) => Object.keys(h).filter((m) => h[m] !== 0), a = r(e), i = r(t), s = i.filter((h) => a.includes(h)), n = s.filter((h) => e[h] !== t[h]).map((h) => ({ member: h, before: e[h], after: t[h] })), d = (h) => Math.max(...h) - Math.min(...h) <= 1, p = n.length > 1 && n.length === s.length && d(n.map((h) => h.before)) && d(n.map((h) => h.after)) ? { before: n[0].before, after: n[0].after } : null;
  return {
    out: a.filter((h) => !i.includes(h)),
    in: i.filter((h) => !a.includes(h)),
    each: p,
    moved: p ? [] : n
  };
}
const sn = ["created", "updated", "deleted", "restored"];
function nn(e) {
  const t = [];
  let r = [];
  const a = () => {
    r.length > 1 ? t.push({ kind: "run", revisions: r }) : r.length === 1 && t.push({ kind: "one", revision: r[0] }), r = [];
  };
  for (const i of e)
    r.length > 0 && r[0].action === i.action && r[0].actor_user_id === i.actor_user_id && tr(r[0].at) === tr(i.at) || a(), sn.includes(i.action) ? r.push(i) : t.push({ kind: "one", revision: i });
  return a(), t;
}
function tr(e) {
  return It(new Date(e));
}
var on = Object.defineProperty, ln = Object.getOwnPropertyDescriptor, Q = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? ln(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && on(t, r, i), i;
};
const Zt = {
  expense: "the_expense",
  payment: "the_payment",
  group: "the_group",
  category: "the_category",
  member: "the_member",
  recurring: "the_recurring"
}, sa = {
  created: { icon: "mdi:plus", color: "var(--se-positive)", fallback: "+" },
  updated: { icon: "mdi:pencil", color: "var(--primary-color, #03a9f4)", fallback: "~" },
  deleted: { icon: "mdi:trash-can-outline", color: "var(--se-negative)", fallback: "×" },
  restored: { icon: "mdi:restore", color: "var(--se-positive)", fallback: "↺" },
  // An occurrence passed over: nothing was added and nothing was taken away,
  // so it wears neither the green nor the red.
  skipped: {
    icon: "mdi:debug-step-over",
    color: "var(--secondary-text-color)",
    fallback: "»"
  }
}, cn = /* @__PURE__ */ new Set([
  "title",
  "description",
  "amount",
  "currency",
  "category_id",
  "expense_date",
  "payment_date",
  "shares"
]), na = 5, dn = ["expense", "payment", "recurring", "category", "member", "group"];
let U = class extends w {
  constructor() {
    super(...arguments), this.revisions = [], this.members = [], this.categories = [], this.currency = "EUR", this.paidIn = "", this.language = "en", this.withSubject = !1, this.expenses = [], this.payments = [], this.openable = [], this.restorable = [], this.meId = null, this.unfolded = /* @__PURE__ */ new Set();
  }
  render() {
    return this.revisions.length === 0 ? o`<div class="empty">${this.localize("no_history")}</div>` : this.withSubject ? this.renderJournal() : o`${this.revisions.map((e) => this.renderEntry(e))}`;
  }
  /**
   * The group journal, a day at a time.
   *
   * Each line says who did it on a line of its own, then shows the thing itself
   * as the list draws it — after the change, with what moved still showing what
   * it was. It used to be a sentence with the name in quotes, two first names
   * of which only one had done anything, and the fields that moved and nothing
   * else: true, and no help in telling which 40 euros it was, or what that
   * expense had looked like a minute before.
   */
  renderJournal() {
    const e = It(), t = /* @__PURE__ */ new Map();
    for (const r of nn(this.revisions)) {
      const a = r.kind === "one" ? r.revision : r.revisions[0], i = tr(a.at);
      t.set(i, [...t.get(i) ?? [], r]);
    }
    return o`${[...t].map(
      ([r, a]) => o`
        <div class="day">${fa(r, this.language, e)}</div>
        ${a.map(
        (i) => i.kind === "one" ? this.renderEvent(i.revision) : this.renderRun(i.revisions)
      )}
      `
    )}`;
  }
  renderEvent(e) {
    return o`
      <div class="event">${this.renderWho(e)} ${this.renderWhat(e)}</div>
    `;
  }
  /**
   * Who did it, and what to: its own line, above the thing.
   *
   * Their face, their name and the verb, the action's mark and the time. The
   * face used to carry the mark on its corner and sit beside the thing, and
   * then the payer's name a column away read as a second author.
   */
  renderWho(e, t, r) {
    const a = this.actorOf(e), i = a?.name ?? this.localize("someone"), s = sa[e.action], n = t ?? `${this.localize(`history_${e.action}`)} ${this.localize(Zt[e.entity_type])}`;
    return o`
      <div class="author">
        ${F(a, i, e.actor_user_id ?? e.id)}
        <span class="done"><b>${i}</b> ${n}</span>
        <se-icon
          plain
          aria-hidden="true"
          .icon=${s.icon}
          .color=${s.color}
          .fallback=${s.fallback}
          .size=${16}
        ></se-icon>
        <span class="clock">${r ?? Et(e.at, this.language)}</span>
      </div>
    `;
  }
  /** The thing a line is about: its tile when it is money, its name otherwise. */
  renderWhat(e) {
    return (e.entity_type === "expense" || e.entity_type === "payment" ? this.renderThing(e) : null) ?? this.renderFrame(e);
  }
  /**
   * An expense or a payment as it stood right after this line, as the list
   * draws it, and after a change with what each moved part was.
   *
   * Null when there is nothing to draw it from: gone, and deleted before the
   * deletions froze what they took.
   */
  renderThing(e) {
    const t = this.stillThere(e), r = e.entity_type === "expense", a = t ? r ? en(t) : tn(t) : null, { before: i, after: s } = rn(this.revisions, e, a), n = s ?? i;
    if (n === null)
      return null;
    const d = {
      members: this.members,
      categories: this.categories,
      language: this.language,
      localize: this.localize,
      currency: this.currency,
      me: this.meId
    }, p = t !== void 0 && this.openable.includes(e.entity_id), h = () => this.pick(e), m = e.action === "updated" ? i : null, g = r ? pr(
      aa(n, t, this.currency),
      d,
      p,
      h,
      !0,
      m ? aa(m, t, this.currency) : void 0
    ) : $a(
      ia(n, t, this.currency),
      d,
      p,
      h,
      !0,
      m ? ia(m, t, this.currency) : void 0
    );
    return o`
      <div class=${`thing${e.action === "deleted" ? " gone" : ""}`}>${g}</div>
      ${m && s ? this.renderMoves(e, m, s) : c}
      ${this.renderRestore(e)}
    `;
  }
  /**
   * What a change moved that the tile does not draw: who paid, who sends to
   * whom, and who shares it for how much.
   */
  renderMoves(e, t, r) {
    const a = this.changeContext(e), i = e.changes.filter((n) => !cn.has(n.field)).map((n) => ta(n, a)).filter((n) => n !== null), s = e.changes.some((n) => n.field === "shares") ? this.renderShareMoves(
      t.shares ?? {},
      r.shares ?? {}
    ) : c;
    return i.length === 0 && s === c ? c : o`
      <div class="moves">
        ${i.map(
      (n) => o`
            <div>
              ${n.label}
              ${n.before === null ? c : o`<s>${n.before}</s> →`}
              <b>${n.after ?? "—"}</b>
            </div>
          `
    )}
        ${s}
      </div>
    `;
  }
  /**
   * Who stopped or started sharing, and the others' parts.
   *
   * The faces in the tile already show who is in, the one who left faded where
   * they stood; this says it in words, with the figures the faces cannot.
   */
  renderShareMoves(e, t) {
    const r = an(e, t), a = (s) => k(s, this.currency, this.language), i = [
      ...r.out.map(
        (s) => o`<b>${this.localize("history_share_out").replace("{name}", this.nameOf(s))}</b>`
      ),
      ...r.in.map(
        (s) => o`<b>${this.localize("history_share_in").replace("{name}", this.nameOf(s))}</b>`
      ),
      ...r.each ? [this.renderEach(a(r.each.before), a(r.each.after))] : r.moved.map(
        (s) => o`${this.nameOf(s.member)} <s>${a(s.before)}</s> → <b>${a(s.after)}</b>`
      )
    ];
    return i.length === 0 ? c : o`<div>${i.map((s, n) => o`${n > 0 ? " · " : ""}${s}`)}</div>`;
  }
  /** "each 22,10 → 29,47", with the figure it became in bold, in any word order. */
  renderEach(e, t) {
    const [r, a = ""] = this.localize("history_share_each").split("{after}");
    return o`${r.replace("{before}", e)}<b>${t}</b>${a.replace("{before}", e)}`;
  }
  /**
   * A thing that is not money — a category, a person, the group itself, a
   * recurring expense — or money nothing can be drawn from: its name in a
   * frame, and what moved under it.
   */
  renderFrame(e) {
    const t = e.entity_type === "recurring", r = t ? this.rhythmOf(e) : null;
    return o`
      <div class="frame">
        <div class="frame-name">
          ${this.nameOfEntry(e)}
          <!--
            The recurring expense wears the mark its occurrences wear in the
            list, so the two read as one thing: the rent, and a month of it.
            Its name alone, beside a tile of the same name, was a riddle.
          -->
          ${t ? o`<span
                class="repeat"
                role="img"
                aria-label=${this.localize("repeats")}
                title=${this.localize("repeats")}
                ><se-icon plain .icon=${"mdi:repeat"} fallback="↻" .size=${15}></se-icon
              ></span>` : c}
        </div>
        ${r ? o`<div class="muted">${r}</div>` : c}
        ${this.renderChanges(e)}
      </div>
      ${this.renderRestore(e)}
    `;
  }
  /**
   * "Tous les mois · 5,80 €": what a recurring expense proposes, read off
   * the revision that set it up or took it away — the only ones holding the
   * whole of it. A change says what moved under the name instead.
   */
  rhythmOf(e) {
    if (e.action !== "created" && e.action !== "deleted")
      return null;
    const t = e.action === "created" ? "after" : "before", r = new Map(e.changes.map((d) => [d.field, d[t]])), a = r.get("every"), i = r.get("unit");
    if (typeof a != "number" || i !== "day" && i !== "week" && i !== "month")
      return null;
    const s = r.get("amount"), n = ut(a, i, this.localize);
    return typeof s == "number" ? `${n} · ${k(s, String(r.get("currency") ?? this.currency), this.language)}` : n;
  }
  /**
   * A run without the recurring expenses it holds alongside their own first
   * occurrence. That occurrence is in the run as well, wearing the repeat mark
   * on its tile: the plan beside it, a frame holding the same name, only said
   * the same thing twice.
   */
  withoutPlans(e) {
    const t = new Set(
      e.filter((r) => r.entity_type === "expense").map((r) => this.stillThere(r)?.recurring_id)
    );
    return e.filter(
      (r) => r.entity_type !== "recurring" || !t.has(r.entity_id)
    );
  }
  /**
   * The same action done several times in a row by one person on one day:
   * said once, "Alex added 3 expenses", from the first time to the last, and
   * each thing under it as the list draws it.
   *
   * A long run — the group set up, a month typed in at once — shows its
   * newest few and keeps the rest behind a press, so a screen of setting up
   * does not stand between the reader and yesterday.
   */
  renderRun(e) {
    const t = this.withoutPlans(e);
    if (t.length === 1)
      return this.renderEvent(t[0]);
    const r = t[0].id, a = this.unfolded.has(r), i = `${this.localize(`history_${t[0].action}`)} ${this.countOf(t)}`, s = mi(t.at(-1).at, t[0].at, this.language), n = a ? t : t.slice(0, na);
    return o`
      <div class="event">
        ${this.renderWho(t[0], i, s)}
        ${n.map((d) => this.renderWhat(d))}
        ${t.length > na ? o`<button class="chip plain" @click=${() => this.toggleRun(r)}>
              ${a ? this.localize("done") : `${this.localize("see_all")} (${t.length})`}
            </button>` : c}
      </div>
    `;
  }
  /**
   * What a run holds, kind by kind: "15 dépenses et 1 remboursement", joined
   * the way the reader's language joins a list.
   */
  countOf(e) {
    const t = dn.map((r) => {
      const a = e.filter((s) => s.entity_type === r).length;
      if (a === 0)
        return null;
      if (r === "group")
        return this.localize("the_group");
      const i = new Intl.PluralRules(this.language).select(a) === "one";
      return this.localize(`history_count_${r}${i ? "_one" : ""}`).replace(
        "{n}",
        String(a)
      );
    }).filter((r) => r !== null);
    return new Intl.ListFormat(this.language, { type: "conjunction" }).format(t);
  }
  /** What an entry is called: its label, or who paid whom. */
  nameOfEntry(e) {
    return e.entity_label ?? this.subjectOf(e)?.whose ?? this.localize(Zt[e.entity_type]);
  }
  toggleRun(e) {
    const t = new Set(this.unfolded);
    t.delete(e) || t.add(e), this.unfolded = t;
  }
  renderEntry(e) {
    const t = this.actorOf(e), r = t?.name ?? this.localize("someone"), a = this.stillThere(e) !== void 0 && this.openable.includes(e.entity_id), i = this.withSubject ? this.subjectOf(e) : null, s = sa[e.action], n = o`
      <span class="actor">
        <!--
          The same face the rest of the panel shows: their Home Assistant photo
          where they have one, their coloured initials otherwise. This drew the
          initials and only the initials, so the one list where knowing who did
          something matters most was the one list nobody was recognisable in.

          Seeded on the account rather than the member, since a change can
          outlive whoever made it: the revision keeps the account, and a colour
          has to come from somewhere even when the member is gone.
        -->
        ${F(t, r, e.actor_user_id ?? e.id)}
        <!--
          Hidden from a screen reader on purpose: the sentence below says the
          same thing in words, and hearing it twice is not being told it better.
        -->
        <se-icon
          class="pip"
          aria-hidden="true"
          .icon=${s.icon}
          .color=${s.color}
          .fallback=${s.fallback}
          .size=${15}
          .glyph=${0.82}
        ></se-icon>
      </span>
      <div class="body">
        <div class="head">
          <span class="who">${r}</span>
          <!--
            When, whose, how much — stacked on the right, where the expense list
            keeps its figures too. An amount belongs at the edge a reader scans
            for one, and the name belongs beside it rather than in a sentence of
            its own: "Paid by Antonin" on its own line said one word of use and
            three of ceremony.
          -->
          <span class="stamp">
            <span class="when">${ke(e.at, this.language)}</span>
            ${i ? o`<span class="whose">${i.whose}</span>
                  <span class="sum">${i.money}</span>` : c}
          </span>
        </div>
        <div class="what">${this.headline(e)}</div>
        ${this.renderChanges(e)} ${this.renderRestore(e)}
      </div>
      ${a ? o`<span class="chevron">›</span>` : c}
    `;
    return a ? o`<button class="entry entry-button" @click=${() => this.pick(e)}>
          ${n}
        </button>` : o`<div class="entry">${n}</div>`;
  }
  pick(e) {
    this.dispatchEvent(
      new CustomEvent("revision-picked", {
        detail: { entityType: e.entity_type, entityId: e.entity_id },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /**
   * Bring back what this line took away.
   *
   * Offered on a deletion, only while the thing is still gone, and only to
   * somebody the backend would let do it.
   */
  renderRestore(e) {
    return e.entity_type !== "expense" && e.entity_type !== "payment" || e.action !== "deleted" || !this.restorable.includes(e.entity_id) || this.stillThere(e) !== void 0 ? c : o`
      <button class="chip restore" @click=${() => this.restore(e)}>
        ${this.localize("restore_entry")}
      </button>
    `;
  }
  restore(e) {
    this.dispatchEvent(
      new CustomEvent("revision-restored", {
        detail: { entityType: e.entity_type, entityId: e.entity_id },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /** The expense or payment an entry is about, while the group still holds it. */
  stillThere(e) {
    if (e.entity_type === "expense")
      return this.expenses.find((t) => t.id === e.entity_id);
    if (e.entity_type === "payment")
      return this.payments.find((t) => t.id === e.entity_id);
  }
  /**
   * What the entry is about: the money, and whose it is.
   *
   * A revision carries what moved, and nothing else. So an entry that changed a
   * date says "changed the expense" and then "Date, the 3rd → the 4th", and
   * whoever reads it a month later has no idea which 40 euros that was. The
   * amount and the person are what tell one shop from another.
   *
   * Read off the expense as it stands, not as it stood: this is here to point
   * at a thing, not to describe a past. The line above already says what moved.
   * A deleted one has no "as it stands", so the deletion is asked instead — the
   * only place it is still written down, and it froze exactly this.
   *
   * Null inside one expense's own history, like the title beside it: you got
   * there from the expense, and telling you which expense it is is telling you
   * what you just pressed.
   */
  subjectOf(e) {
    const t = this.stillThere(e);
    return t ? {
      money: k(t.amount, t.currency, this.language),
      whose: this.whoseOf(t)
    } : this.subjectFromDeletion(e);
  }
  /**
   * Who the money is about: the payer, or both parties to a payment.
   *
   * The name and nothing else. It sits between a date and an amount, where
   * every line is one fact, and "Paid by" would be the only ceremony in the
   * column — a name next to a figure is already read as whose figure it is.
   */
  whoseOf(e) {
    return "paid_by_member_id" in e ? this.nameOf(e.paid_by_member_id) : `${this.nameOf(e.from_member_id)} → ${this.nameOf(e.to_member_id)}`;
  }
  /**
   * The same facts, for something the group no longer holds.
   *
   * Its own deletion froze them, and this list has it. An entry from before
   * there were snapshots may be missing the amount, in which case there is
   * nothing honest to show and nothing is shown.
   */
  subjectFromDeletion(e) {
    const t = this.frozenOf(e);
    if (!t)
      return null;
    const r = t.get("amount");
    if (typeof r != "number")
      return null;
    const a = String(t.get("currency") ?? this.currency), i = t.get("paid_by_member_id"), s = typeof i == "string" ? this.nameOf(i) : `${this.nameOf(String(t.get("from_member_id")))} → ${this.nameOf(
      String(t.get("to_member_id"))
    )}`;
    return { money: k(r, a, this.language), whose: s };
  }
  /**
   * What the deletion of this entry's thing froze, field by field.
   *
   * The only place a thing the group no longer holds is still written down, and
   * this list has it: every revision of the group is here, so the deletion of
   * whatever an entry is about is a few rows down. Newest first, so the first
   * one found is the last one — a thing brought back and deleted again froze
   * itself twice, and only the later state is the one that is gone now.
   *
   * Null when nothing here can be frozen that way: an entry about the project,
   * a category or a member, or a thing that was never deleted.
   */
  frozenOf(e) {
    if (e.entity_type !== "expense" && e.entity_type !== "payment")
      return null;
    const t = this.revisions.find(
      (r) => r.entity_id === e.entity_id && r.action === "deleted"
    );
    return t ? new Map(t.changes.map((r) => [r.field, r.before])) : null;
  }
  /** What a member goes by, or "?" rather than a ULID leaking into a column. */
  nameOf(e) {
    const t = this.members.find((r) => r.id === e);
    return t ? _i(t.name) : "?";
  }
  /**
   * What happened, in one line.
   *
   * Reads as a sentence rather than a code: "modified the expense", and in the
   * group journal, which one.
   */
  headline(e) {
    const t = this.localize, r = t(Zt[e.entity_type]), a = t(`history_${e.action}`), i = this.withSubject && e.entity_label ? ` "${e.entity_label}"` : "";
    return `${a} ${r}${i}`;
  }
  /**
   * The changes, dropping the ones this version cannot say.
   *
   * Only what moved gets spelled out. A creation lists everything it was born
   * with, which on the group journal would drown out the changes that actually
   * mean something; a deletion takes every field there is, so naming them one
   * by one says only what "deleted" already said; and a restore is a deletion
   * read backwards. What a thing holds can be read on the thing itself — and
   * for a deletion, on the restore that brings it back.
   */
  renderChanges(e) {
    if (e.action !== "updated")
      return c;
    const t = this.changeContext(e), r = e.changes.map((i) => ({ field: i.field, read: ta(i, t) })).filter((i) => i.read !== null), a = (i, s) => i === "color" ? o`<span class="swatch" role="img" aria-label=${s} style=${`background:${s}`}></span>` : s;
    return o`
      ${r.map(
      ({ field: i, read: s }) => o`
          <div class="change">
            <span class="field">${s.label}</span>
            ${s.before === null ? c : o`<span class="before">${a(i, s.before)}</span>
                  <span class="arrow">→</span>`}
            ${s.after === null ? o`<span class="after">—</span>` : o`<span class="after">${a(i, s.after)}</span>`}
          </div>
        `
    )}
    `;
  }
  /** What a change is read against, for this entry. */
  changeContext(e) {
    return {
      localize: this.localize,
      members: this.members,
      categories: this.categories,
      currency: this.currency,
      amountCurrency: this.amountCurrencyOf(e),
      language: this.language
    };
  }
  /**
   * What an amount on this entry is counted in, on each side of the arrow.
   *
   * The group's currency is what the shares and the balances are in; the amount
   * is what was handed over, in whatever was handed over. Asked of the expense
   * itself, the way the stamp on the right of the same row is — a line reading
   * "50,00 € → 60,00 €" beside a stamp reading "$60.00" is the same figure in
   * two currencies, and the euro one was never owed. Where the list does not
   * hold the thing to ask, `paidIn` was told it.
   *
   * When the revision moved the currency too, it froze both, and each side is
   * read in its own. What is gone is asked of its own deletion, exactly as the
   * stamp is — anything else states one currency in the line and another two
   * centimetres to its right, on the same row, about the same figure.
   *
   * A deletion froze the currency as it stood at the end, so an update older
   * than a later currency move still reads in the final one. Strictly it is the
   * `before` of that move that this wants; it is a change of a change of a
   * currency, and the deletion is right in every other case.
   */
  amountCurrencyOf(e) {
    const t = e.changes.find((i) => i.field === "currency"), r = this.frozenOf(e)?.get("currency"), a = this.stillThere(e)?.currency || (typeof r == "string" ? r : "") || this.paidIn || this.currency;
    return {
      before: typeof t?.before == "string" ? t.before : a,
      after: typeof t?.after == "string" ? t.after : a
    };
  }
  /** The member behind the account that made the change, if we can place them. */
  actorOf(e) {
    if (e.actor_user_id)
      return this.members.find((t) => t.user_id === e.actor_user_id);
  }
};
U.styles = [
  j,
  hr,
  x`
      :host {
        display: block;
      }

      .entry {
        display: flex;
        gap: 12px;
        padding: 12px 0;
        align-items: flex-start;
      }

      .entry + .entry {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .entry-button {
        border: none;
        background: none;
        color: inherit;
        width: 100%;
        text-align: left;
        cursor: pointer;
        font-family: inherit;
      }

      .entry-button:hover {
        background: var(--secondary-background-color, #f6f6f6);
      }

      .chevron {
        color: var(--secondary-text-color);
        align-self: center;
      }

      .body {
        flex: 1;
        min-width: 0;
      }

      .head {
        display: flex;
        align-items: baseline;
        gap: 8px;
      }

      .who {
        font-size: 14px;
        font-weight: 500;
      }

      /* The date, and the money under it. Pushed to the edge together. */
      .stamp {
        margin-left: auto;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex: 0 0 auto;
      }

      .when {
        font-size: 12px;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      .sum {
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      .what {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      /* Whose the figure below is. One word, so it never pushes the money. */
      .whose {
        font-size: 12px;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      /*
        A button with a body, under the line whose deletion it undoes. It was a
        word in the accent colour, which read as one more piece of text in a
        list made of text. The check's chip: tinted, rounded, 32px.
      */
      .chip {
        display: inline-flex;
        align-items: center;
        min-height: 32px;
        margin-top: 8px;
        padding: 0 12px;
        border: none;
        border-radius: 16px;
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 22%, transparent);
        color: var(--primary-color, #03a9f4);
        font-family: inherit;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
      }

      /* Unfolding a run is no answer to anything: the chip's body, untinted. */
      .chip.plain {
        background: var(--divider-color, rgba(0, 0, 0, 0.08));
        color: var(--primary-text-color);
        font-weight: 400;
      }

      /* The group journal's day, as the group page heads its months. */
      .day {
        padding: 18px 4px 6px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--secondary-text-color);
      }

      .day:first-child {
        padding-top: 4px;
      }

      .event {
        padding: 12px 0 14px;
      }

      .event + .event {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .author {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
      }

      .author .avatar {
        flex: none;
        width: 28px;
        height: 28px;
        font-size: 11px;
      }

      .author .done {
        flex: 1;
        min-width: 0;
      }

      .author b {
        font-weight: 500;
      }

      .author se-icon {
        flex: none;
      }

      .clock {
        flex: none;
        font-size: 13px;
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }

      /*
        The thing, as the list draws it, on a ground of its own so it reads as
        the object of the line above rather than one more line. Gone, it fades:
        still there to be recognised, plainly no longer in the group.
      */
      .thing,
      .frame {
        margin-top: 8px;
        border-radius: 12px;
        overflow: hidden;
        background: var(--secondary-background-color, #202020);
      }

      .thing .item {
        padding-top: 10px;
        padding-bottom: 10px;
      }

      .thing .item-button:hover {
        background: var(--divider-color, rgba(0, 0, 0, 0.08));
      }

      .thing.gone {
        opacity: 0.55;
      }

      .frame {
        padding: 10px 14px;
      }

      .frame-name {
        font-size: 15px;
        font-weight: 500;
      }

      /* What the tile cannot draw: who paid, who shares it for how much. */
      .moves {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 6px 2px 0;
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .moves b {
        font-weight: 500;
        color: var(--primary-color, #03a9f4);
      }

      .swatch {
        display: inline-block;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        vertical-align: -2px;
      }

      .change {
        font-size: 13px;
        margin-top: 4px;
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        align-items: baseline;
      }

      .field {
        color: var(--secondary-text-color);
        min-width: 90px;
      }

      .before {
        text-decoration: line-through;
        color: var(--secondary-text-color);
      }

      .arrow {
        color: var(--secondary-text-color);
      }

      .after {
        font-weight: 500;
      }

      .entry .avatar {
        width: 28px;
        height: 28px;
        font-size: 11px;
      }

      /* Holds the face and the mark together, so the pair scrolls as one. */
      .actor {
        position: relative;
        flex: 0 0 auto;
        line-height: 0;
      }

      /*
        Sitting on the corner of the face rather than in a column of its own:
        who did it and what they did are one glance, and a third column on a
        phone would have been paid for by the words.

        The ring is the list's own background, not a colour: it is what keeps a
        red mark on a red avatar from reading as one shape.
      */
      .pip {
        position: absolute;
        right: -6px;
        bottom: -6px;
        border-radius: 50%;
        border: 2px solid var(--card-background-color, #fff);
      }
    `
];
Q([
  l({ attribute: !1 })
], U.prototype, "localize", 2);
Q([
  l({ attribute: !1 })
], U.prototype, "revisions", 2);
Q([
  l({ attribute: !1 })
], U.prototype, "members", 2);
Q([
  l({ attribute: !1 })
], U.prototype, "categories", 2);
Q([
  l({ type: String })
], U.prototype, "currency", 2);
Q([
  l({ type: String })
], U.prototype, "paidIn", 2);
Q([
  l({ type: String })
], U.prototype, "language", 2);
Q([
  l({ type: Boolean })
], U.prototype, "withSubject", 2);
Q([
  l({ attribute: !1 })
], U.prototype, "expenses", 2);
Q([
  l({ attribute: !1 })
], U.prototype, "payments", 2);
Q([
  l({ attribute: !1 })
], U.prototype, "openable", 2);
Q([
  l({ attribute: !1 })
], U.prototype, "restorable", 2);
Q([
  l({ type: String })
], U.prototype, "meId", 2);
Q([
  u()
], U.prototype, "unfolded", 2);
U = Q([
  $("se-history")
], U);
var un = Object.defineProperty, pn = Object.getOwnPropertyDescriptor, ee = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? pn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && un(t, r, i), i;
};
let W = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.categories = [], this.currency = "EUR", this.paidIn = "", this.language = "en", this.open = !1, this.busy = !1, this.toggle = async () => {
      if (this.open = !this.open, !(!this.open || this.revisions || this.busy)) {
        this.busy = !0, this.error = void 0;
        try {
          this.revisions = await this.api.listEntityRevisions(this.groupId, this.entityId);
        } catch (e) {
          this.error = C(e, this.localize);
        } finally {
          this.busy = !1;
        }
      }
    };
  }
  render() {
    const e = this.localize;
    return o`
      <div>
        <div class="head">
          <label class="muted">${e("history")}</label>
          <button class="link" @click=${this.toggle}>
            ${this.open ? e("done") : e("see_all")}
          </button>
        </div>

        ${this.open ? this.renderBody() : c}
      </div>
    `;
  }
  renderBody() {
    return this.error ? o`<div class="error">${this.error}</div>` : this.busy || !this.revisions ? o`<div class="muted">${this.localize("loading")}</div>` : o`
      <se-history
        .localize=${this.localize}
        .revisions=${this.revisions}
        .members=${this.members}
        .categories=${this.categories}
        .currency=${this.currency}
        .paidIn=${this.paidIn}
        .language=${this.language}
      ></se-history>
    `;
  }
};
W.styles = [
  j,
  x`
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

    `
];
ee([
  l({ attribute: !1 })
], W.prototype, "api", 2);
ee([
  l({ attribute: !1 })
], W.prototype, "localize", 2);
ee([
  l({ type: String })
], W.prototype, "groupId", 2);
ee([
  l({ type: String })
], W.prototype, "entityId", 2);
ee([
  l({ attribute: !1 })
], W.prototype, "members", 2);
ee([
  l({ attribute: !1 })
], W.prototype, "categories", 2);
ee([
  l({ type: String })
], W.prototype, "currency", 2);
ee([
  l({ type: String })
], W.prototype, "paidIn", 2);
ee([
  l({ type: String })
], W.prototype, "language", 2);
ee([
  u()
], W.prototype, "open", 2);
ee([
  u()
], W.prototype, "revisions", 2);
ee([
  u()
], W.prototype, "busy", 2);
ee([
  u()
], W.prototype, "error", 2);
W = ee([
  $("se-entity-history")
], W);
var hn = Object.defineProperty, mn = Object.getOwnPropertyDescriptor, kt = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? mn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && hn(t, r, i), i;
};
let Be = class extends w {
  constructor() {
    super(...arguments), this.label = "", this.value = "", this.options = [], this.disabled = !1;
  }
  render() {
    return o`
      ${this.label ? o`<label>${this.label}</label>` : c}
      <div class="seg" role="group" aria-label=${this.label || c}>
        ${this.options.map(
      (e) => o`
            <button
              type="button"
              aria-pressed=${e.value === this.value ? "true" : "false"}
              ?disabled=${this.disabled}
              title=${e.label}
              @click=${() => this.choose(e.value)}
            >
              ${e.label}
            </button>
          `
    )}
      </div>
    `;
  }
  choose(e) {
    e !== this.value && (this.value = e, this.dispatchEvent(
      new CustomEvent("value-changed", {
        detail: { value: e },
        bubbles: !0,
        composed: !0
      })
    ));
  }
};
Be.styles = x`
    :host {
      display: block;
    }

    /* The label of a field, down to the 13px and the 6px: this is one. */
    label {
      display: block;
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-bottom: 6px;
    }

    /*
     * The track, and the same track the statistics wear: a sunk strip in the
     * divider's own colour, with the chosen one lifted out of it. Full width
     * here rather than fitted to its content, because in a column of fields a
     * control narrower than the rest reads as a different kind of thing.
     */
    .seg {
      display: flex;
      gap: 2px;
      padding: 3px;
      border-radius: 12px;
      background: var(--divider-color, rgba(0, 0, 0, 0.08));
    }

    .seg button {
      flex: 1;
      min-width: 0;
      border: none;
      background: none;
      color: var(--secondary-text-color);
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      padding: 8px 12px;
      border-radius: 9px;
      cursor: pointer;
      /*
       * A long option takes a second line rather than pushing the other one
       * narrow: two segments that resize as you switch between them read as
       * the control moving under the finger, so both keep their half. It used
       * to be cut with an ellipsis instead, and "Remboursement d'enseigne" was
       * written "Remboursement" to dodge it — which said refund in a language
       * where a reimbursement between members is the same word.
       */
      line-height: 1.2;
      overflow-wrap: anywhere;
    }

    .seg button:disabled {
      cursor: default;
    }

    /* The chosen one, in the theme's own colour: this is a decision, and the
       decision is what the eye should land on. */
    .seg button[aria-pressed="true"] {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
    }

    .seg button:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 1px;
    }
  `;
kt([
  l({ type: String })
], Be.prototype, "label", 2);
kt([
  l({ type: String })
], Be.prototype, "value", 2);
kt([
  l({ attribute: !1 })
], Be.prototype, "options", 2);
kt([
  l({ type: Boolean })
], Be.prototype, "disabled", 2);
Be = kt([
  $("se-segmented")
], Be);
var gn = Object.defineProperty, _n = Object.getOwnPropertyDescriptor, f = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? _n(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && gn(t, r, i), i;
};
function fn(e, t) {
  if (e === null || t === null)
    return !1;
  const r = (i) => Object.entries(i).filter(([, s]) => s !== 0), a = r(e);
  return a.length === r(t).length && a.every(([i, s]) => t[i] === s);
}
let _ = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.categories = [], this.expenses = [], this.refunds = [], this.openable = [], this.meId = null, this.startRefund = !1, this.recurringEditable = !1, this.language = "en", this.repeating = !1, this.repeatOpen = !1, this.every = 1, this.unit = "month", this.endsOn = "", this.endsOnADate = !1, this.paused = !1, this.confirmingStop = !1, this.expenseTitle = "", this.description = "", this.amountInput = "", this.refunding = !1, this.paidBy = "", this.date = ya(), this.categoryId = "", this.rule = null, this.borrowedRule = null, this.ownSplit = !1, this.refundOf = "", this.showRefunds = !1, this.touched = !1, this.busy = !1, this.confirmingDelete = !1, this.editingSplit = !1, this.showDescription = !1, this.currency = "", this.rate = null, this.pickCategory = (e) => {
      this.categoryId = e.detail.value, this.touched = !0, this.rule = null, this.borrowedRule = null, this.ownSplit = !1;
    }, this.pickCurrency = (e) => {
      this.currency = e.target.value, this.rate = this.currency === this.group.currency ? oe : null, this.touched = !0;
    }, this.handleRate = (e) => {
      (e.detail.currency !== this.currency || e.detail.rate !== this.rate) && (this.touched = !0), this.currency = e.detail.currency, this.rate = e.detail.rate;
    }, this.setAmount = (e) => {
      const t = e.detail.value, r = this.template !== void 0 || this.occurrence !== void 0;
      this.refunding = !r && (this.refunding || t.includes("-")), this.amountInput = t.replace(/-/g, ""), this.touched = !0, this.applyRefundSplit();
    }, this.pickWay = (e) => {
      const t = e.detail.value === "refund";
      if (t !== this.refunding && (this.refunding = t, this.touched = !0, !t)) {
        const r = this.borrowedRule !== null;
        this.refundOf = "", this.leavingTo = void 0, r && (this.rule = null, this.borrowedRule = null, this.ownSplit = !1);
      }
    }, this.pickRefundOf = (e) => {
      this.refundOf = e.detail.value, this.touched = !0, this.leavingTo = void 0;
      const t = this.expenses.find((r) => r.id === this.refundOf);
      if (t !== void 0) {
        this.members.some((a) => a.id === t.paid_by_member_id) && (this.paidBy = t.paid_by_member_id), this.expenseTitle.trim() === "" && (this.expenseTitle = t.title), this.categoryId = t.category_id ?? "", this.description.trim() === "" && t.description && (this.description = t.description, this.showDescription = !0);
        const r = Ie(this.amountInput);
        (r === null || Math.abs(r) > t.amount) && (this.amountInput = lt(t.amount, this.language), this.currency = t.currency, this.rate = t.currency === this.group.currency ? oe : null);
      }
      this.applyRefundSplit(!0);
    }, this.takeRule = (e) => {
      const t = e.detail.rule, r = this.signedAmount();
      fn(
        this.resolvedWith(t ?? this.defaultRule(), r),
        this.resolved(r)
      ) || (this.touched = !0), e.detail.byUser && (this.ownSplit = !0), this.rule = t;
    }, this.cancel = () => {
      this.dispatchEvent(
        new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 })
      );
    }, this.submit = async () => {
      if (this.template) {
        await this.saveTemplate(this.template);
        return;
      }
      const e = this.signedAmount(), t = this.resolved(e);
      if (e === null || e === 0 || !t)
        return;
      this.busy = !0, this.error = void 0;
      const r = {
        group_id: this.group.id,
        title: this.expenseTitle.trim(),
        amount: e,
        paid_by_member_id: this.paidBy,
        expense_date: ur(this.date),
        category_id: this.categoryId || null,
        description: this.description.trim() || null,
        shares: Object.entries(t).map(([s, n]) => ({
          member_id: s,
          amount: n
        })),
        // The shares are the truth, but the rule has to travel with them, or
        // reopening the expense could only ever spell the amounts back out.
        currency: this.currency || this.group.currency,
        // The rate the panel showed and had accepted, so that what was agreed to
        // on screen is what lands in the balances. Whatever it comes to, one
        // included: a shop that quoted 1:1 is a rate somebody typed, and leaving
        // it out sends the backend off to fetch its own — or, on an edit, to keep
        // the one already stored, so the correction does nothing at all. Sent only
        // for foreign money, since the group's own currency converts by nothing.
        ...this.rate !== null && (this.currency || this.group.currency) !== this.group.currency ? { exchange_rate: this.rate } : {},
        split_rule: this.rule ?? this.defaultRule(),
        // Null and not omitted: on an update, leaving it out would keep a link the
        // reader has just taken off. And null whenever the amount is not negative,
        // so turning a refund back into a purchase does not leave it named.
        refund_of: e < 0 && this.refundOf || null
      }, { group_id: a, ...i } = r;
      try {
        const s = this.expense ? await this.api.updateExpense(this.expense.id, i) : await this.create(r);
        this.dispatchEvent(
          new CustomEvent("expense-saved", {
            detail: { expense: s },
            bubbles: !0,
            composed: !0
          })
        );
      } catch (s) {
        this.error = C(s, this.localize);
      } finally {
        this.busy = !1;
      }
    }, this.skip = async () => {
      const e = this.occurrence;
      e?.next_due && await this.run(async () => {
        await this.api.skipOccurrence(e.id, e.next_due), this.announce("expense-saved");
      });
    }, this.stop = async () => {
      if (!this.template)
        return;
      if (!this.confirmingStop) {
        this.confirmingStop = !0;
        return;
      }
      const e = this.template;
      await this.run(async () => {
        await this.api.deleteRecurring(e.id), this.announce("expense-deleted");
      }), this.confirmingStop = !1;
    }, this.deleteExpense = async () => {
      if (this.expense) {
        if (!this.confirmingDelete) {
          this.confirmingDelete = !0, this.leavingTo = void 0;
          return;
        }
        this.busy = !0, this.error = void 0;
        try {
          await this.api.deleteExpense(this.expense.id), this.dispatchEvent(
            new CustomEvent("expense-deleted", { bubbles: !0, composed: !0 })
          );
        } catch (e) {
          this.error = C(e, this.localize), this.confirmingDelete = !1;
        } finally {
          this.busy = !1;
        }
      }
    };
  }
  connectedCallback() {
    super.connectedCallback();
    const e = this.template ?? this.occurrence;
    if (e) {
      this.fillFrom(e);
      return;
    }
    if (!this.expense) {
      this.paidBy = this.meId ?? this.members[0]?.id ?? "";
      const t = this.group.default_category_id;
      this.categoryId = this.categories.some((r) => r.id === t) ? t : "", this.currency = this.group.currency, this.rate = oe, this.refunding = this.startRefund;
      return;
    }
    this.expenseTitle = this.expense.title, this.description = this.expense.description ?? "", this.refunding = this.expense.amount < 0, this.amountInput = lt(Math.abs(this.expense.amount), this.language), this.refundOf = this.expense.refund_of ?? "", this.paidBy = this.expense.paid_by_member_id, this.date = _t(this.expense.expense_date), this.categoryId = this.expense.category_id ?? "", this.rule = this.expense.split_rule ?? this.ruleFromStoredShares(), this.ownSplit = this.rule !== null, this.showDescription = this.description !== "", this.currency = this.expense.currency, this.rate = this.expense.exchange_rate;
  }
  /**
   * Open on what a recurring expense proposes.
   *
   * Checking an occurrence opens on the figure confirmed last time rather than
   * the one first typed: the electricity is the reason anybody checks, and last
   * time's bill is a better guess at this one than the bill of the day it was
   * set up. The date is the day it falls due, and stays the reader's to move.
   *
   * Its split is its own when it has one. When it has none the editor opens on
   * the category's rule then the group's, as a new expense does — and that is
   * what is meant: it is read afresh at each occurrence, a new flatmate
   * included, so it is not this dialog's to freeze until somebody touches it.
   */
  fillFrom(e) {
    const t = this.template === void 0;
    this.expenseTitle = e.title, this.description = e.description ?? "", this.showDescription = this.description !== "", this.amountInput = lt(
      t ? e.latest_amount ?? e.amount : e.amount,
      this.language
    ), this.paidBy = e.paid_by_member_id, this.categoryId = e.category_id ?? "", this.date = e.next_due ?? e.anchor, this.rule = e.split_rule, this.ownSplit = e.split_rule !== null, this.currency = e.currency, this.rate = e.currency === this.group.currency ? oe : null, this.every = e.every, this.unit = e.unit, this.endsOn = e.ends_on ?? "", this.endsOnADate = e.ends_on !== null, this.paused = e.paused;
  }
  /**
   * A new expense opens with the cursor in its title, at a computer.
   *
   * Only where there is a mouse to hand: on a phone the focus would throw
   * the keyboard up over half the dialog before anybody asked to type, and
   * hide the payer and the split it opens on. An expense being corrected,
   * or a recurring one being changed or checked, opens with its title
   * written already, and nobody starts there.
   */
  firstUpdated() {
    !this.expense && !this.template && !this.occurrence && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches && this.focusTitle();
  }
  async focusTitle() {
    await this.updateComplete, await this.renderRoot.querySelector("se-title-field")?.focus();
  }
  /**
   * Reproduce the stored shares as a rule.
   *
   * Only for expenses saved before the rule was kept: spelling every amount out
   * is the one reading that cannot be wrong.
   */
  ruleFromStoredShares() {
    const e = (this.expense?.shares ?? []).filter((t) => t.amount !== 0);
    return e.length === 0 ? null : {
      envelope: 0,
      remainder: {
        members: e.map((t) => t.member_id),
        // Sizes, like every figure in a rule: a rule says how something is
        // shared, never which way it went. The refund puts that back on.
        fixed: Object.fromEntries(
          e.map((t) => [t.member_id, Math.abs(t.amount)])
        )
      }
    };
  }
  /**
   * What the editor opens on: the category's rule, then the group's.
   *
   * Never null. Nothing above saying anything means an equal split, and that is
   * worth spelling out here — a null would read as "default rule", the one mode
   * this dialog does not offer, because saving freezes the rule anyway.
   */
  defaultRule() {
    return this.categories.find((t) => t.id === this.categoryId)?.split_rule ?? this.group.split_rule ?? { envelope: null, participants: null, remainder: {} };
  }
  /**
   * The shares the split comes out as.
   *
   * Resolved from this dialog's own state rather than asked of the editor:
   * during a render the editor still holds the previous amount, so it would
   * answer one keystroke behind. Same resolver either way — the one the backend
   * is checked against.
   */
  resolved(e) {
    return this.resolvedWith(this.rule ?? this.defaultRule(), e);
  }
  /** The same, on a rule that is not this dialog's yet. */
  resolvedWith(e, t) {
    return t === null || !this.paidBy || this.members.length === 0 ? null : mr({
      amount: t,
      payerId: this.paidBy,
      memberIds: this.members.map((r) => r.id),
      rule: e
    });
  }
  /**
   * What is being saved: the size typed, pointed by the selector.
   *
   * The one place the two are put back together, because everything downstream
   * — the split, the summary, what the backend stores — works on a signed
   * figure. `Math.abs` on the way in as well: a size pasted with a minus still
   * on it is a size.
   */
  signedAmount() {
    const e = Ie(this.amountInput);
    return e === null ? null : this.refunding ? -Math.abs(e) : Math.abs(e);
  }
  render() {
    const e = this.localize, t = this.signedAmount(), r = this.refunding, a = this.template ? e("edit_recurring") : this.occurrence ? this.occurrence.title : this.expense ? e(r ? "edit_refund" : "edit_expense") : e(r ? "new_refund" : "new_expense"), i = this.template !== void 0 || this.occurrence !== void 0;
    return o`
      <se-dialog
        open
        heading=${a}
        .localize=${this.localize}
        @dialog-closed=${this.cancel}
      >
        <div class="stack">
          ${this.error ? o`<div class="error">${this.error}</div>` : c}

          ${this.occurrence ? this.renderDue(this.occurrence) : c}

          <!--
            Which way the money went, asked outright and first, the way the
            payment dialog asks what it is looking at. It was the minus sign on
            the amount and nothing else: it worked, and there was no way to find
            out it worked — a shop's refund is a thing this panel does, and
            nothing on screen said so. Typing one still does it; it now moves
            this instead of hiding in the figure.
          -->
          ${i ? c : o`<se-segmented
            .label=${e("kind_label")}
            .value=${this.refunding ? "refund" : "expense"}
            .options=${[
      { value: "expense", label: e("kind_expense") },
      { value: "refund", label: e("kind_shop_refund") }
    ]}
            @value-changed=${this.pickWay}
          ></se-segmented>`}

          <!--
            Names already in use offered under it, on a new purchase only: an
            expense being changed already has its name, an occurrence its
            recurring one, and a refund names the purchase it answers.
          -->
          <se-title-field
            .localize=${this.localize}
            .label=${e("expense_title")}
            .value=${this.expenseTitle}
            required
            placeholder=${e(
      r ? "refund_title_example" : "expense_title_example"
    )}
            .expenses=${this.expenses}
            .categories=${this.categories}
            .offering=${!(this.expense || this.template || this.occurrence || this.refunding)}
            @value-changed=${(s) => this.typed("expenseTitle", s.detail.value)}
            @name-picked=${(s) => this.takeName(s.detail.suggestion)}
          ></se-title-field>

          <div class="pair">
            <se-field
              .label=${e("amount")}
              .value=${this.amountInput}
              required
              decimal
              placeholder=${xt(85.42, 2, this.language)}
              @value-changed=${this.setAmount}
            >
              <!--
                Where the currency was only ever written, it is now chosen. It
                belongs against the figure it qualifies: a number and its unit
                are one thing, and putting the unit somewhere else was asking
                people to go looking for it.
              -->
              <select
                slot="suffix"
                class="currency"
                .value=${this.currency}
                aria-label=${e("currency_label")}
                @change=${this.pickCurrency}
              >
                ${this.currencies().map(
      (s) => o`
                    <option value=${s} ?selected=${s === this.currency}>
                      ${s}
                    </option>
                  `
    )}
              </select>
            </se-field>

            <!--
              On a recurring expense, the day the next one falls on. Moving it
              moves every one after it: it becomes the day the rhythm counts from.
            -->
            <se-field
              .label=${e(this.template ? "next_due" : "date")}
              type="date"
              .language=${this.language}
              .value=${this.date}
              @value-changed=${(s) => this.typed("date", s.detail.value)}
            ></se-field>
          </div>

          ${this.occurrence?.latest_amount != null ? o`<div class="muted hint">
                ${e("occurrence_hint").replace(
      "{amount}",
      k(
        this.occurrence.latest_amount,
        this.occurrence.currency,
        this.language
      )
    )}
              </div>` : c}

          <div class="pair">
            <!-- Whoever is out of pocket for it, or whoever got the money. -->
            <se-select
              .label=${e(r ? "refunded_to" : "paid_by")}
              .value=${this.paidBy}
              .options=${this.members.map((s) => ({ value: s.id, label: s.name }))}
              @value-changed=${(s) => this.typed("paidBy", s.detail.value)}
            ></se-select>

            <se-select
              .label=${e("category")}
              .value=${this.categoryId}
              .placeholder=${e("no_category")}
              .options=${this.categories.map((s) => ({ value: s.id, label: s.name }))}
              @value-changed=${this.pickCategory}
            ></se-select>
          </div>

          <!--
            Shows itself only when there is a rate to settle. Never on a
            recurring expense itself, which converts nothing: each occurrence is
            converted on its own day, when it is confirmed.
          -->
          ${this.template ? c : o`<se-currency-field
                .api=${this.api}
                .localize=${this.localize}
                .groupId=${this.group.id}
                .groupCurrency=${this.group.currency}
                .currency=${this.currency}
                .on=${this.date}
                .amount=${t === null ? null : Math.abs(t)}
                .initialRate=${this.expense?.exchange_rate ?? null}
                .language=${this.language}
                @rate-changed=${this.handleRate}
              ></se-currency-field>`}

          ${this.showDescription ? o`
                <se-field
                  .label=${e("description")}
                  .value=${this.description}
                  placeholder=${e("description_placeholder")}
                  @value-changed=${(s) => this.typed("description", s.detail.value)}
                ></se-field>
              ` : o`
                <button class="link" @click=${() => this.showDescription = !0}>
                  + ${e("add_description")}
                </button>
              `}

          ${this.renderRepeat()}

          <!-- Between filling the expense in and how it is split: always. -->
          <div class="rule"></div>

          <!--
            Only on a refund. A purchase answers no other purchase, so there is
            nothing to ask on one — and asking anyway would put a field nobody
            can use on every expense anybody ever enters.

            It used to wait for a figure as well, because the figure was the only
            thing that said which way the money went. The selector says it now,
            so the field comes with the intention rather than after it: pick the
            purchase first and its words, its category and its split arrive
            before the amount is typed, which is the order somebody refunding
            something actually works in.

            Purchases only, and never this expense itself: a refund of a refund
            says nothing anybody means, and the backend refuses both.
          -->
          ${this.refunding ? o`
                <div>
                  <se-expense-picker
                    .localize=${this.localize}
                    .label=${e("refund_of")}
                    .placeholder=${e("refund_of_nothing")}
                    .value=${this.refundOf}
                    .expenses=${this.refundTargets()}
                    .members=${this.members}
                    .categories=${this.categories}
                    .language=${this.language}
                    @value-changed=${this.pickRefundOf}
                  ></se-expense-picker>
                  ${this.renderJump()}
                </div>
              ` : c}

          ${this.renderSplit(t)}

          <!--
            What has already come back on this purchase, folded away as the
            history is and for the same reason: most of the time an expense is
            opened to fix a typo, and this is not what the dialog is for. Nothing
            at all when nothing has come back — an empty section would announce a
            question the reader had not asked.

            The total is on the head, since that is the whole of what most people
            want: 6,95 spent, 2,00 back. Unfolding is for which ones and when.
          -->
          ${this.refunds.length > 0 ? o`
                <div class="rule"></div>
                <div>
                  <div class="head">
                    <label class="muted">
                      ${e("refunds")} ·
                      ${k(
      this.refunds.reduce(
        (s, n) => s + Math.abs(n.converted_amount),
        0
      ),
      this.group.currency,
      this.language
    )}
                    </label>
                    <button
                      class="link"
                      @click=${() => this.showRefunds = !this.showRefunds}
                    >
                      ${this.showRefunds ? e("done") : e("see_all")}
                    </button>
                  </div>

                  <!--
                    The same row the picker offers and the group page lists,
                    rather than a sentence spelling the same three facts out in
                    grey. A refund is recognised by the face that took the money
                    back and the mark of what it was, and it was recognisable
                    everywhere but here — the one place it is read beside the
                    purchase it answers.
                  -->
                  ${this.showRefunds ? this.refunds.map((s) => this.renderRefund(s)) : c}
                </div>
              ` : c}

          <!--
            Only once there is a past to read: a new expense has none. Read in
            the currency it was saved in rather than this.currency, which is
            whatever the select above is showing: the past does not move with a
            choice nobody has taken yet.
          -->
          ${this.expense ?? this.template ? o`
                <div class="rule"></div>
                <se-entity-history
                  .api=${this.api}
                  .localize=${this.localize}
                  .groupId=${this.group.id}
                  .entityId=${(this.expense ?? this.template).id}
                  .members=${this.members}
                  .categories=${this.categories}
                  .currency=${this.group.currency}
                  .paidIn=${(this.expense ?? this.template).currency}
                  .language=${this.language}
                ></se-entity-history>
              ` : c}
        </div>

        ${this.confirmingDelete ? o`<div slot="banner" class="warning">
              ${e(r ? "confirm_delete_refund" : "confirm_delete_expense")}
            </div>` : c}

        ${this.confirmingStop ? o`<div slot="banner" class="warning">
              ${e("confirm_stop_recurring")}
            </div>` : c}

        <!-- Only while what was armed is still somewhere on screen. -->
        ${this.leavingTo !== void 0 && this.visibleTargets(r).includes(this.leavingTo) ? o`<div slot="banner" class="warning">
              ${e("confirm_leave_entry")}
            </div>` : c}

        ${this.renderActions(t)}
      </se-dialog>
    `;
  }
  /**
   * The buttons, by errand.
   *
   * Checking an occurrence has two answers and no third: add it, or pass over
   * it this time. Leaving it for later is the cross at the top, as it is for
   * any dialog, and a Cancel beside the two would make three buttons on a
   * phone for what is a yes or a no.
   */
  renderActions(e) {
    const t = this.localize;
    if (this.occurrence)
      return o`
        <se-button
          slot="actions"
          variant="text"
          ?disabled=${this.busy}
          @click=${this.skip}
        >
          ${t("skip_this_time")}
        </se-button>
        <span slot="actions" class="spacer"></span>
        <se-button
          slot="actions"
          ?disabled=${this.busy || !this.canSave(e)}
          @click=${this.submit}
        >
          ${t("add")}
        </se-button>
      `;
    const r = this.expense ? o`
          <se-button
            slot="actions"
            variant="danger"
            ?disabled=${this.busy}
            @click=${this.deleteExpense}
          >
            ${this.confirmingDelete ? t("confirm_delete") : t("delete")}
          </se-button>
          <span slot="actions" class="spacer"></span>
        ` : this.template ? o`
            <se-button
              slot="actions"
              variant="danger"
              ?disabled=${this.busy}
              @click=${this.stop}
            >
              ${this.confirmingStop ? t("confirm_delete") : t("stop")}
            </se-button>
            <span slot="actions" class="spacer"></span>
          ` : c;
    return o`
      ${r}
      <se-button slot="actions" variant="text" @click=${this.cancel}>
        ${t("cancel")}
      </se-button>
      <se-button
        slot="actions"
        ?disabled=${this.busy || !this.canSave(e)}
        @click=${this.submit}
      >
        ${this.expense || this.template ? t("save") : t("create")}
      </se-button>
    `;
  }
  /** "Due Fri, Oct 24 · every 2 months", over the occurrence being checked. */
  renderDue(e) {
    const t = ut(e.every, e.unit, this.localize);
    return o`
      <div class="muted">
        ${this.localize("occurrence_heading").replace("{date}", Je(e.next_due ?? e.anchor, this.language)).replace("{rhythm}", t.charAt(0).toLocaleLowerCase(this.language) + t.slice(1))}
      </div>
    `;
  }
  /**
   * Whether this comes back, and how often.
   *
   * Offered on a new expense, never a refund, and never on one being edited:
   * making an expense already in the list the first of something is setting up
   * a new one, which is a new expense. On a recurring expense being changed it
   * is the point, so it is open and there is no box to tick. On an occurrence
   * being edited, it is said rather than offered: see renderOrigin.
   */
  renderRepeat() {
    if (this.expense?.recurring_id)
      return this.renderOrigin();
    const e = this.localize;
    if (!(!this.expense && !this.refunding && !this.occurrence))
      return c;
    const r = this.template !== void 0 || this.repeating, a = o`
      <se-icon
        class="fold-icon ${r ? "on" : ""}"
        plain
        .icon=${"mdi:repeat"}
        fallback="↻"
        .size=${20}
      ></se-icon>
      <span class="fold-title">${e("repeat")}</span>
      <span class="fold-value ${r ? "on" : ""}">
        ${r ? ut(this.every, this.unit, e) : e("repeat_never")}
      </span>
    `;
    return this.template ? o`
        <div class="fold">
          <div class="fold-row">${a}</div>
          <div class="fold-body">${this.renderRhythm()}</div>
        </div>
      ` : o`
      <div class="fold">
        <button
          class="fold-row"
          aria-expanded=${this.repeatOpen ? "true" : "false"}
          @click=${() => this.repeatOpen = !this.repeatOpen}
        >
          ${a}
          <se-icon
            class="fold-chevron"
            plain
            .icon=${this.repeatOpen ? "mdi:chevron-down" : "mdi:chevron-right"}
            fallback=${this.repeatOpen ? "⌄" : "›"}
            .size=${22}
          ></se-icon>
        </button>
        ${this.repeatOpen ? o`<div class="fold-body">${this.renderRhythm()}</div>` : c}
      </div>
    `;
  }
  /**
   * Whether it repeats and how often, then until when.
   *
   * One choice says both: "Never" is the first of the units, so there is no box
   * to tick and then a unit to pick. A recurring expense being changed has no
   * "Never": stopping it is the Stop button's, with its own confirmation.
   */
  renderRhythm() {
    const e = this.localize, t = this.template !== void 0 || this.repeating, r = [
      { value: "day", label: e("unit_days") },
      { value: "week", label: e("unit_weeks") },
      { value: "month", label: e("unit_months") }
    ], a = o`
      <se-segmented
        class="units"
        .value=${t ? this.unit : "never"}
        .options=${this.template ? r : [{ value: "never", label: e("repeat_never") }, ...r]}
        @value-changed=${(s) => {
      const n = s.detail.value;
      this.repeating = n !== "never", n !== "never" && (this.unit = n), this.touched = !0;
    }}
      ></se-segmented>
    `;
    if (!t)
      return a;
    const i = this.date === "" ? null : Zs(this.date, this.every, this.unit, 1);
    return o`
      ${a}

      <div class="every">
        <span class="muted">${e("every")}</span>
        <div class="stepper">
          <button
            aria-label=${e("more_often")}
            ?disabled=${this.every <= 1}
            @click=${() => this.step(-1)}
          >
            ‹
          </button>
          <span>${this.every}</span>
          <button aria-label=${e("fewer")} @click=${() => this.step(1)}>›</button>
        </div>
        <span class="muted">${e(`unit_${this.unit}s`)}</span>
      </div>

      <div class="pair">
        <se-select
          .label=${e("until")}
          .value=${this.endsOnADate ? "date" : "none"}
          .options=${[
      { value: "none", label: e("no_end") },
      { value: "date", label: e("on_a_date") }
    ]}
          @value-changed=${(s) => {
      this.endsOnADate = s.detail.value === "date", this.touched = !0;
    }}
        ></se-select>
        ${this.endsOnADate ? o`<se-field
              .label=${e("date")}
              type="date"
              .language=${this.language}
              .value=${this.endsOn}
              @value-changed=${(s) => {
      this.endsOn = s.detail.value, this.touched = !0;
    }}
            ></se-field>` : c}
      </div>

      ${this.template ? o`
            <label class="switch">
              <input
                type="checkbox"
                .checked=${this.paused}
                @change=${(s) => {
      this.paused = s.target.checked, this.touched = !0;
    }}
              />
              <span>${e("pause_it")}</span>
            </label>
            <div class="muted hint">${e("template_hint")}</div>
          ` : i === null ? c : o`<div class="muted hint">
              ${e("repeat_hint").replace("{date}", Je(i, this.language))}
            </div>`}
    `;
  }
  /**
   * How the recurring expense this one came from comes back, and the way to it.
   *
   * Opened from the list, an occurrence looked like any other expense: the ↻ on
   * its row was the only sign it repeated, and nothing in here said how often or
   * let anybody change it. The rhythm belongs to the recurring expense, not to
   * this one, so it is said here and changed there — a stepper on this expense
   * would read as changing this expense.
   *
   * The way through only for whoever may change it: a link that does nothing is
   * worse than a line of plain text.
   */
  renderOrigin() {
    const e = this.localize, t = this.recurring, r = t !== void 0 && this.leavingTo === t.id, a = this.mayReachRecurring();
    return o`
      <div class="fold">
        <div class="fold-row">
          <se-icon
            class="fold-icon ${t ? "on" : ""}"
            plain
            .icon=${"mdi:repeat"}
            fallback="↻"
            .size=${20}
          ></se-icon>
          <span class="fold-title">${e("repeats")}</span>
          <span class="fold-value ${t ? "on" : ""}">
            ${t ? ut(t.every, t.unit, e) : e("recurring_stopped")}
          </span>
        </div>
        ${t ? o`<div class="fold-body">
              <div class="muted">${this.stateOf(t)}</div>
              ${a ? o`<button class="link jump" @click=${() => this.jumpTo(t.id, !0)}>
                    ${e(r ? "confirm_leave" : "open_recurring")}
                  </button>` : c}
            </div>` : c}
      </div>
    `;
  }
  /** "Next on Mon, Nov 24", "To confirm since…", "Paused": as the list says it. */
  stateOf(e) {
    const t = this.localize;
    if (e.paused)
      return t("status_paused");
    if (e.next_due === null)
      return t("recurring_stopped");
    const r = Je(e.next_due, this.language);
    return t(e.waiting > 0 ? "recurring_waiting_since" : "recurring_next").replace(
      "{date}",
      r
    );
  }
  /** Whether there is a recurring expense behind this one for the reader to change. */
  mayReachRecurring() {
    return this.recurring !== void 0 && this.recurringEditable && this.expense?.recurring_id === this.recurring.id;
  }
  step(e) {
    this.every = Math.max(1, this.every + e), this.touched = !0;
  }
  /**
   * The split: its result always, its controls on request.
   *
   * The editor is the tallest thing here and the least often touched, since the
   * category rule usually does the job. So it stays folded away — but what it
   * resolves to is always on screen, because that is the part you must see
   * before saving.
   */
  renderSplit(e) {
    const t = this.localize;
    return o`
      <div>
        <div class="split-head">
          <label class="muted">${t("split")}</label>
          <button class="link" @click=${() => this.editingSplit = !this.editingSplit}>
            ${this.editingSplit ? t("done") : t("edit_split")}
          </button>
        </div>

        ${this.editingSplit ? c : this.renderSummary(e)}

        <!--
          Kept mounted while folded: it owns the rule and resolves it. On the
          size of it, never on the sign — a rule shares 30 the same way whether
          the shop took it or gave it back, and the editor would otherwise have
          to spell out an envelope and percentages of a negative number.
        -->
        <div class="editor" ?hidden=${!this.editingSplit}>
          ${this.renderEditor(e === null ? null : Math.abs(e))}
        </div>
      </div>
    `;
  }
  renderSummary(e) {
    const t = this.resolved(e);
    if (t === null)
      return o`
        <div class="summary muted">
          ${e === null ? this.localize("split_needs_amount") : this.localize("rule_invalid")}
        </div>
      `;
    const r = Object.values(t).filter((a) => a !== 0).map(Math.abs);
    return r.length > 1 && Math.max(...r) === Math.min(...r) ? o`
        <div class="summary">
          ${this.localize("split_equal_between").replace("{count}", String(r.length)).replace("{amount}", k(Math.min(...r), this.currency, this.language))}
        </div>
      ` : o`
      <div class="summary">
        ${this.members.filter((a) => t[a.id]).map(
      (a) => o`
              <span class="who">
                ${a.name}
                <strong>
                  ${k(t[a.id], this.currency, this.language)}
                </strong>
              </span>
            `
    )}
      </div>
    `;
  }
  /**
   * The same editor the category rule uses, on the real amount.
   *
   * Opened on the category's rule rather than on "default rule", and no such
   * mode is offered here. Saving copies whatever is on screen onto the expense
   * — it always did — so a rule that merely said "whatever the category says"
   * was frozen at that instant anyway: change the category next month and this
   * expense would not budge. Naming the deferral was a promise nothing kept.
   *
   * Keyed on the category, so picking one rebuilds the editor from its rule:
   * the category fills the screen in, and it stays yours to overwrite.
   */
  renderEditor(e) {
    return xa(
      `${this.categoryId}|${this.refundOf}|${JSON.stringify(this.borrowedRule)}`,
      o`
        <se-split-rule-editor
          .localize=${this.localize}
          .members=${this.members}
          .rule=${this.rule ?? this.defaultRule()}
          .currency=${this.currency || this.group.currency}
          .language=${this.language}
          .amount=${e}
          .payerId=${this.paidBy}
          @rule-changed=${this.takeRule}
        ></se-split-rule-editor>
      `
    );
  }
  /**
   * A name already in use was taken — the title comes with it — so take the
   * category it was last filed under too: never the amount, which is the one
   * thing that is new every time.
   */
  takeName(e) {
    e.categoryId && e.categoryId !== this.categoryId && this.categories.some((t) => t.id === e.categoryId) && this.pickCategory(new CustomEvent("value-changed", { detail: { value: e.categoryId } }));
  }
  /** Take what somebody typed into a field, and remember that they typed it. */
  typed(e, t) {
    this[e] = t, this.touched = !0;
  }
  /** Every currency a rate can be had for, and the group's, which may not be. */
  currencies() {
    return [.../* @__PURE__ */ new Set([...Ot, this.group.currency, this.currency])].sort();
  }
  /**
   * Whether the expense can be saved.
   *
   * A foreign currency with no rate cannot: the backend would refuse it, and a
   * button that sends something doomed is worse than one that waits.
   */
  canSave(e) {
    return !this.isValid(e) || this.template === void 0 && this.rate === null ? !1 : this.rhythmIsValid();
  }
  /**
   * Whether the rhythm on screen makes one, when there is one on screen.
   *
   * "Until" set to a date needs the date, and one on or after the first: the
   * backend refuses a recurring expense ending before it starts, and a button
   * that sends that is a button that fails.
   */
  rhythmIsValid() {
    return this.template === void 0 && (!this.repeating || this.refunding) ? !0 : this.endsOnADate ? this.endsOn !== "" && this.endsOn >= this.date : !0;
  }
  /** The last day, as the backend takes it: null for no end. */
  endsOnValue() {
    return this.endsOnADate && this.endsOn !== "" ? this.endsOn : null;
  }
  /**
   * Whether what is on screen makes an expense.
   *
   * Either sign will do; nothing at all will not. Zero is not a small expense,
   * it is no expense, and a minus on its own is somebody halfway through typing.
   */
  isValid(e) {
    return this.expenseTitle.trim() === "" || e === null || e === 0 || !this.paidBy || this.members.length === 0 ? !1 : this.resolved(e) !== null;
  }
  /**
   * Open the refund on the split its purchase was borne under.
   *
   * **The rule first, and the shares only as a fallback.** A purchase's rule is
   * what was meant — "equally", "60/40", "10 of it between the two of you" — and
   * resolving it against the refund gives what anybody would expect: 15,00 given
   * back on something shared equally is 7,50 and 7,50.
   *
   * Reading the stored shares instead gets that wrong, and the reason is worth
   * writing down. 6,95 split equally between two is 3,48 and 3,47, because one
   * cent will not divide. Those are not proportions anybody chose, they are a
   * rounding; taken as a ratio and stretched, they come out 7,51 and 7,49, and
   * the further the refund is from the purchase the worse the drift.
   *
   * So the shares are the fallback, for the one case a rule cannot answer:
   * amounts typed in by hand, whose rule re-resolves to the purchase's own
   * figures and so refuses any smaller total. There `apportion` is exactly right
   * — 40 borne 30/10 with 20 given back is 15/5 — because those ratios really
   * were chosen.
   *
   * Either way the result is written as a rule of exact amounts, that being the
   * vocabulary the split editor and the backend share, and its figures are in
   * whatever currency the refund is typed in: both helpers need only the ratios,
   * so nothing is converted twice.
   *
   * A default and not a lock: the editor underneath stays open, and the moment
   * somebody touches it their rule replaces this one — and is then left alone.
   * Re-apportioning on every keystroke is right for a split borrowed from a
   * purchase, whose exact amounts stop adding up the moment the figure above
   * them moves; on a split the reader typed it would throw their work away and,
   * the editor reading its rule only once, throw it away behind their back.
   * `borrowing` is the one gesture that overrules that: naming a purchase asks
   * for its split in so many words.
   */
  applyRefundSplit(e = !1) {
    const t = this.expenses.find((i) => i.id === this.refundOf), r = this.signedAmount();
    if (t === void 0 || r === null || r >= 0 || this.ownSplit && !e)
      return;
    const a = this.refundRule(t, Math.abs(r));
    a !== null && (this.rule = a, this.borrowedRule = a, this.ownSplit = !1);
  }
  /**
   * The rule a refund of `size` should open on, the way its purchase was borne.
   *
   * **The purchase's own rule, handed over as a rule** — not resolved into the
   * figures it happens to produce. That distinction is the whole of this method.
   * Writing the figures down instead gives the same summary and a different
   * answer under "Modify": an expense shared equally would open its editor on two
   * hand-typed amounts, saying somebody chose 3,48 and 3,47 when what they chose
   * was "equally". Reopen it on a rule and it says what it meant.
   *
   * A purchase with no rule of its own was split equally by whatever the category
   * or the group said at the time. That is spelled out here rather than left
   * null, since null would fall through to *this* dialog's default, which is the
   * rule in force today and not the one that was applied then.
   *
   * The fallback is for the one case a rule cannot answer: amounts typed in by
   * hand, whose rule re-resolves to the purchase's own figures and so refuses any
   * smaller total. There the stored shares really are the proportions somebody
   * chose, so `apportion` scales them and they are written back as amounts —
   * which is what they were.
   *
   * Null when neither can answer, leaving the split as the reader left it rather
   * than replacing it with a guess — and a purchase borne in part by somebody
   * who has since left the project is one of those: a refund cannot be split
   * between people it may not name, and a rule naming them resolves to nothing
   * at all.
   */
  refundRule(e, t) {
    const r = e.split_rule ?? {
      envelope: null,
      participants: null,
      remainder: { members: null, fixed: {}, percent: {} }
    };
    if (this.resolvedWith(r, t) !== null)
      return r;
    const a = new Set(this.members.map((n) => n.id)), i = {};
    for (const n of e.shares ?? [])
      if (n.amount !== 0) {
        if (!a.has(n.member_id))
          return null;
        i[n.member_id] = n.amount;
      }
    const s = wa(i, t);
    return s === null ? null : {
      envelope: 0,
      participants: null,
      remainder: { members: Object.keys(s), fixed: s, percent: {} }
    };
  }
  /**
   * The way through to the purchase this refund gives money back on.
   *
   * The refund has named it and shown it since the picker arrived, and there
   * was no way to go and read it — the one thing somebody looking at a refund
   * of 15,00 wants next is what the 60,00 was.
   *
   * Only when there is somewhere to go: a purchase since deleted, one this
   * reader may not open, or one the picker above no longer offers gets no link
   * at all. A link that does nothing is worse than a line of plain text, which
   * is what the journal decided too.
   */
  renderJump() {
    if (!this.mayReachPurchase())
      return c;
    const e = this.leavingTo === this.refundOf;
    return o`
      <button class="link jump" @click=${() => this.jumpTo(this.refundOf)}>
        ${this.localize(e ? "confirm_leave" : "open_purchase")}
      </button>
    `;
  }
  /**
   * One refund of this purchase, and the way through to it.
   *
   * The other end of the same journey: a purchase says what has come back on
   * it, and "which one was that" is the question the section raises by
   * answering the first one. A button only when there is somewhere to go, and
   * a chevron to say so — the journal's rule, and the journal's mark for it.
   */
  renderRefund(e) {
    const t = Mt(e, this);
    if (!this.mayOpen(e.id))
      return o`<div class="refund expense-row">${t}</div>`;
    const r = this.leavingTo === e.id;
    return o`
      <button
        class=${`refund refund-button expense-row ${r ? "arming" : ""}`}
        @click=${() => this.jumpTo(e.id)}
      >
        ${t}
        <span class="chevron" aria-hidden="true">›</span>
      </button>
    `;
  }
  /** Whether an expense is there to be opened, and this reader's to open. */
  mayOpen(e) {
    return e !== "" && this.openable.includes(e);
  }
  /**
   * The purchases this refund may be given back on.
   *
   * Purchases only, and never this expense itself: a refund of a refund says
   * nothing anybody means, and the backend refuses both. Read in one place
   * because the picker and the way through to what it names have to agree on
   * what is on offer.
   */
  refundTargets() {
    return this.expenses.filter(
      (e) => e.amount > 0 && e.id !== this.expense?.id
    );
  }
  /**
   * Whether the purchase this refund names is one there is a way through to.
   *
   * Openable, and still among what the picker offers: a purchase turned into a
   * refund since, or deleted, drops out of that list, and the field says so in
   * its own words. A way through to it underneath would point at something the
   * reader has just been told is not there.
   */
  mayReachPurchase() {
    return this.mayOpen(this.refundOf) && this.refundTargets().some((e) => e.id === this.refundOf);
  }
  /**
   * The jumps that can be asked for from where the dialog currently stands.
   *
   * What is armed has to still be on screen. Picking another purchase, turning
   * the amount back round, or folding the refunds away all leave a warning
   * standing over a question nobody is being asked any more.
   */
  visibleTargets(e) {
    const t = e && this.mayReachPurchase() ? [this.refundOf] : [];
    this.showRefunds && t.push(...this.refunds.map((a) => a.id));
    const r = t.filter((a) => this.mayOpen(a));
    return this.mayReachRecurring() && r.push(this.recurring.id), r;
  }
  /**
   * Open another expense, closing this one on the way.
   *
   * Dialog to dialog, as the journal already goes: two stacked would leave no
   * way back that is not a guess, and the purchase you asked for is inside the
   * one opening.
   *
   * Asked about first when there is something to lose. Leaving by Cancel or by
   * the phone's back button drops what was typed and always has — but those say
   * "leave" and this says "open that one", and somebody who has just corrected
   * an amount is not asking for it to be thrown away. Armed once, in place, the
   * way a deletion is.
   *
   * `recurring` when it is the recurring expense this one came from that is
   * asked for, which the page opens in its own errand of this dialog.
   */
  jumpTo(e, t = !1) {
    if (this.leavingTo !== e && this.touched) {
      this.leavingTo = e, this.confirmingDelete = !1;
      return;
    }
    this.dispatchEvent(
      new CustomEvent(t ? "open-recurring" : "open-expense", {
        detail: t ? { recurringId: e } : { expenseId: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /**
   * Add the expense: on its own, as an occurrence answered, or as the first of
   * a recurring expense set up with it.
   */
  async create(e) {
    if (this.occurrence)
      return this.api.createExpense({
        ...e,
        recurring_id: this.occurrence.id,
        // The day it fell due, which is not the date typed when somebody moved
        // it: that one is the expense's, this one says which occurrence it was.
        occurrence: this.occurrence.next_due
      });
    if (!this.repeating || this.refunding)
      return this.api.createExpense(e);
    const { refund_of: t, ...r } = e, { expense: a } = await this.api.createRecurring({
      ...r,
      every: this.every,
      unit: this.unit,
      ends_on: this.endsOnValue(),
      // The split to propose each time: the reader's own when they set one,
      // otherwise nothing, so the category's and then the group's are read
      // afresh at every occurrence rather than frozen as they stand today.
      rule: this.ownSplit ? this.rule : null
    });
    return a;
  }
  /** Save a recurring expense, sending only what changed (`recurringChanges`). */
  async saveTemplate(e) {
    const t = Ie(this.amountInput);
    if (t === null || t <= 0)
      return;
    const r = Js(
      e,
      {
        title: this.expenseTitle.trim(),
        description: this.description.trim() || null,
        amount: Math.abs(t),
        currency: this.currency || this.group.currency,
        paid_by_member_id: this.paidBy,
        category_id: this.categoryId || null,
        every: this.every,
        unit: this.unit,
        ends_on: this.endsOnValue(),
        paused: this.paused,
        next_due: this.date
      },
      { own: this.ownSplit, rule: this.rule }
    );
    await this.run(async () => {
      Object.keys(r).length > 0 && await this.api.updateRecurring(e.id, r), this.announce("expense-saved");
    });
  }
  /** Run a call with the buttons held, and say what went wrong if it did. */
  async run(e) {
    this.busy = !0, this.error = void 0;
    try {
      await e();
    } catch (t) {
      this.error = C(t, this.localize);
    } finally {
      this.busy = !1;
    }
  }
  announce(e) {
    this.dispatchEvent(new CustomEvent(e, { bubbles: !0, composed: !0 }));
  }
};
_.styles = [
  j,
  _r,
  x`
      .split-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .summary {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 14px;
        font-size: 13px;
        padding: 6px 0 2px;
      }

      .who strong {
        font-variant-numeric: tabular-nums;
        margin-left: 4px;
      }

      .editor[hidden] {
        display: none;
      }

      /*
       * A hairline where the column changes errand: the general fields, then
       * how they are split, then — when editing — the past being read. The
       * three ran into one another, and the stack gap gives each rule air on
       * either side. Drawn between general and split for every expense, since a
       * new one has that boundary too; the one before the history only when
       * there is a history.
       */
      .rule {
        height: 1px;
        background: var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      /* A label and the link that unfolds it, as se-entity-history wears. */
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      /*
       * The frame a refund's row sits in here. The picker's is a button with
       * the payer's colour down its side, because there it is a choice; this
       * one is a line, held apart from its neighbours the way the picker's list
       * holds its own.
       */
      .refund {
        padding: 8px 0;
      }

      .refund + .refund {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      /* A line that leads somewhere, dressed as the journal dresses its own. */
      .refund-button {
        width: 100%;
        border: none;
        background: none;
        color: inherit;
        cursor: pointer;
      }

      .refund-button:hover {
        background: var(--secondary-background-color, #f6f6f6);
      }

      /*
       * Armed, and wearing the colour of the banner that has just appeared over
       * the dialog. The delete says what it is about to do by changing the word
       * on its button; a row has no word of its own to change — every part of it
       * is a fact about the refund — so it says it in the one way left, and says
       * it in the same colour as the sentence asking about it.
       */
      .refund-button.arming {
        color: var(--error-color, #db4437);
      }

      .chevron {
        flex: 0 0 auto;
        color: var(--secondary-text-color);
      }

      /*
       * The way to the purchase, under the field that names it. On its own
       * line, as "+ add a description" is: a link tucked against the side of a
       * field reads as part of the control rather than as somewhere to go.
       */
      .jump {
        margin-top: 6px;
      }

      /* A box ticked and what it says, on one line, the way the category
         dialog asks whether it is the default. */
      .switch {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 15px;
        cursor: pointer;
      }

      /* "Repeat" folds like a section: one line saying whether and how
         often, the controls under it on request. A line above only: the
         rule before the split closes it, and a second one would double it. */
      .fold {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .fold-row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 12px 0;
        border: none;
        background: none;
        color: var(--primary-text-color);
        font-family: inherit;
        font-size: 15px;
        text-align: start;
      }

      button.fold-row {
        cursor: pointer;
      }

      .fold-icon,
      .fold-chevron {
        color: var(--secondary-text-color);
      }

      .fold-icon.on,
      .fold-value.on {
        color: var(--primary-color, #03a9f4);
      }

      .fold-title {
        flex: 1;
        min-width: 0;
      }

      .fold-value {
        color: var(--secondary-text-color);
        text-align: end;
      }

      .fold-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding-bottom: 14px;
      }

      /* "Every ‹ 2 › weeks", read as the sentence it is. */
      .every {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      /* "Every", then how many and of what: the count is a stepper rather than
         a field, since nobody repeats anything every 37 weeks and a keyboard
         coming up for one digit hides the rest of the dialog. */
      .stepper {
        display: flex;
        align-items: center;
        flex: none;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
      }

      .stepper button {
        width: 32px;
        height: 36px;
        border: none;
        background: none;
        color: var(--primary-text-color);
        font-size: 18px;
        cursor: pointer;
      }

      .stepper button:disabled {
        color: var(--disabled-text-color, #bdbdbd);
        cursor: default;
      }

      .stepper span {
        min-width: 22px;
        text-align: center;
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }

      .hint {
        font-size: 13px;
      }
    `
];
f([
  l({ attribute: !1 })
], _.prototype, "api", 2);
f([
  l({ attribute: !1 })
], _.prototype, "localize", 2);
f([
  l({ attribute: !1 })
], _.prototype, "group", 2);
f([
  l({ attribute: !1 })
], _.prototype, "members", 2);
f([
  l({ attribute: !1 })
], _.prototype, "categories", 2);
f([
  l({ attribute: !1 })
], _.prototype, "expense", 2);
f([
  l({ attribute: !1 })
], _.prototype, "expenses", 2);
f([
  l({ attribute: !1 })
], _.prototype, "refunds", 2);
f([
  l({ attribute: !1 })
], _.prototype, "openable", 2);
f([
  l({ type: String })
], _.prototype, "meId", 2);
f([
  l({ type: Boolean })
], _.prototype, "startRefund", 2);
f([
  l({ attribute: !1 })
], _.prototype, "occurrence", 2);
f([
  l({ attribute: !1 })
], _.prototype, "template", 2);
f([
  l({ attribute: !1 })
], _.prototype, "recurring", 2);
f([
  l({ type: Boolean })
], _.prototype, "recurringEditable", 2);
f([
  l({ type: String })
], _.prototype, "language", 2);
f([
  u()
], _.prototype, "repeating", 2);
f([
  u()
], _.prototype, "repeatOpen", 2);
f([
  u()
], _.prototype, "every", 2);
f([
  u()
], _.prototype, "unit", 2);
f([
  u()
], _.prototype, "endsOn", 2);
f([
  u()
], _.prototype, "endsOnADate", 2);
f([
  u()
], _.prototype, "paused", 2);
f([
  u()
], _.prototype, "confirmingStop", 2);
f([
  u()
], _.prototype, "expenseTitle", 2);
f([
  u()
], _.prototype, "description", 2);
f([
  u()
], _.prototype, "amountInput", 2);
f([
  u()
], _.prototype, "refunding", 2);
f([
  u()
], _.prototype, "paidBy", 2);
f([
  u()
], _.prototype, "date", 2);
f([
  u()
], _.prototype, "categoryId", 2);
f([
  u()
], _.prototype, "rule", 2);
f([
  u()
], _.prototype, "borrowedRule", 2);
f([
  u()
], _.prototype, "ownSplit", 2);
f([
  u()
], _.prototype, "refundOf", 2);
f([
  u()
], _.prototype, "showRefunds", 2);
f([
  u()
], _.prototype, "leavingTo", 2);
f([
  u()
], _.prototype, "touched", 2);
f([
  u()
], _.prototype, "busy", 2);
f([
  u()
], _.prototype, "error", 2);
f([
  u()
], _.prototype, "confirmingDelete", 2);
f([
  u()
], _.prototype, "editingSplit", 2);
f([
  u()
], _.prototype, "showDescription", 2);
f([
  u()
], _.prototype, "currency", 2);
f([
  u()
], _.prototype, "rate", 2);
_ = f([
  $("se-expense-dialog")
], _);
var yn = Object.defineProperty, bn = Object.getOwnPropertyDescriptor, te = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? bn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && yn(t, r, i), i;
};
const vn = [
  "created_by_member_id",
  "paid_by_member_id",
  "from_member_id",
  "to_member_id"
];
let L = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.categories = [], this.expenses = [], this.payments = [], this.openable = [], this.meId = null, this.mayEditOthers = !1, this.language = "en", this.restore = async (e) => {
      const { entityType: t, entityId: r } = e.detail;
      this.error = void 0;
      try {
        t === "expense" ? await this.api.restoreExpense(this.group.id, r) : await this.api.restorePayment(this.group.id, r), this.dispatchEvent(
          new CustomEvent("history-restored", { bubbles: !0, composed: !0 })
        );
      } catch (a) {
        this.error = C(a, this.localize);
      }
    }, this.close = () => {
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.load();
  }
  render() {
    const e = this.localize;
    return o`
      <se-dialog
        open
        heading=${e("group_history")}
        .localize=${this.localize}
        @dialog-closed=${this.close}
      >
        ${this.error ? o`<div class="error">${this.error}</div>` : c}
        ${this.renderBody()}

        <se-button slot="actions" variant="text" @click=${this.close}>
          ${e("close")}
        </se-button>
      </se-dialog>
    `;
  }
  renderBody() {
    return this.revisions ? o`
      <se-history
        withSubject
        .restorable=${this.restorable()}
        .localize=${this.localize}
        .revisions=${this.revisions}
        .members=${this.members}
        .categories=${this.categories}
        .expenses=${this.expenses}
        .payments=${this.payments}
        .openable=${this.openable}
        .meId=${this.meId}
        .currency=${this.group.currency}
        .language=${this.language}
        @revision-restored=${this.restore}
      ></se-history>
    ` : this.error ? c : o`<div class="muted">${this.localize("loading")}</div>`;
  }
  /**
   * Which deleted entries this reader may bring back, by id.
   *
   * The same rule as editing one, which is what the backend applies to a
   * restore: yours when you entered it or it was about you, anybody's when the
   * project lets its members touch what is not theirs. Asked of the deletion,
   * because there is no row left to ask — it froze exactly these names, the way
   * se-history reads the amount off it.
   *
   * A deletion from before there were snapshots does not say who entered it, so
   * it only reads as yours when the money was. The backend reads the very same
   * frozen state, so the two say the same thing rather than nearly the same.
   */
  restorable() {
    const e = [], t = /* @__PURE__ */ new Set();
    for (const r of this.revisions ?? [])
      r.action !== "deleted" || t.has(r.entity_id) || (t.add(r.entity_id), this.mayRestore(r) && e.push(r.entity_id));
    return e;
  }
  /** Whether the state a deletion froze names this reader. */
  mayRestore(e) {
    if (this.mayEditOthers)
      return !0;
    if (this.meId === null)
      return !1;
    const t = new Map(e.changes.map((r) => [r.field, r.before]));
    return vn.some((r) => t.get(r) === this.meId);
  }
  async load() {
    try {
      this.revisions = await this.api.listRevisions(this.group.id);
    } catch (e) {
      this.error = C(e, this.localize);
    }
  }
};
L.styles = j;
te([
  l({ attribute: !1 })
], L.prototype, "api", 2);
te([
  l({ attribute: !1 })
], L.prototype, "localize", 2);
te([
  l({ attribute: !1 })
], L.prototype, "group", 2);
te([
  l({ attribute: !1 })
], L.prototype, "members", 2);
te([
  l({ attribute: !1 })
], L.prototype, "categories", 2);
te([
  l({ attribute: !1 })
], L.prototype, "expenses", 2);
te([
  l({ attribute: !1 })
], L.prototype, "payments", 2);
te([
  l({ attribute: !1 })
], L.prototype, "openable", 2);
te([
  l({ type: String })
], L.prototype, "meId", 2);
te([
  l({ type: Boolean })
], L.prototype, "mayEditOthers", 2);
te([
  l({ type: String })
], L.prototype, "language", 2);
te([
  u()
], L.prototype, "revisions", 2);
te([
  u()
], L.prototype, "error", 2);
L = te([
  $("se-history-dialog")
], L);
var wn = Object.defineProperty, xn = Object.getOwnPropertyDescriptor, R = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? xn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && wn(t, r, i), i;
};
let T = class extends w {
  constructor() {
    super(...arguments), this.meId = null, this.permissions = [], this.haUsers = [], this.members = [], this.memberships = [], this.newName = "", this.loading = !0, this.dirty = !1, this.pastMembers = [], this.addGuest = async () => {
      this.busy = "new", this.error = void 0;
      try {
        await this.api.createMember({
          name: this.newName.trim(),
          group_id: this.groupId
        }), this.newName = "", this.dirty = !0, await this.load();
      } catch (e) {
        this.error = C(e, this.localize);
      } finally {
        this.busy = void 0;
      }
    }, this.close = () => {
      this.dispatchEvent(
        new CustomEvent(this.dirty ? "members-changed" : "dialog-cancelled", {
          bubbles: !0,
          composed: !0
        })
      );
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.load();
  }
  render() {
    const e = this.localize;
    return o`
      <se-dialog
        open
        heading=${e("members")}
        .localize=${this.localize}
        @dialog-closed=${this.close}
      >
        ${this.loading ? o`<div class="empty">${e("loading")}</div>` : o`
              <div>
                ${this.error ? o`<div class="error">${this.error}</div>` : c}
                ${this.renderAccounts()} ${this.renderGuests()}
              </div>
            `}

        <se-button slot="actions" variant="text" @click=${this.close}>
          ${e("close")}
        </se-button>
      </se-dialog>
    `;
  }
  renderAccounts() {
    const e = this.localize;
    return o`
      <div class="section">
        <h3>${e("ha_accounts")}</h3>
        <div class="muted">${e("ha_accounts_hint")}</div>

        ${this.haUsers.length === 0 ? o`<div class="empty">${e("no_ha_accounts")}</div>` : this.haUsers.map((t) => this.renderAccount(t))}
      </div>
    `;
  }
  renderAccount(e) {
    const t = this.memberForUser(e.id), r = this.isAdmin(t), a = t !== void 0 && t.id === this.meId, i = this.mayManage() || a;
    return o`
      <div class="row">
        <!--
          live(), and it is not a nicety.

          A finger flips the box itself, and Lit only writes a property back
          when the value it renders has changed. Both sides say "in the group",
          so it writes nothing and the box keeps the flip — showing somebody out
          who is still in, until the dialog is thrown away and built again. The
          member reappearing "ticked" next time was not the tick coming back: it
          was the only moment the truth got a word in.

          live() compares against the DOM rather than against the last render,
          so the box can never drift from what the backend says. Which matters
          most on the path nobody tries: a removal that fails leaves the data
          alone, and without this the box would stay wrong and quietly claim it
          had worked.
        -->
        <input
          type="checkbox"
          .checked=${Jt(t !== void 0)}
          ?disabled=${r || !i || this.busy !== void 0}
          title=${r ? this.localize("admin_locked") : ""}
          @change=${() => this.toggleAccount(e, t)}
        />
        <!--
          Seeded on the member, never on the account: an automatic colour is
          derived from the member id everywhere else — expense rows, balances,
          statistics — so seeding it here on the Home Assistant account gave the
          same person two different colours. An account not in the group has no
          member to seed on yet, and its colour is only a preview until it does.
        -->
        ${this.renderEditableAvatar(t, e.name, t?.id ?? e.id)}
        <span class="name">${e.name}</span>
        ${r ? o`<span class="tag">${this.localize("role_admin")}</span>` : c}
        ${this.renderHandOver(t, r)}
      </div>
      ${this.renderAppearance(t)}
    `;
  }
  /**
   * Hand the project to somebody else, who becomes its admin.
   *
   * The admin's alone, and offered only on an account that is in the project
   * and can log in: a member without one would hold every right nobody can
   * exercise, and the backend refuses it — so the panel does not ask.
   *
   * Confirmed once, because it cannot be taken back by the person doing it: you
   * become an ordinary member, and only the new admin can hand it on again.
   */
  renderHandOver(e, t) {
    return this.myRole() !== "admin" || !e || t ? c : this.handingTo === e.id ? o`
        <se-button
          variant="text"
          class="danger"
          ?disabled=${this.busy !== void 0}
          @click=${() => this.handOver(e)}
        >
          ${this.localize("confirm_delete")}
        </se-button>
      ` : o`
      <se-button
        variant="text"
        ?disabled=${this.busy !== void 0}
        title=${this.localize("confirm_make_admin")}
        @click=${() => this.handOver(e)}
      >
        ${this.localize("make_admin")}
      </se-button>
    `;
  }
  async handOver(e) {
    if (this.handingTo !== e.id) {
      this.handingTo = e.id;
      return;
    }
    this.busy = e.id, this.error = void 0, this.handingTo = void 0;
    try {
      await this.api.transferAdmin(this.groupId, e.id), this.dirty = !0, await this.load();
    } catch (t) {
      this.error = C(t, this.localize);
    } finally {
      this.busy = void 0;
    }
  }
  /**
   * A member's avatar, clickable to change how they look.
   *
   * The avatar is where the colour and the photo actually show up, so it is the
   * obvious thing to press. Members with no account yet have nothing to change.
   *
   * Your own look is always yours. Somebody else's is managing the members, and
   * where the project does not allow it the avatar is a plain circle: a panel
   * that opened and then refused to save would read as a broken panel rather
   * than as a shut door.
   */
  renderEditableAvatar(e, t, r) {
    const a = F(e, t, r), i = e && (e.id === this.meId || this.mayManage());
    return !e || !i ? a : o`
      <button
        class="avatar-button"
        title=${this.localize("pick_color")}
        @click=${() => this.toggleAppearance(e.id)}
      >
        ${a}
      </button>
    `;
  }
  /**
   * How a member looks: the coloured initials, or their Home Assistant photo.
   *
   * The photo is only offered when there is one to offer — an account whose
   * person carries a picture. With none, the choice is moot and the panel is
   * just the palette, exactly as it always was. The colour goes on hiding once
   * a photo is what shows, since it would tint nothing.
   */
  renderAppearance(e) {
    if (!e || this.editing !== e.id)
      return c;
    const t = this.localize, r = ka(e.user_id, this.hass);
    return o`
      <div class="appearance">
        ${r ? o`
              <div class="modes">
                <button
                  class=${e.use_ha_avatar ? "" : "on"}
                  ?disabled=${this.busy !== void 0}
                  @click=${() => this.setAvatarMode(e, !1)}
                >
                  ${t("avatar_initials")}
                </button>
                <button
                  class=${e.use_ha_avatar ? "on" : ""}
                  ?disabled=${this.busy !== void 0}
                  @click=${() => this.setAvatarMode(e, !0)}
                >
                  ${t("avatar_photo")}
                </button>
              </div>
            ` : c}
        ${e.use_ha_avatar && r ? c : o`
              <!--
                live(), for the same reason as the box above: the picker writes
                its own value before it tells anybody, so a save the backend
                refuses leaves it showing a colour nobody stored — next to an
                avatar still drawn in the old one, with nothing saying which is
                true. Compared against the DOM, the stored colour comes back.
              -->
              <se-color-picker
                .localize=${this.localize}
                .value=${Jt(e.color)}
                .fallback=${ze(e.id)}
                @value-changed=${(a) => this.tint(e, a.detail.value)}
              ></se-color-picker>
            `}
      </div>
    `;
  }
  toggleAppearance(e) {
    this.editing = this.editing === e ? void 0 : e;
  }
  async tint(e, t) {
    await this.saveMember(e, { color: t });
  }
  async setAvatarMode(e, t) {
    e.use_ha_avatar !== t && await this.saveMember(e, { use_ha_avatar: t });
  }
  async saveMember(e, t) {
    this.busy = e.id, this.error = void 0;
    try {
      await this.api.updateMember(this.groupId, e.id, t), this.dirty = !0, await this.load();
    } catch (r) {
      this.error = C(r, this.localize);
    } finally {
      this.busy = void 0;
    }
  }
  renderGuests() {
    const e = this.localize, t = this.members.filter((a) => a.user_id === null), r = this.pastMembers.filter(
      (a) => a.user_id === null && !t.some((i) => i.id === a.id)
    );
    return o`
      <div class="section">
        <h3>${e("guests")}</h3>
        <div class="muted">${e("guests_hint")}</div>

        ${t.map(
      (a) => o`
            <div class="row">
              ${this.renderEditableAvatar(a, a.name, a.id)}
              <span class="name">${a.name}</span>
              ${this.confirming === a.id ? o`<span class="confirm">${e("confirm_remove")}</span>` : c}
              <!--
                A guest has no account, so they are never you: removing one is
                always managing the members, and the project has to allow it.
              -->
              ${this.mayManage() ? o`<button
                    class=${`remove ${this.confirming === a.id ? "danger" : ""}`}
                    ?disabled=${this.busy !== void 0}
                    aria-label=${e("remove_member")}
                    @click=${() => this.removeGuest(a)}
                  >
                    ×
                  </button>` : c}
            </div>
            ${this.renderAppearance(a)}
          `
    )}

        ${r.map(
      (a) => o`
            <div class="row gone">
              ${F(a, a.name, a.id)}
              <span class="name">${a.name}</span>
              ${this.mayManage() ? o`<se-button
                    variant="text"
                    ?disabled=${this.busy !== void 0}
                    @click=${() => this.restoreGuest(a)}
                  >
                    ${e("restore_member")}
                  </se-button>` : c}
            </div>
          `
    )}
        ${this.mayManage() ? o`<div class="add">
              <se-field
                .label=${e("member_name")}
                .value=${this.newName}
                placeholder="Clara"
                @value-changed=${(a) => this.newName = a.detail.value}
              ></se-field>
              <se-button
                variant="text"
                ?disabled=${this.busy !== void 0 || this.newName.trim() === ""}
                @click=${this.addGuest}
              >
                ${e("add")}
              </se-button>
            </div>` : c}
      </div>
    `;
  }
  memberForUser(e) {
    return this.members.find((t) => t.user_id === e);
  }
  /**
   * The admin stays: the backend refuses to let them out of their own group.
   *
   * Handing it on is the way out, and it is offered on every other row.
   */
  isAdmin(e) {
    return e ? this.memberships.some(
      (t) => t.member_id === e.id && t.left_at === null && t.role === "admin"
    ) : !1;
  }
  /**
   * What the reader is here, read from the memberships this dialog has loaded.
   *
   * Not inherited from the page, and that is the point: handing the project on
   * makes you an ordinary member while the dialog is still open, and the page
   * only hears about it on close. Kept stale, the panel goes on offering the
   * admin's buttons to somebody the backend now refuses — and a button that
   * always errors is worse than no button.
   */
  myRole() {
    return this.meId === null ? null : this.memberships.find(
      (e) => e.member_id === this.meId && e.left_at === null
    )?.role ?? null;
  }
  /**
   * Whether the project lets the reader touch anybody but themselves.
   *
   * The same rule the page applies, on the standing this dialog just read: the
   * admin passes through everything, everybody else only what the project
   * allows. Handing the project on therefore takes the guests away with it.
   */
  mayManage() {
    return this.myRole() === "admin" || this.permissions.includes("manage_members");
  }
  async load() {
    this.error = void 0;
    try {
      const [e, t, r, a] = await Promise.all([
        this.api.listHaUsers(),
        this.api.listMembers(this.groupId),
        this.api.listMembers(this.groupId, !0),
        this.api.listMemberships(this.groupId)
      ]);
      this.haUsers = e, this.members = ft(t, this.hass), this.pastMembers = ft(r, this.hass), this.memberships = a;
    } catch (e) {
      this.error = C(e, this.localize);
    } finally {
      this.loading = !1;
    }
  }
  /**
   * Put an account in the project, or take it out. Straight away.
   *
   * There used to be a confirmation here — a first press armed it, a second
   * carried it out — and it was the whole of the bug. A box flips under the
   * finger before anybody is asked anything, so the question always arrives
   * after the answer looks given; and nothing on the row said one was pending,
   * so the honest reading of the screen was "done", and it was not.
   *
   * A checkbox is a state, not a command, and confirming a state cannot be made
   * to work. Nor is there anything to protect: taking somebody out only ends
   * their membership. Their expenses stay, their balance stays, and ticking the
   * box again returns the very same member — `link_user` hands back the one the
   * account already has, name and colour and all. The undo is the same gesture.
   *
   * The guests keep their confirmation, where a × is a command and asking twice
   * is what a command is for.
   */
  async toggleAccount(e, t) {
    this.busy = e.id, this.error = void 0;
    try {
      if (t) {
        if (await this.api.removeMemberFromGroup(this.groupId, t.id), t.id === this.meId) {
          this.dirty = !0, this.close();
          return;
        }
      } else
        await this.api.createMember({
          name: e.name,
          group_id: this.groupId,
          user_id: e.id
        });
      this.dirty = !0, await this.load();
    } catch (r) {
      this.error = C(r, this.localize);
    } finally {
      this.busy = void 0;
    }
  }
  async removeGuest(e) {
    if (this.confirming !== e.id) {
      this.confirming = e.id;
      return;
    }
    this.busy = e.id, this.error = void 0, this.confirming = void 0;
    try {
      await this.api.removeMemberFromGroup(this.groupId, e.id), this.dirty = !0, await this.load();
    } catch (t) {
      this.error = C(t, this.localize);
    } finally {
      this.busy = void 0;
    }
  }
  /** Bring a hidden guest back: they were never deleted, only set aside. */
  async restoreGuest(e) {
    this.busy = e.id, this.error = void 0;
    try {
      await this.api.addMemberToGroup(this.groupId, e.id), this.dirty = !0, await this.load();
    } catch (t) {
      this.error = C(t, this.localize);
    } finally {
      this.busy = void 0;
    }
  }
};
T.styles = [
  j,
  x`
      .section + .section {
        margin-top: 20px;
      }

      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 0;
      }

      .row + .row {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .row .name {
        flex: 1;
        font-size: 14px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .add {
        display: flex;
        align-items: flex-end;
        gap: 8px;
        margin-top: 8px;
      }

      .add se-field {
        flex: 1;
      }

      /* A bare wrapper so the avatar itself stays clickable, whether it shows
         initials or a photo, without a button's own chrome around it. */
      .avatar-button {
        border: none;
        background: none;
        padding: 0;
        cursor: pointer;
        border-radius: 50%;
        font-family: inherit;
      }

      .appearance {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 4px 0 12px 48px;
      }

      /* The two ways a member can look, offered side by side. */
      .modes {
        display: inline-flex;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        overflow: hidden;
        align-self: flex-start;
      }

      .modes button {
        border: none;
        background: none;
        cursor: pointer;
        font-family: inherit;
        font-size: 13px;
        padding: 6px 12px;
        color: var(--secondary-text-color);
      }

      .modes button + button {
        border-left: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .modes button.on {
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
      }

      .gone {
        opacity: 0.55;
      }

      .confirm {
        font-size: 12px;
        color: var(--error-color, #db4437);
      }

      .remove.danger {
        color: var(--error-color, #db4437);
        font-weight: 700;
      }

      .remove {
        background: none;
        border: none;
        color: var(--secondary-text-color);
        font-size: 18px;
        cursor: pointer;
        padding: 0 4px;
      }
    `
];
R([
  l({ attribute: !1 })
], T.prototype, "api", 2);
R([
  l({ attribute: !1 })
], T.prototype, "hass", 2);
R([
  l({ attribute: !1 })
], T.prototype, "localize", 2);
R([
  l({ type: String })
], T.prototype, "groupId", 2);
R([
  l({ type: String })
], T.prototype, "meId", 2);
R([
  l({ attribute: !1 })
], T.prototype, "permissions", 2);
R([
  u()
], T.prototype, "haUsers", 2);
R([
  u()
], T.prototype, "members", 2);
R([
  u()
], T.prototype, "memberships", 2);
R([
  u()
], T.prototype, "newName", 2);
R([
  u()
], T.prototype, "loading", 2);
R([
  u()
], T.prototype, "busy", 2);
R([
  u()
], T.prototype, "error", 2);
R([
  u()
], T.prototype, "dirty", 2);
R([
  u()
], T.prototype, "editing", 2);
R([
  u()
], T.prototype, "confirming", 2);
R([
  u()
], T.prototype, "handingTo", 2);
R([
  u()
], T.prototype, "pastMembers", 2);
T = R([
  $("se-member-dialog")
], T);
var $n = Object.defineProperty, kn = Object.getOwnPropertyDescriptor, D = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? kn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && $n(t, r, i), i;
};
let E = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.expenses = [], this.categories = [], this.openable = [], this.initialKind = "reimbursement", this.language = "en", this.fromMember = "", this.toMember = "", this.amountInput = "", this.description = "", this.showDescription = !1, this.date = ya(), this.busy = !1, this.confirmingDelete = !1, this.kind = "reimbursement", this.currency = "", this.rate = null, this.expenseId = "", this.touched = !1, this.pickCurrency = (e) => {
      this.currency = e.target.value, this.rate = this.currency === this.group.currency ? oe : null, this.touched = !0;
    }, this.handleRate = (e) => {
      (e.detail.currency !== this.currency || e.detail.rate !== this.rate) && (this.touched = !0), this.currency = e.detail.currency, this.rate = e.detail.rate;
    }, this.pickFirstMember = (e) => {
      this.kind === "debt" ? this.toMember = e.detail.value : this.fromMember = e.detail.value, this.touched = !0;
    }, this.pickSecondMember = (e) => {
      this.kind === "debt" ? this.fromMember = e.detail.value : this.toMember = e.detail.value, this.touched = !0;
    }, this.pickKind = (e) => {
      const t = e.detail.value;
      t !== this.kind && (this.kind = t, this.touched = !0, [this.fromMember, this.toMember] = [this.toMember, this.fromMember]);
    }, this.pickExpense = (e) => {
      this.expenseId = e.detail.value, this.touched = !0, this.leavingTo = void 0;
    }, this.cancel = () => {
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    }, this.submit = async () => {
      const e = Ie(this.amountInput);
      if (e === null)
        return;
      this.busy = !0, this.error = void 0;
      const t = {
        group_id: this.group.id,
        from_member_id: this.fromMember,
        to_member_id: this.toMember,
        amount: e,
        payment_date: ur(this.date),
        description: this.description.trim() || null,
        currency: this.currency || this.group.currency,
        kind: this.kind,
        // The rate the panel showed and had accepted, whatever it comes to — one
        // included, a shop or a friend quoting 1:1 being a rate somebody typed.
        // Left out, the backend fetches its own on a create and keeps the one
        // already stored on an edit, so the correction does nothing at all. Sent
        // only for foreign money, since the group's own currency converts by
        // nothing.
        ...this.rate !== null && (this.currency || this.group.currency) !== this.group.currency ? { exchange_rate: this.rate } : {},
        // Null and not omitted: on an update, leaving it out would keep a link
        // the reader has just taken off.
        expense_id: this.expenseId || null
      }, { group_id: r, ...a } = t;
      try {
        const i = this.payment ? await this.api.updatePayment(this.payment.id, a) : await this.api.createPayment(t);
        this.dispatchEvent(
          new CustomEvent("payment-saved", {
            detail: { payment: i },
            bubbles: !0,
            composed: !0
          })
        );
      } catch (i) {
        this.error = C(i, this.localize);
      } finally {
        this.busy = !1;
      }
    }, this.deletePayment = async () => {
      if (this.payment) {
        if (!this.confirmingDelete) {
          this.confirmingDelete = !0, this.leavingTo = void 0;
          return;
        }
        this.busy = !0, this.error = void 0;
        try {
          await this.api.deletePayment(this.payment.id), this.dispatchEvent(
            new CustomEvent("payment-deleted", { bubbles: !0, composed: !0 })
          );
        } catch (e) {
          this.error = C(e, this.localize), this.confirmingDelete = !1;
        } finally {
          this.busy = !1;
        }
      }
    };
  }
  connectedCallback() {
    if (super.connectedCallback(), this.payment) {
      this.fromMember = this.payment.from_member_id, this.toMember = this.payment.to_member_id, this.amountInput = lt(this.payment.amount, this.language), this.date = _t(this.payment.payment_date), this.kind = this.payment.kind, this.currency = this.payment.currency, this.rate = this.payment.exchange_rate, this.description = this.payment.description ?? "", this.expenseId = this.payment.expense_id ?? "", this.showDescription = this.description !== "";
      return;
    }
    if (this.kind = this.initialKind, this.currency = this.group.currency, this.rate = oe, this.settlement) {
      this.fromMember = this.settlement.from_member_id, this.toMember = this.settlement.to_member_id, this.amountInput = lt(this.settlement.amount, this.language);
      return;
    }
    this.members.length > 0 && (this.fromMember = this.members[0].id, this.toMember = this.members[1]?.id ?? "");
  }
  render() {
    const e = this.localize, t = Ie(this.amountInput), r = this.members.map((s) => ({ value: s.id, label: s.name })), a = this.kind === "debt", i = this.payment ? e(a ? "edit_debt" : "edit_payment") : e(a ? "new_debt" : "fab_reimburse");
    return o`
      <se-dialog
        open
        heading=${i}
        .localize=${this.localize}
        @dialog-closed=${this.cancel}
      >
        <div class="stack">
          ${this.error ? o`<div class="error">${this.error}</div>` : c}

          <se-segmented
            .label=${e("kind_label")}
            .value=${this.kind}
            .options=${[
      { value: "reimbursement", label: e("kind_reimbursement") },
      { value: "debt", label: e("kind_debt") }
    ]}
            @value-changed=${this.pickKind}
          ></se-segmented>

          <!--
            The two halves of one sentence, so they sit on one line and read as
            one. The fields swap round, the model does not: a debt names who
            owes first, because that is the sentence; whoever is owed is stored
            as the payer either way, being the one out of pocket.
          -->
          <div class="pair">
            <se-select
              .label=${e(a ? "debt_who_owes" : "from_member")}
              .value=${a ? this.toMember : this.fromMember}
              .options=${r}
              @value-changed=${this.pickFirstMember}
            ></se-select>

            <se-select
              .label=${e(a ? "debt_to_whom" : "to_member")}
              .value=${a ? this.fromMember : this.toMember}
              .options=${r}
              @value-changed=${this.pickSecondMember}
            ></se-select>
          </div>

          <div class="pair">
            <se-field
              .label=${e("amount")}
              .value=${this.amountInput}
              decimal
              required
              placeholder=${xt(20, 2, this.language)}
              @value-changed=${(s) => this.typed("amountInput", s.detail.value)}
            >
              <!-- Chosen against the figure it qualifies, as on an expense. -->
              <select
                slot="suffix"
                class="currency"
                .value=${this.currency}
                aria-label=${e("currency_label")}
                @change=${this.pickCurrency}
              >
                ${this.currencies().map(
      (s) => o`
                    <option value=${s} ?selected=${s === this.currency}>
                      ${s}
                    </option>
                  `
    )}
              </select>
            </se-field>

            <se-field
              .label=${e("date")}
              type="date"
              .language=${this.language}
              .value=${this.date}
              @value-changed=${(s) => this.typed("date", s.detail.value)}
            ></se-field>
          </div>

          <!-- Shows itself only when there is a rate to settle. -->
          <se-currency-field
            .api=${this.api}
            .localize=${this.localize}
            .groupId=${this.group.id}
            .groupCurrency=${this.group.currency}
            .currency=${this.currency}
            .on=${this.date}
            .amount=${t}
            .initialRate=${this.payment?.exchange_rate ?? null}
            .language=${this.language}
            @rate-changed=${this.handleRate}
          ></se-currency-field>

          ${this.showDescription ? o`
                <se-field
                  .label=${e("description")}
                  .value=${this.description}
                  placeholder=${e("description_placeholder")}
                  @value-changed=${(s) => this.typed("description", s.detail.value)}
                ></se-field>
              ` : o`
                <button class="link" @click=${() => this.showDescription = !0}>
                  + ${e("add_description")}
                </button>
              `}

          <!--
            What the money was about, when it was about one thing. After the
            description and before the past, which is where the expense dialog
            keeps the same picker: what a thing is comes first, what it refers
            to after.

            The placeholder is the refund's own — the same sentence says the
            same thing on both sides, and a second key holding a synonym is how
            one screen ends up wording a fact differently from another.
          -->
          <div>
            <se-expense-picker
              .localize=${this.localize}
              .label=${e("payment_expense")}
              .placeholder=${e("refund_of_nothing")}
              .value=${this.expenseId}
              .expenses=${this.expenses}
              .members=${this.members}
              .categories=${this.categories}
              .language=${this.language}
              @value-changed=${this.pickExpense}
            ></se-expense-picker>
            ${this.renderJump()}
          </div>

          <!-- Only once there is a past to read: a new one has none. -->
          ${this.payment ? o`
                <se-entity-history
                  .api=${this.api}
                  .localize=${this.localize}
                  .groupId=${this.group.id}
                  .entityId=${this.payment.id}
                  .members=${this.members}
                  .currency=${this.group.currency}
                  .paidIn=${this.payment.currency}
                  .language=${this.language}
                ></se-entity-history>
              ` : c}
        </div>

        ${this.confirmingDelete ? o`<div slot="banner" class="warning">
              ${e(
      this.kind === "debt" ? "confirm_delete_debt" : "confirm_delete_payment"
    )}
            </div>` : c}

        <!-- Only while what was armed is still what the link points at. -->
        ${this.leavingTo !== void 0 && this.leavingTo === this.expenseId ? o`<div slot="banner" class="warning">
              ${e("confirm_leave_entry")}
            </div>` : c}

        ${this.payment ? o`
              <se-button
                slot="actions"
                variant="danger"
                ?disabled=${this.busy}
                @click=${this.deletePayment}
              >
                ${this.confirmingDelete ? e("confirm_delete") : e("delete")}
              </se-button>
              <span slot="actions" class="spacer"></span>
            ` : c}
        <se-button slot="actions" variant="text" @click=${this.cancel}>
          ${e("cancel")}
        </se-button>
        <se-button
          slot="actions"
          ?disabled=${this.busy || !this.isValid(t)}
          @click=${this.submit}
        >
          ${this.payment ? e("save") : e("create")}
        </se-button>
      </se-dialog>
    `;
  }
  /**
   * Whether the payment can be saved.
   *
   * A foreign currency with no rate cannot: the backend would refuse it, and a
   * button that sends something doomed is worse than one that waits.
   */
  isValid(e) {
    return e !== null && e > 0 && this.rate !== null && this.fromMember !== "" && this.toMember !== "" && this.fromMember !== this.toMember;
  }
  /** Every currency a rate can be had for, and the group's, which may not be. */
  currencies() {
    return [.../* @__PURE__ */ new Set([...Ot, this.group.currency, this.currency])].sort();
  }
  /** Take what somebody typed into a field, and remember that they typed it. */
  typed(e, t) {
    this[e] = t, this.touched = !0;
  }
  /**
   * The way through to the expense this payment is about.
   *
   * Only when there is somewhere to go: an expense since deleted, or one this
   * reader may not open, gets no link at all. A link that does nothing is worse
   * than a line of plain text.
   */
  renderJump() {
    if (this.expenseId === "" || !this.openable.includes(this.expenseId))
      return c;
    const e = this.leavingTo === this.expenseId;
    return o`
      <button class="link jump" @click=${() => this.jumpTo(this.expenseId)}>
        ${this.localize(e ? "confirm_leave" : "open_expense")}
      </button>
    `;
  }
  /**
   * Open the expense, closing this on the way.
   *
   * Dialog to dialog, as the journal goes and as a refund goes to its purchase.
   * Asked about first when there is something to lose: cancelling says "leave"
   * and this says "open that one", and somebody who has just corrected a figure
   * is not asking for it to be thrown away.
   */
  jumpTo(e) {
    if (this.leavingTo !== e && this.touched) {
      this.leavingTo = e, this.confirmingDelete = !1;
      return;
    }
    this.dispatchEvent(
      new CustomEvent("open-expense", {
        detail: { expenseId: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
E.styles = [
  j,
  x`
      /* The way to the expense, under the field that names it, as the expense
         dialog wears its own and "+ add a description" wears its. */
      .jump {
        margin-top: 6px;
      }
    `
];
D([
  l({ attribute: !1 })
], E.prototype, "api", 2);
D([
  l({ attribute: !1 })
], E.prototype, "localize", 2);
D([
  l({ attribute: !1 })
], E.prototype, "group", 2);
D([
  l({ attribute: !1 })
], E.prototype, "members", 2);
D([
  l({ attribute: !1 })
], E.prototype, "payment", 2);
D([
  l({ attribute: !1 })
], E.prototype, "expenses", 2);
D([
  l({ attribute: !1 })
], E.prototype, "categories", 2);
D([
  l({ attribute: !1 })
], E.prototype, "openable", 2);
D([
  l({ attribute: !1 })
], E.prototype, "settlement", 2);
D([
  l({ type: String })
], E.prototype, "initialKind", 2);
D([
  l({ type: String })
], E.prototype, "language", 2);
D([
  u()
], E.prototype, "fromMember", 2);
D([
  u()
], E.prototype, "toMember", 2);
D([
  u()
], E.prototype, "amountInput", 2);
D([
  u()
], E.prototype, "description", 2);
D([
  u()
], E.prototype, "showDescription", 2);
D([
  u()
], E.prototype, "date", 2);
D([
  u()
], E.prototype, "busy", 2);
D([
  u()
], E.prototype, "error", 2);
D([
  u()
], E.prototype, "confirmingDelete", 2);
D([
  u()
], E.prototype, "kind", 2);
D([
  u()
], E.prototype, "currency", 2);
D([
  u()
], E.prototype, "rate", 2);
D([
  u()
], E.prototype, "expenseId", 2);
D([
  u()
], E.prototype, "touched", 2);
D([
  u()
], E.prototype, "leavingTo", 2);
E = D([
  $("se-payment-dialog")
], E);
var zn = Object.defineProperty, An = Object.getOwnPropertyDescriptor, Me = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? An(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && zn(t, r, i), i;
};
let ve = class extends w {
  constructor() {
    super(...arguments), this.recurring = [], this.members = [], this.editable = [], this.meId = null, this.language = "en", this.close = () => {
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    };
  }
  render() {
    const e = this.localize;
    return o`
      <se-dialog
        open
        heading=${e("recurring_expenses")}
        .localize=${this.localize}
        @dialog-closed=${this.close}
      >
        ${this.recurring.length === 0 ? o`<div class="empty">${e("no_recurring")}</div>` : o`
              <div class="list">${this.sorted().map((t) => this.renderEntry(t))}</div>
              <div class="muted hint">${e("recurring_list_hint")}</div>
            `}

        <se-button slot="actions" variant="text" @click=${this.close}>
          ${e("close")}
        </se-button>
      </se-dialog>
    `;
  }
  /**
   * What is waiting first, then what comes soonest, then what is not coming:
   * the order somebody opening this wants to read it in.
   */
  sorted() {
    const e = (t) => t.waiting > 0 ? 0 : t.paused || t.ended ? 2 : 1;
    return [...this.recurring].sort(
      (t, r) => e(t) - e(r) || (t.next_due ?? "").localeCompare(r.next_due ?? "") || t.title.localeCompare(r.title, this.language)
    );
  }
  renderEntry(e) {
    const t = this.localize, r = this.members.find((s) => s.id === e.paid_by_member_id), a = ja(e) ? `≈ ${k(e.latest_amount, e.currency, this.language)}` : k(e.amount, e.currency, this.language), i = o`
      <div class="info">
        <div class="line">
          <span class="name">${e.title}</span>
          <span class="amount">${a}</span>
        </div>
        <div class="muted status">
          ${ut(e.every, e.unit, t)} ·
          ${Ca(e, r?.name ?? "?", this.meId, t)}
        </div>
        ${this.renderState(e)}
      </div>
    `;
    return this.editable.includes(e.id) ? o`
      <button class="entry" @click=${() => this.pick(e)}>
        ${i}
        <span class="chevron" aria-hidden="true">›</span>
      </button>
    ` : o`<div class="entry">${i}</div>`;
  }
  renderState(e) {
    const t = this.localize;
    if (e.ended)
      return o`<div class="muted status">${t("status_ended")}</div>`;
    if (e.paused)
      return o`<div class="muted status">${t("status_paused")}</div>`;
    if (e.next_due === null)
      return c;
    const r = Je(e.next_due, this.language);
    return e.waiting > 0 ? o`<div class="due">
          ${t("recurring_waiting_since").replace("{date}", r)}
        </div>` : o`<div class="muted status">
          ${t("recurring_next").replace("{date}", r)}
        </div>`;
  }
  pick(e) {
    this.dispatchEvent(
      new CustomEvent("recurring-picked", {
        detail: { recurringId: e.id },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
ve.styles = [
  j,
  x`
      .list {
        display: flex;
        flex-direction: column;
      }

      .entry {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 0;
        border: none;
        background: none;
        color: inherit;
        font-family: inherit;
        text-align: left;
        width: 100%;
      }

      .entry + .entry {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      button.entry {
        cursor: pointer;
      }

      button.entry:hover {
        background: var(--secondary-background-color, #f6f6f6);
      }

      .info {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .line {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 12px;
      }

      .name {
        font-size: 15px;
        font-weight: 500;
        min-width: 0;
        overflow-wrap: anywhere;
      }

      .amount {
        flex: none;
      }

      .due {
        color: var(--primary-color, #03a9f4);
        font-size: 13px;
        font-weight: 500;
      }

      .status {
        font-size: 13px;
      }

      .chevron {
        flex: none;
        color: var(--secondary-text-color);
      }

      .hint {
        font-size: 13px;
        padding-top: 4px;
      }
    `
];
Me([
  l({ attribute: !1 })
], ve.prototype, "localize", 2);
Me([
  l({ attribute: !1 })
], ve.prototype, "group", 2);
Me([
  l({ attribute: !1 })
], ve.prototype, "recurring", 2);
Me([
  l({ attribute: !1 })
], ve.prototype, "members", 2);
Me([
  l({ attribute: !1 })
], ve.prototype, "editable", 2);
Me([
  l({ type: String })
], ve.prototype, "meId", 2);
Me([
  l({ type: String })
], ve.prototype, "language", 2);
ve = Me([
  $("se-recurring-dialog")
], ve);
var Sn = Object.defineProperty, En = Object.getOwnPropertyDescriptor, K = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? En(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Sn(t, r, i), i;
};
const Cn = "#8a9099", jn = "mdi:tag-off-outline";
let M = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.categories = [], this.expenses = [], this.openable = [], this.meId = null, this.currency = "EUR", this.language = "en", this.pie = Rn();
  }
  connectedCallback() {
    super.connectedCallback(), this.load();
  }
  render() {
    const e = this.localize;
    return !this.result || !this.period ? this.error ? o`<div class="error">${this.error}</div>` : o`<div class="panel"><div class="empty">${e("loading")}</div></div>` : this.result.years.length === 0 ? o`<div class="panel"><div class="empty">${e("no_expenses")}</div></div>` : this.drill ? this.renderDrill(this.drill.id) : o`
      ${this.error ? o`<div class="error">${this.error}</div>` : c}
      ${this.renderPeriod()} ${this.renderHero()} ${this.renderMine()}
      ${this.renderCategories()}
      ${this.renderTrend()} ${this.renderMembers()}
    `;
  }
  renderPeriod() {
    const e = this.period, t = this.result, r = [
      ["month", "period_month"],
      ["year", "period_year"],
      ["all", "period_all"]
    ], a = Br(e, -1, t.months, t.years), i = Br(e, 1, t.months, t.years);
    return o`
      <se-segmented
        .value=${e.kind}
        .options=${r.map(([s, n]) => ({ value: s, label: this.localize(n) }))}
        @value-changed=${(s) => this.pickKind(s.detail.value)}
      ></se-segmented>
      ${e.kind === "all" ? c : o`
            <div class="stepper">
              <button
                class="step"
                aria-label=${this.localize("stat_previous")}
                title=${this.localize("stat_previous")}
                ?disabled=${!a}
                @click=${() => a && this.pick(a)}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <span class="now">${this.periodName(e)}</span>
              <button
                class="step"
                aria-label=${this.localize("stat_next")}
                title=${this.localize("stat_next")}
                ?disabled=${!i}
                @click=${() => i && this.pick(i)}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
          `}
    `;
  }
  renderHero() {
    const e = this.result, t = this.period;
    let r, a = c;
    if (t.kind === "month") {
      r = this.fill("stat_spent_month", {
        month: qe(t.month, this.language)
      });
      const i = Re(t.month, -1), s = Xi(e.total, Yt(e.months, i));
      s !== null && (a = o`<div class="cmp ${s > 0 ? "up" : s < 0 ? "down" : ""}">
          ${this.fill("stat_change", {
        change: this.percent(s),
        month: qe(i, this.language, !1)
      })}
        </div>`);
    } else {
      r = t.kind === "year" ? this.fill("stat_spent_year", { year: String(t.year) }) : this.localize("stat_spent_all");
      const i = Yi(t, e.months);
      a = o`<div class="cmp">
        ${this.fill("stat_per_month", { amount: this.money(Math.round(e.total / i)) })}
      </div>`;
    }
    return o`
      <div class="panel hero">
        <div class="lbl">${r}</div>
        <div class="big">${this.money(e.total)}</div>
        ${a}
      </div>
    `;
  }
  /**
   * What the period came to for whoever is looking, reimbursements included.
   *
   * The rest of the page counts spending, and a reimbursement is not spending.
   * But "what did this month cost me" is answered out of a pocket: what you
   * paid for the group, plus what you handed back, less what came back to you.
   * A debt written down is not in it — often no money moved — and comes after
   * the share instead, since it moves the balance all the same. What it all
   * comes to is how far your balance moved over the period; over everything,
   * it is your balance, to the cent the group page shows.
   */
  renderMine() {
    const e = this.result.by_member.find((i) => i.member_id === this.meId);
    if (!e)
      return c;
    const t = e.paid + e.given - e.received, r = t - e.share + e.owed_to - e.owed_by, a = (i) => Pr(i, this.currency, this.language);
    return o`
      <div class="panel">
        <div class="sec">${this.localize("stat_yours")}</div>
        <div class="line">
          <span>${this.localize("stat_mine_paid")}</span>
          <b>${this.money(e.paid + e.shop_refunds)}</b>
        </div>
        ${e.shop_refunds ? o`<div class="line">
              <span>${this.localize("stat_mine_refunds")}</span><b>${a(-e.shop_refunds)}</b>
            </div>` : c}
        ${e.given ? o`<div class="line">
              <span>${this.localize("stat_mine_given")}</span><b>${a(e.given)}</b>
            </div>` : c}
        ${e.received ? o`<div class="line">
              <span>${this.localize("stat_mine_received")}</span><b>${a(-e.received)}</b>
            </div>` : c}
        <div class="line sum">
          <span>${this.localize("stat_mine_out")}</span><b>${this.money(t)}</b>
        </div>
        <div class="line">
          <span>${this.localize("your_share")}</span><b>${this.money(e.share)}</b>
        </div>
        ${e.owed_to ? o`<div class="line">
              <span>${this.localize("stat_mine_owed_to")}</span><b>${a(e.owed_to)}</b>
            </div>` : c}
        ${e.owed_by ? o`<div class="line">
              <span>${this.localize("stat_mine_owed_by")}</span><b>${a(-e.owed_by)}</b>
            </div>` : c}
        <div class="verdict ${r > 0 ? "up" : r < 0 ? "down" : ""}">
          ${r === 0 ? this.localize("stat_balance_same") : this.fill(r > 0 ? "stat_balance_up" : "stat_balance_down", {
      amount: this.money(Math.abs(r))
    })}
        </div>
      </div>
    `;
  }
  renderCategories() {
    return this.result.by_category.length === 0 ? c : o`
      <div class="panel">
        <div class="head">
          <div class="sec">${this.localize("stat_where")}</div>
          ${this.renderChartStyle()}
        </div>
        ${this.pie ? this.renderPie() : this.renderBars()}
      </div>
    `;
  }
  /** The switch between the two charts, remembered by the browser it is set in. */
  renderChartStyle() {
    const e = this.localize("stat_chart_bars"), t = this.localize("stat_chart_pie");
    return o`
      <div class="units" role="group">
        <button
          aria-pressed=${!this.pie}
          aria-label=${e}
          title=${e}
          @click=${() => this.setPie(!1)}
        >
          <se-icon plain .size=${16} .icon=${"mdi:chart-bar"}></se-icon>
        </button>
        <button
          aria-pressed=${this.pie}
          aria-label=${t}
          title=${t}
          @click=${() => this.setPie(!0)}
        >
          <se-icon plain .size=${16} .icon=${"mdi:chart-pie"}></se-icon>
        </button>
      </div>
    `;
  }
  /** Biggest first, each against the biggest, so the ranking is the shape. */
  renderBars() {
    const e = this.result, t = this.biggestCategory();
    return o`${e.by_category.map(
      (r) => this.renderCategoryRow(r, t, e.total)
    )}`;
  }
  /**
   * What every bar is drawn against.
   *
   * On size, so a category that came out refunded still draws a bar as long as
   * what it gave back. The figure beside it carries the minus; a bar of negative
   * length draws nothing at all, which would read as "no expense".
   */
  biggestCategory() {
    return Math.max(...this.result.by_category.map((e) => Math.abs(e.total))) || 1;
  }
  /**
   * The same figures as a disc, each category a wedge in its own colour, laid
   * out clockwise from noon and from the biggest, since the list already
   * arrives sorted. Its share is written on it where there is room to write it,
   * and the rows below stay the legend, whole: a wedge alone says nothing about
   * what it is, and the ones too small to carry a figure say least of all.
   */
  renderPie() {
    const e = this.result, t = e.by_category.filter((s) => s.total > 0), r = this.biggestCategory(), a = t.reduce((s, n) => s + n.total, 0) || 1;
    let i = 0;
    return o`
      <!-- The disc is drawn in a 100-square but only fills its middle, so the
           box is cropped to the disc and a hair for the stroke: the geometry
           stays plain to read, and no dead margin is paid for on screen. -->
      <svg class="pie" viewBox="9 9 82 82" aria-hidden="true">
        ${t.map((s, n) => {
      const d = this.categoryColour(s.category_id), p = s.total / a, h = i, m = n === t.length - 1 ? 360 : h + p * 360;
      i = m;
      const [g, z] = m - h >= 359.999 ? [50, 50] : rr((h + m) / 2, Dn);
      return Tt`
            ${On(h, m, d)}
            ${p >= Tn ? Tt`<text x=${g} y=${z} fill=${Pn(d)}>
                  ${Math.round(p * 100)}%
                </text>` : c}
          `;
    })}
      </svg>
      ${e.by_category.map((s) => this.renderCategoryRow(s, r, a))}
    `;
  }
  /**
   * One category, the same line under either chart: its mark, its name, what it
   * cost, its bar, and what share of everything that is.
   *
   * The bar stays under the disc, where it used to be left off on the grounds
   * that the wedge had already said it. It has not: the disc draws only what
   * came out positive and writes a figure on a wedge only where there is room
   * for one, so the smallest categories — the ones a ranking is read for — were
   * a colour and nothing else. And a row that gains and loses a part of itself
   * depending on the chart above it makes the two lists read as two different
   * lists, which they are not.
   *
   * The share is taken against a total handed in rather than one read here: the
   * bars are read against what the group spent, and the disc's legend against
   * what the disc draws, which refunds pull apart.
   */
  renderCategoryRow(e, t, r) {
    const a = this.category(e.category_id), i = this.categoryColour(e.category_id), s = a ? a.icon : jn, n = a ? a.name.charAt(0).toUpperCase() : "", d = o`
        <div
          class="chip"
          style=${`background:color-mix(in srgb, ${i} 24%, transparent);color:${i}`}
        >
          <se-icon plain .size=${20} .icon=${s} .fallback=${n}></se-icon>
        </div>
        <div class="cb">
          <div class="t">
            <span class="nm">${this.categoryName(e.category_id)}</span>
            <span class="amt">${this.money(e.total)}</span>
            <!--
              Never below nothing, and never a share of nothing. A category refunded
              past what it cost comes out negative, and a share of what the group
              spent cannot be: "-12 %" is not a fact about anything. A period that
              came out refunded to the last cent has no total to take a share of at
              all, and dividing by it would print "Infinity%" or "NaN%" on the row.
              Nothing is hidden by flooring either — the bar below it is drawn on
              the size, and the figure beside it carries its own minus.
            -->
            <span class="pc">
              ${this.percent(r > 0 ? Math.max(0, e.total / r) : 0, !1)}
            </span>
          </div>
          <div class="track">
            <i
              style=${`width:${Math.max(3, Math.abs(e.total) / t * 100)}%;background:${i}`}
            ></i>
          </div>
        </div>
    `;
    return this.expensesOf(e.category_id).length === 0 ? o`<div class="cat">${d}</div>` : o`
      <button class="cat cat-button" @click=${() => this.drill = { id: e.category_id }}>
        ${d}
        <span class="chevron" aria-hidden="true">›</span>
      </button>
    `;
  }
  /**
   * The expenses behind one category, over the period on screen.
   *
   * The question a figure raises — 236 on groceries in September? which ones?
   * — answered where it was asked, from the expenses the group page already
   * holds. Newest first, as the group page lists them, and each the same row
   * as there, so the one somebody remembers is recognised at a glance.
   */
  renderDrill(e) {
    const t = this.expensesOf(e), r = t.reduce((i, s) => i + s.converted_amount, 0), a = this.localize("stat_back");
    return o`
      <div class="drill-head">
        <button class="step" aria-label=${a} title=${a} @click=${() => this.drill = void 0}>
          <span aria-hidden="true">‹</span>
        </button>
        <div class="title">
          <div class="nm">${this.categoryName(e)}</div>
          <div class="sub">${this.periodName(this.period)}</div>
        </div>
        <b>${this.money(r)}</b>
      </div>
      <div class="panel">${t.map((i) => this.renderDrillRow(i))}</div>
    `;
  }
  /**
   * One expense of the list, and the way through to it when this reader may
   * open it — dialog to dialog, closing this one on the way, as the journal
   * and a refund's purchase go.
   */
  renderDrillRow(e) {
    const t = Mt(e, {
      members: this.members,
      categories: this.categories,
      language: this.language,
      localize: this.localize
    });
    return this.openable.includes(e.id) ? o`
      <button class="row row-button expense-row" @click=${() => this.openExpense(e.id)}>
        ${t}
        <span class="chevron" aria-hidden="true">›</span>
      </button>
    ` : o`<div class="row expense-row">${t}</div>`;
  }
  /**
   * The expenses of a category over the period, newest first.
   *
   * Cut on the day typed, read in UTC as the panel reads it everywhere: the
   * backend files an expense at noon UTC on its day, so the day and the month
   * are the ones somebody typed.
   */
  expensesOf(e) {
    const t = this.period;
    return t ? this.expenses.filter(
      (r) => r.category_id === e && zt(Ct(r.expense_date), t)
    ).sort((r, a) => a.expense_date.localeCompare(r.expense_date)) : [];
  }
  openExpense(e) {
    this.dispatchEvent(
      new CustomEvent("open-expense", {
        detail: { expenseId: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  setPie(e) {
    e !== this.pie && (this.pie = e, In(e));
  }
  /**
   * The months around the period, as bars to compare it with and to go to.
   *
   * A year at most, from the first expense on, empty months drawn at nothing
   * rather than left out: a gap in the run would read as the months on either
   * side being neighbours. The dashed line is the average of what is drawn.
   */
  renderTrend() {
    const e = this.result, t = this.period, r = es(e.months, t);
    if (r.length < 2)
      return c;
    const a = Math.max(...r.map((n) => n.total), 1), i = ts(r), s = new Intl.DateTimeFormat(this.language, { month: "short" });
    return o`
      <div class="panel">
        <div class="head">
          <div class="sec">${this.localize("stat_trend")}</div>
          ${t.kind === "month" ? o`<span class="aside">${this.money(Yt(e.months, t.month))}</span>` : c}
        </div>
        <div class="trend">
          ${i > 0 ? o`<div class="avg" style=${`bottom:${i / a * 100}%`}></div>` : c}
          ${r.map(
      (n) => o`
              <button
                aria-pressed=${zt(n.month, t)}
                aria-label=${`${qe(n.month, this.language)}: ${this.money(n.total)}`}
                title=${`${qe(n.month, this.language)}: ${this.money(n.total)}`}
                @click=${() => this.pick({ kind: "month", month: n.month })}
              >
                <div class="bx" style=${`height:${Math.max(0, n.total / a * 100)}%`}></div>
              </button>
            `
    )}
        </div>
        <div class="letters" aria-hidden="true">
          ${r.map((n, d) => {
      const [p, h] = n.month.split("-").map(Number);
      return o`<span class=${zt(n.month, t) ? "on" : ""}>
              ${s.format(new Date(p, h - 1, 1)).replace(/\.$/, "")}
              ${d === 0 || h === 1 ? o`<span class="yr">${p}</span>` : c}
            </span>`;
    })}
        </div>
        ${i > 0 ? o`<div class="legend">
              ${this.fill("stat_average", { amount: this.money(i) })}
            </div>` : c}
      </div>
    `;
  }
  renderMembers() {
    const e = this.result;
    return e.by_member.length === 0 ? c : o`
      <div class="panel">
        <div class="sec">${this.localize("stat_who_paid")}</div>
        ${e.by_member.map((t) => {
      const r = this.members.find((n) => n.id === t.member_id), a = r?.name ?? "?", i = t.paid - t.share, s = i > 0 ? "more" : i < 0 ? "less" : "";
      return o`
            <div class="who">
              ${F(r, a, t.member_id)}
              <div class="mid">
                <div class="r1">
                  <span class="nm">${a}</span>
                  <b class="gap ${s}">
                    ${Pr(i, this.currency, this.language)}
                  </b>
                </div>
                <div class="r2">
                  <span class="ps">
                    ${this.fill("stat_paid_share", {
        paid: this.money(t.paid),
        share: this.money(t.share)
      })}
                  </span>
                  <span class="gw">
                    ${this.localize(i > 0 ? "stat_more" : i < 0 ? "stat_less" : "stat_exact")}
                  </span>
                </div>
              </div>
            </div>
          `;
    })}
        <div class="note">${this.localize("stat_not_settling")}</div>
      </div>
    `;
  }
  category(e) {
    return this.categories.find((t) => t.id === e);
  }
  /**
   * What a category is drawn in, here and nowhere else.
   *
   * Its own colour when it chose one, and otherwise a stable one drawn from its
   * id — the same trick a member without a colour gets for their initials. A
   * category left on the default would otherwise share the neutral grey with
   * the uncategorised, and a chart of grey bars says nothing about which is
   * which. The uncategorised keeps that grey: it is the absence of a category,
   * not one more of them.
   */
  categoryColour(e) {
    const t = this.category(e);
    return t ? $t(t, this.categories) : Cn;
  }
  categoryName(e) {
    return this.category(e)?.name ?? this.localize("no_category");
  }
  money(e) {
    return k(e, this.currency, this.language);
  }
  /** A translation with `{placeholders}` filled in — the grammar stays in the string. */
  fill(e, t) {
    let r = this.localize(e);
    for (const [a, i] of Object.entries(t))
      r = r.replace(`{${a}}`, i);
    return r;
  }
  /**
   * A fraction as the language writes a percentage: "−17 %", "+9%".
   *
   * Signed for a change, where which way it went is the point; plain for a
   * share, which is never below nothing.
   */
  percent(e, t = !0) {
    return new Intl.NumberFormat(this.language, {
      style: "percent",
      maximumFractionDigits: 0,
      signDisplay: t ? "exceptZero" : "auto"
    }).format(e);
  }
  /** The period as the stepper names it, opening its line. */
  periodName(e) {
    if (e.kind === "month") {
      const t = qe(e.month, this.language);
      return t.charAt(0).toUpperCase() + t.slice(1);
    }
    return e.kind === "year" ? String(e.year) : this.localize("period_all");
  }
  /**
   * Switch between a month, a year and everything, keeping to the same time.
   *
   * From a month, the year it is in; from a year, the last month spent in that
   * year. Jumping back to today on every switch would lose the place somebody
   * had stepped back to.
   */
  pickKind(e) {
    const t = this.period, r = this.result.months;
    if (e !== t.kind)
      if (e === "all")
        this.pick({ kind: "all" });
      else if (e === "year")
        this.pick({
          kind: "year",
          year: t.kind === "month" ? Number(t.month.slice(0, 4)) : this.result.years[0]
        });
      else {
        const a = t.kind === "year" ? r.filter((i) => zt(i.month, t)) : r;
        this.pick(Gr(a));
      }
  }
  pick(e) {
    this.period && JSON.stringify(e) === JSON.stringify(this.period) || (this.period = e, this.load());
  }
  async load() {
    this.error = void 0;
    try {
      if (!this.period) {
        const r = await this.api.getStatistics(this.groupId), a = Gr(r.months);
        if (a.kind === "all") {
          this.result = r, this.period = this.loaded = a;
          return;
        }
        this.period = a;
      }
      const e = this.period, t = await this.api.getStatistics(
        this.groupId,
        e.kind === "month" ? { month: e.month } : e.kind === "year" ? { year: e.year } : {}
      );
      if (e !== this.period)
        return;
      this.result = t, this.loaded = e;
    } catch (e) {
      this.error = C(e, this.localize), this.period = this.loaded;
    }
  }
};
M.styles = [
  j,
  _r,
  x`
      :host {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      /* Which month or year, with a step either way. */
      .stepper {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .stepper .now {
        font-size: 16px;
        font-weight: 600;
        text-align: center;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* The step either way, as the "›" every row that leads somewhere wears in
         this panel, given a round target a thumb can find. */
      .step {
        width: 40px;
        height: 40px;
        flex: none;
        border: none;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 0 3px;
        background: var(--divider-color, rgba(0, 0, 0, 0.08));
        color: var(--primary-text-color);
        font-family: inherit;
        font-size: 24px;
        line-height: 1;
        cursor: pointer;
      }

      .step:disabled {
        opacity: 0.35;
        cursor: default;
      }

      /* Each section on a surface of its own. The dialog is drawn in the card
         colour, so a card in that same colour with a theme's shadow — which a
         dark theme commonly turns off — left the whole page one flat sheet on a
         phone, and the sections ran into each other. Mixed from the theme's own
         text and card colours, so the step is there in a light theme, a dark one
         and whatever a household wears, and a hairline makes it a boundary. */
      .panel {
        background: var(--secondary-background-color, #f2f2f2);
        background: color-mix(
          in srgb,
          var(--primary-text-color, #212121) 5%,
          var(--card-background-color, #fff)
        );
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: var(--se-radius, 14px);
        padding: 16px;
      }

      /* What the period cost, the first thing read: tinted with the theme's own
         colour so the page has somewhere to start, without the block of solid
         colour it used to be, which drowned the figure it was there to carry. */
      .hero {
        background: color-mix(
          in srgb,
          var(--primary-color, #03a9f4) 13%,
          var(--card-background-color, #fff)
        );
        border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 35%, transparent);
      }

      .hero .lbl {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      .hero .big {
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.5px;
        margin: 2px 0 2px;
        font-variant-numeric: tabular-nums;
      }

      .hero .cmp {
        font-size: 13px;
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }

      /* More spent is the figure to notice, less is the good news; the sign in
         the text says which, the colour only repeats it. */
      .hero .cmp.up {
        color: var(--se-negative);
        font-weight: 600;
      }

      .hero .cmp.down {
        color: var(--se-positive);
        font-weight: 600;
      }

      /* Your own month, line by line down to the one figure it comes to: what
         left your pocket, against what was yours to bear. Laid out as the sum
         it is, so the result can be checked by eye. */
      .line {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        font-size: 14px;
        color: var(--secondary-text-color);
      }

      .line + .line {
        margin-top: 8px;
      }

      .line b {
        flex: none;
        color: var(--primary-text-color);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .line.sum {
        padding-top: 8px;
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        color: var(--primary-text-color);
        font-weight: 600;
      }

      .verdict {
        margin-top: 12px;
        font-size: 14px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .verdict.up {
        color: var(--se-positive);
      }

      .verdict.down {
        color: var(--se-negative);
      }

      .sec {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        margin-bottom: 14px;
      }

      /* A section title with something to set on its right. */
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 14px;
      }

      .head .sec {
        margin-bottom: 0;
      }

      .head .aside {
        font-size: 13px;
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }

      /* Which chart, on the switch the split editor puts the currency and the
         percent on: two halves, the one in use filled. Glyphs rather than
         words, so it says the same thing in every language. */
      .units {
        display: flex;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 8px;
        overflow: hidden;
        flex: 0 0 auto;
      }

      .units button {
        display: flex;
        align-items: center;
        background: none;
        border: none;
        color: var(--secondary-text-color);
        font-family: inherit;
        font-size: 13px;
        padding: 5px 12px;
        cursor: pointer;
      }

      .units button[aria-pressed="true"] {
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
      }

      /* The same figures as a disc, for whoever reads a proportion faster as an
         angle than as a length. The list below it stays the legend. */
      .pie {
        display: block;
        width: 176px;
        height: 176px;
        max-width: 100%;
        margin: 0 auto 14px;
        filter: drop-shadow(0 2px 4px rgba(20, 30, 40, 0.2));
      }

      /* Each wedge is cut from its neighbours by a line in the card's own
         colour, so the disc reads as a set of pieces rather than one ring of
         paint. */
      .pie path,
      .pie circle {
        stroke: var(--card-background-color, #fff);
        /* In the square's units too: 1.4 is the 3px the crop was drawn at. */
        stroke-width: 1.4;
        stroke-linejoin: round;
      }

      .pie text {
        /* Drawn in the square's units, so the cropped box magnifies it: 6.2
           here is the 13px it was before the crop. */
        font-size: 6.2px;
        font-weight: 700;
        text-anchor: middle;
        dominant-baseline: central;
        font-variant-numeric: tabular-nums;
      }

      /* Where the money went: a ranking of bars, biggest first. A bar answers
         "how much of it" faster than a wedge does on a phone. */
      .cat {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      /* A category that leads to its expenses: the whole line is the target,
         dressed as a line that leads somewhere is dressed everywhere else
         here — no frame of its own, the hover's tint, and the chevron. */
      .cat-button {
        width: calc(100% + 12px);
        margin: 0 -6px;
        padding: 6px;
        border: none;
        border-radius: 10px;
        background: none;
        color: inherit;
        font-family: inherit;
        text-align: left;
        cursor: pointer;
      }

      .cat-button:hover {
        background: var(--secondary-background-color, #f6f6f6);
      }

      .cat + .cat-button,
      .cat-button + .cat,
      .cat-button + .cat-button {
        /* The 14 pixels between two plain rows, less the padding both now wear. */
        margin-top: 2px;
      }

      .chevron {
        flex: none;
        color: var(--secondary-text-color);
        align-self: center;
      }

      /* The list behind a category: its name and period over its expenses,
         each the row the group page draws, framed as a line. */
      .drill-head {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .drill-head .title {
        flex: 1;
        min-width: 0;
      }

      .drill-head .nm {
        font-size: 16px;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .drill-head .sub {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      .drill-head b {
        flex: none;
        font-size: 16px;
        font-variant-numeric: tabular-nums;
      }

      .row {
        padding: 8px 0;
      }

      .row + .row {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .row-button {
        width: 100%;
        border: none;
        background: none;
        color: inherit;
        font-family: inherit;
        cursor: pointer;
      }

      .row-button:hover {
        background: var(--secondary-background-color, #f6f6f6);
      }

      .cat + .cat {
        margin-top: 14px;
      }

      .chip {
        width: 38px;
        height: 38px;
        border-radius: 11px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .cb {
        flex: 1;
        min-width: 0;
      }

      /* Name, then what it cost and its share of the whole on one line: the
         share sits against the figure it is a share of, not in a column of its
         own that a long name pushes out of line. */
      .cb .t {
        display: flex;
        align-items: baseline;
        gap: 8px;
        font-size: 14.5px;
        font-weight: 600;
        margin-bottom: 6px;
      }

      .cb .t .nm {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .cb .t .amt {
        font-variant-numeric: tabular-nums;
        flex: none;
      }

      .cb .t .pc {
        flex: none;
        min-width: 34px;
        text-align: right;
        font-size: 12.5px;
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }

      .track {
        height: 7px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--primary-text-color, #212121) 12%, transparent);
        overflow: hidden;
      }

      .track i {
        display: block;
        height: 100%;
        border-radius: 4px;
      }

      /* A year of months as bars, no figure on them: twelve figures do not fit
         a phone, and the one being read is in the title above. Each bar is the
         way to that month. */
      .trend {
        position: relative;
        display: flex;
        align-items: flex-end;
        gap: 4px;
        height: 112px;
      }

      .trend button {
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: flex-end;
        padding: 0;
        border: none;
        background: none;
        cursor: pointer;
      }

      .trend .bx {
        width: 100%;
        min-height: 3px;
        border-radius: 5px 5px 2px 2px;
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 22%, transparent);
      }

      .trend button[aria-pressed="true"] .bx {
        background: var(--primary-color, #03a9f4);
      }

      .trend .avg {
        position: absolute;
        left: 0;
        right: 0;
        border-top: 2px dashed var(--secondary-text-color);
        opacity: 0.6;
        pointer-events: none;
      }

      /* Each month named under its bar, short: an initial alone left J, J and
         J to be told apart by position. Measured at 360 pixels, the longest
         abbreviation in the eight languages ("mars") is a hair wider than its
         bar, so each name is centred on the bar and allowed past its edges; two
         neighbours' halves still fit in a bar and a gap. The year is written
         where it turns, and under the first month, so a run that crosses
         January says which side is which. */
      .letters {
        display: flex;
        gap: 4px;
        margin-top: 6px;
      }

      .letters > span {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        font-size: 10px;
        line-height: 1.25;
        white-space: nowrap;
        color: var(--secondary-text-color);
      }

      .letters > span.on {
        color: var(--primary-text-color);
        font-weight: 700;
      }

      .letters .yr {
        font-size: 9px;
        opacity: 0.8;
      }

      .legend {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 10px;
        font-size: 12px;
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }

      .legend::before {
        content: "";
        width: 18px;
        border-top: 2px dashed var(--secondary-text-color);
      }

      /* Who paid against whose share it was. The gap between the two is said as
         a gap: a debt is the group page's to tell, since only it counts the
         reimbursements that settle one. */
      .who {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .who + .who {
        margin-top: 14px;
      }

      .who .mid {
        flex: 1;
        min-width: 0;
      }

      /* Two lines, each a pair: the name and the gap, then what was paid and
         borne and what the gap means. The words for the gap run long in some
         languages ("weniger als der eigene Anteil"); kept in a column of their
         own they squeezed the figures beside them onto three lines, so they
         share the second line and drop below it only when they must. */
      .who .r1,
      .who .r2 {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        column-gap: 10px;
      }

      .who .r2 {
        flex-wrap: wrap;
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .who .nm {
        min-width: 0;
        font-size: 14.5px;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .who .ps {
        font-variant-numeric: tabular-nums;
      }

      .who .gw {
        margin-left: auto;
        font-size: 11px;
      }

      .who .gap {
        flex: none;
        font-size: 14.5px;
        font-variant-numeric: tabular-nums;
      }

      .who .gap.more {
        color: var(--se-positive);
      }

      .who .gap.less {
        color: var(--se-negative);
      }

      .note {
        margin-top: 14px;
        font-size: 12px;
        line-height: 1.45;
        color: var(--secondary-text-color);
      }
    `
];
K([
  l({ attribute: !1 })
], M.prototype, "api", 2);
K([
  l({ attribute: !1 })
], M.prototype, "localize", 2);
K([
  l({ type: String })
], M.prototype, "groupId", 2);
K([
  l({ attribute: !1 })
], M.prototype, "members", 2);
K([
  l({ attribute: !1 })
], M.prototype, "categories", 2);
K([
  l({ attribute: !1 })
], M.prototype, "expenses", 2);
K([
  l({ attribute: !1 })
], M.prototype, "openable", 2);
K([
  l({ type: String })
], M.prototype, "meId", 2);
K([
  l({ type: String })
], M.prototype, "currency", 2);
K([
  l({ type: String })
], M.prototype, "language", 2);
K([
  u()
], M.prototype, "result", 2);
K([
  u()
], M.prototype, "period", 2);
K([
  u()
], M.prototype, "error", 2);
K([
  u()
], M.prototype, "drill", 2);
K([
  u()
], M.prototype, "pie", 2);
M = K([
  $("se-statistics")
], M);
const nt = 40, Dn = 26, Tn = 0.07;
function rr(e, t) {
  const r = (e - 90) * Math.PI / 180;
  return [50 + t * Math.cos(r), 50 + t * Math.sin(r)];
}
function On(e, t, r) {
  if (t - e >= 359.999)
    return Tt`<circle cx="50" cy="50" r=${nt} fill=${r}></circle>`;
  const [a, i] = rr(e, nt), [s, n] = rr(t, nt), d = t - e > 180 ? 1 : 0;
  return Tt`<path
    d=${`M 50 50 L ${a} ${i} A ${nt} ${nt} 0 ${d} 1 ${s} ${n} Z`}
    fill=${r}
  ></path>`;
}
function Pn(e) {
  const t = e.trim().replace("#", ""), r = t.length === 3 ? t.split("").map((d) => d + d).join("") : t, a = Number.parseInt(r, 16);
  if (r.length !== 6 || Number.isNaN(a))
    return "#fff";
  const i = a >> 16 & 255, s = a >> 8 & 255, n = a & 255;
  return (0.299 * i + 0.587 * s + 0.114 * n) / 255 > 0.62 ? "rgba(0, 0, 0, 0.75)" : "#fff";
}
const Oa = "shared_expenses.stat_pie";
function Rn() {
  try {
    return window.localStorage.getItem(Oa) === "1";
  } catch {
    return !1;
  }
}
function In(e) {
  try {
    window.localStorage.setItem(Oa, e ? "1" : "0");
  } catch {
  }
}
var Mn = Object.defineProperty, Nn = Object.getOwnPropertyDescriptor, $e = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Nn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Mn(t, r, i), i;
};
let de = class extends w {
  constructor() {
    super(...arguments), this.members = [], this.categories = [], this.meId = null, this.expenses = [], this.openable = [], this.language = "en", this.close = () => {
      this.dispatchEvent(new CustomEvent("dialog-cancelled", { bubbles: !0, composed: !0 }));
    };
  }
  render() {
    const e = this.localize;
    return o`
      <se-dialog
        open
        heading=${e("statistics")}
        .localize=${this.localize}
        @dialog-closed=${this.close}
      >
        <se-statistics
          .api=${this.api}
          .localize=${this.localize}
          .groupId=${this.group.id}
          .members=${this.members}
          .categories=${this.categories}
          .meId=${this.meId}
          .expenses=${this.expenses}
          .openable=${this.openable}
          .currency=${this.group.currency}
          .language=${this.language}
        ></se-statistics>

        <se-button slot="actions" variant="text" @click=${this.close}>
          ${e("close")}
        </se-button>
      </se-dialog>
    `;
  }
};
de.styles = j;
$e([
  l({ attribute: !1 })
], de.prototype, "api", 2);
$e([
  l({ attribute: !1 })
], de.prototype, "localize", 2);
$e([
  l({ attribute: !1 })
], de.prototype, "group", 2);
$e([
  l({ attribute: !1 })
], de.prototype, "members", 2);
$e([
  l({ attribute: !1 })
], de.prototype, "categories", 2);
$e([
  l({ type: String })
], de.prototype, "meId", 2);
$e([
  l({ attribute: !1 })
], de.prototype, "expenses", 2);
$e([
  l({ attribute: !1 })
], de.prototype, "openable", 2);
$e([
  l({ type: String })
], de.prototype, "language", 2);
de = $e([
  $("se-statistics-dialog")
], de);
var qn = Object.defineProperty, Un = Object.getOwnPropertyDescriptor, b = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Un(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && qn(t, r, i), i;
};
let y = class extends w {
  constructor() {
    super(...arguments), this.narrow = !1, this.language = "en", this.userId = null, this.openNewExpense = !1, this.groups = [], this.members = [], this.pastMembers = [], this.memberships = [], this.categories = [], this.expenses = [], this.payments = [], this.recurring = [], this.answered = [], this.query = "", this.searching = !1, this.view = Zi(), this.loading = !0, this.addingPayment = !1, this.draggedAway = !1, this.choosing = !1, this.newRefund = !1, this.paymentKind = "reimbursement", this.busy = !1, this.confirmingDelete = !1, this.closeChoices = () => {
      const e = history.state?.seDialog === !0;
      this.choosing = !1, e && history.back();
    }, this.choicesKey = (e) => {
      e.key === "Escape" && this.closeChoices();
    }, this.deleteGroup = async () => {
      if (this.group) {
        if (!this.confirmingDelete) {
          this.confirmingDelete = !0;
          return;
        }
        this.busy = !0;
        try {
          await this.api.deleteGroup(this.group.id), this.menu = void 0, this.goBack();
        } catch (e) {
          this.error = C(e, this.localize), this.confirmingDelete = !1;
        } finally {
          this.busy = !1;
        }
      }
    }, this.openRecurring = (e) => {
      const t = this.recurring.find((r) => r.id === e.detail.recurringId);
      t && this.mayEditRecurring(t) && (this.editedRecurring = t, this.checking = void 0, this.editedExpense = void 0, this.show("expense"));
    }, this.toggleSearch = async () => {
      if (this.searching) {
        this.searching = !1, this.query = "";
        return;
      }
      this.searching = !0, await this.updateComplete;
      const e = this.renderRoot.querySelector("se-field.search");
      await e?.updateComplete, e?.shadowRoot?.querySelector("input")?.focus();
    }, this.fabDown = (e) => {
      e.target.setPointerCapture(e.pointerId), this.fabFrom = { x: e.clientX, y: e.clientY }, this.addingPayment = !1;
    }, this.fabMove = (e) => {
      if (!this.fabFrom)
        return;
      const t = e.clientX - this.fabFrom.x, r = e.clientY - this.fabFrom.y;
      this.addingPayment = r < -40 || t < -40;
    }, this.fabUp = () => {
      if (!this.fabFrom)
        return;
      const e = this.addingPayment;
      this.fabFrom = void 0, this.addingPayment = !1, e && (this.draggedAway = !0, this.openPayment());
    }, this.fabCancel = () => {
      this.fabFrom = void 0, this.addingPayment = !1;
    }, this.fabClick = () => {
      if (this.draggedAway) {
        this.draggedAway = !1;
        return;
      }
      this.openChoices();
    }, this.settleUp = (e) => {
      this.openPayment(e.detail.settlement);
    }, this.openFromHistory = (e) => {
      const { entityType: t, entityId: r } = e.detail;
      if (t === "expense") {
        const i = this.expenses.find((s) => s.id === r);
        i && this.mayEdit(i) && this.openExpense(i);
        return;
      }
      const a = this.payments.find((i) => i.id === r);
      a && this.mayEdit(a) && this.openPayment(void 0, a);
    }, this.openRelated = (e) => {
      const t = this.expenses.find((r) => r.id === e.detail.expenseId);
      t && this.mayEdit(t) && this.openExpense(t);
    }, this.closeDialog = () => {
      const e = history.state?.seDialog === !0;
      this.clearDialog(), e && history.back();
    }, this.handlePop = () => {
      this.choosing = !1, this.dialog && this.clearDialog();
    }, this.handleChanged = () => {
      this.closeDialog(), this.load();
    }, this.toggleArchive = async () => {
      if (this.group) {
        this.busy = !0, this.error = void 0;
        try {
          const e = await this.api.archiveGroup(this.group.id, !this.group.archived);
          this.group = e, this.groups = this.groups.map((t) => t.id === e.id ? e : t), this.menu = void 0;
        } catch (e) {
          this.error = C(e, this.localize);
        } finally {
          this.busy = !1;
        }
      }
    }, this.goBack = () => {
      this.dispatchEvent(new CustomEvent("navigate-back", { bubbles: !0, composed: !0 }));
    };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("popstate", this.handlePop), this.load();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("popstate", this.handlePop);
  }
  /**
   * Reload when the switcher swaps the group under us.
   *
   * The app keeps one page element and only changes `groupId` when you pick
   * another group from the header — no remount, so `connectedCallback` never
   * runs again. Without this, choosing a group did nothing: the page went on
   * showing the one it first loaded, which read as the switcher being broken.
   * The initial group is already loaded in `connectedCallback`, so this fires
   * only on a real change, where `changed.get` holds the group left behind.
   *
   * What is on screen goes first. `load` fills these in only when it succeeds,
   * so a switch that fails — the integration reloading, a dropped connection —
   * would leave the group left behind on the page while `groupId` already names
   * another: one group in the header and its expenses in the list, another one
   * in the address and in the member dialog. Cleared here, the page holds on
   * the error until a load goes through and everything on it is one group's.
   */
  updated(e) {
    e.has("groupId") && e.get("groupId") && (this.loading = !0, this.forget(), this.load());
  }
  /** Drop what is on screen: none of it belongs to the group being opened. */
  forget() {
    this.group = void 0, this.members = [], this.pastMembers = [], this.memberships = [], this.categories = [], this.expenses = [], this.payments = [], this.recurring = [], this.answered = [], this.result = void 0, this.calendarMonth = void 0, this.calendarDay = void 0;
  }
  render() {
    const e = this.localize;
    return this.loading || !this.group ? o`
        <div class="empty">${this.error ?? e("loading")}</div>
      ` : o`
      ${this.renderHeader()}

      <div class="page">
        <div class="stack">
          ${this.group.archived ? o`<div class="banner">${e("archived_hint")}</div>` : c}

          ${this.error ? o`<div class="error">${this.error}</div>` : c}

          ${this.renderHome()}
        </div>
      </div>

      ${this.addingPayment ? o`<div class="fab-hint">${e("new_payment")}</div>` : c}
      ${this.choosing ? this.renderChoices() : c}
      <button
        class=${`fab ${this.addingPayment ? "reimbursing" : ""}`}
        ?hidden=${this.choosing}
        aria-label=${e("fab_add")}
        aria-haspopup="menu"
        title=${e("fab_hint")}
        @click=${this.fabClick}
        @pointerdown=${this.fabDown}
        @pointermove=${this.fabMove}
        @pointerup=${this.fabUp}
        @pointercancel=${this.fabCancel}
      >
        <se-icon
          plain
          .icon=${this.addingPayment ? "mdi:swap-horizontal" : "mdi:plus"}
          fallback=${this.addingPayment ? "⇄" : "+"}
          .size=${26}
        ></se-icon>
      </button>

      ${this.renderDialog()}
    `;
  }
  /**
   * The four things the plus adds, each named and said in a few words.
   *
   * It used to add an expense on a press and a reimbursement on a drag, and a
   * drag is a gesture nobody guesses: the panel's second most common entry
   * was behind it, and a shop's refund and a debt behind a switch inside a
   * dialog. Here all four are on screen at once, two of them named apart
   * from each other at last: a shop giving money back, and a member paying
   * another. No close button: the dim around them closes, as back does.
   */
  renderChoices() {
    const e = this.localize, t = (r, a, i, s, n, d) => o`
      <button class="choice" role="menuitem" @click=${d}>
        <span class="label">${r}<span class="hint">${a}</span></span>
        <span class="disc" style=${`background:${n}`}>
          <se-icon plain .icon=${i} fallback=${s} .size=${22}></se-icon>
        </span>
      </button>
    `;
    return o`
      <div class="choice-scrim" @click=${this.closeChoices}></div>
      <div
        class="choices"
        role="menu"
        aria-label=${e("fab_add")}
        @keydown=${this.choicesKey}
      >
        ${t(
      e("new_debt"),
      e("fab_debt_hint"),
      "mdi:note-edit-outline",
      "✎",
      "#c98b3e",
      () => this.pickPayment("debt")
    )}
        ${t(
      e("fab_reimburse"),
      e("fab_reimburse_hint"),
      "mdi:swap-horizontal",
      "⇄",
      "#8b5fbf",
      () => this.pickPayment("reimbursement")
    )}
        ${t(
      e("kind_shop_refund"),
      e("fab_refund_hint"),
      "mdi:storefront-outline",
      "↩",
      "var(--se-positive)",
      () => this.pickExpense(!0)
    )}
      </div>
      <button
        class="choice main"
        role="menuitem"
        @click=${() => this.pickExpense(!1)}
        @keydown=${this.choicesKey}
      >
        <span class="label">${e("kind_expense")}</span>
        <span class="disc">
          <se-icon plain .icon=${"mdi:receipt-text-outline"} fallback="+" .size=${26}></se-icon>
        </span>
      </button>
    `;
  }
  /**
   * Open the choices, and leave a step behind for the phone's back button.
   *
   * The dialog's own rule: back is how a sheet is dismissed on a phone, and
   * without a step of its own it would leave the panel instead. The step is
   * handed on to the dialog picked, so one press of back closes that.
   */
  async openChoices() {
    history.pushState({ seDialog: !0 }, ""), this.choosing = !0, await this.updateComplete, this.renderRoot.querySelector(".choice.main")?.focus();
  }
  pickExpense(e) {
    this.choosing = !1, this.newRefund = e, this.editedExpense = void 0, this.editedRecurring = void 0, this.checking = void 0, this.show("expense", !0);
  }
  pickPayment(e) {
    this.choosing = !1, this.paymentKind = e, this.prefill = void 0, this.editedPayment = void 0, this.show("payment", !0);
  }
  renderHeader() {
    const e = this.localize, t = this.group;
    return o`
      <div class="toolbar">
        <div class="header">
          <!--
            Home Assistant's own, not one of ours. It knows something we would
            have to guess at and would guess wrong: whether the sidebar is
            already on screen. On a desktop it is, with a burger of its own, so
            this renders nothing and there is one burger instead of two; on a
            phone the sidebar is gone and this is the way back out of the panel.
            It carries the notification dot too, which ours never did.
          -->
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>

        <div class="titles">
          <h1>${e("app_title")}</h1>
          <button class="switcher" @click=${() => this.openMenu("groups")}>
            <span class="current">${t.name}</span>
            <span class="caret">⌄</span>
            ${t.archived ? o`<span class="archived-tag">${e("archived")}</span>` : c}
          </button>
        </div>

        <!--
          The two things read most after the list itself, on the bar rather than
          in the menu: the statistics were the richest screen here and the
          hardest to find, behind a menu shared with renaming and deleting.
        -->
        <div class="actions">
        <button
          class="icon"
          aria-label=${e(this.searching ? "search_close" : "search_open")}
          title=${e(this.searching ? "search_close" : "search_open")}
          aria-pressed=${this.searching}
          @click=${this.toggleSearch}
        >
          <se-icon plain .icon=${"mdi:magnify"} fallback="⌕" .size=${22}></se-icon>
        </button>
        <button
          class="icon"
          aria-label=${e("statistics")}
          title=${e("statistics")}
          @click=${() => this.openDialog("statistics")}
        >
          <se-icon plain .icon=${"mdi:chart-bar"} fallback="▥" .size=${22}></se-icon>
        </button>
        <button
          class="icon"
          aria-label=${e("more")}
          @click=${() => this.openMenu("more")}
        >
          <se-icon plain .icon=${"mdi:dots-vertical"} fallback="⋮" .size=${22}></se-icon>
        </button>
        </div>

        ${this.menu ? this.renderMenu() : c}
        </div>
      </div>
      ${this.menu ? o`<div class="scrim" @click=${() => this.menu = void 0}></div>` : c}
    `;
  }
  /**
   * The open menu, inside the header so it can hang from the right button.
   *
   * The scrim that closes it stays outside: it covers the page, never the
   * toolbar, so the button you opened it with is still there to close it.
   */
  renderMenu() {
    return o`
      <div
        class=${`menu ${this.menu === "groups" ? "at-groups" : "at-more"}`}
        role="menu"
      >
        ${this.menu === "groups" ? this.renderGroupMenu() : this.renderMoreMenu()}
      </div>
    `;
  }
  renderGroupMenu() {
    return o`
      ${this.groups.map(
      (e) => o`
          <button
            role="menuitem"
            class=${e.id === this.groupId ? "current-item" : ""}
            @click=${() => this.switchTo(e)}
          >
            ${e.name}
            ${e.archived ? o`<span class="archived-tag">${this.localize("archived")}</span>` : c}
          </button>
        `
    )}
      <button role="menuitem" class="separated" @click=${this.goBack}>
        ${this.localize("all_groups")}
      </button>
    `;
  }
  /**
   * What you may actually do here.
   *
   * An entry that is offered and then refused is worse than one that is not
   * there: it reads as the panel being broken rather than as the project being
   * shut. So each of these appears only where the backend would let it through
   * — the same rule, asked twice, and the backend's is the one that counts.
   *
   * The members and the project stay reachable either way: the first is where
   * you rename yourself or leave, the second where you read what the project
   * counts in. Both dialogs shut their own doors rather than close.
   *
   * Three groups, each under a rule: what is read, what is managed, and what
   * puts the group away — the one that cannot be undone last and on its own,
   * never a slip of the thumb away from the history somebody came for.
   */
  renderMoreMenu() {
    const e = this.localize, t = this.may("manage_group"), r = Ts(this.checks());
    return o`
      <button role="menuitem" @click=${() => this.openDialog("history")}>
        ${e("group_history")}
      </button>
      <button role="menuitem" @click=${() => this.openDialog("recurring")}>
        ${e("recurring_expenses")}
      </button>
      <button role="menuitem" @click=${() => this.openDialog("check")}>
        ${e("check_expenses")}
        ${r > 0 ? o`<span class="count">${r}</span>` : c}
      </button>
      <button role="menuitem" class="separated" @click=${() => this.openDialog("member")}>
        ${e("members")}
      </button>
      ${this.may("manage_categories") ? o`<button role="menuitem" @click=${() => this.openDialog("categories")}>
            ${e("categories")}
          </button>` : c}
      <button role="menuitem" @click=${() => this.openDialog("group")}>
        ${this.may("manage_group") ? e("edit_group") : e("group_details")}
      </button>
      ${t ? o`<button
            role="menuitem"
            class="separated"
            ?disabled=${this.busy}
            @click=${this.toggleArchive}
          >
            ${this.group.archived ? e("restore") : e("archive")}
          </button>` : c}
      ${this.myRole() === "admin" ? o`<button
            role="menuitem"
            class=${t ? "danger" : "danger separated"}
            ?disabled=${this.busy}
            @click=${this.deleteGroup}
          >
            ${this.confirmingDelete ? e("confirm_delete") : e("delete_group")}
          </button>` : c}
    `;
  }
  openDialog(e) {
    this.menu = void 0, this.show(e);
  }
  openMenu(e) {
    this.menu = this.menu === e ? void 0 : e, this.confirmingDelete = !1;
  }
  switchTo(e) {
    this.menu = void 0, e.id !== this.groupId && this.dispatchEvent(
      new CustomEvent("group-selected", {
        detail: { groupId: e.id },
        bubbles: !0,
        composed: !0
      })
    );
  }
  /**
   * The group, on one page: what is owed, then everything that happened.
   *
   * Expenses and reimbursements were on separate tabs, so a debt and the
   * payment clearing it never met, and the overview was a third view showing a
   * truncated copy of both. One list, scrolling with the page.
   */
  renderHome() {
    return o`
      ${this.renderDue()}

      <se-balance-card
        .localize=${this.localize}
        .balances=${this.result?.balances ?? []}
        .settlements=${this.result?.settlements ?? []}
        .members=${this.pastMembers}
        .meId=${this.meId()}
        .currency=${this.group.currency}
        .language=${this.language}
        @settle-up=${this.settleUp}
      >
        ${this.renderViews()}
      </se-balance-card>

      ${this.searching ? this.renderSearch() : c}
      ${this.view === "calendar" ? this.renderCalendar() : this.renderActivityCard()}
    `;
  }
  /**
   * List or calendar, as two icons at the end of the balance's heading.
   *
   * It was a segmented control the width of the page, the chosen half filled
   * in the theme's colour: the loudest thing on the screen, louder than the
   * balance above it, for a choice made once and remembered. Here it takes no
   * line of its own, both views stay in sight with the one you are in lit, and
   * the same place holds it in either view.
   */
  renderViews() {
    const e = [
      { view: "list", icon: "mdi:format-list-bulleted", fallback: "☰", label: this.localize("view_list") },
      {
        view: "calendar",
        icon: "mdi:calendar-today-outline",
        fallback: "▦",
        label: this.localize("view_calendar")
      }
    ];
    return o`
      <div slot="action" class="views">
        ${e.map(
      ({ view: t, icon: r, fallback: a, label: i }) => o`
            <button
              aria-pressed=${this.view === t}
              aria-label=${i}
              title=${i}
              @click=${() => this.pickView(t)}
            >
              <se-icon plain .icon=${r} fallback=${a} .size=${20}></se-icon>
            </button>
          `
    )}
      </div>
    `;
  }
  pickView(e) {
    this.view = e, Ji(e);
  }
  /**
   * The month as a calendar, and under it what happened on the day picked.
   *
   * The same entries as the list, the search included, so switching views
   * never makes anything appear or vanish, the reimbursements with their ring.
   * The rows under it are the list's own.
   */
  renderCalendar() {
    const e = It(), t = this.matching(), r = this.activity().map((g) => Ct(g.at)), a = e.slice(0, 7), i = this.calendarMonth ?? a, s = r.reduce((g, z) => z < g ? z : g, a), n = r.reduce((g, z) => z > g ? z : g, a), d = this.byDay(t), p = /* @__PURE__ */ new Map();
    for (const [g, z] of d)
      p.set(
        g,
        [...z].reverse().map((v) => ({
          colour: this.colourOf(v),
          payment: v.kind === "payment"
        }))
      );
    const h = this.calendarDay ?? this.latestDay(d, i, e), m = this.query.trim() !== "";
    return o`
      <div class="card">
        <se-calendar
          .localize=${this.localize}
          .language=${this.language}
          .month=${i}
          .earliest=${s}
          .latest=${n}
          .today=${e}
          .selected=${h ?? null}
          .firstDay=${Ki(this.language, this.hass?.locale?.first_weekday)}
          .marks=${p}
          .spent=${m ? "" : this.money(this.spentIn(i))}
          @month-changed=${(g) => {
      this.calendarMonth = g.detail.value, this.calendarDay = void 0;
    }}
          @day-picked=${(g) => this.calendarDay = g.detail.value}
        ></se-calendar>
      </div>

      ${h ? this.renderDay(h, d.get(h) ?? [], e, m) : c}
    `;
  }
  /** What happened on one day, under a heading that says which. */
  renderDay(e, t, r, a) {
    const i = this.spentOn(e);
    return o`
      <section class="month">
        <div class="month-head">
          <span>${dr(e, this.language, r)}</span>
          ${a || i === 0 ? c : o`<b>${this.money(i)}</b>`}
        </div>
        <div class="card">
          ${t.length === 0 ? o`<div class="empty">
                ${a ? this.localize("no_match") : this.localize("calendar_nothing")}
              </div>` : this.renderRows(t)}
        </div>
      </section>
    `;
  }
  /**
   * The day the calendar opens on in a month: today when something happened
   * today, else the latest day that has something, else none.
   */
  latestDay(e, t, r) {
    return e.has(r) && r.startsWith(t) ? r : [...e.keys()].filter((a) => a.startsWith(t)).sort().at(-1);
  }
  /**
   * The typing slips the check would ask about, less those already answered.
   * Worked out from the expenses on the page, each time it is asked: the menu
   * and the dialog are open seldom, and a cached answer would go stale with
   * every expense added.
   */
  checks() {
    return Os(this.expenses, new Set(this.answered));
  }
  /** The colour a row of the list draws down its side, for its dot. */
  colourOf(e) {
    const t = e.kind === "expense" ? e.expense.paid_by_member_id : e.payment.kind === "debt" ? e.payment.to_member_id : e.payment.from_member_id;
    return this.memberById(t)?.color ?? ze(t);
  }
  /**
   * What has come back and waits for somebody to say so: the rent, the
   * electricity.
   *
   * At the top, above the balance, because it is the one thing on this page
   * asking for an answer — and an answer changes the balance underneath. Not
   * there at all when nothing waits, nor on an archived group, which nothing
   * can be added to.
   *
   * One tap for what never changes, a check for what does: a rent is added as
   * it is, the electricity opens on last time's figure to be corrected. Any
   * member answers, as any member may add an expense.
   */
  renderDue() {
    const e = this.recurring.filter((r) => r.waiting > 0).sort((r, a) => r.next_due.localeCompare(a.next_due));
    if (e.length === 0 || this.group.archived)
      return c;
    const t = this.localize;
    return o`
      <section class="month">
        <div class="month-head">
          <span>${t("to_confirm")} · ${e.length}</span>
        </div>
        <div class="card">${e.map((r) => this.renderDueItem(r))}</div>
      </section>
    `;
  }
  renderDueItem(e) {
    const t = this.localize, r = this.memberById(e.paid_by_member_id), a = ja(e), i = this.answering === e.id, s = [
      Je(e.next_due, this.language),
      Ca(e, r?.name ?? "?", this.meId(), t),
      ...e.waiting > 1 ? [t("recurring_waiting").replace("{n}", String(e.waiting))] : []
    ];
    return o`
      <div
        class="item due-item"
        style=${`border-left-color:${r?.color ?? ze(e.paid_by_member_id)}`}
      >
        <div class="due-top">
          <div class="info">
            <div class="title">${e.title}</div>
            <div class="muted">${s.join(" · ")}</div>
          </div>
          <div class="tail">
            <span class="amount">
              ${k(
      a ? e.latest_amount : e.amount,
      e.currency,
      this.language
    )}
            </span>
            ${a ? o`<span class="converted">${t("recurring_last")}</span>` : c}
          </div>
        </div>
        <div class="due-actions">
          <se-button
            variant="text"
            ?disabled=${i}
            @click=${() => this.skipOccurrence(e)}
          >
            ${t("skip")}
          </se-button>
          <se-button
            class=${a ? "check" : "add"}
            ?disabled=${i}
            @click=${() => a ? this.checkOccurrence(e) : this.addOccurrence(e)}
          >
            ${t(a ? "check_amount" : "add")}
          </se-button>
        </div>
      </div>
    `;
  }
  /**
   * Add the occurrence waiting, as it is proposed.
   *
   * The split is left to the backend when the recurring expense has none of its
   * own, which is the point of having none: the category's rule then the
   * group's, as they stand today. The rate too, for one in another currency.
   */
  async addOccurrence(e) {
    await this.answer(
      e,
      () => this.api.createExpense({
        group_id: e.group_id,
        title: e.title,
        amount: e.amount,
        paid_by_member_id: e.paid_by_member_id,
        expense_date: ur(e.next_due),
        currency: e.currency,
        category_id: e.category_id,
        description: e.description,
        ...e.split_rule ? { split_rule: e.split_rule } : {},
        recurring_id: e.id,
        occurrence: e.next_due
      })
    );
  }
  async skipOccurrence(e) {
    await this.answer(e, () => this.api.skipOccurrence(e.id, e.next_due));
  }
  /**
   * Answer an occurrence from the list, then read the group again.
   *
   * Read again on a refusal as well: the usual one is somebody having answered
   * it on another phone a moment ago, and the list should stop asking.
   */
  async answer(e, t) {
    this.answering = e.id, this.error = void 0;
    try {
      await t();
    } catch (r) {
      this.error = C(r, this.localize);
    } finally {
      this.answering = void 0;
    }
    await this.load({ keepError: !0 });
  }
  checkOccurrence(e) {
    this.checking = e, this.editedExpense = void 0, this.editedRecurring = void 0, this.show("expense");
  }
  /**
   * Whether a recurring expense is yours to change: you set it up, you pay it,
   * or the group lets you change what is not yours — an expense's own rule.
   */
  mayEditRecurring(e) {
    const t = this.meId();
    return t !== null && (e.created_by_member_id === t || e.paid_by_member_id === t) || this.may("edit_others");
  }
  /**
   * The search box, while the magnifier in the header has it open.
   *
   * It used to stand above the list at all times, a full line of the phone
   * spent on something looked for now and then. It still never comes and goes
   * on its own — a control that does is read as a bug — only on the button
   * that says it will, which is always there, in the same place.
   */
  renderSearch() {
    return o`
      <se-field
        class="search"
        .value=${this.query}
        .label=${""}
        placeholder=${this.localize("search")}
        @value-changed=${(e) => this.query = e.detail.value}
      ></se-field>
    `;
  }
  renderActivityCard() {
    const e = this.matching();
    if (e.length === 0)
      return o`
        <div class="card">
          <div class="empty">
            ${this.query.trim() ? this.localize("no_match") : this.localize("no_activity")}
          </div>
        </div>
      `;
    const t = this.query.trim() !== "", r = It();
    return o`${this.byMonth(e).map(
      ({ month: a, entries: i }) => o`
        <section class="month">
          <div class="month-head">
            <span>${this.monthName(a)}</span>
            ${t ? c : o`<b>${this.money(this.spentIn(a))}</b>`}
          </div>
          ${[...this.byDay(i)].map(([s, n]) => {
        const d = this.spentOn(s);
        return o`
              <div class="day-head">
                <span>${fa(s, this.language, r)}</span>
                ${t || d === 0 ? c : o`<b>${this.money(d)}</b>`}
              </div>
              <div class="card">${this.renderRows(n)}</div>
            `;
      })}
        </section>
      `
    )}`;
  }
  /** Rows under a heading that says their day, which is why none repeats it. */
  renderRows(e) {
    return e.map(
      (t) => t.kind === "expense" ? this.renderExpense(t.expense) : this.renderPayment(t.payment)
    );
  }
  /**
   * The list cut into months, in the order it already runs in.
   *
   * By the day typed, read in UTC as the panel reads it everywhere, so a month
   * here is the month the statistics count the same expense in.
   */
  byMonth(e) {
    const t = [];
    for (const r of e) {
      const a = Ct(r.at), i = t.at(-1);
      i?.month === a ? i.entries.push(r) : t.push({ month: a, entries: [r] });
    }
    return t;
  }
  /** Entries by the day typed, `YYYY-MM-DD`, in the order they already run in. */
  byDay(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) {
      const a = _t(r.at);
      t.set(a, [...t.get(a) ?? [], r]);
    }
    return t;
  }
  /** What the group spent on one day, counted as `spentIn` counts a month. */
  spentOn(e) {
    return this.expenses.filter((t) => _t(t.expense_date) === e).reduce((t, r) => t + r.converted_amount, 0);
  }
  /**
   * What the group spent in a month: its expenses, refunds netted in, never
   * a reimbursement — the figure the statistics give for the same month.
   */
  spentIn(e) {
    return this.expenses.filter((t) => Ct(t.expense_date) === e).reduce((t, r) => t + r.converted_amount, 0);
  }
  monthName(e) {
    const t = qe(e, this.language);
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  money(e) {
    return k(e, this.group.currency, this.language);
  }
  /**
   * Everything that moved money, newest first.
   *
   * Expenses and payments are two halves of the same story: seeing them apart
   * means never knowing whether a debt was already settled.
   */
  activity() {
    return [
      ...this.expenses.map(
        (t) => ({
          kind: "expense",
          at: t.expense_date,
          addedAt: t.created_at,
          expense: t
        })
      ),
      ...this.payments.map(
        (t) => ({
          kind: "payment",
          at: t.payment_date,
          addedAt: t.created_at,
          payment: t
        })
      )
    ].sort(
      (t, r) => r.at.localeCompare(t.at) || r.addedAt.localeCompare(t.addedAt)
    );
  }
  /** An expense's row, undated: the heading over it says the day. */
  renderExpense(e) {
    return pr(
      e,
      this.tileContext(),
      this.mayEdit(e),
      () => this.openExpense(e),
      !1
    );
  }
  /** A payment's row, beside the expenses' in the same list. */
  renderPayment(e) {
    return $a(
      e,
      this.tileContext(),
      this.mayEdit(e),
      () => this.openPayment(void 0, e),
      !1
    );
  }
  /** What a row needs to name the people and the marks it draws. */
  tileContext() {
    return {
      members: this.pastMembers,
      categories: this.categories,
      language: this.language,
      localize: this.localize,
      currency: this.group.currency,
      me: this.meId()
    };
  }
  renderDialog() {
    if (!this.dialog || !this.group)
      return c;
    if (this.dialog === "expense") {
      const e = this.editedRecurring ?? this.checking, t = this.recurring.find(
        (r) => r.id === this.editedExpense?.recurring_id
      );
      return xa(
        this.editedExpense?.id ?? e?.id ?? "new",
        o`
          <se-expense-dialog
            .api=${this.api}
            .localize=${this.localize}
            .group=${this.group}
            .members=${e ? this.plusGone([e.paid_by_member_id]) : this.membersFor(this.editedExpense)}
            .template=${this.editedRecurring}
            .occurrence=${this.checking}
            .recurring=${t}
            .recurringEditable=${t !== void 0 && this.mayEditRecurring(t)}
            .categories=${this.categories}
            .expense=${this.editedExpense}
            .expenses=${this.expenses}
            .refunds=${this.refundsOf(this.editedExpense)}
            .openable=${this.openableExpenses()}
            .meId=${this.meId()}
            .startRefund=${this.newRefund}
            .language=${this.language}
            @dialog-cancelled=${this.closeDialog}
            @expense-saved=${this.handleChanged}
            @expense-deleted=${this.handleChanged}
            @open-expense=${this.openRelated}
            @open-recurring=${this.openRecurring}
          ></se-expense-dialog>
        `
      );
    }
    return this.dialog === "payment" ? o`
        <se-payment-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.group}
          .members=${this.membersForPayment(this.editedPayment)}
          .payment=${this.editedPayment}
          .settlement=${this.prefill}
          .expenses=${this.expenses}
          .categories=${this.categories}
          .openable=${this.openableExpenses()}
          .initialKind=${this.paymentKind}
          .language=${this.language}
          @dialog-cancelled=${this.closeDialog}
          @payment-saved=${this.handleChanged}
          @payment-deleted=${this.handleChanged}
          @open-expense=${this.openRelated}
        ></se-payment-dialog>
      ` : this.dialog === "check" ? o`
        <se-check-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.group}
          .checks=${this.checks()}
          .expenses=${this.expenses}
          .categories=${this.categories}
          .members=${this.pastMembers}
          .editable=${this.expenses.filter((e) => this.mayEdit(e)).map((e) => e.id)}
          .language=${this.language}
          @dialog-cancelled=${this.closeDialog}
          @checks-changed=${() => this.load({ keepError: !0 })}
          @expense-picked=${(e) => {
      const t = this.expenses.find((r) => r.id === e.detail.expenseId);
      t && this.openExpense(t);
    }}
        ></se-check-dialog>
      ` : this.dialog === "recurring" ? o`
        <se-recurring-dialog
          .localize=${this.localize}
          .group=${this.group}
          .recurring=${this.recurring}
          .members=${this.pastMembers}
          .editable=${this.recurring.filter((e) => this.mayEditRecurring(e)).map((e) => e.id)}
          .meId=${this.meId()}
          .language=${this.language}
          @dialog-cancelled=${this.closeDialog}
          @recurring-picked=${this.openRecurring}
        ></se-recurring-dialog>
      ` : this.dialog === "statistics" ? o`
        <se-statistics-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.group}
          .members=${this.pastMembers}
          .categories=${this.categories}
          .meId=${this.meId()}
          .expenses=${this.expenses}
          .openable=${this.openableExpenses()}
          .language=${this.language}
          @dialog-cancelled=${this.closeDialog}
          @open-expense=${this.openRelated}
        ></se-statistics-dialog>
      ` : this.dialog === "history" ? o`
        <se-history-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.group}
          .members=${this.pastMembers}
          .categories=${this.categories}
          .expenses=${this.expenses}
          .payments=${this.payments}
          .openable=${this.openableEntries()}
          .meId=${this.meId()}
          .mayEditOthers=${this.may("edit_others")}
          .language=${this.language}
          @dialog-cancelled=${this.closeDialog}
          @revision-picked=${this.openFromHistory}
          @history-restored=${this.handleChanged}
        ></se-history-dialog>
      ` : this.dialog === "group" ? o`
        <se-group-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.group}
          .role=${this.myRole()}
          .mayManage=${this.may("manage_group")}
          @dialog-cancelled=${this.closeDialog}
          @group-saved=${this.handleChanged}
        ></se-group-dialog>
      ` : this.dialog === "categories" ? o`
        <se-categories-dialog
          .api=${this.api}
          .localize=${this.localize}
          .group=${this.group}
          .mayManageGroup=${this.may("manage_group")}
          .members=${this.members}
          .language=${this.language}
          @dialog-cancelled=${this.closeDialog}
          @categories-changed=${this.handleChanged}
        ></se-categories-dialog>
      ` : o`
      <se-member-dialog
        .api=${this.api}
        .hass=${this.hass}
        .localize=${this.localize}
        .groupId=${this.group.id}
        .meId=${this.meId()}
        .permissions=${this.group.permissions}
        @dialog-cancelled=${this.closeDialog}
        @members-changed=${this.handleChanged}
      ></se-member-dialog>
    `;
  }
  /** Looks among past members too: an old expense still needs a name on it. */
  memberById(e) {
    return this.pastMembers.find((t) => t.id === e);
  }
  /**
   * Which member of this group you are, if any.
   *
   * Nobody, when the panel is open on an account no member is tied to — a
   * shared tablet in the kitchen, an admin looking at someone else's group.
   */
  meId() {
    return this.userId ? this.members.find((e) => e.user_id === this.userId)?.id ?? null : null;
  }
  /** What standing you have here, or null on an account no member is tied to. */
  myRole() {
    const e = this.meId();
    return e === null ? null : this.memberships.find(
      (t) => t.member_id === e && t.left_at === null
    )?.role ?? null;
  }
  /**
   * Whether the project lets you do this.
   *
   * The same rule the backend applies, and only ever used to decide what to
   * offer. A courtesy, never a guard: the panel is a program on somebody's
   * machine, and the door is `ensure_permission`. Offering what would be
   * refused is the thing to avoid — a button that always errors is worse than
   * no button.
   */
  may(e) {
    return this.myRole() === "admin" ? !0 : this.group?.permissions.includes(e) ?? !1;
  }
  /** Whether an entry is yours: you entered it, or it is about you. */
  mine(e) {
    const t = this.meId();
    return t === null ? !1 : e.created_by_member_id === t ? !0 : "paid_by_member_id" in e ? e.paid_by_member_id === t : e.from_member_id === t || e.to_member_id === t;
  }
  /** Whether you may open an entry to change it, rather than only read it. */
  mayEdit(e) {
    return this.mine(e) || this.may("edit_others");
  }
  /**
   * The refunds that name this expense.
   *
   * Filtered here rather than fetched: the page already holds every expense of
   * the group, so "how much of this came back" is a question it can answer
   * without another round trip — which is why no command lists them.
   */
  refundsOf(e) {
    return e ? this.expenses.filter((t) => t.refund_of === e.id) : [];
  }
  /**
   * Which expenses may be opened rather than only read, by id.
   *
   * For every expense of the group and not for the one on screen: the expense
   * dialog offers a way through to the purchase a refund answers, and which
   * purchase that is gets chosen in the dialog, where this page cannot see it.
   * The rule stays here — it takes the group's permissions and your role, and a
   * second copy of it would be a second thing to keep in step.
   */
  openableExpenses() {
    return this.expenses.filter((e) => this.mayEdit(e)).map((e) => e.id);
  }
  /**
   * The same, for everything the journal points at.
   *
   * The journal lists expenses and payments side by side, so it needs both:
   * an entry whose thing this reader may not open gets no chevron, and pressing
   * it opens nothing. Ids are unique across the two, so one list serves.
   */
  openableEntries() {
    return [
      ...this.openableExpenses(),
      ...this.payments.filter((e) => this.mayEdit(e)).map((e) => e.id)
    ];
  }
  /**
   * Who the expense dialog may offer.
   *
   * The active members, plus anyone this very expense already involves. Someone
   * removed from the group must not be pickable for something new, but an
   * expense they paid still has to show them as its payer: dropping them would
   * silently reassign it on the next save.
   */
  membersFor(e) {
    return e ? this.plusGone([
      e.paid_by_member_id,
      ...(e.shares ?? []).map((t) => t.member_id)
    ]) : this.members;
  }
  /**
   * Who the payment dialog may offer.
   *
   * Anyone still owing or owed comes along, active or not. Leaving a group does
   * not clear a debt: the balances count those who left, and a settlement they
   * owe would be impossible to record if they could not be picked. Someone gone
   * and square is left out — that is over, and the list is not a graveyard.
   *
   * Editing an existing payment offers whoever it already names, whatever their
   * balance: dropping them would silently reassign the payment on the next save.
   */
  membersForPayment(e) {
    if (e)
      return this.plusGone([e.from_member_id, e.to_member_id]);
    const t = (this.result?.balances ?? []).filter((r) => r.amount !== 0).map((r) => r.member_id);
    return this.plusGone(t);
  }
  plusGone(e) {
    const t = new Set(e), r = this.pastMembers.filter(
      (a) => t.has(a.id) && !this.members.some((i) => i.id === a.id)
    );
    return [...this.members, ...r];
  }
  /**
   * Read the whole group again.
   *
   * `keepError` keeps a message just shown, for a reload that follows a refusal:
   * clearing it would take the reason away the moment it appeared.
   */
  async load(e = {}) {
    e.keepError || (this.error = void 0);
    try {
      const [
        t,
        r,
        a,
        i,
        s,
        n,
        d,
        p,
        h,
        m,
        g
      ] = await Promise.all([
        this.api.getGroup(this.groupId),
        this.api.listGroups(),
        this.api.listMembers(this.groupId),
        this.api.listMembers(this.groupId, !0),
        this.api.listMemberships(this.groupId),
        this.api.listCategories(this.groupId),
        this.api.listExpenses(this.groupId),
        this.api.listPayments(this.groupId),
        this.api.getBalances(this.groupId),
        this.api.listRecurring(this.groupId),
        this.api.listCheckDismissals(this.groupId)
      ]);
      this.group = t, this.groups = r, this.members = ft(a, this.hass), this.pastMembers = ft(i, this.hass), this.memberships = s, this.categories = ba(n, this.language), this.expenses = d, this.payments = p, this.result = h, this.recurring = m, this.answered = g;
    } catch (t) {
      this.error = C(t, this.localize), t?.code === "group_not_found" && this.dispatchEvent(
        new CustomEvent("group-unavailable", { bubbles: !0, composed: !0 })
      );
    } finally {
      this.loading = !1, this.openNewExpense && this.group && (this.openExpense(), this.dispatchEvent(
        new CustomEvent("new-expense-opened", { bubbles: !0, composed: !0 })
      ));
    }
  }
  /**
   * The activity, filtered by what is typed.
   *
   * Matched on everything a row shows — title, description, category, the
   * people, the amount — because that is what someone types: they look for
   * "carrefour", "antonin", "essence" or "300" without thinking about which
   * field it is.
   *
   * The balance above never moves with it: it is the group's, not the list's,
   * and a total that shrank as you typed would be a lie.
   */
  matching() {
    const e = this.query.trim().toLowerCase(), t = this.activity();
    return e ? t.filter((r) => this.haystack(r).includes(e)) : t;
  }
  haystack(e) {
    const t = (i) => this.memberById(i)?.name ?? "";
    if (e.kind === "payment") {
      const i = e.payment;
      return [
        // The word the row itself shows, which is not the same one for a debt.
        this.localize(i.kind === "debt" ? "a_debt" : "a_settlement"),
        i.description ?? "",
        t(i.from_member_id),
        t(i.to_member_id),
        ...this.amountNeedles(
          i.amount,
          i.currency,
          i.converted_amount
        )
      ].join(" ").toLowerCase();
    }
    const r = e.expense, a = this.categories.find((i) => i.id === r.category_id);
    return [
      r.title,
      r.description ?? "",
      a?.name ?? "",
      t(r.paid_by_member_id),
      ...this.amountNeedles(
        r.amount,
        r.currency,
        r.converted_amount
      )
    ].join(" ").toLowerCase();
  }
  /**
   * What was paid, and what it came to — both are findable.
   *
   * A row in a foreign currency shows two figures, and either is the one that
   * stuck in somebody's memory: the 100 they handed over, or the 87,68 it cost
   * the group.
   */
  amountNeedles(e, t, r) {
    const a = Rr(e, t, this.language);
    return t === this.group.currency ? a : [
      ...a,
      ...Rr(r, this.group.currency, this.language)
    ];
  }
  /** A suggested settlement to record, or a recorded payment to correct. */
  openPayment(e, t) {
    this.prefill = e, this.editedPayment = t, this.show("payment");
  }
  openExpense(e) {
    this.editedExpense = e, this.editedRecurring = void 0, this.checking = void 0, this.show("expense");
  }
  /**
   * Show a dialog, and leave a step behind for the phone's back button.
   *
   * Back is how you dismiss a sheet on a phone, and without a step to go back
   * to it left the panel altogether — half a typed expense gone, and Home
   * Assistant's front page instead. The step is the dialog's, and it is dropped
   * again the moment it closes, so nothing accumulates and back still leaves
   * the panel once no dialog is open.
   *
   * One step for the whole chain: the journal opens the expense it points at
   * and closes on the way, and two steps for one sheet on screen would mean
   * pressing back twice for the same thing.
   */
  show(e, t = !1) {
    !this.dialog && !t && history.pushState({ seDialog: !0 }, ""), this.dialog = e;
  }
  clearDialog() {
    this.dialog = void 0, this.prefill = void 0, this.editedExpense = void 0, this.editedPayment = void 0, this.editedRecurring = void 0, this.checking = void 0, this.newRefund = !1, this.paymentKind = "reimbursement";
  }
};
y.styles = [
  j,
  hr,
  x`
      :host {
        display: block;
        position: relative;
      }

      /*
       * The banner every other Home Assistant panel wears. Its colours come
       * from the theme: hard-coding a grey would look wrong the moment someone
       * picks a theme that is not the default.
       */
      /*
       * Above the scrim, so the buttons it carries stay live while a menu is
       * open: pressing the same button again is how you close it.
       */
      .toolbar {
        background: var(--app-header-background-color, var(--primary-color, #03a9f4));
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
        position: sticky;
        top: 0;
        z-index: 4;
      }

      .page {
        /*
         * Room at the foot for the last row to clear the add button. The FAB is
         * fixed 20px up and 56px tall, so anything in the last 76px sits under
         * it — the final expense, most of all, which is the newest and the one
         * you just came to see. The extra bottom padding is scrolled into, so it
         * lifts only that last row above the button, without spacing the list.
         */
        padding: 16px 16px calc(56px + 20px + 16px + var(--safe-area-inset-bottom, 0px));
        max-width: 720px;
        margin: 0 auto;
      }

      /*
       * The full width of the window, like every other Home Assistant header.
       * The page below keeps its 720px column — a line of text that long is
       * unreadable, which is not true of a title and two buttons. Capping the
       * header as well left it floating in the middle of a desktop screen,
       * detached from the banner it is painted on.
       *
       * As tall as every other header in Home Assistant, and from the same
       * variable rather than a number of our own: a theme that sets its bars
       * taller means it, and ours would have stayed the odd one out.
       *
       * Positioned: the menus hang from it, see .menu.
       */
      .header {
        display: flex;
        align-items: center;
        /* 8 and not 12: with three buttons on the bar, the title needs it to
           stay on one line in French at 360 pixels (165 for 160 at 12). */
        gap: 8px;
        padding: 4px 16px;
        min-height: var(--header-height, 56px);
        box-sizing: border-box;
        position: relative;
      }

      .chevron {
        color: var(--secondary-text-color);
      }

      .titles {
        flex: 1;
        min-width: 0;
      }

      /*
       * One line, always. The bar gained the magnifier and the statistics, and
       * "Dépenses partagées" went onto two lines on a phone, pushing the whole
       * page down by one. Cut with an ellipsis as a last resort — the longest
       * of the eight, the Portuguese, on the narrowest glass — rather than
       * wrapped.
       */
      .titles h1 {
        font-size: 18px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* The bar's buttons side by side, without the header's gap between them:
         each keeps its own padding to be pressed, and the title gets the room. */
      .actions {
        display: flex;
        flex: none;
        margin-right: -6px;
      }

      .switcher {
        display: flex;
        align-items: center;
        gap: 6px;
        background: none;
        border: none;
        padding: 2px 0 0;
        cursor: pointer;
        color: inherit;
        opacity: 0.85;
        font-family: inherit;
        font-size: 15px;
        max-width: 100%;
      }

      .switcher .current {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .switcher .caret {
        font-size: 12px;
      }

      .icon {
        background: none;
        border: none;
        color: inherit;
        font-size: 18px;
        cursor: pointer;
        padding: 6px;
        border-radius: 50%;
        flex: 0 0 auto;
      }

      .icon:hover {
        background: rgba(255, 255, 255, 0.12);
      }

      /*
       * Within thumb reach, where Home Assistant puts its own add buttons.
       *
       * Measured from above the phone's own navigation bar, as Home Assistant
       * measures its own: the companion app draws the page under that bar and
       * says how tall it is in --safe-area-inset-bottom. Counted from the
       * screen's edge, the plus sat behind the bar's buttons. Everything
       * pinned to the bottom below adds the same inset; it is 0 where there is
       * no bar.
       */
      .fab {
        position: fixed;
        right: 20px;
        bottom: calc(20px + var(--safe-area-inset-bottom, 0px));
        z-index: 2;
        width: 56px;
        height: 56px;
        border: none;
        border-radius: 50%;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.12s ease, background 0.12s ease;
        /*
         * The drag is the button's own: without this the browser would scroll
         * the page under the finger and cancel the pointer, and the plus would
         * only ever add an expense.
         */
        touch-action: none;
      }

      /* Dragged: it says what it would do now, before the finger lifts. */
      .fab.reimbursing {
        background: var(--se-positive);
        transform: scale(1.08);
      }

      .fab-hint {
        position: fixed;
        right: 20px;
        bottom: calc(88px + var(--safe-area-inset-bottom, 0px));
        z-index: 2;
        padding: 8px 14px;
        border-radius: 16px;
        background: var(--se-positive);
        color: #fff;
        font-size: 13px;
        font-weight: 500;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        /* Never under the finger that is dragging past it. */
        pointer-events: none;
      }

      .fab:hover {
        transform: scale(1.06);
      }

      /* Its display is set above, which would win over the attribute alone. */
      .fab[hidden] {
        display: none;
      }

      /*
       * What the plus adds, once pressed. An expense is what it adds nine times
       * in ten, so it takes the plus's own place, the same blue disc under the
       * same thumb: a second press where the first one landed adds an
       * expense, and the other three are above it for whoever is looking.
       * Nothing moves or fades in: a choice that slid into place would be
       * missed by the thumb pressing twice.
       */
      .choice-scrim {
        position: fixed;
        inset: 0;
        z-index: 5;
        background: rgba(0, 0, 0, 0.5);
      }

      .choices {
        position: fixed;
        right: 24px;
        bottom: calc(20px + 56px + 18px + var(--safe-area-inset-bottom, 0px));
        z-index: 6;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 14px;
      }

      .choice {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0;
        border: none;
        background: none;
        color: inherit;
        font-family: inherit;
        text-align: right;
        cursor: pointer;
      }

      .choice .label {
        max-width: min(260px, calc(100vw - 120px));
        padding: 8px 12px;
        border-radius: 10px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        font-size: 15px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      }

      .choice .hint {
        display: block;
        margin-top: 1px;
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .choice .disc {
        width: 48px;
        height: 48px;
        flex: none;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      }

      /* The expense, exactly where the plus was. */
      .choice.main {
        position: fixed;
        right: 20px;
        bottom: calc(20px + var(--safe-area-inset-bottom, 0px));
        z-index: 6;
      }

      .choice.main .disc {
        width: 56px;
        height: 56px;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
      }

      .scrim {
        position: fixed;
        inset: 0;
        z-index: 3;
      }

      /*
       * Under the button that opened it, wherever the page has been scrolled.
       *
       * Absolute against the header, not fixed against the viewport. Both were
       * tried and both were wrong on their own: absolute against the *host*
       * pinned the menu 64px from the top of an element as tall as the whole
       * page, so once scrolled down it opened above the screen and never
       * showed; fixed cured that but hung the menu off the viewport, and the
       * viewport is not the panel — Home Assistant's sidebar owns the left of
       * it. A left of 16px therefore parked the menu at the far edge of the
       * screen, half under the sidebar, pointing at nothing. On a phone it went
       * unseen: the viewport *is* the panel there, and a menu spanning the
       * width looks deliberate.
       *
       * The header is both: the 720px column the buttons actually live in, and
       * inside a sticky toolbar that is always on screen.
       */
      .menu {
        position: absolute;
        z-index: 1;
        top: 100%;
        width: min(320px, calc(100% - 32px));
        /* What is left below the header it drops from, less a little air. */
        max-height: calc(100dvh - var(--header-height, 56px) - 32px - var(--safe-area-inset-bottom, 0px));
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 6px;
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 10px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        display: flex;
        flex-direction: column;
      }

      /* Each menu drops from its own button: the groups left, the rest right. */
      .menu.at-groups {
        left: 16px;
      }

      .menu.at-more {
        right: 16px;
      }

      .menu button {
        display: flex;
        align-items: center;
        gap: 8px;
        background: none;
        border: none;
        text-align: left;
        padding: 10px 12px;
        border-radius: 6px;
        cursor: pointer;
        color: var(--primary-text-color);
        font-family: inherit;
        font-size: 14px;
      }

      .menu button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .menu button:hover {
        background: var(--secondary-background-color, #f1f1f1);
      }

      .menu .current-item {
        font-weight: 600;
        color: var(--primary-color, #03a9f4);
      }

      .menu .separated {
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        margin-top: 4px;
        padding-top: 12px;
      }

      /* How many questions the check has: a quiet pill, as the menu is. */
      .menu .count {
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        box-sizing: border-box;
        border-radius: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 700;
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 22%, transparent);
        color: var(--primary-color, #03a9f4);
      }

      .menu .danger {
        color: var(--error-color, #db4437);
      }

      .section-title {
        padding: 12px 16px 4px;
      }

      .archived-tag {
        font-size: 11px;
        text-transform: uppercase;
        color: var(--secondary-text-color);
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        border-radius: 4px;
        padding: 1px 5px;
      }

      .banner {
        background: var(--secondary-background-color, #f1f1f1);
        color: var(--secondary-text-color);
        border-radius: var(--se-radius);
        padding: 12px 16px;
        font-size: 13px;
      }

      /* Not about you: it says what happened, not what it does to you. */
      .amount.neutral {
        color: var(--secondary-text-color);
      }

      /*
       * A month of the list: its name and what it cost, over its rows. A run
       * of dates in full on every line said when, but never where one month
       * stopped and the next began, nor what a month came to — which is the
       * question the statistics now answer, a month at a time. The days it
       * is cut into come under it, see .day-head.
       */
      .month {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .month-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        padding: 0 4px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--secondary-text-color);
      }

      /*
        An occurrence waiting: what it is and its figure, then the two answers
        under them, right-aligned where a thumb finds them.
      */
      .due-item {
        flex-direction: column;
        align-items: stretch;
        gap: 6px;
      }

      .due-top {
        display: flex;
        align-items: flex-start;
        gap: 12px;
      }

      .due-actions {
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 8px;
      }

      /* List | Calendar in the balance's heading: the sunk track of the
         calendar's ‹ ›, the view you are in tinted as the calendar's picked
         day is, and nothing filled. */
      .views {
        display: flex;
        gap: 2px;
        padding: 3px;
        border-radius: 999px;
        background: var(--divider-color, rgba(0, 0, 0, 0.08));
      }

      .views button {
        width: 40px;
        height: 32px;
        border: none;
        border-radius: 999px;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: none;
        color: var(--secondary-text-color);
        cursor: pointer;
      }

      .views button[aria-pressed="true"] {
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 22%, transparent);
        color: var(--primary-color, #03a9f4);
      }

      .views button:focus-visible {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: -2px;
      }

      .month-head b {
        font-size: 13px;
        letter-spacing: 0;
        text-transform: none;
        color: var(--primary-text-color);
        font-variant-numeric: tabular-nums;
      }

      /*
       * A day of the month, over its own card: which, and what it came to.
       * Lighter than the month it belongs to, name and figure both, so the
       * eye still finds the months first when the list is long.
       */
      .day-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        padding: 0 4px;
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }

      .card + .day-head {
        padding-top: 6px;
      }

      .day-head b {
        font-weight: 500;
        font-variant-numeric: tabular-nums;
      }
    `
];
b([
  l({ attribute: !1 })
], y.prototype, "api", 2);
b([
  l({ attribute: !1 })
], y.prototype, "hass", 2);
b([
  l({ type: Boolean })
], y.prototype, "narrow", 2);
b([
  l({ attribute: !1 })
], y.prototype, "localize", 2);
b([
  l({ type: String })
], y.prototype, "groupId", 2);
b([
  l({ type: String })
], y.prototype, "language", 2);
b([
  l({ type: String })
], y.prototype, "userId", 2);
b([
  l({ type: Boolean })
], y.prototype, "openNewExpense", 2);
b([
  u()
], y.prototype, "group", 2);
b([
  u()
], y.prototype, "groups", 2);
b([
  u()
], y.prototype, "menu", 2);
b([
  u()
], y.prototype, "members", 2);
b([
  u()
], y.prototype, "pastMembers", 2);
b([
  u()
], y.prototype, "memberships", 2);
b([
  u()
], y.prototype, "categories", 2);
b([
  u()
], y.prototype, "expenses", 2);
b([
  u()
], y.prototype, "payments", 2);
b([
  u()
], y.prototype, "recurring", 2);
b([
  u()
], y.prototype, "answered", 2);
b([
  u()
], y.prototype, "editedRecurring", 2);
b([
  u()
], y.prototype, "checking", 2);
b([
  u()
], y.prototype, "answering", 2);
b([
  u()
], y.prototype, "result", 2);
b([
  u()
], y.prototype, "query", 2);
b([
  u()
], y.prototype, "searching", 2);
b([
  u()
], y.prototype, "view", 2);
b([
  u()
], y.prototype, "calendarMonth", 2);
b([
  u()
], y.prototype, "calendarDay", 2);
b([
  u()
], y.prototype, "loading", 2);
b([
  u()
], y.prototype, "error", 2);
b([
  u()
], y.prototype, "dialog", 2);
b([
  u()
], y.prototype, "prefill", 2);
b([
  u()
], y.prototype, "editedExpense", 2);
b([
  u()
], y.prototype, "editedPayment", 2);
b([
  u()
], y.prototype, "addingPayment", 2);
b([
  u()
], y.prototype, "choosing", 2);
b([
  u()
], y.prototype, "newRefund", 2);
b([
  u()
], y.prototype, "paymentKind", 2);
b([
  u()
], y.prototype, "busy", 2);
b([
  u()
], y.prototype, "confirmingDelete", 2);
y = b([
  $("se-group-page")
], y);
class We {
  constructor(t) {
    this.hass = t;
  }
  // Groups
  listGroups(t = !0) {
    return this.call("list_groups", { include_archived: t });
  }
  getGroup(t) {
    return this.call("get_group", { group_id: t });
  }
  createGroup(t) {
    return this.call("create_group", t);
  }
  updateGroup(t, r) {
    return this.call("update_group", { group_id: t, ...r });
  }
  /**
   * Hand a project to another member, who becomes its admin. The admin's alone.
   *
   * Whoever gives it up becomes an ordinary member — a project has one admin,
   * so this is giving it away, not sharing it — and may then leave, which
   * without this they never could.
   */
  transferAdmin(t, r) {
    return this.call("transfer_admin", {
      group_id: t,
      member_id: r
    });
  }
  archiveGroup(t, r) {
    return this.call("archive_group", { group_id: t, archived: r });
  }
  deleteGroup(t) {
    return this.call("delete_group", { group_id: t });
  }
  getBalances(t) {
    return this.call("get_balances", { group_id: t });
  }
  /**
   * Call `onChange` whenever the group moves. Returns how to stop listening.
   *
   * The ping carries nothing, on purpose: read the group again on it rather
   * than believing it. The subscription was authorized once and the read is
   * authorized every time, so a card left open by somebody since removed from
   * the group is refused at the read, not trusted at the ping.
   */
  subscribeGroup(t, r) {
    return this.hass.connection.subscribeMessage(r, {
      type: "shared_expenses/subscribe_group",
      group_id: t
    });
  }
  // Members
  /** The Home Assistant accounts a group can be built from. */
  listHaUsers() {
    return this.call("list_ha_users");
  }
  // `groupId` is required: the backend refuses to list every member of the
  // house, as that would leak the people of groups you have nothing to do with.
  listMembers(t, r = !1) {
    return this.call("list_members", {
      group_id: t,
      include_left: r
    });
  }
  listMemberships(t) {
    return this.call("list_memberships", { group_id: t });
  }
  /**
   * Add somebody to a project, as a member.
   *
   * There is no role to pass, and the backend's schema does not know the word:
   * a project has one admin, handed on rather than handed out.
   */
  createMember(t) {
    return this.call("create_member", t);
  }
  /**
   * Rename a member, or recolour them.
   *
   * `groupId` is which project is asking. A member is global — one per Home
   * Assistant account, across every project — so there is no per-project answer
   * to who may rename them; the project asking is the one whose leave is needed.
   */
  updateMember(t, r, a) {
    return this.call("update_member", {
      group_id: t,
      member_id: r,
      ...a
    });
  }
  /** Put an existing member back into a group they had left. */
  addMemberToGroup(t, r) {
    return this.call("add_member_to_group", {
      group_id: t,
      member_id: r
    });
  }
  removeMemberFromGroup(t, r) {
    return this.call("remove_member_from_group", {
      group_id: t,
      member_id: r
    });
  }
  // Categories
  listCategories(t) {
    return this.call("list_categories", { group_id: t });
  }
  createCategory(t) {
    return this.call("create_category", t);
  }
  updateCategory(t, r) {
    return this.call("update_category", { category_id: t, ...r });
  }
  deleteCategory(t) {
    return this.call("delete_category", { category_id: t });
  }
  // Expenses
  listExpenses(t, r = !0) {
    return this.call("list_expenses", { group_id: t, with_shares: r });
  }
  getExpense(t) {
    return this.call("get_expense", { expense_id: t });
  }
  createExpense(t) {
    return this.call("create_expense", t);
  }
  updateExpense(t, r) {
    return this.call("update_expense", { expense_id: t, ...r });
  }
  deleteExpense(t) {
    return this.call("delete_expense", { expense_id: t });
  }
  /**
   * Bring a deleted expense back, as the one it was.
   *
   * Takes the project as well as the expense, because there is no expense left
   * to find the project from: it is built from the deletion, which is the only
   * place it still exists.
   */
  restoreExpense(t, r) {
    return this.call("restore_expense", {
      group_id: t,
      expense_id: r
    });
  }
  // Recurring expenses
  listRecurring(t) {
    return this.call("list_recurring", { group_id: t });
  }
  createRecurring(t) {
    return this.call("create_recurring", t);
  }
  updateRecurring(t, r) {
    return this.call("update_recurring", { recurring_id: t, ...r });
  }
  /** Stop it. What it already added stays. */
  deleteRecurring(t) {
    return this.call("delete_recurring", { recurring_id: t });
  }
  /** Pass over the occurrence falling on `occurrence`, which must be the one waiting. */
  skipOccurrence(t, r) {
    return this.call("skip_occurrence", {
      recurring_id: t,
      occurrence: r
    });
  }
  /** The checks a member answered "this is right": `kind|key` each. */
  async listCheckDismissals(t) {
    return (await this.call(
      "list_check_dismissals",
      { group_id: t }
    )).map(({ kind: a, key: i }) => `${a}|${i}`);
  }
  dismissCheck(t, r, a) {
    return this.call("dismiss_check", { group_id: t, kind: r, key: a });
  }
  /** Set one field right on several expenses at once, all or none. */
  correctExpenses(t, r, a) {
    return this.call("correct_expenses", {
      group_id: t,
      expense_ids: r,
      ...a
    });
  }
  /**
   * Give each spelling of a shop its title, and a note put in front of each
   * expense's description, all or none.
   */
  renameExpenses(t, r) {
    return this.call("rename_expenses", { group_id: t, renames: r });
  }
  listExpenseShares(t) {
    return this.call("list_expense_shares", { group_id: t });
  }
  // Payments
  listPayments(t) {
    return this.call("list_payments", { group_id: t });
  }
  createPayment(t) {
    return this.call("create_payment", t);
  }
  updatePayment(t, r) {
    return this.call("update_payment", { payment_id: t, ...r });
  }
  deletePayment(t) {
    return this.call("delete_payment", { payment_id: t });
  }
  /** Bring a deleted payment back. See `restoreExpense`. */
  restorePayment(t, r) {
    return this.call("restore_payment", {
      group_id: t,
      payment_id: r
    });
  }
  // Exchange rates
  /**
   * The rate for a pair on a day.
   *
   * Answers from the source, or from what is cached, or with the last known
   * one — `stale` and `as_of` say which. Throws `exchange_rate_unavailable`
   * only when nothing is known and nothing can be reached, and then a rate has
   * to be typed.
   *
   * `groupId` is required so the wall applies: rates are public knowledge, but
   * who asks for them is not.
   */
  getExchangeRate(t, r, a, i) {
    return this.call("get_exchange_rate", {
      group_id: t,
      base: r,
      quote: a,
      on: i
    });
  }
  /** Record a rate by hand. It becomes the last known one for the pair. */
  setExchangeRate(t, r, a, i, s) {
    return this.call("set_exchange_rate", {
      group_id: t,
      base: r,
      quote: a,
      on: i,
      rate: s
    });
  }
  // Statistics
  /** What a group spent over a month (`YYYY-MM`), a year, or everything. */
  getStatistics(t, r = {}) {
    return this.call("get_statistics", {
      group_id: t,
      ...r.year ? { year: r.year } : {},
      ...r.month ? { month: r.month } : {}
    });
  }
  // History
  /** What happened in the group, newest first. */
  listRevisions(t, r) {
    return this.call("list_revisions", {
      group_id: t,
      ...r ? { limit: r } : {}
    });
  }
  // `groupId` is required: a deleted expense can no longer say which group it
  // belonged to, and its history is exactly what is being asked for.
  listEntityRevisions(t, r) {
    return this.call("list_entity_revisions", {
      group_id: t,
      entity_id: r
    });
  }
  call(t, r = {}) {
    return this.hass.callWS({
      type: `shared_expenses/${t}`,
      ...r
    });
  }
}
const fr = "shared_expenses.last_group", yr = "shared_expenses.last_group";
function Gn() {
  try {
    return window.localStorage.getItem(fr);
  } catch {
    return null;
  }
}
function Pa(e) {
  try {
    window.localStorage.setItem(fr, e);
  } catch {
  }
}
async function Bn(e) {
  try {
    const t = await e.callWS({
      type: "frontend/get_user_data",
      key: yr
    });
    return typeof t?.value == "string" ? t.value : null;
  } catch {
    return null;
  }
}
function Wn(e, t) {
  Pa(t), e.callWS({ type: "frontend/set_user_data", key: yr, value: t }).catch(() => {
  });
}
function Ln(e) {
  try {
    window.localStorage.removeItem(fr);
  } catch {
  }
  e.callWS({ type: "frontend/set_user_data", key: yr, value: null }).catch(() => {
  });
}
var Hn = Object.defineProperty, Kn = Object.getOwnPropertyDescriptor, Ke = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Kn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Hn(t, r, i), i;
};
let Ce = class extends w {
  constructor() {
    super(...arguments), this.narrow = !1, this.newExpense = !1, this.landed = !1, this.resolving = !1, this.resolvingWantsExpense = !1, this.askedServer = !1, this.syncFromRoute = () => {
      const e = this.route?.path ?? window.location.pathname, t = /\/group\/([^/?#]+)/.exec(e);
      if (t) {
        this.groupId = t[1], new URLSearchParams(window.location.search).get("new") === "expense" && (this.newExpense = !0, this.replacePath(`/group/${this.groupId}`));
        return;
      }
      const r = new URLSearchParams(window.location.search).get("new") === "expense";
      if (this.landed) {
        this.groupId = void 0;
        return;
      }
      this.landed = !0;
      const a = Gn();
      if (a) {
        this.groupId = a, this.newExpense = r, this.replacePath(`/group/${a}`);
        return;
      }
      this.resolvingWantsExpense = r, this.resolving = !0, this.groupId = void 0;
    }, this.handleGroupSelected = (e) => {
      const t = e.detail.groupId;
      this.newExpense = !1, this.groupId = t, Wn(this.hass, t), this.replacePath(`/group/${t}`);
    }, this.goToDashboard = () => {
      this.newExpense = !1, this.groupId = void 0, this.replacePath("");
    }, this.handleGroupUnavailable = () => {
      Ln(this.hass), this.goToDashboard();
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.syncFromRoute(), window.addEventListener("popstate", this.syncFromRoute);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("popstate", this.syncFromRoute);
  }
  willUpdate() {
    this.hass && !this.api && (this.api = new We(this.hass)), this.hass && this.resolving && !this.askedServer && (this.askedServer = !0, this.landFromServer());
  }
  render() {
    if (!this.hass || !this.api || this.resolving)
      return o``;
    const e = rt(this.hass.locale?.language ?? this.hass.language), t = this.hass.locale?.language ?? this.hass.language;
    return this.groupId ? o`
        <se-group-page
          .api=${this.api}
          .hass=${this.hass}
          .narrow=${this.narrow}
          .localize=${e}
          .groupId=${this.groupId}
          .language=${t}
          .userId=${this.hass.user?.id ?? null}
          .openNewExpense=${this.newExpense}
          @navigate-back=${this.goToDashboard}
          @group-selected=${this.handleGroupSelected}
          @group-unavailable=${this.handleGroupUnavailable}
          @new-expense-opened=${() => this.newExpense = !1}
        ></se-group-page>
      ` : o`
      <se-dashboard-page
        .api=${this.api}
        .hass=${this.hass}
        .narrow=${this.narrow}
        .localize=${e}
        @group-selected=${this.handleGroupSelected}
      ></se-dashboard-page>
    `;
  }
  /** Land where the server last saw this account, or on the dashboard. */
  async landFromServer() {
    const e = await Bn(this.hass);
    e ? (Pa(e), this.groupId = e, this.newExpense = this.resolvingWantsExpense, this.replacePath(`/group/${e}`)) : this.resolvingWantsExpense && this.replacePath(""), this.resolving = !1;
  }
  /**
   * Say where you are without adding a step to go back through.
   *
   * replaceState, never pushState: every group opened used to leave an entry
   * behind, so back walked you through them and out via the group list. The
   * URL still describes where you are — a link, a reload, a shared address all
   * land right — it simply is not a trail.
   */
  replacePath(e) {
    const t = this.route?.prefix ?? window.location.pathname.split("/")[1], r = t.startsWith("/") ? t : `/${t}`;
    history.replaceState(null, "", `${r}${e}`);
  }
};
Ce.styles = x`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color, #fafafa);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
    }
  `;
Ke([
  l({ attribute: !1 })
], Ce.prototype, "hass", 2);
Ke([
  l({ type: Boolean })
], Ce.prototype, "narrow", 2);
Ke([
  l({ attribute: !1 })
], Ce.prototype, "route", 2);
Ke([
  u()
], Ce.prototype, "groupId", 2);
Ke([
  u()
], Ce.prototype, "newExpense", 2);
Ke([
  u()
], Ce.prototype, "resolving", 2);
Ce = Ke([
  $("shared-expenses-panel")
], Ce);
var Fn = Object.defineProperty, Vn = Object.getOwnPropertyDescriptor, Wt = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Vn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Fn(t, r, i), i;
};
let et = class extends w {
  constructor() {
    super(...arguments), this.groups = [], this.requested = !1, this.pickGroup = (e) => {
      this.emit({ ...this.config, group_id: e.detail.value });
    }, this.setTitle = (e) => {
      const t = e.detail.value.trim(), r = { ...this.config, title: t };
      t || delete r.title, this.emit(r);
    }, this.toggleAddButton = (e) => {
      const t = e.target.checked, r = { ...this.config };
      t ? delete r.add_button : r.add_button = !1, this.emit(r);
    };
  }
  setConfig(e) {
    this.config = e;
  }
  willUpdate() {
    this.hass && !this.requested && (this.requested = !0, this.loadGroups());
  }
  async loadGroups() {
    this.hass && (this.groups = await new We(this.hass).listGroups().catch(() => []));
  }
  get language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? "en";
  }
  render() {
    if (!this.config)
      return c;
    const e = rt(this.language);
    return o`
      <div class="form">
        <se-select
          .label=${e("card_group")}
          .value=${this.config.group_id ?? ""}
          .options=${this.groups.map((t) => ({
      value: t.id,
      // A dropdown has no room for the tag the group list carries, so
      // the word goes in the name itself: an archived group is a fine
      // thing to show balances for, but not one to pick unknowingly.
      label: t.archived ? `${t.name} (${e("archived")})` : t.name
    }))}
          @value-changed=${this.pickGroup}
        ></se-select>

        <se-field
          .label=${e("card_title")}
          .value=${this.config.title ?? ""}
          placeholder=${e("current_balance")}
          @value-changed=${this.setTitle}
        ></se-field>

        <label class="switch">
          <input
            type="checkbox"
            .checked=${this.config.add_button !== !1}
            @change=${this.toggleAddButton}
          />
          <span>${e("card_add_button")}</span>
        </label>
      </div>
    `;
  }
  emit(e) {
    this.config = e, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
et.styles = [
  j,
  x`
      .form {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 8px 0;
      }

      .switch {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        cursor: pointer;
      }

      .switch input {
        width: 18px;
        height: 18px;
        accent-color: var(--primary-color, #03a9f4);
      }
    `
];
Wt([
  l({ attribute: !1 })
], et.prototype, "hass", 2);
Wt([
  u()
], et.prototype, "config", 2);
Wt([
  u()
], et.prototype, "groups", 2);
et = Wt([
  $("shared-expenses-card-editor")
], et);
const yt = "?new=expense";
function br(e = "") {
  history.pushState(null, "", `/shared_expenses${e}`), window.dispatchEvent(
    new CustomEvent("location-changed", { bubbles: !0, composed: !0 })
  );
}
function pt(e, t = "") {
  br(`/group/${e}${t}`);
}
var Zn = Object.defineProperty, Jn = Object.getOwnPropertyDescriptor, Oe = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? Jn(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Zn(t, r, i), i;
};
const Qn = 3e4;
let me = class extends w {
  constructor() {
    super(...arguments), this.balances = [], this.settlements = [], this.members = [], this.currency = "EUR", this.loading = !0, this.generation = 0, this.reconnected = () => {
      const e = this.loadedFor;
      e && this.isConnected && this.start(e);
    }, this.settleUp = () => pt(this.config.group_id), this.openGroup = () => pt(this.config.group_id), this.addExpense = () => pt(this.config.group_id, yt);
  }
  /**
   * Which project to show.
   *
   * Throwing is how a Lovelace card reports a config it cannot use: Home
   * Assistant catches it and puts the message on the card, where the person
   * writing the YAML is looking. Saying where the id lives is the whole of the
   * help they need — no selector lists a project, so there is nowhere else to
   * find out.
   */
  setConfig(e) {
    if (!e?.group_id)
      throw new Error(
        "shared-expenses-card needs a group_id. Every entity of the project carries it: Developer tools → States."
      );
    this.config = e;
  }
  /**
   * What the card picker drops in when it is picked.
   *
   * Without this it would offer a card that throws on sight. The first project
   * of whoever is adding it is a guess, but it is a working one, and the id is
   * right there in the YAML to change.
   */
  static async getStubConfig(e) {
    return { type: "custom:shared-expenses-card", group_id: (await new We(e).listGroups(!1).catch(() => []))[0]?.id };
  }
  /**
   * The visual editor Home Assistant opens for the card.
   *
   * Its presence is the whole difference between the config dialog dropping to
   * raw YAML and offering a list of groups. The element sets itself up from the
   * config Home Assistant hands it.
   */
  static getConfigElement() {
    return document.createElement("shared-expenses-card-editor");
  }
  /** Roughly the height of the answer, in Home Assistant's own unit of card. */
  getCardSize() {
    return 3;
  }
  connectedCallback() {
    super.connectedCallback(), this.refresh();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.loadedFor = void 0, this.listeningTo?.removeEventListener("ready", this.reconnected), this.listeningTo = void 0, this.stop();
  }
  willUpdate() {
    this.refresh();
  }
  /**
   * Load the project, once.
   *
   * The guard is the point. Home Assistant hands a card a new `hass` on every
   * state change anywhere in the house — a light, a sensor, a door — so this
   * runs constantly and must do nothing almost every time.
   */
  refresh() {
    const e = this.config?.group_id;
    !this.hass || !e || !this.isConnected || this.loadedFor === e || (this.listeningTo || (this.listeningTo = this.hass.connection, this.listeningTo.addEventListener("ready", this.reconnected)), this.loadedFor = e, this.start(e));
  }
  async start(e) {
    const t = ++this.generation;
    await this.stop(), await this.load(e);
    try {
      const r = await this.api.subscribeGroup(e, () => {
        this.reload(e, t);
      });
      if (!this.isConnected || t !== this.generation) {
        await r().catch(() => {
        });
        return;
      }
      this.unsubscribe = r;
    } catch {
    }
    this.error && this.isConnected && t === this.generation && this.retryLater(e, t);
  }
  /**
   * Ask again, later, when the ask failed.
   *
   * Nothing else will. `loadedFor` is set, so the constant stream of `hass`
   * updates goes past without a word, and a load that failed usually took its
   * subscription down with it — an integration still starting refuses both — so
   * there is no ping coming either. Without this the card says "The integration
   * is not loaded." until somebody reloads the browser, long after it is.
   */
  retryLater(e, t) {
    this.retryTimer = window.setTimeout(() => {
      this.retryTimer = void 0, this.isConnected && t === this.generation && this.start(e);
    }, Qn);
  }
  /**
   * Read again because the group moved, and keep trying if the read fails.
   *
   * A ping arrives whenever somebody writes to the group, including while the
   * integration is being reloaded under it — and a read refused then left the
   * card saying "The integration is not loaded." until the next ping, which on
   * a quiet group is the next shopping trip. The subscription was fine the
   * whole time; it was only the one read that had nothing to answer it.
   */
  async reload(e, t) {
    await this.load(e), this.error && this.isConnected && t === this.generation && this.retryTimer === void 0 && this.retryLater(e, t);
  }
  async stop() {
    const e = this.unsubscribe;
    this.unsubscribe = void 0, this.retryTimer !== void 0 && (window.clearTimeout(this.retryTimer), this.retryTimer = void 0), await e?.().catch(() => {
    });
  }
  async load(e) {
    const t = this.api;
    if (t)
      try {
        const [r, a, i] = await Promise.all([
          t.getGroup(e),
          t.getBalances(e),
          // Everybody, including whoever left: leaving does not clear a debt, so
          // a settlement can still name them, and a name has to resolve.
          t.listMembers(e, !0)
        ]);
        this.currency = r.currency, this.balances = a.balances, this.settlements = a.settlements, this.members = ft(i, this.hass), this.error = void 0;
      } catch (r) {
        this.error = C(r, this.localize);
      } finally {
        this.loading = !1;
      }
  }
  get api() {
    return this.hass ? new We(this.hass) : void 0;
  }
  get language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? "en";
  }
  get localize() {
    return rt(this.language);
  }
  /**
   * Which member you are, or null when the account is nobody in this project.
   *
   * Null is the kitchen tablet, and an ordinary answer rather than a failure:
   * the card drops to the project's own view, and says who owes whom without
   * ever saying "you". Same as the panel on the same tablet.
   */
  meId() {
    const e = this.hass?.user?.id;
    return e ? this.members.find((t) => t.user_id === e)?.id ?? null : null;
  }
  render() {
    return this.error ? o`<div class="card note">${this.error}</div>` : this.loading ? o`<div class="card note">${this.localize("loading")}</div>` : o`
      <se-balance-card
        .localize=${this.localize}
        .balances=${this.balances}
        .settlements=${this.settlements}
        .members=${this.members}
        .meId=${this.meId()}
        .currency=${this.currency}
        .language=${this.language}
        .heading=${this.config?.title ?? ""}
        linked
        .addButton=${this.config?.add_button !== !1}
        @settle-up=${this.settleUp}
        @open-group=${this.openGroup}
        @add-expense=${this.addExpense}
      ></se-balance-card>
    `;
  }
};
me.styles = [
  j,
  x`
      :host {
        display: block;
      }

      .note {
        padding: 16px;
        color: var(--secondary-text-color);
      }
    `
];
Oe([
  l({ attribute: !1 })
], me.prototype, "hass", 2);
Oe([
  u()
], me.prototype, "config", 2);
Oe([
  u()
], me.prototype, "balances", 2);
Oe([
  u()
], me.prototype, "settlements", 2);
Oe([
  u()
], me.prototype, "members", 2);
Oe([
  u()
], me.prototype, "currency", 2);
Oe([
  u()
], me.prototype, "error", 2);
Oe([
  u()
], me.prototype, "loading", 2);
me = Oe([
  $("shared-expenses-card")
], me);
const Yn = window.customCards ??= [];
Yn.push({
  type: "shared-expenses-card",
  name: "Shared Expenses",
  description: "Who owes what to whom, in one project.",
  // The picker renders the real card, filled with the account's first group, so
  // the choice is made against the thing itself rather than a line of prose.
  preview: !0
});
var Xn = Object.defineProperty, eo = Object.getOwnPropertyDescriptor, Lt = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? eo(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && Xn(t, r, i), i;
};
let tt = class extends w {
  constructor() {
    super(...arguments), this.groups = [], this.requested = !1, this.pickGroup = (e) => {
      const t = e.detail.value, r = { ...this.config };
      t ? r.group_id = t : delete r.group_id, this.emit(r);
    }, this.setLabel = (e) => {
      const t = e.detail.value.trim(), r = { ...this.config, label: t };
      t || delete r.label, this.emit(r);
    }, this.setIcon = (e) => {
      const t = e.detail.value.trim(), r = { ...this.config };
      t ? r.icon = t : delete r.icon, this.emit(r);
    }, this.setColor = (e) => {
      const t = e.detail.value, r = { ...this.config };
      t ? r.color = t : delete r.color, this.emit(r);
    }, this.setIconColor = (e) => {
      const t = e.detail.value, r = { ...this.config };
      t ? r.icon_color = t : delete r.icon_color, this.emit(r);
    };
  }
  setConfig(e) {
    this.config = e;
  }
  willUpdate() {
    this.hass && !this.requested && (this.requested = !0, this.loadGroups());
  }
  async loadGroups() {
    this.hass && (this.groups = await new We(this.hass).listGroups(!1).catch(() => []));
  }
  get language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? "en";
  }
  render() {
    if (!this.config)
      return c;
    const e = rt(this.language);
    return o`
      <div class="form">
        <se-select
          .label=${e("card_group")}
          .value=${this.config.group_id ?? ""}
          .options=${[
      // First, and not one of the groups: no group at all is a choice.
      // The tile then follows its reader, adding to whatever group the
      // panel would open on for them.
      { value: "", label: e("card_group_last") },
      ...this.groups.map((t) => ({
        value: t.id,
        label: t.name
      }))
    ]}
          @value-changed=${this.pickGroup}
        ></se-select>

        <se-field
          .label=${e("card_title")}
          .value=${this.config.label ?? ""}
          placeholder=${e("action_add_expense")}
          @value-changed=${this.setLabel}
        ></se-field>

        <se-icon-picker
          .localize=${e}
          .label=${e("icon")}
          .value=${this.config.icon ?? ""}
          @value-changed=${this.setIcon}
        ></se-icon-picker>

        ${this.config.icon ? o`
              <se-color-picker
                .localize=${e}
                .label=${e("icon_color")}
                .value=${this.config.icon_color ?? null}
                @value-changed=${this.setIconColor}
              ></se-color-picker>
            ` : c}

        <se-color-picker
          allow-none
          .localize=${e}
          .label=${e("color")}
          .value=${this.config.color ?? null}
          .fallback=${ao}
          @value-changed=${this.setColor}
        ></se-color-picker>
      </div>
    `;
  }
  emit(e) {
    this.config = e, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
tt.styles = [
  j,
  x`
      .form {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 8px 0;
      }
    `
];
Lt([
  l({ attribute: !1 })
], tt.prototype, "hass", 2);
Lt([
  u()
], tt.prototype, "config", 2);
Lt([
  u()
], tt.prototype, "groups", 2);
tt = Lt([
  $("shared-expenses-add-editor")
], tt);
var to = Object.defineProperty, ro = Object.getOwnPropertyDescriptor, vr = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? ro(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && to(t, r, i), i;
};
const ao = "#03a9f4";
let bt = class extends w {
  constructor() {
    super(...arguments), this.add = () => {
      const e = this.config?.group_id;
      e ? pt(e, yt) : br(yt);
    };
  }
  /**
   * Home Assistant hands a card its config here. A missing group is a valid
   * one, not a broken card: it means "wherever the reader is", and the panel
   * resolves it on arrival.
   */
  setConfig(e) {
    this.config = e;
  }
  /** A working first guess, so the card does not drop straight to raw YAML. */
  static async getStubConfig(e) {
    return { type: "custom:shared-expenses-add-card", group_id: (await new We(e).listGroups(!1).catch(() => []))[0]?.id };
  }
  static getConfigElement() {
    return document.createElement("shared-expenses-add-editor");
  }
  getCardSize() {
    return 1;
  }
  get language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? "en";
  }
  render() {
    if (!this.config)
      return o``;
    const e = this.config.label || rt(this.language)("action_add_expense"), t = this.config.color === dt, r = t || !this.config.color ? "" : `background:${this.config.color}`, a = this.config.icon_color ? `color:${this.config.icon_color}` : "";
    return o`
      <button class="tile ${t ? "plain" : ""}" style=${r} @click=${this.add}>
        ${this.config.icon ? o`<se-icon
              plain
              style=${a}
              .icon=${this.config.icon}
              .size=${22}
            ></se-icon>` : o`<span class="plus">+</span>`}
        <span class="label">${e}</span>
      </button>
    `;
  }
};
bt.styles = [
  j,
  x`
      :host {
        display: block;
        /* Fill the cell Home Assistant lays out, so in a grid the tile stands
           exactly as tall as the tiles beside it. */
        height: 100%;
      }

      .tile {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        /* 100% of the cell in a grid; the min-height is the floor everywhere
           else, and it is what keeps a chosen icon — taller than the text line
           — from stretching the tile past the plain "+". */
        height: 100%;
        min-height: 56px;
        box-sizing: border-box;
        border: none;
        border-radius: var(--ha-card-border-radius, 12px);
        padding: 8px 16px;
        cursor: pointer;
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
      }

      .tile:hover {
        /* A touch darker on hover, the way Home Assistant's own buttons do. */
        filter: brightness(0.94);
      }

      /* No fill: the bare card grey, with text and icon in the normal colour
         since white would vanish on it, and a hairline so it still reads as a
         surface you can press. */
      .tile.plain {
        background: var(--card-background-color, var(--secondary-background-color, #fff));
        color: var(--primary-text-color);
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .plus {
        font-size: 20px;
        line-height: 1;
      }
    `
];
vr([
  l({ attribute: !1 })
], bt.prototype, "hass", 2);
vr([
  u()
], bt.prototype, "config", 2);
bt = vr([
  $("shared-expenses-add-card")
], bt);
const io = window.customCards ??= [];
io.push({
  type: "shared-expenses-add-card",
  name: "Shared Expenses — Add expense",
  description: "A button that opens a new expense in a project.",
  // The picker shows the actual button, so its label, icon and colour are seen
  // before it is placed rather than described.
  preview: !0
});
var so = Object.defineProperty, no = Object.getOwnPropertyDescriptor, wr = (e, t, r, a) => {
  for (var i = a > 1 ? void 0 : a ? no(t, r) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (i = (a ? n(t, r, i) : n(i)) || i);
  return a && i && so(t, r, i), i;
};
let vt = class extends w {
  constructor() {
    super(...arguments), this.add = () => {
      const e = this.config?.group_id;
      e ? pt(e, yt) : br(yt);
    };
  }
  /** As on the card: a missing group means "wherever the reader is". */
  setConfig(e) {
    this.config = e;
  }
  static async getStubConfig(e) {
    return { type: "custom:shared-expenses-add-badge", group_id: (await new We(e).listGroups(!1).catch(() => []))[0]?.id };
  }
  static getConfigElement() {
    return document.createElement("shared-expenses-add-editor");
  }
  get language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? "en";
  }
  render() {
    if (!this.config)
      return o``;
    const e = this.config.label || rt(this.language)("action_add_expense"), t = this.config.color === dt, r = t || !this.config.color ? "" : `background:${this.config.color}`, a = this.config.icon_color ? `color:${this.config.icon_color}` : "";
    return o`
      <button class="badge ${t ? "plain" : ""}" style=${r} @click=${this.add}>
        ${this.config.icon ? o`<se-icon
              plain
              style=${a}
              .icon=${this.config.icon}
              .size=${16}
            ></se-icon>` : o`<span class="plus">+</span>`}
        <span class="label">${e}</span>
      </button>
    `;
  }
};
vt.styles = [
  j,
  x`
      .badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        /* Fixed height, so a chosen icon does not make the badge taller than
           the plain "+" version. */
        min-height: 36px;
        box-sizing: border-box;
        /* The hairline a native Home Assistant badge wears, themed. */
        border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: 18px;
        padding: 4px 14px;
        cursor: pointer;
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
        /* The soft lift Home Assistant's own badges wear. */
        box-shadow: var(--ha-card-box-shadow, 0 2px 4px rgba(0, 0, 0, 0.1));
      }

      .badge:hover {
        filter: brightness(0.94);
      }

      /* No fill: the bare card grey, text in the normal colour. */
      .badge.plain {
        background: var(--card-background-color, var(--secondary-background-color, #fff));
        color: var(--primary-text-color);
      }

      .plus {
        font-size: 16px;
        line-height: 1;
      }
    `
];
wr([
  l({ attribute: !1 })
], vt.prototype, "hass", 2);
wr([
  u()
], vt.prototype, "config", 2);
vt = wr([
  $("shared-expenses-add-badge")
], vt);
const oo = window.customBadges ??= [];
oo.push({
  type: "shared-expenses-add-badge",
  name: "Shared Expenses — Add expense",
  description: "A badge that opens a new expense in a project.",
  // The picker shows the actual badge, so it is chosen by sight, not by prose.
  preview: !0
});
export {
  ao as ADD_TILE_COLOR,
  vt as SharedExpensesAddBadge,
  bt as SharedExpensesAddCard,
  me as SharedExpensesCard,
  Ce as SharedExpensesPanel
};
