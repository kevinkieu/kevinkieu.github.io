var Mi = Array.isArray, bo = Array.prototype.indexOf, ri = Array.prototype.includes, aa = Array.from, Ys = Object.keys, sa = Object.defineProperty, xn = Object.getOwnPropertyDescriptor, mo = Object.getOwnPropertyDescriptors, Jr = Object.prototype, _o = Array.prototype, _s = Object.getPrototypeOf, Zs = Object.isExtensible, Ln = () => {
};
function yo(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function zr() {
  var e, t;
  return {
    promise: new Promise((n, i) => {
      e = n, t = i;
    }),
    resolve: e,
    reject: t
  };
}
function bi(e) {
  "@babel/helpers - typeof";
  return bi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, bi(e);
}
function wo(e, t) {
  if (bi(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (bi(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ko(e) {
  var t = wo(e, "string");
  return bi(t) == "symbol" ? t : t + "";
}
function ue(e, t, n) {
  return (t = ko(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var _a, Kv = 1 << 24, Yt = 1024, Zt = 2048, rt = 4096, ys = 8192, Vr = 16384, ws = 32768, Qa = 1 << 25, ra = 65536, Rv = 1 << 17, Gv = 1 << 18, li = 1 << 19, xo = 1 << 20, Nn = 1 << 25, er = 1 << 21, ks = 1 << 22, Rn = 1 << 23, So = 1 << 27, Dn = 1 << 26, Bn = /* @__PURE__ */ Symbol("$state"), Wr = /* @__PURE__ */ Symbol("component"), Fr = /* @__PURE__ */ Symbol("legacy props"), To = /* @__PURE__ */ Symbol("proxy path"), Ya = /* @__PURE__ */ Symbol("attributes"), Za = /* @__PURE__ */ Symbol("class"), Mo = /* @__PURE__ */ Symbol("style"), Ni = /* @__PURE__ */ Symbol("text"), hi = /* @__PURE__ */ Symbol("form reset");
var es = new class extends Error {
  constructor(...t) {
    super(...t), ue(this, "name", "StaleReactionError"), ue(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Eo = !!(!((_a = globalThis.document) === null || _a === void 0) && _a.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var $o = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Sn = {}, Ve = /* @__PURE__ */ Symbol("uninitialized");
function Co() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ao(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function la(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Po() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Io() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var ie = !1;
function At(e) {
  ie = e;
}
var pe;
function dt(e) {
  if (e === null)
    throw la(), Sn;
  return pe = e;
}
function oa() {
  return dt(/* @__PURE__ */ tn(pe));
}
function b(e) {
  if (ie) {
    if (/* @__PURE__ */ tn(pe) !== null)
      throw la(), Sn;
    pe = e;
  }
}
function U(e = 1) {
  if (ie) {
    for (var t = e, n = pe; t--; ) n = /* @__PURE__ */ tn(n);
    pe = n;
  }
}
function Di(e = !0) {
  for (var t = 0, n = pe; ; ) {
    if (nn(n) === 8) {
      var i, a = (i = Jn(n)) !== null && i !== void 0 ? i : "";
      if (a === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (a === "[" || a === "[!" || a.startsWith("[?") || a[0] === "[" && !isNaN(Number(a.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ tn(n);
    e && Ls(n), n = s;
  }
}
function xs(e) {
  var t;
  if (!e || nn(e) !== 8)
    throw la(), Sn;
  return (t = Jn(e)) !== null && t !== void 0 ? t : "";
}
function Ur(e) {
  return e === this.v;
}
function Xr(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Qr(e) {
  return !Xr(e, this.v);
}
function Yr(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Lo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function No(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Bo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Oo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ko() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ro() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Zr() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Go(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function qo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ho() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Do() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function jo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var fe = !1, ca = !1;
var Ne = !1;
var Jo = [];
function zo(e, t = !1, n = !1) {
  return Bi(e, /* @__PURE__ */ new Map(), "", Jo, null, n);
}
function Bi(e, t, n, i, a = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var r = t.get(e);
    if (r !== void 0) return r;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (Mi(e)) {
      var l = Array(e.length);
      t.set(e, l), a !== null && t.set(a, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Bi(c, t, n, i, null, s));
      }
      return l;
    }
    if (_s(e) === Jr) {
      l = {}, t.set(e, l), a !== null && t.set(a, l);
      for (var d of Object.keys(e)) l[d] = Bi(e[d], t, n, i, null, s);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Bi(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (f) {
    return e;
  }
}
var Pn = [];
function el() {
  var e = Pn;
  Pn = [], yo(e);
}
function Tn(e) {
  if (Pn.length === 0 && !gi) {
    var t = Pn;
    queueMicrotask(() => {
      t === Pn && el();
    });
  }
  Pn.push(e);
}
function Vo() {
  for (; Pn.length > 0; ) el();
}
var Wo = ~(Zt | rt | Yt);
function it(e, t) {
  e.f = e.f & Wo | t;
}
function Ei(e) {
  (e.f & 512) !== 0 || e.edges === null ? it(e, Yt) : it(e, rt);
}
var ze = null;
function ai(e) {
  ze = e;
}
function fn(e, t = !1, n) {
  ze = {
    p: ze,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: ae,
    l: ca && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function hn(e) {
  var t = ze, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) kl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, ze = t.p, 0)
    var a;
  return Ss(e);
}
function Ss(e = {}) {
  return sa(e, Wr, { value: !0 }), e;
}
function $i() {
  return !ca || ze !== null && ze.l === null;
}
var P = null;
function tl(e) {
  P = e;
}
var ji = 0, Oi = [];
function gn(e) {
  var t = P;
  return P = e, ji += 1, ie && e !== null && (At(!1), Oi.push(ji)), t;
}
function bn(e) {
  Oi[Oi.length - 1] === ji && (Oi.pop(), At(!0)), ji -= 1, P = e;
}
function nl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Ts(e, t) {
  nl(e, t), t.add(e);
}
function re(e, t, n) {
  nl(e, t), t.set(e, n);
}
function K(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function ve(e, t, n) {
  return e.set(K(e, t), n), n;
}
function g(e, t) {
  return e.get(K(e, t));
}
function Fo(e, t, n, i) {
  var a = ae, s = t.map($i() ? mi : Ms);
  if (!fe) {
    i(s);
    return;
  }
  var r = e.filter((d) => !d.settled);
  if (r.length > 0) {
    var l = Uo(), o = il();
    (r.length === 1 ? r[0].promise : Promise.all(r.map((d) => d.promise))).then(() => {
      if ((a.f & 16384) === 0) {
        l(r[0].run.get_batch());
        try {
          c();
        } catch (d) {
          Xt(d, a);
        }
        ts();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var d = n.map((h) => /* @__PURE__ */ Yo(h)), f = null;
      fa(() => {
        for (var h of d) if (Zo(h)) {
          p(h);
          return;
        }
        f !== null ? D.revalidate_branch(f) : f = _t(() => {
          try {
            i([...s, ...d]);
          } catch (w) {
            Xt(w, a);
          }
        });
      }, ra);
    }
  }
}
function Uo() {
  var e = ae, t = le, n = ze, i = D, a = Ne ? P : null;
  if (0) var s;
  return function(l = i) {
    en(e), It(t), ai(n), Ne && tl(a), l !== null && (e.f & 16384) === 0 && $t(l).activate();
  };
}
var Xo = !1;
function ts(e = !0) {
  Xo = !1, en(null), It(null), ai(null), Ne && tl(null), e && (D == null || D.deactivate());
}
var Qo = null;
function il() {
  var e = ae, t = e.b, n = $t(D);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), $t(n).decrement(e);
  };
}
function $t(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function mi(e) {
  var t = 2 | Zt;
  return ae !== null && (ae.f |= li), {
    ctx: ze,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ur,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ve,
    wv: 0,
    parent: ae,
    ac: null
  };
}
var Wt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Yo(e, t, n, i) {
  var a = ki(Ve);
  a.f |= ks;
  var s = /* @__PURE__ */ new Set(), r = Qo, l = r && D, o = r && [];
  function c(d = !1) {
    var f = o;
    if (f !== null) {
      o = d ? null : [], d && (l = null);
      for (const h of f) h();
    }
  }
  return Gc(() => {
    var d, f = ae, h = zr();
    try {
      var w = e();
      if (w === Ve) return;
      var _ = Promise.resolve(w), S = Ue == null ? void 0 : Ue.signal;
      _.then((C) => {
        ts(), S != null && S.aborted || h.resolve(C);
      }, (C) => {
        ts(), !(S != null && S.aborted || C === es && r === null) && h.reject(C === es ? Wt : C);
      });
    } catch (C) {
      h.reject(C);
    }
    var v = D, x = il();
    (d = v.async_deriveds.get(f)) === null || d === void 0 || d.reject(Wt), s.add(h), v.async_deriveds.set(f, h);
    const T = (C, $ = void 0) => {
      if (o !== null && $ !== Wt) {
        var M;
        if ((M = l) !== null && M !== void 0 || (l = v), $t(v) !== $t(l)) {
          o.push(() => {
            var q = (f.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(f) !== h : !$t(v).linked);
            T(C, q ? Wt : $);
          });
          return;
        }
      }
      if (x(), s.delete(h), $) {
        if (o !== null && l !== null && (s.size > 0 || $ === Wt) && $t(l) === $t(v) && $t(v).async_deriveds.get(f) === h) {
          l = null, c();
          return;
        } else if ($ === Wt) return;
      }
      var N = a.equals(C) && !$ && (a.f & 8388608) === 0;
      $t(v).capture(a, $ != null ? $ : C, N, !!$), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i($), i = void 0;
    };
    h.promise.then(T, (C) => T(null, C || "unknown"));
  }), pa(() => {
    i == null || i(Wt), i = void 0;
    for (const d of s) d.reject(Wt);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function Zo(e) {
  var t;
  return ((t = W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).v === Ve;
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
  const t = /* @__PURE__ */ mi(e);
  return fe || Pl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ms(e) {
  const t = /* @__PURE__ */ mi(e);
  return t.equals = Qr, t;
}
function ec(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) lt(t[n]);
  }
}
function ua(e) {
  var t = ae, n = e.parent;
  if (!Jt && n !== null && e.v !== Ve && (n.f & 24576) !== 0)
    return Co(), Ei(e), e.v;
  en(n);
  var i = wi;
  try {
    return ec(e), Ol(e);
  } finally {
    en(t);
  }
}
function _i(e) {
  var t = e;
  if (ba(t)) {
    var n = be == null ? void 0 : be.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Zi(i.deps, i.dv) ? (n.delete(t), Gl(t, i)) : ua(t);
  }
}
function Ji(e) {
  var t = Ke, n = t.get(e);
  if (n !== void 0 || Fe !== null && (e.f & 512) === 0 && (n = Jc(e), n !== void 0))
    return n;
  var i = Si, a = be, s = W.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & Dn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !qs((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && Zi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && Zi(e.deps, e.dv)) n = e;
  else {
    var c, d;
    ua(e), n = (c = (d = a.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Fe !== null && zc(e, n, i), n;
}
function tc(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ds(n), n.fn !== null && (n.teardown = Ln), js(n), Ks(n);
    }
  }
}
function al(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && si(t);
}
var sl, Qe = null, An = null, D = null, Ki = null, oe = null;
function ns(e) {
  oe = e;
}
function da(e) {
  var t = oe = {
    reverted_values: new Map(oe == null ? void 0 : oe.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: oe
  };
  for (const [n, i] of e != null ? e : []) t.reverted_values.set(n, i);
  return t;
}
function rl(e) {
  for (var t = oe; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var W = null, Ke = null, be = null, is = null, Ri = /* @__PURE__ */ new Set(), Gn = /* @__PURE__ */ new Set(), gi = !1, yi = null, zi = null, ll = 0;
var $n = null, ya = 0, nc = 1, Vi = null, as = /* @__PURE__ */ new WeakMap(), wa = /* @__PURE__ */ new WeakMap(), ut = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), vi = /* @__PURE__ */ new WeakMap(), dn = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ new WeakMap(), Yn = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakMap(), ka = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakSet(), mn = class ol {
  constructor() {
    Ts(this, X), ue(this, "id", nc++), ue(this, "started", !1), ue(this, "linked", !0), ue(this, "prev", null), ue(this, "next", null), ue(this, "async_deriveds", /* @__PURE__ */ new Map()), ue(this, "current", /* @__PURE__ */ new Map()), ue(this, "previous", /* @__PURE__ */ new Map()), ue(this, "records", null), ue(this, "folded", []), re(this, as, /* @__PURE__ */ new Map()), re(this, wa, /* @__PURE__ */ new Map()), re(this, ut, /* @__PURE__ */ new Map()), re(this, cn, []), re(this, vi, null), re(this, dn, /* @__PURE__ */ new Map()), re(this, ln, []), re(this, Yn, /* @__PURE__ */ new Set()), re(this, Un, /* @__PURE__ */ new Set()), ue(this, "is_fork", !1), ue(this, "merged", null), ue(this, "merge_requests", /* @__PURE__ */ new Set()), re(this, ka, !1), re(this, ci, !1), An === null ? Qe = An = this : (An.next = this, this.prev = An), An = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (K(X, this, pi).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!fe) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (K(X, this, pi).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!fe) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || K(X, this, pi).call(this, n)) return !1;
    for (var i = Qe; i !== null; i = i.next)
      if (!(i !== this && !g(ka, i))) {
        for (const a of g(ut, i).keys()) if (this.is_blocked_by(a, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    g(Yn, this).add(t), g(Un, this).delete(t);
  }
  unskip_effect(t) {
    (g(Yn, this).delete(t) || !g(Un, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => g(Yn, n).has(t)))) && this.revalidate_branch(t), g(Un, this).add(t);
  }
  unskip_new_effect(t) {
    g(Un, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var i = n.f;
      (i & 24576) === 0 && !K(X, this, pi).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, rt), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = dc(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== Ve || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Rn) !== 0,
      assigned: (t.f & Dn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), Jt ? rl(t) : r !== void 0 && (oe == null || oe.reverted_values.set(t, r), oe == null || oe.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Gs(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ks) !== 0
    };
    if (this.current.set(t, o), Gi) {
      var c;
      ((c = on) !== null && c !== void 0 ? c : on = /* @__PURE__ */ new Set()).add(t);
    }
    W == null || W.set(t, o), i && ga(), Ke == null || Ke.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && vc(t, o), i || ($n = null, ya = 0, this.mark(t, Zt, s), $n = null, dr && wi.size > 0 && hc === 0 && gc());
  }
  deactivate() {
    D = Ki = W = Ke = be = null;
  }
  flush() {
    var t = da(this.previous);
    try {
      if (K(X, this, nr).call(this), Ri.size > 0) for (const n of Ri)
        Ri.delete(n), n.linked && !g(ci, n) && K(X, n, nr).call(n);
    } finally {
      ll = 0, is = null, yi = null, zi = null, oe = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    K(X, this, dl).call(this, g(wa, this));
    for (const n of this.async_deriveds.values()) n.reject(Wt);
    K(X, this, Fi).call(this), (t = g(vi, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    fe && (ve(ka, this, !0), K(X, this, lc).call(this), this.linked && this.prev !== null && K(X, this, oc).call(this));
  }
  increment(t) {
    var n;
    if (fe) {
      var i = (n = g(ut, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(ut, this).set(t, i + 1);
    }
  }
  decrement(t) {
    fe && (g(cn, this).push(t), !g(ci, this) && (ve(ci, this, !0), Tn(() => {
      ve(ci, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(as, this).set(t, Et != null && Et.size ? Et : null);
  }
  ondiscard(t) {
    g(wa, this).set(t, Et != null && Et.size ? Et : null);
  }
  settled() {
    var t;
    return ((t = g(vi, this)) !== null && t !== void 0 ? t : ve(vi, this, zr())).promise;
  }
  static ensure() {
    if (D === null) {
      const t = D = new ol();
      Ki === null && !gi && Tn(() => {
        t.started || t.flush();
      });
    }
    return D;
  }
  activate() {
    if (D = this, be = this, Vi !== this.id && (Vi = null), !fe) {
      W = Ke = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      W = Ke = null;
      return;
    }
    W = new Map(this.current), Ke = /* @__PURE__ */ new Map();
    for (let t = Qe; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && K(X, t, ul).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !W.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && W.set(n, i);
  }
  get_record(t) {
    for (var n, i = (n = this.records) === null || n === void 0 ? void 0 : n.get(t), a = this.folded.length; i === void 0 && a--; ) {
      var s;
      i = (s = this.folded[a].records) === null || s === void 0 ? void 0 : s.get(t);
    }
    return i;
  }
  mark(t, n, i = null) {
    var a = t.reactions;
    if (a !== null) {
      var s = $i(), r = a.length;
      if (ya += r, ya > 1e5 && $n === null && ($n = /* @__PURE__ */ new Set()), $n !== null) {
        if ($n.has(t)) return;
        $n.add(t);
      }
      for (var l = 0; l < r; l++) {
        var o = a[l], c = o.f;
        if (!(!s && o === ae)) {
          var d = (c & Zt) === 0;
          if (dr && (c & 131072) !== 0)
            this.is_fork || (d && it(o, n), wi.add(o));
          else if ((c & 2) !== 0) {
            d && it(o, n);
            var f = o;
            Ke == null || Ke.delete(f), this.mark(f, rt, i);
          } else if (d) {
            var h = o;
            (c & 16) !== 0 && gt !== null && (it(h, n), gt.add(h)), i !== null ? (it(h, n), i.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (is = t, be !== null && be !== this && t !== le) {
      K(X, this, Wi).call(this, t, (t.f & 2097152) !== 0 ? n : rt);
      return;
    }
    if (Ki !== this && le === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        K(X, this, Wi).call(this, t, rt);
        return;
      }
      n = rt;
    }
    K(X, this, vl).call(this, t, n);
  }
};
sl = mn;
function tr() {
  if (!fe) return !1;
  if (this.is_fork) return !0;
  for (const e of g(ut, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function pi(e) {
  return g(Yn, this).has(e) || (e.f & 33554432) !== 0 && !g(Un, this).has(e);
}
function ic() {
  var e = [];
  for (const a of g(ln, this))
    if (!((a.f & 16384) !== 0 || (a.f & 6144) === 0)) {
      for (var t = a, n = !1; t.parent !== null; ) {
        t = t.parent;
        var i = t.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= Yt;
        }
      }
      n || e.push(t);
    }
  return ve(ln, this, []), e;
}
function nr() {
  for (var e = this; e !== null; ) e = K(X, e, ac).call(e);
}
function ac() {
  var e;
  if (D = Ki = this, g(cn, this).length > 0) {
    for (const v of g(cn, this)) {
      var t, n = (t = g(ut, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(ut, this).delete(v) : g(ut, this).set(v, n - 1);
    }
    g(cn, this).length = 0;
  }
  if (oe == null || oe.derived_cache.clear(), fe && this.started && Vi !== this.id && K(X, this, cl).call(this, this.current.keys()), this.started = !0, Vi = this.id, g(dn, this).size > 0) {
    for (const [v, x] of g(dn, this)) K(X, this, vl).call(this, v, x);
    g(dn, this).clear();
  }
  this.activate();
  for (var i = yi = [], a = [], s = zi = []; g(ln, this).length > 0; ) {
    ll++ > 1e3 && (K(X, this, Fi).call(this), cc());
    for (const v of K(X, this, ic).call(this)) try {
      K(X, this, sc).call(this, v, i, a);
    } catch (x) {
      throw ss(v, !0), K(X, this, tr).call(this) || this.discard(), x;
    }
    if (g(ln, this).length > 0) {
      for (const v of a) g(ln, this).push(v);
      for (const v of i) g(ln, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (D = null, s.length > 0) {
    var r = sl.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, rt);
  }
  if (yi = null, zi = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, $t).filter((x) => x !== this && x.linked && !x.is_fork).sort((x, T) => x.id - T.id);
    if (this.merge_requests.clear(), v.length > 0) {
      K(X, this, Vn).call(this, a), K(X, this, Vn).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (K(X, c, ir).call(c, l), l = c);
      }
      return l;
    }
  }
  if (K(X, this, tr).call(this)) {
    K(X, this, Vn).call(this, a), K(X, this, Vn).call(this, i);
    for (const v of g(Yn, this)) ss(v);
    return s.length > 0 ? D : null;
  }
  const d = K(X, this, rc).call(this);
  if (d)
    return K(X, this, Vn).call(this, a), K(X, this, Vn).call(this, i), K(X, d, ir).call(d, this), d;
  if (fe && Gn.size > 0)
    for (const v of Gn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  K(X, this, pl).call(this, !0), K(X, this, dl).call(this, g(as, this));
  var f = Gi, h = on;
  try {
    Gi = !0;
    var w = sr(a);
    Ne && ar !== null && ar(), sr(i, w);
  } finally {
    Gi = f, on = h;
  }
  (e = g(vi, this)) === null || e === void 0 || e.resolve();
  var _ = D;
  if (g(ut, this).size === 0 && (g(ln, this).length === 0 || _ !== null) && K(X, this, Fi).call(this), fe && this.commit_writes(), _ !== null && oe !== null)
    for (const [v, x] of oe.reverted_values) {
      var S;
      ((S = _.previous.get(v)) === null || S === void 0 ? void 0 : S.wv) !== x.wv && oe.reverted_values.delete(v);
    }
  return _;
}
function cl(e) {
  if (fe) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const r of t) {
      var i = r.reactions;
      if (i !== null)
        for (const l of i) {
          var a = l.f;
          if ((a & 2) !== 0) {
            (a & 1024) !== 0 && it(l, rt), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (a & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, rt));
        }
    }
  }
}
function sc(e, t, n) {
  e.f ^= Yt;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || K(X, this, pi).call(this, i)) && i.fn !== null) {
      s ? i.f ^= Yt : (a & 4) !== 0 ? t.push(i) : fe && (a & 16777224) !== 0 ? n.push(i) : ba(i) && si(i);
      var r = i.first;
      if (r !== null) {
        i = r;
        continue;
      }
    }
    for (; i !== null; ) {
      var l = i.next;
      if (l !== null) {
        i = l;
        break;
      }
      i = i.parent;
    }
  }
}
function rc() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && K(X, this, ul).call(this, e)) return e;
  return null;
}
function ul(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function ir(e) {
  var t;
  for (const o of e.merge_requests) this.merge_requests.add(o);
  e.merge_requests.clear();
  for (const [o, c] of e.current) {
    if (!this.previous.has(o)) {
      const d = e.previous.get(o);
      d && this.previous.set(o, d);
    }
    this.current.set(o, c);
  }
  for (const [o, c] of e.async_deriveds) {
    const d = this.async_deriveds.get(o);
    d && d !== c && c.promise.then(d.resolve, d.reject), this.async_deriveds.set(o, c);
  }
  for (const [o, c] of (t = e.records) !== null && t !== void 0 ? t : []) if ((o.f & 16) === 0) {
    var n, i, a, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (a = e.records) === null || a === void 0 || a.delete(o), ea(o, s);
  }
  if (e.async_deriveds.clear(), g(ut, e).size > 0) {
    for (const [o, c] of g(ut, e)) {
      var r;
      g(ut, this).set(o, ((r = g(ut, this).get(o)) !== null && r !== void 0 ? r : 0) + c);
    }
    g(ut, e).clear();
  }
  if (g(cn, e).length > 0) {
    for (const o of g(cn, e)) g(cn, this).push(o);
    g(cn, e).length = 0;
  }
  if (g(dn, e).size > 0) {
    for (const [o, c] of g(dn, e)) K(X, this, Wi).call(this, o, c);
    g(dn, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, K(X, e, Fi).call(e);
}
function Wi(e, t) {
  (t === 2048 || g(dn, this).get(e) !== 2048) && g(dn, this).set(e, t);
}
function Vn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (Zt | rt);
    i !== 0 && (K(X, this, Wi).call(this, n, n.dv === null ? rt : i), it(n, Yt));
  }
}
function lc() {
  if (fe) {
    for (let a = Qe; a !== null; a = a.next)
      if (a !== this) {
        var e = a.id < this.id, t = [];
        for (const [s, r] of this.current) {
          var n = a.current.get(s);
          if (n !== void 0)
            if (e && r.v !== n.v && !n.async) a.current.set(s, r);
            else continue;
          t.push(s);
        }
        if (!(!a.started || a.current.size === 0)) {
          var i = !0;
          for (const s of a.current.keys()) if (!this.current.has(s)) {
            i = !1;
            break;
          }
          i && e ? a.discard() : t.length > 0 && (K(X, a, cl).call(a, t), Ri.add(a));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function dl(e) {
  Ci(() => {
    for (const [n, i] of e) {
      if (i === null) {
        n(this);
        continue;
      }
      var t = da();
      for (const [a, s] of i) t.reverted_values.has(a) && t.reverted_values.set(a, s);
      try {
        n(this);
      } finally {
        oe = t.parent;
      }
    }
  }), e.clear();
}
function vl(e, t) {
  (e.f & 2048) === 0 && it(e, t), g(ln, this).push(e);
}
function pl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && ls(r) && !ls(s);
        if (e && !n && (Gl(s, r), (s.f & 4194304) !== 0))
          for (let l = Qe; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(Wt);
            }
          }
        Qc(s);
      }
      ea(s, r);
    }
  }
}
function oc() {
  if (fe) {
    var e = this.prev, t = Qe;
    e.next = this.next, this.next === null ? An = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Qe = this, this.id = t.id - 1;
  }
}
function Fi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Qe = t : e.next = t, t === null ? An = e : t.prev = e, this.linked = !1, K(X, this, pl).call(this);
  }
}
var ar = null;
function Es(e) {
  var t = gi, n = be !== D ? be : null;
  gi = !0;
  try {
    var i;
    for (e && (Es(), i = e()); ; ) {
      if (Vo(), D === null) return i;
      D.flush();
    }
  } finally {
    gi = t, be = n;
  }
}
function cc() {
  if (0) {
    var e;
    for (const i of D.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    Ko();
  } catch (i) {
    Xt(i, is);
  }
}
var Gi = !1, on = null, gt = null, Et = null;
function uc(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function sr(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var a = e[i++];
    if ((a.f & 24576) === 0 && !(D != null && D.is_skipped(a)) && !uc(a) && ba(a)) {
      gt = /* @__PURE__ */ new Set();
      var s = xi;
      if (si(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Tl(a), (gt == null ? void 0 : gt.size) > 0) {
        var r = oe;
        t !== null && da(t);
        var l = Et;
        Et = new Map(t);
        try {
          for (const d of gt) {
            if ((d.f & 24576) !== 0 || D != null && D.is_skipped(d)) continue;
            const f = [d];
            let h = d.parent;
            for (; h !== null; )
              gt.has(h) && (gt.delete(h), f.push(h)), h = h.parent;
            for (let w = f.length - 1; w >= 0; w--) {
              const _ = f[w];
              (_.f & 24576) !== 0 || D != null && D.is_skipped(_) || si(_);
            }
          }
        } finally {
          Et = l, gt == null || gt.clear(), oe = r;
        }
      }
      if (xi !== s && D !== null && on !== null) for (const d of on) {
        var o = D.current.get(d);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(d, o);
        }
      }
    }
    on == null || on.clear();
  }
  return gt = null, t;
}
function dc(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function vc(e, t) {
  ga(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Rn : e.f & ~Rn, (e.f & 2) !== 0 && (e.f |= Dn, Ei(e));
}
function pc(e) {
  var t = W, n = Ke, i = be;
  W = Ke = be = null;
  try {
    e();
  } finally {
    W = t, Ke = n, be = i;
  }
}
function ss(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    it(e, Yt);
    for (var n = e.first; n !== null; )
      ss(n, t), n = n.next;
  }
}
function rr(e, t) {
  return e.label = t, fc(e.v, t), e;
}
function fc(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[To];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var wi = /* @__PURE__ */ new Set();
var hc = 0;
function ki(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ur,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function Z(e, t) {
  const n = ki(e, t);
  return Pl(n), n;
}
// @__NO_SIDE_EFFECTS__
function $s(e, t = !1, n = !0) {
  const i = ki(e);
  if (t || (i.equals = Qr), ca && n && ze !== null && ze.l !== null) {
    var a, s;
    ((s = (a = ze.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function qi(e) {
  le !== null && (!Rt || (le.f & 131072) !== 0) && $i() && (le.f & 4325394) !== 0 && (Ht === null || !Ht.has(e)) && Do();
}
function O(e, t, n = !1) {
  return qi(e), kn(e, t, n);
}
function kn(e, t, n = !1) {
  let i = n ? Ct(t) : t;
  return Ui(e, i, zi);
}
function Ui(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = W == null ? void 0 : W.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = mn.ensure();
    if ((e.f & 67110914) === 2050 && ua(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ae !== null))
      var r, l, o;
    $i() && ae !== null && (ae.f & 1024) !== 0 && (ae.f & 96) === 0 && (Mt === null ? Dc([e]) : Mt.push(e));
  } else Jt && rl(e);
  return t;
}
function gc() {
  pc(bc);
}
function bc() {
  for (const e of wi) {
    (e.f & 1024) !== 0 && it(e, rt);
    let t;
    try {
      t = ba(e);
    } catch (n) {
      t = !0;
    }
    t && si(e);
  }
  wi.clear();
}
function lr(e) {
  kn(e, e.v + 1);
}
var mc = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function xa(e) {
  var t;
  return ((t = W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).v;
}
function or(e) {
  var t, n = Jt && e.wv <= ha ? oe == null ? void 0 : oe.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Ct(e) {
  if (typeof e != "object" || e === null || Bn in e || Wr in e) return e;
  const t = _s(e);
  if (t !== Jr && t !== _o) return e;
  var n = /* @__PURE__ */ new Map(), i = Mi(e), a = /* @__PURE__ */ Z(0), s = null, r = On, l = (h) => {
    if (On === r) return h();
    var w = le, _ = On;
    It(null), hr(r);
    var S = h();
    return It(w), hr(_), S;
  };
  i && n.set("length", /* @__PURE__ */ Z(e.length, s));
  var o = "";
  let c = !1;
  function d(h) {
    if (!c) {
      c = !0, o = h, rr(a, `${o} version`);
      for (const [w, _] of n) rr(_, _c(o, w));
      c = !1;
    }
  }
  var f = (h, w) => l(() => {
    var _ = w != null && w.writable ? w.value : Ve, S = /* @__PURE__ */ Z(_, s);
    try {
      S.v = Ct(_);
    } catch (v) {
    }
    return S;
  });
  return new Proxy(e, {
    defineProperty(h, w, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && qo(), qi(a);
      var S = n.get(w);
      return S === void 0 ? l(() => {
        var v = /* @__PURE__ */ Z(_.value, s);
        return n.set(w, v), v;
      }) : kn(S, _.value, !0), !0;
    },
    deleteProperty(h, w) {
      qi(a);
      var _ = n.get(w);
      return _ === void 0 && w in h && (_ = f(w, xn(h, w)), n.set(w, _)), _ !== void 0 && (kn(_, Ve), lr(a)), !0;
    },
    get(h, w, _) {
      var S;
      if (w === Bn) return e;
      var v = n.get(w), x = w in h;
      if (v === void 0 && (!x || !((S = xn(h, w)) === null || S === void 0) && S.writable) && (v = l(() => {
        var C = Ct(x ? h[w] : Ve), $ = /* @__PURE__ */ Z(C, s);
        return $;
      }), n.set(w, v)), v !== void 0) {
        var T = p(v);
        return T === Ve ? void 0 : T;
      }
      return Reflect.get(h, w, _);
    },
    getOwnPropertyDescriptor(h, w) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, h, w);
      var S = Reflect.getOwnPropertyDescriptor(h, w), v = n.get(w);
      if (v !== void 0) {
        var x = p(v);
        if (x === Ve) return;
        if (S && "value" in S) S.value = x;
        else return {
          enumerable: !0,
          configurable: !0,
          value: x,
          writable: !0
        };
      }
      return S;
    },
    has(h, w) {
      var _;
      if (w === Bn) return !0;
      var S = n.get(w), v = S === void 0 && Reflect.has(h, w);
      return S !== void 0 || (ae !== null || le !== null) && (!v || !((_ = xn(h, w)) === null || _ === void 0) && _.writable) ? (S === void 0 && (S = l(() => {
        var x = v ? Ct(h[w]) : Ve, T = /* @__PURE__ */ Z(x, s);
        return T;
      }), n.set(w, S)), p(S) !== Ve) : v;
    },
    set(h, w, _, S) {
      qi(a);
      var v = n.get(w), x = w in h;
      if (i && w === "length") for (var T = _; T < xa(v); T += 1) {
        var C = n.get(T + "");
        C === void 0 && T in h && (C = f(T + "", xn(h, T)), n.set(T + "", C)), C !== void 0 && kn(C, Ve);
      }
      var $ = xn(h, w);
      if (v === void 0)
        (!x || $ != null && $.writable) && (v = f(w, $), kn(v, Ct(_)), n.set(w, v));
      else {
        x = xa(v) !== Ve;
        var M = l(() => Ct(_));
        kn(v, M);
      }
      if ($ != null && $.set && $.set.call(S, _), !x) {
        if (i && typeof w == "string") {
          var N = n.get("length"), q = Number(w);
          Number.isInteger(q) && q >= xa(N) && kn(N, q + 1);
        }
        lr(a);
      }
      return !0;
    },
    ownKeys(h) {
      p(a);
      var w = Reflect.ownKeys(h).filter((v) => {
        var x = n.get(v);
        return x === void 0 || or(x) !== Ve;
      });
      for (var [_, S] of n) or(S) !== Ve && !(_ in h) && w.push(_);
      return w;
    },
    setPrototypeOf() {
      Ho();
    }
  });
}
function _c(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : mc.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function cr(e) {
  try {
    if (e !== null && typeof e == "object" && Bn in e) return e[Bn];
  } catch (t) {
  }
  return e;
}
function fl(e, t) {
  return Object.is(cr(e), cr(t));
}
var ur, yc;
var hl = Zr, gl = Zr;
function wc() {
  if (ur === void 0) {
    ur = window, yc = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    hl = xn(t, "firstChild").get, gl = xn(t, "nextSibling").get, Zs(e) && (e[Za] = void 0, e[Ya] = null, e[Mo] = void 0, e.__e = void 0), Zs(n) && (n[Ni] = void 0);
  }
}
function Xi() {
  return P ? P.createText("") : document.createTextNode("");
}
function qn() {
  return P ? P.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function pn(e) {
  return P ? P.getFirstChild(e) : hl.call(e);
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
  return P ? P.getNextSibling(e) : gl.call(e);
}
function y(e, t) {
  if (!ie) return /* @__PURE__ */ pn(e);
  var n = /* @__PURE__ */ pn(pe);
  if (n === null) n = Dt(pe, Xi());
  else if (t && nn(n) !== 3) {
    var i = Xi();
    return jn(n, i), dt(i), i;
  }
  return t && Ps(n), dt(n), n;
}
function Ye(e, t = !1) {
  if (!ie) {
    var n = /* @__PURE__ */ pn(e);
    return xc(n) && Jn(n) === "" ? /* @__PURE__ */ tn(n) : n;
  }
  if (t) {
    if (nn(pe) !== 3) {
      var i = Xi();
      return pe && jn(pe, i), dt(i), i;
    }
    Ps(pe);
  }
  return pe;
}
function de(e, t = !1) {
  if (!ie) return /* @__PURE__ */ pn(e);
  var n = y(e, t);
  return b(e), n;
}
function u(e, t = 1, n = !1) {
  let i = ie ? pe : e;
  for (var a; t--; )
    a = i, i = /* @__PURE__ */ tn(i);
  if (!ie) return i;
  if (n) {
    if (nn(i) !== 3) {
      var s = Xi();
      return i === null ? a && Sc(a, s) : jn(i, s), dt(s), s;
    }
    Ps(i);
  }
  return dt(i), i;
}
function Cs(e) {
  if (P) {
    for (var t = P.getFirstChild(e); t !== null; ) {
      var n = P.getNextSibling(t);
      P.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function bl() {
  return !fe && Et === null ? !1 : (ae.f & ws) !== 0;
}
function ml(e, t, n) {
  return P ? P.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Hn() {
  return P ? P.createFragment() : document.createDocumentFragment();
}
function kc(e = "") {
  return P ? P.createComment(e) : document.createComment(e);
}
function As(e, t, n = "") {
  if (P) {
    P.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Ps(e) {
  if (P || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && nn(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function xc(e) {
  return P ? !!e && nn(e) === 8 : e instanceof Comment;
}
function nn(e) {
  if (e != null) {
    if (P) {
      const t = P.getNodeType(e);
      return $o[t];
    }
    return e.nodeType;
  }
}
function Is(e) {
  return P ? "" : e.nodeName;
}
function _l(e) {
  return P ? P.getLastChild(e) : e.lastChild;
}
function yl(e) {
  return P ? P.getParent(e) : e.parentNode;
}
function Dt(e, t) {
  return P ? (P.insert(e, t, null), t) : e.appendChild(t);
}
function jn(e, t) {
  if (P) {
    var n = P.getParent(e);
    P.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Sc(e, t) {
  if (P) {
    var n = P.getParent(e), i = P.getNextSibling(e);
    P.insert(n, t, i);
    return;
  }
  e.after(t);
}
function Ls(e) {
  if (P) {
    P.remove(e);
    return;
  }
  e.remove();
}
function Tc(e, t) {
  return P ? (P.remove(t), t) : e.removeChild(t);
}
function Mc(e, t) {
  if (P) {
    P.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Jn(e) {
  return P ? P.getText(e) : e.nodeValue;
}
function Ns(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function Ec(e, t) {
  if (P) {
    Ns(P, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function $c(e, t) {
  if (P) {
    Ns(P, e, "checked", t);
    return;
  }
  e.checked = t;
}
function va(e, t) {
  return P ? P.getAttribute(e, t) : e.getAttribute(t);
}
function Bs(e, t) {
  if (P) {
    P.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function rs(e, t) {
  return P ? P.hasAttribute(e, t) : e.hasAttribute(t);
}
function Cc(e, t) {
  P && Yr("innerHTML"), e.innerHTML = t;
}
function Ac(e, t) {
  return P && Yr("importNode"), document.importNode(e, t);
}
function wl(e, t, n, i) {
  if (P) {
    P.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function Pc(e, t, n, i) {
  if (P) {
    P.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function Ic(e, t, n) {
  e.classList.toggle(t, n);
}
function Lc(e) {
  var t = ae;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Xt(e, t);
}
function Xt(e, t) {
  if (e === Sn) throw e;
  if (!(t !== null && (t.f & 16384) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & 128) !== 0 && (t.f & 33570816) === 0) {
        if ((t.f & 32768) === 0) throw e;
        try {
          t.b.error(e);
          return;
        } catch (n) {
          e = n;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function Nc(e) {
  ae === null && (le === null && Oo(e), Bo()), Jt && No(e);
}
function Bc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function an(e, t) {
  var n = ae;
  n !== null && (n.f & 8192) !== 0 && (e |= ys);
  var i = {
    ctx: ze,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Zt | 512,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: n,
    b: n && n.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: P
  }, a = i;
  if ((e & 4) !== 0)
    yi !== null ? yi.push(i) : mn.ensure().schedule(i, Zt);
  else if (t !== null) {
    try {
      si(i);
    } catch (l) {
      throw lt(i), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && (a.f & 524288) === 0 && (a = a.first, (e & 16) !== 0 && (e & 65536) !== 0 && a !== null && (a.f |= ra));
  }
  if (a !== null && (a.parent = n, n !== null && Bc(a, n), le !== null && (le.f & 2) !== 0 && (e & 64) === 0)) {
    var s, r = le;
    ((s = r.effects) !== null && s !== void 0 ? s : r.effects = []).push(a);
  }
  return i;
}
function Oc() {
  return le !== null && !Rt;
}
function pa(e) {
  const t = an(8, null);
  return it(t, Yt), t.teardown = e, t;
}
function Je(e) {
  Nc("$effect");
  var t = ae.f;
  if (!le && (t & 32) !== 0 && ze !== null && !ze.i) {
    var n, i = ze;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return kl(e);
}
function kl(e) {
  return an(4 | xo, e);
}
var dr = !1;
function Kc(e) {
  mn.ensure();
  const t = an(64 | li, e);
  return () => {
    lt(t);
  };
}
function Rc(e) {
  mn.ensure();
  const t = an(64 | li, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? oi(t, () => {
      lt(t), i(void 0);
    }) : (lt(t), i(void 0));
  });
}
function xl(e) {
  return an(4, e);
}
function Gc(e) {
  return an(ks | li, e);
}
function Os(e, t = 0) {
  return an(8 | t, e);
}
function ke(e, t = [], n = [], i = []) {
  Fo(i, t, n, (a) => {
    an(8, () => {
      e(...a.map(p));
    });
  });
}
function fa(e, t = 0) {
  var n = an(16 | t, e);
  return n;
}
function _t(e) {
  return an(32 | li, e);
}
function Sl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Jt, i = ha, a = oe, s = le;
    fr(!0), It(null);
    try {
      t.call(null);
    } catch (r) {
      Xt(r, e.parent);
    } finally {
      fr(n, i), ns(a), It(s);
    }
  }
}
function Ks(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ds(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : lt(n, t), n = i;
  }
}
function qc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && lt(t), t = n;
  }
}
function lt(e, t = !0) {
  var n = !1, i = Ne ? gn(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Hc(e.nodes.start, e.nodes.end), n = !0), e.f |= Qa, Ks(e, t && !n), js(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    Sl(e);
  } finally {
    Ne && bn(i);
  }
  e.f ^= Qa, e.f |= Vr;
  var s = e.parent;
  s !== null && s.first !== null && Tl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Hc(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ tn(e);
    Ls(e), e = n;
  }
}
function Tl(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function oi(e, t, n = !0) {
  var i = [];
  e.f |= 256, Ml(e, i, !0);
  var a = () => {
    n && lt(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var r = oe, l = () => {
      if (!--s) {
        var c = oe;
        try {
          r && (r.derived_cache.clear(), ns(r)), a();
        } finally {
          r && ns(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else a();
}
function Ml(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ys;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var a = e.first; a !== null; ) {
      var s = a.next;
      if ((a.f & 64) === 0) {
        var r = (a.f & 65536) !== 0 || (a.f & 32) !== 0 && (e.f & 16) !== 0;
        Ml(a, t, r ? n : !1);
      }
      a = s;
    }
  }
}
function Qi(e) {
  e.f &= -257, El(e, !0);
}
function El(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ys;
    var i = fe && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && mn.ensure().schedule(e, rt);
    for (var a = e.first; a !== null; ) {
      var s = a.next, r = (a.f & 65536) !== 0 || (a.f & 32) !== 0;
      El(a, r ? t : !1), a = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Rs(e, t) {
  if (e.nodes) {
    var n = Ne ? gn(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ tn(i);
        Dt(t, i), i = s;
      }
    } finally {
      Ne && bn(n);
    }
  }
}
var Sa = null;
function vr(e) {
  ie && /* @__PURE__ */ pn(e) !== null && Cs(e);
}
var pr = !1;
function $l() {
  pr || (pr = !0, wl(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[hi]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Yi(e) {
  var t = le, n = ae;
  It(null), en(null);
  try {
    return e();
  } finally {
    It(t), en(n);
  }
}
function Cl(e, t, n, i = n) {
  e.addEventListener(t, () => Yi(n));
  const a = e[hi];
  a ? e[hi] = () => {
    a(), i(!0);
  } : e[hi] = () => i(!0), $l();
}
var Jt = !1, ha = 0;
function fr(e, t = xi) {
  Jt = e, ha = t;
}
var Al = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, le = null, Rt = !1;
function It(e) {
  le = e;
}
var ae = null;
function en(e) {
  ae = e;
}
var Ht = null;
function Pl(e) {
  if (le !== null && (!fe && (le.f & 2097152) !== 0 || (le.f & 2) !== 0)) {
    var t;
    ((t = Ht) !== null && t !== void 0 ? t : Ht = /* @__PURE__ */ new Set()).add(e);
  }
}
var Re = null, mt = 0, vn = null, Mt = null;
function Dc(e) {
  Mt = e;
}
var xi = 1, In = 0, On = In;
function hr(e) {
  On = e;
}
var Qt = 0, Fe = null, Si = 0;
function ga() {
  Qt !== 0 && (Fe == null || Fe.clear(), Si++);
}
function jc() {
  Qt = 0, Fe = null;
}
function Jc(e) {
  if (Fe !== null) {
    var t = Fe.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function zc(e, t, n) {
  Fe !== null && n === Si && Fe.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Gs(e = !1) {
  return e || ga(), ++xi;
}
function Il(e) {
  var t;
  return W === null ? (_i(e), e.wv) : (e.f & 2) !== 0 ? Ji(e).wv : ((t = W.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Zi(e, t) {
  if (e !== null) {
    if (Qt !== 0 && W !== null) {
      var n;
      Qt += t.length, Qt > 1e5 && ((n = Fe) !== null && n !== void 0 || (Fe = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (Il(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function qs(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var a = e[i];
    if ((a.f & 2) === 0) {
      if (Il(a) > t) return !0;
      continue;
    }
    var s = a;
    if (W === null ? _i(a) : s = Ji(a), s.wv > t) {
      if (s === a ? (a.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (qs(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function Ll(e) {
  return (e.f & 4194320) !== 0 && (be == null ? void 0 : be.get_record(e)) || e;
}
function ba(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (qs(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = Ll(e), i = n.deps, a = n.dv;
    if (a === null) return !0;
    if (W === null) {
      var s = Qt !== 0, r = Si;
      if (s && (Qt += a.length, Qt > 1e5)) {
        var l;
        if ((l = Fe) !== null && l !== void 0 || (Fe = /* @__PURE__ */ new Map()), (t & 512) === 0 && Fe.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var d = i[o];
        if (_i(d), d.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === Si && (Fe == null || Fe.set(e, null));
    } else if (!Zi(i, a)) return !0;
  }
  return (t & 512) !== 0 && it(e, Yt), !1;
}
function Nl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!fe && Ht !== null && Ht.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), Nl(l, t, n);
      } else t === s && D.schedule(t, n === void 0 ? Zt : rt);
    }
}
var Ue = null, jt = !1;
function Mn(e) {
  jt && e && Yi(() => e.abort(es));
}
function ea(e, t, n = !1) {
  if (!(!jt || !(t != null && t.ac))) {
    for (var i = Qe; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === be || Hs(D, i)))) return;
    }
    Mn(t.ac), t.ac = null;
  }
}
function Vc(e, t) {
  var n, i = D, a = (t & 2) !== 0;
  if (!(a && Jt)) {
    var s = i === null || !i.is_fork;
    ea(e, be == null || (n = be.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? W === null || s && ls(e) : s) && Mn(e.ac);
    for (var r = Qe; r !== null; r = r.next) {
      var l;
      Hs(i, r) && ea(e, (l = r.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function Bl(e) {
  Mn(e.ac), e.ac = Ue;
}
function ls({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function Hs(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (W === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ds(e) {
  if (!jt || (e.f & 134217728) === 0) return !1;
  e.f ^= So, Mn(e.ac), e.ac = null;
  for (var t = Qe; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (Mn(i.ac), i.ac = null);
  }
  return !0;
}
function Wc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : be !== null && be === D;
}
function Ol(e) {
  const t = D;
  var n = Re, i = mt, a = vn, s = Mt, r = le, l = Ht, o = ze, c = Rt, d = On, f = e.f;
  Re = null, mt = 0, vn = null, Mt = null, le = (f & 96) === 0 ? e : null, Ht = null, ai(e.ctx), Rt = !1, On = ++In;
  var h = Ue;
  Ue = null, jt && (f & 134217728) !== 0 && Vc(e, f);
  try {
    e.f |= er;
    var w = e.fn, _ = w();
    if (e.f |= ws, gr(e, f, _, !1), $i() && Mt !== null && !Rt && (Re !== null || mt > 0) && (e.f & 6146) === 0) for (var S = 0; S < Mt.length; S++) Nl(Mt[S], e);
    if (r !== null && r !== e) {
      if (In++, r.deps !== null) for (let T = 0; T < i; T += 1) r.deps[T].rv = In;
      if (n !== null) for (const T of n) T.rv = In;
      Mt !== null && (s === null ? s = Mt : s.push(...Mt));
    }
    return _;
  } catch (T) {
    var v = T;
    try {
      v = Lc(T);
    } finally {
      gr(e, f, v, v === T);
    }
    return v;
  } finally {
    var x = Ue == null ? void 0 : Ue.signal;
    jt && t !== null && x !== void 0 && x.addEventListener("abort", () => {
      if (D !== null) {
        const T = $t(t);
        T !== D && T.linked && !T.is_fork && D.merge_requests.add(T);
      }
    }), e.f ^= er, Re = n, mt = i, vn = a, Mt = s, le = r, Ht = l, ai(o), Rt = c, On = d, Ue = h;
  }
}
function gr(e, t, n, i) {
  var a = e.deps, s = mt + (Re === null ? 0 : Re.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    Mn(Ue);
    return;
  }
  if (jt && Ue !== null && (e.f & 134217728) === 0 && (Mn(Ue), Ue = null), (t & 2) !== 0 && Jt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < mt ? a[o] : Re[o - mt];
      l = Math.max(l, Jl(c));
    }
    Al = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & Dn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && W === null && Qe !== null && Qe.next !== null && Rl(e, t), Re === null && W === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) r[d] = a[d].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && Kl(e, n, i), jt && (e.ac || Ue) && Bl(e);
    return;
  }
  Fc(e, t, s, n, i);
}
function Kl(e, t, n) {
  var i = e.f & ~Dn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Gs(!0), i = n ? i | Rn : i & ~Rn), e.f = i, Ei(e);
}
function Fc(e, t, n, i, a) {
  var s = Wc(t);
  if (W !== null && (t & 2) !== 0) {
    var r = W.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (Re !== null || mt !== (l == null ? void 0 : l.length)) {
    var c;
    o = mt === 0 ? Re : l.slice(0, mt).concat((c = Re) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && W === null && e.dv !== null ? e.dv : [], f = 0; f < n; f++) {
    var h = o[f];
    d[f] = Uc(h), W !== null && (t & 2) !== 0 && (d[f] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && W !== null && (t & 2) !== 0 && Rl(e, t);
  var w = s || ql(e), _ = Oc() && (e.f & 512) !== 0, S = e.edges;
  if (s && S !== null) {
    if (Re !== null) {
      e.edges = S = S.slice();
      for (h of Re) if (!ri.call(S, h)) {
        var v, x;
        S.push(h), _ && ((x = (v = h).reactions) !== null && x !== void 0 ? x : v.reactions = []).push(e);
      }
    }
  } else if (!w && S === l) {
    if (S !== null) for (f = mt; f < S.length; f++) ta(e, S[f]);
    if (_ && Re !== null) {
      var T, C;
      for (h of Re) ((C = (T = h).reactions) !== null && C !== void 0 ? C : T.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var $, M = new Set(o);
    if (w) for (var N = Qe; N !== null; N = N.next) {
      var q, G;
      for (h of (q = (G = N.records) === null || G === void 0 || (G = G.get(e)) === null || G === void 0 ? void 0 : G.deps) !== null && q !== void 0 ? q : []) M.add(h);
    }
    var ee = w ? Array.from(M) : o;
    for (h of ($ = S) !== null && $ !== void 0 ? $ : []) M.delete(h) || ta(e, h);
    if (_) {
      var me, _e;
      for (h of M) ((_e = (me = h).reactions) !== null && _e !== void 0 ? _e : me.reactions = []).push(e);
    }
    e.edges = ee;
  }
  if (s) {
    var xe, Y = be;
    ((xe = Y.records) !== null && xe !== void 0 ? xe : Y.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: a,
      wv: Xc(e, Y, i, a),
      ac: Ue
    } : {
      deps: o,
      dv: d,
      ac: Ue
    });
  } else if (e.deps = o, e.dv = d, jt && (e.ac || Ue) && Bl(e), (t & 2) !== 0) {
    var ce;
    Kl(e, i, a), be == null || (ce = be.records) === null || ce === void 0 || ce.delete(e);
  }
}
function Rl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = jt ? e.ac : null, s = a !== null && D !== null && D.is_fork && !a.signal.aborted, r = Qe; r !== null; r = r.next) {
      var l;
      if (r !== be && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || Hs(D, r))) {
        var o, c, d;
        (o = i) !== null && o !== void 0 || (i = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((d = (c = r).records) !== null && d !== void 0 ? d : c.records = /* @__PURE__ */ new Map()).set(e, i);
      }
    }
    s && i !== void 0 && (i.ac = a, e.ac = null);
  }
}
function Uc(e) {
  var t;
  if (W === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Ke.get(e);
    return i !== void 0 ? i.wv : (n = vn == null ? void 0 : vn.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = W.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Xc(e, t, n, i) {
  if (!i) {
    var a = t.get_record(e);
    if (a !== void 0 && !a.e && e.equals.call(a, n)) return a.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Gs(!0);
}
function Gl(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | Rn : i.f & ~Rn) & ~Dn, Ei(i);
  }
  jt && Mn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function ql(e) {
  for (var t = Qe; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Qc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || ql(e))) {
    for (var i of t) (n === null || !ri.call(n, i)) && ta(e, i);
    e.edges = n;
  }
}
function Hl(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  ri.call(i, t) || i.push(t);
}
function ta(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = bo.call(n, e);
    if (i !== -1) {
      var a = n.length - 1;
      a === 0 ? n = t.reactions = null : (n[i] = n[a], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Re === null || !ri.call(Re, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Ke == null || Ke.delete(s)), s.v !== Ve && Ei(s), jt && Ds(s)) {
      var r;
      ga(), it(s, Zt), s.dv = null;
      for (var l = Qe; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
      Ke == null || Ke.delete(s);
    }
    tc(s), js(s);
  }
}
function js(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) ta(e, t[n]);
}
function si(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    it(e, Yt);
    var n = ae;
    ae = e;
    var i = Ne ? gn(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? qc(e) : Ks(e), Sl(e);
      var l = Ol(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = xi, 0)
        for (var o of e.edges) ;
    } finally {
      ae = n, Ne && bn(i);
    }
  }
}
async function Yc() {
  if (fe) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Es();
}
function p(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  Sa == null || Sa.add(e);
  var a = null;
  if (le !== null && !Rt && !(ae !== null && (ae.f & 16384) !== 0) && (Ht === null || !Ht.has(e))) {
    i = n && (e.f & 512) === 0 && (le.f & 512) !== 0;
    var s = le.deps;
    if ((le.f & 2097152) !== 0)
      e.rv < In && (e.rv = In, Re === null && s !== null && s[mt] === e ? mt++ : Re === null ? Re = [e] : Re.push(e));
    else {
      a = le;
      var r = le.edges;
      (r === null || !ri.call(r, e)) && (le.edges = r === null ? [e] : [...r, e]), Hl(e, le);
    }
  }
  if (0) {
    if (!Rt && be === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Rt && tracing_expressions !== null && le !== null && tracing_expressions.reaction === le && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Jt) {
    var d = jl(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var f;
  if (n) {
    var h = e, w = (h.f & ws) === 0;
    if (i && (h.f |= 512), (t & 512) === 0 && !w && Qt === 0) {
      Qt = 1;
      try {
        W === null ? _i(h) : f = Ji(h);
      } finally {
        jc();
      }
    } else W === null ? _i(h) : f = Ji(h);
    if (f !== void 0 && (h.f & 512) === 0 && le !== null && !Rt && (le.f & 2097152) !== 0) {
      var _, S = ((_ = vn) !== null && _ !== void 0 ? _ : vn = /* @__PURE__ */ new Map()).get(h);
      vn.set(h, S === void 0 || S === f.wv ? f.wv : -1);
    }
    i && !w && (al(h), Dl(h));
  } else W !== null && (f = W.get(e));
  if (a !== null && Zc(a, e, f === void 0 ? e.wv : f.wv), f !== void 0 && f !== e) {
    if (f.e) throw f.v;
    return f.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Zc(e, t, n) {
  var i = Ll(e), a = i.deps;
  i.dv !== null && (a === null || !ri.call(a, t)) && (i.deps = a === null ? [t] : [...a, t], i.dv.push(n));
}
function Dl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Hl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (al(t), Dl(t));
}
function jl(e) {
  var t, n, i, a = e.wv > ha || oe == null ? void 0 : oe.reverted_values.get(e);
  if ((e.f & 2) === 0) return a;
  var s = e, r = (oe != null ? oe : da()).derived_cache, l = r.get(s);
  if (l !== void 0) return l;
  var o = a != null ? a : W == null ? void 0 : W.get(s), c = o === void 0 ? (s.f & Dn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, f = (t = s.deps) !== null && t !== void 0 ? t : [], h = c || d !== null, w = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : f.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var _ = 0; h && _ < w; _++) {
    var S = Jl(f[_]);
    h = d === null ? S <= o.wv : S === d[_];
  }
  return h ? l = o : (ua(s), l = Al, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function Jl(e) {
  var t, n;
  return ((t = (n = jl(e)) !== null && n !== void 0 ? n : W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ci(e) {
  var t = Rt;
  try {
    return Rt = !0, e();
  } finally {
    Rt = t;
  }
}
var eu = [
  "allowfullscreen",
  "async",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "disabled",
  "formnovalidate",
  "indeterminate",
  "inert",
  "ismap",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "seamless",
  "selected",
  "webkitdirectory",
  "defer",
  "disablepictureinpicture",
  "disableremoteplayback"
], Hv = [
  ...eu,
  "formNoValidate",
  "isMap",
  "noModule",
  "playsInline",
  "readOnly",
  "value",
  "volume",
  "defaultValue",
  "defaultChecked",
  "srcObject",
  "noValidate",
  "allowFullscreen",
  "disablePictureInPicture",
  "disableRemotePlayback"
], tu = ["touchstart", "touchmove"];
function nu(e) {
  return tu.includes(e);
}
var iu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Dv = [
  ...iu,
  "$state.eager",
  "$state.snapshot",
  "$props",
  "$props.id",
  "$bindable",
  "$effect",
  "$effect.pre",
  "$effect.tracking",
  "$effect.root",
  "$effect.pending",
  "$inspect",
  "$inspect().with",
  "$inspect.trace",
  "$host"
], Zn = /* @__PURE__ */ Symbol("events"), Hi = /* @__PURE__ */ Symbol("propagation stopped at"), zl = /* @__PURE__ */ new Set(), os = /* @__PURE__ */ new Set();
function au(e, t, n, i = {}) {
  var a = P != null;
  function s(...r) {
    if (a) return Yi(() => n == null ? void 0 : n.apply(this, r));
    var l = r[0];
    if (i.capture || cs.call(t, l), i.capture || l[Hi] !== t) return Yi(() => n == null ? void 0 : n.call(this, l));
  }
  return wl(t, e, s, i), s;
}
function Vl(e, t, n, i, a) {
  var s = {
    capture: i,
    passive: a
  }, r = au(e, t, n, s);
  P == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && pa(() => {
    Pc(t, e, r, s);
  });
}
function H(e, t, n) {
  var i;
  ((i = t[Zn]) !== null && i !== void 0 ? i : t[Zn] = {})[e] = n;
}
function _n(e) {
  for (var t = 0; t < e.length; t++) zl.add(e[t]);
  for (var n of os) n(e);
}
var Ai = /* @__PURE__ */ new Map();
function su(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if (!t.has(s)) {
        t.add(s);
        var r = nu(s);
        for (const c of [e, document]) {
          var l = Ai.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ai.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, cs, { passive: r }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(aa(zl)), os.add(n), () => {
    for (var i of t) for (const r of [e, document]) {
      var a = Ai.get(r), s = a.get(i);
      --s == 0 ? (r.removeEventListener(i, cs), a.delete(i), a.size === 0 && Ai.delete(r)) : a.set(i, s);
    }
    os.delete(n);
  };
}
var Ta = null, Ma = !1;
function cs(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Hi] === n)) {
    i || delete e[Hi];
    var a = n.ownerDocument, s = e.type, r = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = r[0] || e.target;
    Ta = e, Ma || (Ma = !0, setTimeout(() => {
      Ma = !1, Ta = null;
    }));
    var o = 0, c = Ta === e && e[Zn];
    if (c) {
      var d = r.indexOf(c);
      if (d !== -1 && (n === document || n === window)) {
        e[Zn] = n;
        return;
      }
      var f = r.indexOf(n);
      if (f === -1) return;
      d <= f && (o = d);
    }
    if (l = r[o] || e.target, l !== n) {
      sa(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || a;
        }
      });
      var h = le, w = ae;
      It(null), en(null);
      try {
        for (var _, S = []; l !== null && l !== n; ) {
          try {
            var v, x = (v = l[Zn]) === null || v === void 0 ? void 0 : v[s];
            x != null && (!l.disabled || e.target === l) && x.call(l, e);
          } catch (T) {
            _ ? S.push(T) : _ = T;
          }
          if (e.cancelBubble) {
            i || (e[Hi] = n);
            break;
          }
          o++, l = o < r.length ? r[o] : null;
        }
        if (_) {
          for (let T of S) queueMicrotask(() => {
            throw T;
          });
          throw _;
        }
      } finally {
        l = null, e[Zn] = n, delete e.currentTarget, It(h), en(w);
      }
    }
  }
}
var Wn, Ea = ((Wn = globalThis) === null || Wn === void 0 || (Wn = Wn.window) === null || Wn === void 0 ? void 0 : Wn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ru(e) {
  var t;
  return (t = Ea == null ? void 0 : Ea.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function lu(e) {
  var t = ml("template");
  return Cc(t, ru(e.replaceAll("<!>", "<!---->"))), t.content;
}
function ti(e, t) {
  var n = ae;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function j(e, t) {
  var n = (t & 1) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (ie)
      return ti(pe, null), pe;
    i === void 0 && (i = lu(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ pn(i)));
    var s = Ac(i, !0);
    return n ? ti(/* @__PURE__ */ pn(s), _l(s)) : ti(s, s), s;
  };
}
function ma() {
  if (ie)
    return ti(pe, null), pe;
  var e = Hn(), t = kc(""), n = qn();
  return Dt(e, t), Dt(e, n), ti(t, n), e;
}
function R(e, t) {
  if (ie) {
    var n = ae;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = pe), oa();
    return;
  }
  e !== null && jn(e, t);
}
var ou = ra | li, Wl = !1, Ut = /* @__PURE__ */ new WeakMap(), us = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Ii = /* @__PURE__ */ new WeakMap(), De = /* @__PURE__ */ new WeakSet(), cu = class {
  constructor(e, t, n, i) {
    var a, s;
    Ts(this, De), ue(this, "parent", void 0), ue(this, "is_pending", !1), ue(this, "transform_error", void 0), re(this, Ut, void 0), re(this, us, ie ? pe : null), re(this, un, void 0), re(this, Ti, void 0), re(this, Xe, void 0), re(this, Gt, null), re(this, Kt, null), re(this, qt, null), re(this, ei, null), ue(this, "local_pending_count", 0), re(this, Pi, !1), re(this, Ii, []), ue(this, "effect_pending", null), ue(this, "effect_pending_subscriber", null), ve(Ut, this, e), ve(un, this, t), ve(Ti, this, (r) => {
      var l = ae;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = ae.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), ve(Xe, this, fa(() => {
      if (ie) {
        const r = xs(g(us, this));
        oa();
        const l = fe && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          K(De, this, du).call(this, o);
        } else l ? K(De, this, vu).call(this) : K(De, this, uu).call(this);
      } else K(De, this, Ul).call(this);
      if (fe && t.pending) return () => {
        Gn.delete(this);
      };
    }, ou)), ie && ve(Ut, this, pe);
  }
  defer_effect(e) {
    g(Ii, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(Gt, this));
  }
  reveal() {
    if (this.is_pending = !1, fe && Gn.delete(this), g(Kt, this) && oi(g(Kt, this), () => {
      ve(Kt, this, null);
    }), g(ei, this)) {
      var e = Ne ? gn(g(Xe, this).r) : null;
      try {
        jn(g(Ut, this), g(ei, this)), ve(ei, this, null);
      } finally {
        Ne && bn(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g(Ii, this))
      it(t, Zt), e.push(t);
    g(Ii, this).length = 0;
  }
  update_effect_pending(e) {
    fe && (this.local_pending_count += e, !(!this.effect_pending || g(Pi, this)) && (ve(Pi, this, !0), Tn(() => {
      ve(Pi, this, !1), this.effect_pending && Ui(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Sn || !Wl || !g(un, this).onerror && !g(un, this).failed) throw e;
    fe && (D != null && D.is_fork) ? (g(Gt, this) && D.skip_effect(g(Gt, this)), g(Kt, this) && D.skip_effect(g(Kt, this)), g(qt, this) && D.skip_effect(g(qt, this)), D.oncommit(() => {
      K(De, this, Kn).call(this) || K(De, this, br).call(this, e);
    })) : K(De, this, br).call(this, e);
  }
};
function uu() {
  var e = ie;
  try {
    ve(Gt, this, _t(() => g(Ti, this).call(this, g(Ut, this))));
  } catch (t) {
    e && At(!0), this.error(t);
  }
}
function du(e) {
  const t = g(un, this).failed, { reset: n, invoke_onerror: i } = K(De, this, Fl).call(this, e);
  Tn(i), t && ve(qt, this, _t(() => {
    t(g(Ut, this), () => e, () => n);
  }));
}
function Fl(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!K(De, this, Kn).call(this)) {
      if (t) {
        Io();
        return;
      }
      t = !0, n && jo(), g(qt, this) !== null && oi(g(qt, this), () => {
        ve(qt, this, null);
      }), K(De, this, Js).call(this, () => {
        K(De, this, Ul).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!K(De, this, Kn).call(this))
        try {
          var s, r;
          n = !0, (s = (r = g(un, this)).onerror) === null || s === void 0 || s.call(r, e, i), n = !1;
        } catch (l) {
          Xt(l, g(Xe, this) && g(Xe, this).parent);
        }
    }
  };
}
function Kn() {
  return (g(Xe, this).f & (Vr | Qa)) !== 0;
}
function vu() {
  const e = g(un, this).pending;
  !fe || !e || (this.is_pending = !0, ve(Kt, this, _t(() => e(g(Ut, this)))), Tn(() => {
    if (!K(De, this, Kn).call(this)) {
      var t = Ne ? gn(g(Xe, this).r) : null, n = ve(ei, this, Hn()), i = qn();
      Dt(n, i);
      try {
        ve(Gt, this, K(De, this, Js).call(this, () => _t(() => g(Ti, this).call(this, i))));
        var a = mn.ensure();
        !fe || this.is_ready(a) ? this.reveal() : Gn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          Xt(r, g(Xe, this).parent);
        }
      } finally {
        Ne && bn(t);
      }
    }
  }));
}
function Ul() {
  try {
    this.local_pending_count = 0, ve(Gt, this, _t(() => {
      g(Ti, this).call(this, g(Ut, this));
    }));
    const n = fe ? g(un, this).pending : void 0;
    var e = mn.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ve(ei, this, Hn());
      Rs(g(Gt, this), t), ve(Kt, this, _t(() => n(g(Ut, this)))), Gn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Js(e) {
  var t = ae, n = le, i = ze;
  en(g(Xe, this)), It(g(Xe, this)), ai(g(Xe, this).ctx);
  var a = Ne ? gn(g(Xe, this).r) : null;
  try {
    return mn.ensure(), e();
  } finally {
    en(t), It(n), ai(i), Ne && bn(a);
  }
}
function br(e) {
  if (!Wl) return;
  fe && this.is_pending && (this.is_pending = !1, Gn.delete(this)), g(Gt, this) && (lt(g(Gt, this)), ve(Gt, this, null)), g(Kt, this) && (lt(g(Kt, this)), ve(Kt, this, null)), g(qt, this) && (lt(g(qt, this)), ve(qt, this, null)), ie && (dt(g(us, this)), U(), dt(Di()));
  let t = g(un, this).failed;
  const n = (i) => {
    if (K(De, this, Kn).call(this)) return;
    const { reset: a, invoke_onerror: s } = K(De, this, Fl).call(this, i);
    s(), t && !K(De, this, Kn).call(this) && ve(qt, this, K(De, this, Js).call(this, () => {
      try {
        return _t(() => {
          var r = ae;
          r.b = this, r.f |= 128, t(g(Ut, this), () => i, () => a);
        });
      } catch (r) {
        return Xt(r, g(Xe, this).parent), null;
      }
    }));
  };
  Tn(() => {
    if (!K(De, this, Kn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        Xt(a, g(Xe, this) && g(Xe, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => Xt(a, g(Xe, this) && g(Xe, this).parent)) : n(i);
    }
  });
}
var mr = !0;
function ne(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ni]) !== null && n !== void 0 ? n : e[Ni] = Jn(e)) && (e[Ni] = i, Mc(e, `${i}`));
}
function Ie(e, t) {
  return Xl(e, t);
}
function pu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = ie, s = pe;
  try {
    for (var r = /* @__PURE__ */ pn(i); r && (nn(r) !== 8 || Jn(r) !== "["); ) r = /* @__PURE__ */ tn(r);
    if (!r) throw Sn;
    At(!0), dt(r);
    const l = Xl(e, {
      ...t,
      anchor: r
    });
    return fe && D !== null && D.commit_writes(), At(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== Sn && console.warn("Failed to hydrate: ", l), t.recover === !1 && Ro(), Cs(i), At(!1), Ie(e, t);
  } finally {
    At(a), dt(s);
  }
}
function Xl(e, t) {
  if (Ne && t.renderer) {
    var n = gn(t.renderer);
    try {
      return _r(e, t);
    } finally {
      bn(n);
    }
  }
  return _r(e, t);
}
function _r(e, { target: t, anchor: n, props: i = {}, events: a, context: s, intro: r = !0, transformError: l, renderer: o }) {
  var c = void 0, d = Rc(() => {
    var f = n != null ? n : Dt(t, qn());
    new cu(f, { pending: () => {
    } }, (w) => {
      fn({});
      var _ = ze;
      if (s && (_.c = s), a && (i.$$events = a), ie && ti(w, null), mr = r, c = e(w, i) || Ss(), mr = !0, ie && (ae.nodes.end = pe, pe === null || nn(pe) !== 8 || Jn(pe) !== "]"))
        throw la(), Sn;
      hn();
    }, l);
    var h = o ? null : su(t);
    return () => {
      if (h == null || h(), f !== n) {
        var w = yl(f);
        w && Tc(w, f);
      }
    };
  });
  return ds.set(c, d), c;
}
var ds = /* @__PURE__ */ new WeakMap();
function fu(e, t) {
  const n = ds.get(e);
  return n ? (ds.delete(e), n(t)) : Promise.resolve();
}
var yn = /* @__PURE__ */ new WeakMap(), wn = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), $a = /* @__PURE__ */ new WeakMap(), Ca = /* @__PURE__ */ new WeakMap(), Aa = /* @__PURE__ */ new WeakMap(), Pa = /* @__PURE__ */ new WeakMap(), hu = class {
  constructor(e, t = !0) {
    ue(this, "anchor", void 0), re(this, yn, /* @__PURE__ */ new Map()), re(this, wn, /* @__PURE__ */ new Map()), re(this, rn, /* @__PURE__ */ new Map()), re(this, ui, /* @__PURE__ */ new Set()), re(this, $a, !0), re(this, Ca, null), re(this, Aa, (n) => {
      if (g(yn, this).has(n)) {
        var i = Ne ? gn(g(Ca, this)) : null;
        try {
          var a = g(yn, this).get(n), s = g(wn, this).get(a);
          if (s)
            Qi(s), g(ui, this).delete(a);
          else {
            var r = g(rn, this).get(a);
            r && (Qi(r.effect), g(wn, this).set(a, r.effect), g(rn, this).delete(a), Ls(_l(r.fragment)), jn(this.anchor, r.fragment), s = r.effect, s.f &= ~Nn);
          }
          g(Pa, this).call(this, n);
          for (const [l, o] of g(wn, this)) {
            if (l === a || g(ui, this).has(l)) continue;
            const c = () => {
              if (Array.from(g(yn, this).values()).includes(l)) {
                var d = Hn();
                Rs(o, d), Dt(d, qn()), g(rn, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else lt(o);
              g(ui, this).delete(l), g(wn, this).delete(l);
            };
            g($a, this) || !s ? (g(ui, this).add(l), oi(o, c, !1)) : c();
          }
        } finally {
          Ne && bn(i);
        }
      }
    }), re(this, Pa, (n) => {
      for (const a of g(yn, this).keys()) (a === n || !a.linked) && g(yn, this).delete(a);
      const i = Array.from(g(yn, this).values());
      for (const [a, s] of g(rn, this)) i.includes(a) || (lt(s.effect), g(rn, this).delete(a));
    }), this.anchor = e, ve($a, this, t), ve(Ca, this, P);
  }
  ensure(e, t) {
    var n = D, i = bl();
    if (t && !g(wn, this).has(e) && !g(rn, this).has(e))
      if (i) {
        var a = Hn(), s = qn();
        Dt(a, s);
        var r = _t(() => t(s));
        r.f |= Nn, n.unskip_new_effect(r), g(rn, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(wn, this).set(e, _t(() => t(this.anchor)));
    if (g(yn, this).set(n, e), i) {
      for (const [l, o] of g(wn, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(rn, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g(Aa, this)), n.ondiscard(g(Pa, this));
    } else
      ie && (this.anchor = pe), g(Aa, this).call(this, n);
  }
};
function We(e, t, n = !1) {
  var i;
  ie && (i = pe, oa());
  var a = new hu(e), s = n ? ra : 0;
  function r(l, o) {
    if (ie) {
      var c = xs(i);
      if (l !== parseInt(c.substring(1))) {
        var d = Di();
        dt(d), a.anchor = d, At(!1), a.ensure(l, o), At(!0);
        return;
      }
    }
    a.ensure(l, o);
  }
  fa(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, r(c, o);
    }), l || r(-1, null);
  }, s);
}
var yr = [...` 	
\r\f \v\uFEFF`];
function gu(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var a of Object.keys(n)) if (n[a]) i = i ? i + " " + a : a;
    else if (i.length)
      for (var s = a.length, r = 0; (r = i.indexOf(a, r)) >= 0; ) {
        var l = r + s;
        (r === 0 || yr.includes(i[r - 1])) && (l === i.length || yr.includes(i[l])) ? i = (r === 0 ? "" : i.substring(0, r)) + i.substring(l + 1) : r = l;
      }
  }
  return i === "" ? null : i;
}
function Ql(e, t) {
  return t;
}
function bu(e, t, n) {
  for (var i = [], a = t.length, s, r = 0; r < a; r++) {
    let f = t[r];
    oi(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var h = e.outrogroups;
          vs(e, aa(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else i.push(f);
    }, !1);
  }
  if (i.length === a) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = yl(o);
      Cs(c), Dt(c, o), e.items.clear();
    }
    vs(e, t, !l);
  } else {
    var d;
    s = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const f of i) s.pending.delete(f);
    ((d = e.outrogroups) !== null && d !== void 0 ? d : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
  }
}
function Yl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function vs(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? Yl(e) : void 0, a = 0; a < t.length; a++) {
    var s = t[a];
    if (i != null && i.has(s)) {
      s.f |= Nn;
      const r = Hn();
      Rs(s, r), s !== e.effect.last && (Ot(e, s.prev, s.next), Ot(e, e.effect.last, s), Ot(e, s, null));
    } else lt(t[a], n);
  }
}
function mu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var wr = /* @__PURE__ */ new WeakMap(), kr = {};
function xr() {
  var e = wr.get(P != null ? P : kr);
  if (e) return e;
  var t = qn();
  if (P) {
    var n = Hn();
    Dt(n, t);
  }
  return wr.set(P != null ? P : kr, t), t;
}
function Pt(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = P;
  if (o) {
    var d = e;
    r = ie ? dt(/* @__PURE__ */ pn(d)) : Dt(d, qn());
  }
  ie && oa();
  var f = null, h = /* @__PURE__ */ Ms(() => {
    var C = n();
    return Mi(C) ? C : C == null ? [] : aa(C);
  }), w = /* @__PURE__ */ new Map(), _ = !0;
  function S(C) {
    if ((T.effect.f & 16384) === 0) {
      var $ = Ne ? gn(c) : null;
      try {
        T.pending.delete(C);
        var M = p(h);
        T.fallback = f, _u(T, M, r, t, i), f !== null && (M.length === 0 ? (f.f & 33554432) === 0 ? Qi(f) : (f.f ^= Nn, fi(f, null, r)) : oi(f, () => {
          f = null;
        }));
      } finally {
        Ne && bn($);
      }
      x();
    }
  }
  function v(C) {
    T.pending.delete(C), (T.effect.f & 16384) === 0 && x();
  }
  function x() {
    for (var C, $ = T.effect.last; $ !== null; ) {
      var M = $.prev;
      if (($.f & 32) !== 0 && $ !== f) {
        var N;
        if (($.f & 33554432) === 0) break;
        (N = C) !== null && N !== void 0 || (C = Yl(T)), !C.has($) && !mu(T, $) && lt($);
      }
      $ = M;
    }
  }
  var T = {
    effect: fa(() => {
      var C = p(h), $ = C.length;
      let M = !1;
      ie && xs(r) === "[!" != ($ === 0) && (r = Di(), dt(r), At(!1), M = !0);
      for (var N = /* @__PURE__ */ new Set(), q = D, G = bl(), ee = 0; ee < $; ee += 1) {
        ie && nn(pe) === 8 && Jn(pe) === "]" && (r = pe, M = !0, At(!1));
        var me = C[ee], _e = i(me, ee);
        if (0)
          var xe;
        var Y = _ ? null : l.get(_e);
        Y ? (Y.v && Ui(Y.v, me), Y.i && Ui(Y.i, ee), G && q.unskip_effect(Y.e)) : (Y = yu(l, _ ? r : xr(), me, _e, ee, a, t, n), _ || (Y.e.f |= Nn, G && q.unskip_new_effect(Y.e)), l.set(_e, Y)), N.add(_e);
      }
      if ($ === 0 && s && !f && (_ ? f = _t(() => s(r)) : (f = _t(() => s(xr())), f.f |= Nn, G && q.unskip_new_effect(f))), G && f !== null && ($ === 0 ? q.unskip_effect(f) : q.skip_effect(f)), $ > N.size && Lo("", "", ""), ie && $ > 0 && dt(Di()), !_)
        if (w.set(q, N), G) {
          for (const [ce, Ee] of l) N.has(ce) || q.skip_effect(Ee.e);
          q.oncommit(S), q.ondiscard(v);
        } else S(q);
      M && At(!0), p(h);
    }),
    flags: t,
    items: l,
    pending: w,
    outrogroups: null,
    fallback: f
  };
  _ = !1, ie && (r = pe);
}
function di(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function _u(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = di(e.effect.first), c, d = null, f, h = [], w = [], _, S, v, x;
  if (s) {
    for (x = 0; x < r; x += 1)
      if (_ = t[x], S = a(_, x), v = l.get(S).e, (v.f & 33554432) === 0) {
        var T, C;
        (T = v.nodes) === null || T === void 0 || (T = T.a) === null || T === void 0 || T.measure(), ((C = f) !== null && C !== void 0 ? C : f = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (x = 0; x < r; x += 1) {
    if (_ = t[x], S = a(_, x), v = l.get(S).e, e.outrogroups !== null) for (const he of e.outrogroups)
      he.pending.delete(v), he.done.delete(v);
    if ((v.f & 8192) !== 0 && (Qi(v), s)) {
      var $, M;
      ($ = v.nodes) === null || $ === void 0 || ($ = $.a) === null || $ === void 0 || $.unfix(), ((M = f) !== null && M !== void 0 ? M : f = /* @__PURE__ */ new Set()).delete(v);
    }
    if ((v.f & 33554432) !== 0)
      if (v.f ^= Nn, v === o) fi(v, null, n);
      else {
        var N = d ? d.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Ot(e, d, v), Ot(e, v, N), fi(v, N, n), d = v, h = [], w = [], o = di(d.next);
        continue;
      }
    if (v !== o) {
      if (c !== void 0 && c.has(v)) {
        if (h.length < w.length) {
          var q = w[0], G;
          d = q.prev;
          var ee = h[0], me = h[h.length - 1];
          for (G = 0; G < h.length; G += 1) fi(h[G], q, n);
          for (G = 0; G < w.length; G += 1) c.delete(w[G]);
          Ot(e, ee.prev, me.next), Ot(e, d, ee), Ot(e, me, q), o = q, d = me, x -= 1, h = [], w = [];
        } else
          c.delete(v), fi(v, o, n), Ot(e, v.prev, v.next), Ot(e, v, d === null ? e.effect.first : d.next), Ot(e, d, v), d = v;
        continue;
      }
      for (h = [], w = []; o !== null && o !== v; ) {
        var _e;
        ((_e = c) !== null && _e !== void 0 ? _e : c = /* @__PURE__ */ new Set()).add(o), w.push(o), o = di(o.next);
      }
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && h.push(v), d = v, o = di(v.next);
  }
  if (e.outrogroups !== null) {
    for (const he of e.outrogroups) if (he.pending.size === 0) {
      var xe;
      vs(e, aa(he.done)), (xe = e.outrogroups) === null || xe === void 0 || xe.delete(he);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var Y = [];
    if (c !== void 0)
      for (v of c) (v.f & 8192) === 0 && Y.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && Y.push(o), o = di(o.next);
    var ce = Y.length;
    if (ce > 0) {
      var Ee = (i & 4) !== 0 && r === 0 ? n : null;
      if (s) {
        var Te, at;
        for (x = 0; x < ce; x += 1) {
          var vt, $e = (vt = Y[x].nodes) === null || vt === void 0 ? void 0 : vt.a;
          $e == null || $e.measure(), $e == null || $e.capture_size();
        }
        for (x = 0; x < ce; x += 1) (Te = Y[x].nodes) === null || Te === void 0 || (Te = Te.a) === null || Te === void 0 || Te.set_position();
        for (x = 0; x < ce; x += 1) (at = Y[x].nodes) === null || at === void 0 || (at = at.a) === null || at === void 0 || at.set_transform();
      }
      bu(e, Y, Ee);
    }
  }
  s && Tn(() => {
    if (f !== void 0)
      for (v of f) {
        var he;
        (he = v.nodes) === null || he === void 0 || (he = he.a) === null || he === void 0 || he.apply();
      }
  });
}
function yu(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ $s(n, !1, !1) : ki(n) : null, c = (r & 2) !== 0 ? ki(a) : null;
  return {
    v: o,
    i: c,
    e: _t(() => (s(t, o != null ? o : n, c != null ? c : a, l), () => {
      e.delete(i);
    }))
  };
}
function fi(e, t, n) {
  if (e.nodes)
    for (var i = e.nodes.start, a = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; i !== null; ) {
      var r = /* @__PURE__ */ tn(i);
      if (jn(s, i), i === a) return;
      i = r;
    }
}
function Ot(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function bt(e, t, n, i, a, s) {
  var r = e[Za];
  if (ie || r !== n || r === void 0 || Ne && P !== null) {
    var l = gu(n, i, s);
    (!ie || l !== va(e, "class")) && (l == null ? Bs(e, "class") : t ? e.className = l : As(e, "class", l)), e[Za] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && Ic(e, o, c);
  }
  return s;
}
function Zl(e, t) {
  if (P) {
    Ns(P, e, "selected", t);
    return;
  }
  t ? rs(e, "selected") || As(e, "selected", "") : Bs(e, "selected");
}
function wu(e, t) {
  var n = e.__defaultValue, i = e.multiple, a = i ? n != null ? n : [] : null;
  if (!(i && !Mi(a))) {
    var s = e.selectedIndex, r = t && i ? new Set(e.selectedOptions) : null;
    for (var l of e.options) {
      var o = ni(l);
      Zl(l, i ? a.includes(o) : fl(o, n));
    }
    if (t)
      if (r !== null) for (l of e.options) {
        var c = r.has(l);
        l.selected !== c && (l.selected = c);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function eo(e, t, n = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!Mi(t)) return Po();
    for (var i of e.options) i.selected = t.includes(ni(i));
    return;
  }
  for (i of e.options) {
    var a = ni(i);
    if (fl(a, t)) {
      i.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function ku(e) {
  var t = new MutationObserver((n) => {
    n.every(Su) || ("__defaultValue" in e && wu(e, !1), "__value" in e && eo(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), pa(() => {
    t.disconnect();
  });
}
function xu(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet(), a = !0;
  Cl(e, "change", (s) => {
    var r = s ? "[selected]" : ":checked", l;
    if (e.multiple) l = [].map.call(e.querySelectorAll(r), ni);
    else {
      var o, c = (o = e.querySelector(r)) !== null && o !== void 0 ? o : e.querySelector("option:not([disabled])");
      l = c && ni(c);
    }
    n(l), e.__value = l, D !== null && i.add(D);
  }), xl(() => {
    var s = t();
    if (!(e === document.activeElement && i.has(be))) {
      if (eo(e, s, a), a && s === void 0) {
        var r = e.querySelector(":checked");
        r !== null && (s = ni(r), n(s));
      }
      e.__value = s, a = !1;
    }
  });
}
function ni(e) {
  return "__value" in e ? e.__value : e.value;
}
function Su(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((n) => n.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var Tu = /* @__PURE__ */ Symbol("is custom element"), Mu = /* @__PURE__ */ Symbol("is html"), Eu = Eo ? "link" : "LINK";
function na(e) {
  if (ie) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, rs(e, "value")) {
          var i = e.value;
          je(e, "value", null), e.value = i;
        }
        if (rs(e, "checked")) {
          var a = e.checked;
          je(e, "checked", null), e.checked = a;
        }
      }
    };
    e[hi] = n, Tn(n), $l();
  }
}
function Ia(e, t) {
  var n = zs(e);
  n.value === (n.value = t != null ? t : void 0) || P == null && typeof t == "string" && e.value === t || Ec(e, t);
}
function $u(e, t) {
  var n = zs(e);
  n.checked !== (n.checked = t != null ? t : void 0) && $c(e, t);
}
function je(e, t, n, i) {
  var a = zs(e);
  if (ie && (a[t] = va(e, t), t === "src" || t === "srcset" || t === "href" && Is(e) === Eu)) {
    i || Pu(e, t, n != null ? n : "");
    return;
  }
  var s = a[t];
  s !== (a[t] = n) && (n == null ? Bs(e, t) : typeof n != "string" && Au(e).has(t) ? e[t] = n : ie && (typeof n == "number" || typeof n == "boolean") && s === String(n) || As(e, t, n));
}
function zs(e) {
  var t;
  return (t = e[Ya]) !== null && t !== void 0 ? t : e[Ya] = {
    [Tu]: Is(e).includes("-"),
    [Mu]: P == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Sr = /* @__PURE__ */ new Map(), Cu = /* @__PURE__ */ new Set();
function Au(e) {
  if (P) return Cu;
  var t = va(e, "is"), n = t || Is(e), i = Sr.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && Sr.set(n, i);
  for (var a, s = e, r = Element.prototype; r !== s; ) {
    a = mo(s);
    for (var l in a) a[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    s = _s(s);
  }
  return i;
}
function Pu(e, t, n) {
  var i;
}
function ps(e, t) {
  return e === t || P != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function Tr(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Iu(e, t) {
  if (P != null) return !0;
  var n = Tr(e.srcset), i = Tr(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (ps(n[r][0], a) || ps(a, n[r][0])));
}
function to(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Cl(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = La(e) ? Na(s) : s, n(s), D !== null && i.add(D), await Yc(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (ie && e.defaultValue !== e.value || Ci(t) == null && e.value) && (n(La(e) ? Na(e.value) : e.value), D !== null && i.add(D)), Os(() => {
    var a = t();
    e === document.activeElement && i.has(be) || La(e) && a === Na(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a != null ? a : "");
  });
}
function La(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Na(e) {
  return e === "" ? null : +e;
}
var no, Xn = /* @__PURE__ */ new WeakMap(), ia = /* @__PURE__ */ new WeakMap(), Ba = /* @__PURE__ */ new WeakMap(), Mr = /* @__PURE__ */ new WeakSet(), io = class {
  constructor(e) {
    Ts(this, Mr), re(this, Xn, /* @__PURE__ */ new WeakMap()), re(this, ia, void 0), re(this, Ba, void 0), ve(Ba, this, e);
  }
  observe(e, t) {
    var n = g(Xn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(Xn, this).set(e, n), K(Mr, this, Lu).call(this).observe(e, g(Ba, this)), () => {
      var i = g(Xn, this).get(e);
      i.delete(t), i.size === 0 && (g(Xn, this).delete(e), g(ia, this).unobserve(e));
    };
  }
};
no = io;
function Lu() {
  var e;
  return (e = g(ia, this)) !== null && e !== void 0 ? e : ve(ia, this, new ResizeObserver((t) => {
    for (var n of t) {
      no.entries.set(n.target, n);
      for (var i of g(Xn, this).get(n.target) || []) i(n);
    }
  }));
}
ue(io, "entries", /* @__PURE__ */ new WeakMap());
function Oa(e, t) {
  return e === t || (e == null ? void 0 : e[Bn]) === t;
}
function ii(e = Ss(), t, n, i) {
  var a = ze.r, s = ae;
  return xl(() => {
    var r, l;
    return Os(() => {
      r = l, l = (i == null ? void 0 : i()) || [], Ci(() => {
        Oa(n(...l), e) || (t(e, ...l), r && Oa(n(...r), e) && t(null, ...r));
      });
    }), () => {
      let o = s;
      for (; o !== a && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && Oa(n(...l), e) && t(null, ...l);
      }, d = o.teardown;
      o.teardown = () => {
        c(), d == null || d();
      };
    };
  }), e;
}
function ao(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), Ln;
  const i = Ci(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Fn = [];
function Nu(e, t = Ln) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function a(l) {
    if (Xr(e, l) && (e = l, n)) {
      const o = !Fn.length;
      for (const c of i)
        c[1](), Fn.push(c, e);
      if (o) {
        for (let c = 0; c < Fn.length; c += 2) Fn[c][0](Fn[c + 1]);
        Fn.length = 0;
      }
    }
  }
  function s(l) {
    a(l(e));
  }
  function r(l, o = Ln) {
    const c = [l, o];
    return i.add(c), i.size === 1 && (n = t(a, s) || Ln), l(e), () => {
      i.delete(c), i.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: a,
    update: s,
    subscribe: r
  };
}
function Bu(e) {
  let t;
  return ao(e, (n) => t = n)(), t;
}
var Li = !1, fs = /* @__PURE__ */ Symbol("unmounted");
function Ou(e, t, n) {
  var i;
  const a = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ $s(void 0),
    unsubscribe: Ln
  };
  if (a.store !== e && !(fs in n))
    if (a.unsubscribe(), a.store = e != null ? e : null, e == null)
      a.source.v = void 0, a.unsubscribe = Ln;
    else {
      var s = !0;
      a.unsubscribe = ao(e, (r) => {
        s ? a.source.v = r : O(a.source, r);
      }), s = !1;
    }
  return e && fs in n ? Bu(e) : p(a.source);
}
function Ku() {
  const e = {};
  function t() {
    pa(() => {
      for (var n in e) e[n].unsubscribe();
      sa(e, fs, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Ru(e) {
  var t = Li;
  try {
    return Li = !1, [e(), Li];
  } finally {
    Li = t;
  }
}
function Gu(e, t, n, i) {
  var a = !ca || (n & 2) !== 0, s = (n & 8) !== 0, r = (n & 16) !== 0, l = i, o = !0, c = void 0, d = () => {
    if (r && a) {
      var N;
      return (N = c) !== null && N !== void 0 || (c = /* @__PURE__ */ mi(i)), p(c);
    }
    return o && (o = !1, l = r ? Ci(i) : i), l;
  };
  let f;
  if (s) {
    var h, w, _ = Bn in e || Fr in e;
    f = (h = (w = xn(e, t)) === null || w === void 0 ? void 0 : w.set) !== null && h !== void 0 ? h : _ && t in e ? (N) => e[t] = N : void 0;
  }
  var S, v = !1;
  s ? [S, v] = Ru(() => e[t]) : S = e[t], S === void 0 && i !== void 0 && (S = d(), f && (a && Go(t), f(S)));
  var x;
  if (a ? x = () => {
    var N = e[t];
    return N === void 0 ? d() : (o = !0, N);
  } : x = () => {
    var N = e[t];
    return N !== void 0 && (l = void 0), N === void 0 ? l : N;
  }, a && (n & 4) === 0) return x;
  if (f) {
    var T = e.$$legacy;
    return (function(N, q) {
      return arguments.length > 0 ? ((!a || !q || T || v) && f(q ? x() : N), N) : x();
    });
  }
  var C = !1, $ = ((n & 1) !== 0 ? mi : Ms)(() => (C = !1, x()));
  s && p($);
  var M = ae;
  return (function(N, q) {
    if (arguments.length > 0) {
      const G = q ? p($) : a && s ? Ct(N) : N;
      return O($, G), C = !0, l !== void 0 && (l = G), N;
    }
    return Jt && C || (M.f & 16384) !== 0 ? $.v : p($);
  });
}
function qu(e) {
  return new Hu(e);
}
var Cn = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Hu = class {
  constructor(e) {
    var t, n;
    re(this, Cn, void 0), re(this, Vt, void 0);
    var i = /* @__PURE__ */ new Map(), a = (l, o) => {
      var c = /* @__PURE__ */ $s(o, !1, !1);
      return i.set(l, c), c;
    };
    const s = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(l, o) {
        var c;
        return p((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o)));
      },
      has(l, o) {
        var c;
        return o === Fr ? !0 : (p((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var d;
        return O((d = i.get(o)) !== null && d !== void 0 ? d : a(o, c), c), Reflect.set(l, o, c);
      }
    }), r = {
      target: e.target,
      anchor: e.anchor,
      props: s,
      context: e.context,
      intro: (t = e.intro) !== null && t !== void 0 ? t : !1,
      recover: e.recover,
      transformError: e.transformError
    };
    ve(Vt, this, e.hydrate ? pu(e.component, r) : Ie(e.component, r)), !fe && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Es(), ve(Cn, this, s.$$events);
    for (const l of Object.keys(g(Vt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || sa(this, l, {
        get() {
          return g(Vt, this)[l];
        },
        set(o) {
          g(Vt, this)[l] = o;
        },
        enumerable: !0
      });
    g(Vt, this).$set = (l) => {
      Object.assign(s, l);
    }, g(Vt, this).$destroy = () => {
      fu(g(Vt, this));
    };
  }
  $set(e) {
    g(Vt, this).$set(e);
  }
  $on(e, t) {
    g(Cn, this)[e] = g(Cn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return g(Cn, this)[e].push(n), () => {
      g(Cn, this)[e] = g(Cn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    g(Vt, this).$destroy();
  }
}, Du;
typeof HTMLElement == "function" && (Du = class extends HTMLElement {
  constructor(e, t, n) {
    super(), ue(this, "$$ctor", void 0), ue(this, "$$s", void 0), ue(this, "$$c", void 0), ue(this, "$$cn", !1), ue(this, "$$d", {}), ue(this, "$$r", !1), ue(this, "$$p_d", {}), ue(this, "$$l", {}), ue(this, "$$l_u", /* @__PURE__ */ new Map()), ue(this, "$$me", void 0), ue(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
  }
  addEventListener(e, t, n) {
    if (this.$$l[e] = this.$$l[e] || [], this.$$l[e].push(t), this.$$c) {
      const i = this.$$c.$on(e, t);
      this.$$l_u.set(t, i);
    }
    super.addEventListener(e, t, n);
  }
  removeEventListener(e, t, n) {
    if (super.removeEventListener(e, t, n), this.$$c) {
      const i = this.$$l_u.get(t);
      i && (i(), this.$$l_u.delete(t));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let e = function(i) {
        return (a) => {
          const s = ml("slot");
          i !== "default" && (s.name = i), R(a, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = ju(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const a = this.$$g_p(i.name);
        a in this.$$d || (this.$$d[a] = Ka(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = qu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Kc(() => {
        Os(() => {
          this.$$r = !0;
          for (const a of Ys(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[a]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[a] = this.$$c[a];
            const s = Ka(a, this.$$d[a], this.$$p_d, "toAttribute");
            s == null ? this.removeAttribute(this.$$p_d[a].attribute || a) : this.setAttribute(this.$$p_d[a].attribute || a, s);
          }
          this.$$r = !1;
        });
      });
      for (const i in this.$$l) for (const a of this.$$l[i]) {
        const s = this.$$c.$on(i, a);
        this.$$l_u.set(a, s);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, n) {
    var i;
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ka(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Ys(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ka(e, t, n, i) {
  var a;
  const s = (a = n[e]) === null || a === void 0 ? void 0 : a.type;
  if (t = s === "Boolean" && typeof t != "boolean" ? t != null : t, !i || !n[e]) return t;
  if (i === "toAttribute") switch (s) {
    case "Object":
    case "Array":
      return t == null ? null : JSON.stringify(t);
    case "Boolean":
      return t ? "" : null;
    case "Number":
      return t == null ? null : t;
    default:
      return t;
  }
  else switch (s) {
    case "Object":
    case "Array":
      return t && JSON.parse(t);
    case "Boolean":
      return t;
    case "Number":
      return t != null ? +t : t;
    default:
      return t;
  }
}
function ju(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
wc();
if (typeof window != "undefined") {
  var Er, Ra, $r, Ga;
  ((Ra = (Er = (Ga = ($r = globalThis).__svelte) !== null && Ga !== void 0 ? Ga : $r.__svelte = {}).v) !== null && Ra !== void 0 ? Ra : Er.v = /* @__PURE__ */ new Set()).add("5");
}
var Cr = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, Ju = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, Ar = [
  {
    id: "new-chat",
    title: "Phiên chat mới",
    hint: "Ctrl+N",
    keywords: "new session newchat phiên mới",
    run: () => {
      var e, t;
      return (e = (t = window).newSess) === null || e === void 0 ? void 0 : e.call(t);
    }
  },
  {
    id: "search",
    title: "Tìm kiếm toàn cục",
    keywords: "search tìm kiếm find",
    run: () => {
      var e, t;
      return (e = (t = window).openSearchModalWithQuery) === null || e === void 0 ? void 0 : e.call(t, "");
    }
  },
  {
    id: "settings",
    title: "Mở Cài đặt",
    keywords: "settings cài đặt options",
    run: () => {
      var e, t;
      return (e = (t = window).openSettingsModal) === null || e === void 0 ? void 0 : e.call(t);
    }
  },
  {
    id: "sync",
    title: "Đồng bộ Gist (Smart Sync)",
    keywords: "sync đồng bộ gist cloud",
    run: () => {
      var e, t;
      return (e = window.JarvisSync) === null || e === void 0 || (t = e.performSmartSync) === null || t === void 0 ? void 0 : t.call(e, { silent: !1 });
    }
  },
  {
    id: "toggle-search",
    title: "Bật/Tắt Tìm kiếm Web",
    keywords: "web search toggle tìm kiếm",
    run: () => Ju("#toggle-search")
  },
  {
    id: "toggle-sqlite",
    title: "Bật/Tắt SQLite cho phiên",
    keywords: "sqlite sql db phiên",
    run: () => {
      var e, t, n, i;
      const a = !!(!((e = (t = window).useSqliteSessions) === null || e === void 0) && e.call(t));
      (n = (i = window).setUseSqliteSessions) === null || n === void 0 || n.call(i, !a);
    }
  },
  {
    id: "migrate-sqlite",
    title: "Migrate IndexedDB → SQLite",
    keywords: "migrate migration chuyển sqlite",
    run: () => Cr("#btn-migrate-sqlite")
  },
  {
    id: "rag",
    title: "Mở Kho Tri thức (RAG)",
    keywords: "rag knowledge tri thức kho",
    run: () => {
      const e = document.querySelector('[data-action="open-rag"]') || document.getElementById("rag-open-btn");
      e == null || e.click();
    }
  },
  {
    id: "tts",
    title: "Mở TTS Studio",
    keywords: "tts giọng đọc",
    run: () => Cr("#tts-open-btn")
  },
  {
    id: "toggle-side-panel",
    title: "Mở/đóng Panel Ghi chú nhanh",
    hint: "Multi-pane",
    keywords: "panel ghi chú notes multi pane bảng phụ",
    run: () => {
      var e, t;
      return (e = window.JarvisUI) === null || e === void 0 || (t = e.toggleRightPanel) === null || t === void 0 ? void 0 : t.call(e);
    }
  },
  {
    id: "toggle-agent-mode",
    title: "Bật/Tắt Agent mode (chat thật)",
    hint: "/agent",
    keywords: "agent mode tool tự động agent loop mcp tính toán",
    run: () => {
      var e, t, n, i;
      const a = window.JarvisAgentChat, s = !!(!(a == null || (e = a.isEnabled) === null || e === void 0) && e.call(a));
      a == null || (t = a.setEnabled) === null || t === void 0 || t.call(a, !s), (n = (i = window).showToast) === null || n === void 0 || n.call(i, s ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function zu(e) {
  const t = e.trim().toLowerCase();
  return t ? Ar.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : Ar;
}
var Vu = /* @__PURE__ */ j('<span class="cp-hint svelte-43etrz"> </span>'), Wu = /* @__PURE__ */ j('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Fu = /* @__PURE__ */ j('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Uu = /* @__PURE__ */ j('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Xu(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z(""), a = /* @__PURE__ */ Z(0), s = /* @__PURE__ */ Z(void 0);
  const r = /* @__PURE__ */ Ft(() => zu(p(i)));
  function l() {
    O(n, !0), O(i, ""), O(a, 0), queueMicrotask(() => {
      var _;
      return (_ = p(s)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    O(n, !1);
  }
  function c(_) {
    const S = p(r)[_];
    if (S) {
      o();
      try {
        S.run();
      } catch (v) {
        console.warn("[CommandPalette] command failed:", v);
      }
    }
  }
  function d(_) {
    if ((_.ctrlKey || _.metaKey) && (_.key === "k" || _.key === "K")) {
      _.preventDefault(), p(n) ? o() : l();
      return;
    }
    p(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), O(a, (p(a) + 1) % Math.max(p(r).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), O(a, (p(a) - 1 + Math.max(p(r).length, 1)) % Math.max(p(r).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(p(a))));
  }
  Je(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var f = ma(), h = Ye(f), w = (_) => {
    var S = Uu(), v = y(S), x = u(v, 2), T = y(x);
    na(T), ii(T, ($) => O(s, $), () => p(s));
    var C = u(T, 2);
    Pt(C, 23, () => p(r), ($) => $.id, ($, M, N) => {
      var q = Wu(), G = y(q);
      let ee;
      var me = y(G), _e = de(me, !0), xe = u(me, 2), Y = (ce) => {
        var Ee = Vu(), Te = de(Ee, !0);
        ke(() => ne(Te, p(M).keywords)), R(ce, Ee);
      };
      We(xe, (ce) => {
        p(M).keywords && ce(Y);
      }), b(G), b(q), ke(() => {
        ee = bt(G, 1, "cp-item svelte-43etrz", null, ee, { active: p(N) === p(a) }), je(G, "aria-selected", p(N) === p(a)), ne(_e, p(M).title);
      }), Vl("mouseenter", G, () => O(a, p(N), !0)), H("click", G, () => c(p(N))), R($, q);
    }, ($) => {
      var M = Fu();
      R($, M);
    }), b(C), U(2), b(x), b(S), H("click", v, o), H("input", T, () => O(a, 0)), to(T, () => p(i), ($) => O(i, $)), R(_, S);
  };
  We(h, (_) => {
    p(n) && _(w);
  }), R(e, f), hn();
}
_n(["click", "input"]);
var Vs = Nu([]), Qu = 0;
function Pr(e, t, n) {
  return new Promise((i) => {
    Vs.update((a) => [...a, {
      id: ++Qu,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function Yu(e) {
  Vs.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var Zu = /* @__PURE__ */ j('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), ed = /* @__PURE__ */ j('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), td = /* @__PURE__ */ j('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function nd(e, t) {
  fn(t, !0);
  const n = () => Ou(Vs, "$confirmQueue", i), [i, a] = Ku();
  let s = /* @__PURE__ */ Z(""), r = /* @__PURE__ */ Z(void 0), l = /* @__PURE__ */ Z(void 0), o = /* @__PURE__ */ Z(void 0), c = null;
  const d = /* @__PURE__ */ Ft(() => {
    var M;
    return (M = n()[0]) !== null && M !== void 0 ? M : null;
  }), f = /* @__PURE__ */ Ft(() => {
    var M;
    return ((M = p(d)) === null || M === void 0 ? void 0 : M.type) === "prompt";
  });
  function h(M) {
    Yu(M), O(s, "");
  }
  function w() {
    p(d) && h(p(f) ? p(s) : !0);
  }
  function _() {
    p(d) && h(p(f) ? null : !1);
  }
  Je(() => {
    const M = p(d), N = p(l);
    if (N) {
      if (!M) {
        if (c = null, N.open) {
          const G = window.__jarvisCloseModalDialog;
          typeof G == "function" ? G(N) : N.close();
        }
        return;
      }
      if (!N.open) {
        const G = window.__jarvisOpenModalDialog;
        typeof G == "function" ? G(N) : typeof N.showModal == "function" ? N.showModal() : N.setAttribute("open", "");
      }
      if (c !== M.id)
        if (c = M.id, M.type === "prompt") {
          var q;
          O(s, (q = M.defaultValue) !== null && q !== void 0 ? q : "", !0), queueMicrotask(() => {
            var G, ee;
            (G = p(r)) === null || G === void 0 || G.focus(), (ee = p(r)) === null || ee === void 0 || ee.select();
          });
        } else queueMicrotask(() => {
          var G;
          return (G = p(o)) === null || G === void 0 ? void 0 : G.focus();
        });
    }
  }), Je(() => {
    const M = p(l);
    if (!(!M || !p(d)))
      return M.__jarvisCloseHandler = _, () => {
        M.__jarvisCloseHandler === _ && (M.__jarvisCloseHandler = null);
      };
  });
  function S(M) {
    M.preventDefault(), _();
  }
  function v(M) {
    M.target === p(l) && _();
  }
  function x(M) {
    M.key === "Enter" ? (M.preventDefault(), w()) : M.key === "Escape" && (M.preventDefault(), _());
  }
  var T = td(), C = y(T), $ = (M) => {
    var N = ed(), q = y(N), G = de(q, !0), ee = u(q, 2), me = (ce) => {
      var Ee = Zu();
      na(Ee), ii(Ee, (Te) => O(r, Te), () => p(r)), to(Ee, () => p(s), (Te) => O(s, Te)), R(ce, Ee);
    };
    We(ee, (ce) => {
      p(f) && ce(me);
    });
    var _e = u(ee, 2), xe = y(_e), Y = u(xe, 2);
    ii(Y, (ce) => O(o, ce), () => p(o)), b(_e), b(N), ke(() => ne(G, p(d).message)), H("click", xe, _), H("click", Y, w), R(M, N);
  };
  We(C, (M) => {
    p(d) && M($);
  }), b(T), ii(T, (M) => O(l, M), () => p(l)), ke(() => {
    var M;
    return je(T, "aria-label", ((M = p(d)) === null || M === void 0 ? void 0 : M.message) || "Xác nhận");
  }), Vl("cancel", T, S), H("click", T, v), H("keydown", T, x), R(e, T), hn(), a();
}
_n(["click", "keydown"]);
var id = /* @__PURE__ */ j("<!> <!> <!>", 1);
function ad(e) {
  var t = id(), n = Ye(t);
  var i = u(n, 2);
  Xu(i, {});
  var a = u(i, 2);
  nd(a, {}), R(e, t);
}
var Ws = "jarvis_agent_traces", Fs = [
  Ws,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var sd = 2592e6, rd = /* @__PURE__ */ new Set([
  "apikey",
  "api_key",
  "token",
  "accesstoken",
  "access_token",
  "refreshtoken",
  "refresh_token",
  "password",
  "passwd",
  "secret",
  "clientsecret",
  "client_secret",
  "authorization",
  "auth",
  "cookie",
  "set-cookie",
  "headers",
  "requestheaders",
  "request_headers"
]), ld = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Qn(e) {
  let t = String(e == null ? "" : e);
  for (const n of ld)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Us() {
  try {
    if (typeof localStorage != "undefined") return localStorage;
  } catch (e) {
  }
  try {
    if (typeof window != "undefined" && window.localStorage) return window.localStorage;
  } catch (e) {
  }
  return null;
}
function od(e) {
  return rd.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function hs(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Qn(e);
  if (Array.isArray(e)) return e.map((n) => hs(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, a] of Object.entries(e))
      od(i) || (n[i] = hs(a, t + 1));
    return n;
  }
  return e;
}
function cd(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Qn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Qn(String(e.tool))), e.result != null && (t.result = Qn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = hs(e.args)), e.model != null && (t.model = Qn(String(e.model))), e.sessionId != null && (t.sessionId = Qn(String(e.sessionId))), t;
}
function ud(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function so(e, t = Date.now()) {
  const n = t - sd, i = e.filter(ud).map(cd).filter(Boolean).filter((a) => !Number.isFinite(a.ts) || a.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function dd() {
  const e = Us();
  if (!e) return [];
  for (const t of Fs) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const a = so(i);
    try {
      e.setItem(Ws, JSON.stringify(a));
    } catch (s) {
    }
    return a;
  } catch (n) {
    return [];
  }
  return [];
}
function vd(e) {
  const t = Us(), n = so(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(Ws, i);
    for (const a of Fs) try {
      t.setItem(a, i);
    } catch (s) {
    }
  } catch (i) {
  }
  return n;
}
function pd() {
  const e = Us();
  if (e) for (const t of Fs) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var gs = 280, bs = 560, ro = 360, Ir = "jarvis_side_panel_width", Lr = "jarvis_side_panel_open", ms = /* @__PURE__ */ new Set();
function fd(e, t, n, i) {
  try {
    const a = Number(localStorage.getItem(e));
    if (Number.isFinite(a) && a >= n && a <= i) return a;
  } catch (a) {
  }
  return t;
}
function hd(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function gd() {
  const e = Ct({
    rightPanelOpen: hd(Lr, !1),
    rightPanelWidth: fd(Ir, ro, gs, bs),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: dd()
  }), t = () => {
    const i = { ...e };
    ms.forEach((a) => {
      try {
        a(i);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(Ir, String(e.rightPanelWidth)), localStorage.setItem(Lr, String(e.rightPanelOpen));
    } catch (i) {
    }
  };
  return {
    state: e,
    emit: t,
    persist: n,
    toggleRightPanel() {
      e.rightPanelOpen = !e.rightPanelOpen, n(), t();
    },
    setRightPanelOpen(i) {
      e.rightPanelOpen = !!i, n(), t();
    },
    setRightPanelWidth(i) {
      e.rightPanelWidth = Math.min(bs, Math.max(gs, Math.round(i))), n(), t();
    },
    setPanelTab(i) {
      e.panelTab = i, t();
    },
    setComposerSending(i) {
      e.composerSending = !!i, t();
    },
    pushAgentTrace(i) {
      e.agentTrace.push(i);
      try {
        vd(e.agentTrace);
      } catch (a) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        pd();
      } catch (i) {
      }
      t();
    }
  };
}
var Se = gd();
function lo(e) {
  return ms.add(e), () => ms.delete(e);
}
function bd() {
  return { ...Se.state };
}
var md = {
  min: gs,
  max: bs,
  default: ro
}, _d = /* @__PURE__ */ j("<span>Dừng</span> 🛑", 1), yd = /* @__PURE__ */ j('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), wd = /* @__PURE__ */ j('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function kd(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Ft(() => Se.state.composerSending);
  function a() {
    const v = p(n);
    v && (v.style.height = "auto", v.style.height = Math.min(v.scrollHeight, 150) + "px");
  }
  function s() {
    var v, x;
    const T = p(n);
    if (T) {
      try {
        localStorage.setItem("jarvis_draft", T.value);
      } catch (C) {
      }
      a(), (v = (x = window).updateTokenCount) === null || v === void 0 || v.call(x);
    }
  }
  function r(v) {
    const x = p(n);
    if (x && v.key === "Enter") {
      var T, C;
      const N = x.value.trim();
      if (N.startsWith("/") && (!((T = (C = window).executeChatSlashCommand) === null || T === void 0) && T.call(C, N))) {
        var $, M;
        v.preventDefault(), x.value = "", x.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (q) {
        }
        ($ = (M = window).updateTokenCount) === null || $ === void 0 || $.call(M);
        return;
      }
      (v.ctrlKey || v.metaKey) && (v.preventDefault(), o());
    }
  }
  function l() {
    o();
  }
  function o() {
    window.dispatchEvent(new CustomEvent("jarvis:composer-send"));
  }
  Je(() => {
    var v, x;
    if (p(n)) {
      try {
        p(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (T) {
      }
      a(), (v = (x = window).updateTokenCount) === null || v === void 0 || v.call(x);
    }
  }), Je(() => {
    const v = (x) => {
      const T = x.detail;
      typeof T != "string" || !p(n) || (p(n).value = T, p(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), Je(() => {
    const v = () => {
      var x, T;
      if (p(n)) {
        p(n).value = "", p(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (C) {
        }
        (x = (T = window).updateTokenCount) === null || x === void 0 || x.call(T);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = wd(), d = y(c);
  ii(d, (v) => O(n, v), () => p(n));
  var f = u(d, 2);
  let h;
  var w = y(f), _ = (v) => {
    var x = _d();
    U(), R(v, x);
  }, S = (v) => {
    var x = yd();
    U(2), R(v, x);
  };
  We(w, (v) => {
    p(i) ? v(_) : v(S, -1);
  }), b(f), b(c), ke(() => h = bt(f, 1, "svelte-1wgvafh", null, h, { "send-danger": p(i) })), H("input", d, s), H("keydown", d, r), H("click", f, l), R(e, c), hn();
}
_n([
  "input",
  "keydown",
  "click"
]);
var xd = /* @__PURE__ */ j('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Sd = /* @__PURE__ */ j('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Td = /* @__PURE__ */ j('<div class="citation-source-meta"> </div>'), Md = /* @__PURE__ */ j('<pre class="citation-source-passage"> </pre>'), Ed = /* @__PURE__ */ j('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), $d = /* @__PURE__ */ j('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), Cd = /* @__PURE__ */ j('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), Ad = /* @__PURE__ */ j('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), Pd = /* @__PURE__ */ j(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), Id = /* @__PURE__ */ j('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Nr = /* @__PURE__ */ j("<li><code> </code> </li>"), Ld = /* @__PURE__ */ j('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Nd = /* @__PURE__ */ j('<div class="agent-result"> </div>'), Bd = /* @__PURE__ */ j('<button class="link-btn">xoá</button>'), Od = /* @__PURE__ */ j('<li class="muted">Chưa có bước nào.</li>'), Kd = /* @__PURE__ */ j(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Rd = /* @__PURE__ */ j('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function Gd(e, t) {
  fn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(!1), r = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(Ct([])), o = /* @__PURE__ */ Z("(12*8+5)/2"), c = /* @__PURE__ */ Z(0), d = /* @__PURE__ */ Z(""), f = /* @__PURE__ */ Z(!1), h = /* @__PURE__ */ Z(""), w = /* @__PURE__ */ Z(""), _ = /* @__PURE__ */ Z(""), S = /* @__PURE__ */ Z(null);
  const v = /* @__PURE__ */ Ft(() => Se.state.panelTab), x = /* @__PURE__ */ Ft(() => Se.state.agentTrace), T = /* @__PURE__ */ Ft(() => C(p(w)));
  function C(B) {
    const J = String(B || "").trim();
    return J ? /^<!doctype\s+html/i.test(J) || /^<html[\s>]/i.test(J) ? J : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + J.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Je(() => {
    const B = () => {
      try {
        var J, z;
        O(f, !!(!((J = window.JarvisAgentChat) === null || J === void 0 || (z = J.isEnabled) === null || z === void 0) && z.call(J)));
      } catch (ge) {
        O(f, !1);
      }
    };
    return B(), window.addEventListener("jarvis:agent-mode", B), () => window.removeEventListener("jarvis:agent-mode", B);
  });
  function $(B) {
    var J, z, ge, Ae;
    const Ce = B.currentTarget.checked;
    (J = window.JarvisAgentChat) === null || J === void 0 || (z = J.setEnabled) === null || z === void 0 || z.call(J, Ce), O(f, !!(!((ge = window.JarvisAgentChat) === null || ge === void 0 || (Ae = ge.isEnabled) === null || Ae === void 0) && Ae.call(ge)));
  }
  Je(() => {
    try {
      O(a, localStorage.getItem(n) || "", !0);
    } catch (B) {
    }
  });
  const M = /* @__PURE__ */ Ft(() => p(a).trim() ? p(a).trim().split(/\s+/).length : 0);
  function N(B) {
    O(a, B.currentTarget.value, !0);
    try {
      localStorage.setItem(n, p(a));
    } catch (J) {
    }
  }
  function q() {
    const B = p(a).trim();
    B && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: B }));
  }
  function G() {
    O(a, "");
    try {
      localStorage.removeItem(n);
    } catch (B) {
    }
  }
  Je(() => {
    try {
      const B = localStorage.getItem(i) || "";
      B && (O(h, B, !0), O(w, B, !0));
    } catch (B) {
    }
  }), Je(() => {
    const B = (J) => {
      const z = J.detail, ge = typeof z == "string" ? z : z && typeof z == "object" && (z.html || z.code) || "";
      if (!(typeof ge != "string" || !ge.trim())) {
        O(S, null), O(h, ge, !0), O(w, ge, !0), O(_, typeof z == "object" && z && z.title ? String(z.title) : "", !0);
        try {
          localStorage.setItem(i, ge);
        } catch (Ae) {
        }
        Se.setPanelTab("preview"), Se.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", B), () => window.removeEventListener("jarvis:artifact-open", B);
  }), Je(() => {
    const B = (J) => {
      const z = J.detail;
      !z || typeof z != "object" || (O(S, {
        index: Number(z.index) || 1,
        kind: z.kind === "web" ? "web" : "rag",
        title: String(z.title || "Nguồn"),
        url: String(z.url || ""),
        passage: String(z.passage || ""),
        source: String(z.source || "")
      }, !0), Se.setPanelTab("preview"), Se.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", B), () => window.removeEventListener("jarvis:citation-open", B);
  });
  function ee() {
    O(S, null);
  }
  function me(B) {
    O(h, B.currentTarget.value, !0);
    try {
      p(h) ? localStorage.setItem(i, p(h)) : localStorage.removeItem(i);
    } catch (J) {
    }
  }
  function _e() {
    O(w, p(h).trim(), !0);
    try {
      p(w) ? localStorage.setItem(i, p(w)) : localStorage.removeItem(i);
    } catch (B) {
    }
  }
  function xe() {
    O(h, ""), O(w, ""), O(_, "");
    try {
      localStorage.removeItem(i);
    } catch (B) {
    }
  }
  function Y() {
    const B = window.JarvisAgent;
    if (!B) {
      O(l, [], !0), O(c, 0);
      return;
    }
    try {
      var J, z;
      O(l, ((J = B.listTools) === null || J === void 0 ? void 0 : J.call(B)) || [], !0), O(c, (((z = B.mcpServers) === null || z === void 0 ? void 0 : z.call(B)) || []).length, !0);
    } catch (ge) {
      O(l, [], !0), O(c, 0);
    }
  }
  Je(() => {
    p(v) === "agent" && Y();
  });
  async function ce() {
    const B = window.JarvisAgent;
    if (!B) {
      O(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    O(d, "…");
    const J = await B.runTool("calculate", { expression: p(o) });
    O(d, J.ok ? `= ${J.result.value}` : `Lỗi: ${J.error}`, !0), Se.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: p(o) },
      result: p(d),
      ok: !!J.ok
    });
  }
  function Ee() {
    Se.clearAgentTrace();
  }
  function Te(B) {
    B.preventDefault(), O(s, !0), B.currentTarget.setPointerCapture(B.pointerId);
  }
  function at(B) {
    if (!p(s) || !p(r)) return;
    const J = p(r).parentElement;
    J && Se.setRightPanelWidth(J.getBoundingClientRect().right - B.clientX);
  }
  function vt(B) {
    var J, z;
    O(s, !1), (J = (z = B.currentTarget).releasePointerCapture) === null || J === void 0 || J.call(z, B.pointerId);
  }
  var $e = Rd();
  bt($e, 1, "side-panel", null, {}, { open });
  var he = y($e);
  let Ze;
  var ot = u(he, 2), yt = y(ot), ct = y(yt);
  let zt;
  var pt = u(ct, 2);
  let ft;
  var ht = u(pt, 2);
  let wt;
  b(yt);
  var Lt = u(yt, 2);
  b(ot);
  var kt = u(ot, 2), Nt = (B) => {
    var J = xd(), z = Ye(J);
    vr(z);
    var ge = u(z, 2), Ae = y(ge), Ce = de(Ae), Le = u(Ae, 2), Be = y(Le), Ge = u(Be, 2);
    b(Le), b(ge), ke(() => {
      var qe;
      Ia(z, p(a)), ne(Ce, `${(qe = p(M)) !== null && qe !== void 0 ? qe : ""} từ`);
    }), H("input", z, N), H("click", Be, q), H("click", Ge, G), R(B, J);
  }, xt = (B) => {
    var J = ma(), z = Ye(J), ge = (Ce) => {
      var Le = Cd(), Be = y(Le), Ge = y(Be), qe = de(Ge), st = u(Ge, 2), A = y(st), L = (se) => {
        var ye = Sd();
        ke(() => je(ye, "href", p(S).url)), R(se, ye);
      };
      We(A, (se) => {
        p(S).url && se(L);
      });
      var m = u(A, 2);
      b(st), b(Be);
      var k = u(Be, 2), E = y(k), I = de(E, !0), V = u(E, 2), Q = (se) => {
        var ye = Td(), tt = de(ye, !0);
        ke(() => ne(tt, p(S).source)), R(se, ye);
      };
      We(V, (se) => {
        p(S).source && se(Q);
      });
      var te = u(V, 2), Oe = (se) => {
        var ye = Md(), tt = de(ye, !0);
        ke(() => ne(tt, p(S).passage)), R(se, ye);
      }, Pe = (se) => {
        var ye = Ed();
        R(se, ye);
      };
      We(te, (se) => {
        p(S).passage ? se(Oe) : p(S).url || se(Pe, 1);
      });
      var He = u(te, 2), et = (se) => {
        var ye = $d(), tt = de(ye, !0);
        ke(() => {
          je(ye, "href", p(S).url), ne(tt, p(S).url);
        }), R(se, ye);
      };
      We(He, (se) => {
        p(S).url && se(et);
      }), b(k), b(Le), ke(() => {
        var se;
        ne(qe, `🔗 Nguồn [${(se = p(S).index) !== null && se !== void 0 ? se : ""}]`), ne(I, p(S).title);
      }), H("click", m, ee), R(Ce, Le);
    }, Ae = (Ce) => {
      var Le = Id(), Be = y(Le), Ge = u(y(Be), 2), qe = y(Ge), st = u(qe, 2);
      b(Ge), b(Be);
      var A = u(Be, 2);
      vr(A);
      var L = u(A, 2), m = (E) => {
        var I = Ad(), V = de(I);
        ke(() => {
          je(V, "title", p(_) || "Xem trước artifact"), je(V, "srcdoc", p(T));
        }), R(E, I);
      }, k = (E) => {
        var I = Pd();
        R(E, I);
      };
      We(L, (E) => {
        p(w) ? E(m) : E(k, -1);
      }), b(Le), ke(() => Ia(A, p(h))), H("click", qe, _e), H("click", st, xe), H("input", A, me), H("keydown", A, (E) => {
        (E.ctrlKey || E.metaKey) && E.key === "Enter" && (E.preventDefault(), _e());
      }), R(Ce, Le);
    };
    We(z, (Ce) => {
      p(S) ? Ce(ge) : Ce(Ae, -1);
    }), R(B, J);
  }, St = (B) => {
    var J = Kd(), z = y(J), ge = y(z), Ae = y(ge);
    na(Ae), U(2), b(ge), U(2), b(z);
    var Ce = u(z, 2), Le = y(Ce), Be = de(Le), Ge = u(Le, 2), qe = y(Ge);
    Pt(qe, 17, () => p(l), (F) => F.name, (F, we) => {
      var Me = Nr(), Bt = y(Me), Tt = de(Bt, !0), En = u(Bt);
      b(Me), ke(() => {
        var sn;
        ne(Tt, p(we).name), ne(En, ` — ${(sn = p(we).description) !== null && sn !== void 0 ? sn : ""}`);
      }), R(F, Me);
    });
    var st = u(qe, 2), A = (F) => {
      var we = Ld();
      R(F, we);
    };
    We(st, (F) => {
      p(l).length === 0 && F(A);
    }), b(Ge), b(Ce);
    var L = u(Ce, 2), m = u(y(L), 2), k = y(m);
    na(k);
    var E = u(k, 2);
    b(m);
    var I = u(m, 2), V = (F) => {
      var we = Nd(), Me = de(we, !0);
      ke(() => ne(Me, p(d))), R(F, we);
    };
    We(I, (F) => {
      p(d) && F(V);
    }), b(L);
    var Q = u(L, 2), te = y(Q), Oe = y(te), Pe = u(Oe), He = (F) => {
      var we = Bd();
      H("click", we, Ee), R(F, we);
    };
    We(Pe, (F) => {
      p(x).length && F(He);
    }), b(te);
    var et = u(te, 2), se = y(et);
    Pt(se, 17, () => p(x), Ql, (F, we) => {
      var Me = Nr();
      let Bt;
      var Tt = y(Me), En = de(Tt, !0), sn = u(Tt);
      b(Me), ke((zn) => {
        Bt = bt(Me, 1, "", null, Bt, { err: p(we).ok === !1 }), ne(En, p(we).tool || p(we).step), ne(sn, ` → ${zn != null ? zn : ""}`);
      }, [() => String(p(we).result).slice(0, 120)]), R(F, Me);
    });
    var ye = u(se, 2), tt = (F) => {
      var we = Od();
      R(F, we);
    };
    We(ye, (F) => {
      p(x).length === 0 && F(tt);
    }), b(et), b(Q), b(J), ke(() => {
      var F, we, Me;
      $u(Ae, p(f)), ne(Be, `Tool đã đăng ký (${(F = p(l).length) !== null && F !== void 0 ? F : ""}) · MCP server: ${(we = p(c)) !== null && we !== void 0 ? we : ""}`), Ia(k, p(o)), ne(Oe, `Trace (${(Me = p(x).length) !== null && Me !== void 0 ? Me : ""}) `);
    }), H("change", Ae, $), H("input", k, (F) => O(o, F.currentTarget.value, !0)), H("keydown", k, (F) => F.key === "Enter" && ce()), H("click", E, ce), R(B, J);
  };
  We(kt, (B) => {
    p(v) === "notes" ? B(Nt) : p(v) === "preview" ? B(xt, 1) : B(St, -1);
  }), b($e), ii($e, (B) => O(r, B), () => p(r)), ke(() => {
    var B;
    Ze = bt(he, 1, "panel-resize-handle", null, Ze, { dragging: p(s) }), je(he, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(B = md.min) !== null && B !== void 0 ? B : ""}px)`), zt = bt(ct, 1, "panel-tab", null, zt, { active: p(v) === "notes" }), je(ct, "aria-selected", p(v) === "notes"), ft = bt(pt, 1, "panel-tab", null, ft, { active: p(v) === "agent" }), je(pt, "aria-selected", p(v) === "agent"), wt = bt(ht, 1, "panel-tab", null, wt, { active: p(v) === "preview" }), je(ht, "aria-selected", p(v) === "preview");
  }), H("pointerdown", he, Te), H("pointermove", he, at), H("pointerup", he, vt), H("click", ct, () => Se.setPanelTab("notes")), H("click", pt, () => Se.setPanelTab("agent")), H("click", ht, () => Se.setPanelTab("preview")), H("click", Lt, () => Se.setRightPanelOpen(!1)), R(e, $e), hn();
}
_n([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var qd = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function Hd() {
  return Ct({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var nt = Hd();
function Dd(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return zo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Br(e, t) {
  e === "sessions" ? nt.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? nt.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? nt.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? nt.activeId = t != null ? t : null : e === "sessionFilter" && (nt.sessionFilter = t == null ? "" : String(t));
}
function jd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of qd) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => nt[t],
        set: (n) => Br(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: nt,
      snapshot: Dd,
      get: (t) => nt[t],
      set: (t, n) => Br(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Jd = /* @__PURE__ */ j("<option>(Không có phiên khớp)</option>"), zd = /* @__PURE__ */ j("<option> </option>"), Vd = /* @__PURE__ */ j("<span> </span>"), Wd = /* @__PURE__ */ j('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Fd = /* @__PURE__ */ j('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Ud = /* @__PURE__ */ j('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Xd(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(!1), a = /* @__PURE__ */ Z(Ct([])), s = /* @__PURE__ */ Z("Đang tải…");
  function r(A) {
    const L = [], m = window;
    let k = null;
    try {
      var E;
      k = ((E = m.getModelMeta) === null || E === void 0 || (E = E.call(m, A)) === null || E === void 0 ? void 0 : E.model) || null;
    } catch (te) {
      k = null;
    }
    const I = String(A || "").toLowerCase();
    ((Array.isArray(k == null ? void 0 : k.inputModalities) ? k.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(I)) && L.push({
      text: "Vision",
      cls: "b-vision"
    });
    const V = !!k && (Array.isArray(k.thinkingLevels) || !!k.reasoning || !!k.reasoningBudgets || Array.isArray(k.levels) && k.noReasoning !== !0 || !!k.nvThinking), Q = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(I);
    return (V || Q) && L.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(I) && L.push({
      text: "Fast",
      cls: "b-fast"
    }), L.slice(0, 3);
  }
  function l() {
    try {
      let L = 0;
      for (let m = 1; m <= 10; m++) {
        var A;
        (((A = window.localStorage) === null || A === void 0 ? void 0 : A.getItem(`jarvis_api_${m}`)) || "").trim() && L++;
      }
      return L;
    } catch (L) {
      return 0;
    }
  }
  function o() {
    const A = p(n);
    if (!A) return;
    const L = A.options[A.selectedIndex];
    O(s, L ? L.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const A = p(n);
    if (!A) return;
    const L = [], m = (k, E) => ({
      value: k.value,
      label: k.textContent.trim(),
      provider: E,
      badges: r(k.value)
    });
    Array.from(A.children).forEach((k) => {
      if (k.tagName === "OPTGROUP") {
        const E = k, I = Array.from(E.querySelectorAll("option")).map((V) => m(V, V.dataset.provider || ""));
        L.push({
          label: E.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || E.label,
          count: I.length,
          items: I
        });
      } else if (k.tagName === "OPTION") {
        const E = k;
        let I = L.find((V) => V.label === "Khác");
        I || (I = {
          label: "Khác",
          count: 0,
          items: []
        }, L.push(I)), I.items.push(m(E, E.dataset.provider || "")), I.count = I.items.length;
      }
    }), O(a, L, !0), o();
  }
  function d(A, L) {
    return A ? String(A.name || "").toLowerCase().includes(L) ? !0 : (A.his || []).some((m) => String(m.model || "").toLowerCase().includes(L) ? !0 : String(m.text || "").toLowerCase().includes(L)) : !1;
  }
  const f = /* @__PURE__ */ Ft(() => {
    const A = (nt.sessionFilter || "").trim().toLowerCase(), L = nt.sessions || [];
    let m = L;
    if (A) {
      const k = L.filter((I) => d(I, A)), E = L.find((I) => I.id === nt.activeId);
      m = E && !k.includes(E) ? [E, ...k] : k;
    }
    return m.map((k) => {
      var E, I;
      const V = k.pinned ? "📌 " : k.color ? "● " : "";
      return {
        id: String((E = k.id) !== null && E !== void 0 ? E : ""),
        label: `${V}${(I = k.name) !== null && I !== void 0 ? I : ""}`
      };
    });
  }), h = /* @__PURE__ */ Ft(() => {
    const A = nt.sessions.find((k) => k.id === nt.activeId), L = window.apiKeys, m = (A == null ? void 0 : A.engine) === "interactions" && (A != null && A.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(L) ? L.indexOf(A.assignedApiKey) : -1) + 1}` : "";
    return `${nt.chatHistory.length} tin nhắn${m}`;
  });
  Je(() => {
    const A = nt.activeId, L = document.getElementById("session-select");
    L && A && L.value !== A && (L.value = A);
  }), Je(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function w(A, L) {
    const m = p(n);
    if (!m) return;
    const k = Array.from(m.options), E = k.find((I) => I.value === A && (!L || I.dataset.provider === L)) || k.find((I) => I.value === A);
    E && (m.selectedIndex = k.indexOf(E), m.dispatchEvent(new Event("change", { bubbles: !0 })), o(), S(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function _() {
    O(i, !0), c();
  }
  function S() {
    O(i, !1);
  }
  function v() {
    p(i) ? S() : _();
  }
  function x(A) {
    A.key === "Escape" && (A.preventDefault(), S());
  }
  Je(() => {
    let A = null, L = 0, m = !1;
    const k = () => {
      if (m) return;
      const E = document.getElementById("model-select");
      if (!E) {
        L++ < 50 && setTimeout(k, 100);
        return;
      }
      O(n, E, !0), c(), A = new MutationObserver(() => c()), A.observe(E, {
        childList: !0,
        subtree: !0
      }), E.addEventListener("change", o);
    };
    return k(), () => {
      m = !0, A && A.disconnect();
      const E = document.getElementById("model-select");
      E && E.removeEventListener("change", o);
    };
  }), Je(() => {
    if (!p(i)) return;
    const A = (L) => {
      const m = document.getElementById("model-picker");
      m && !m.contains(L.target) && S();
    };
    return document.addEventListener("click", A, !0), () => document.removeEventListener("click", A, !0);
  });
  var T = Ud(), C = u(y(T), 2), $ = u(y(C), 2), M = u(y($), 2), N = y(M), q = (A) => {
    var L = Jd();
    L.value = L.__value = "", R(A, L);
  }, G = (A) => {
    var L = ma(), m = Ye(L);
    Pt(m, 17, () => p(f), (k) => k.id, (k, E) => {
      var I = zd(), V = de(I, !0), Q = {};
      ke(() => {
        if (Zl(I, p(E).id === nt.activeId), ne(V, p(E).label), Q !== (Q = p(E).id)) {
          var te;
          I.value = (te = I.__value = Q) !== null && te !== void 0 ? te : "";
        }
      }), R(k, I);
    }), R(A, L);
  };
  We(N, (A) => {
    p(f).length === 0 ? A(q) : A(G, -1);
  }), b(M);
  var ee = u(M, 4), me = u(y(ee), 4), _e = y(me), xe = y(_e);
  xe.value = xe.__value = "tavily";
  var Y = u(xe);
  Y.value = Y.__value = "serper", b(_e), b(me), U(12), b(ee);
  var ce = u(ee, 2), Ee = u(ce, 2), Te = u(y(Ee), 4), at = y(Te), vt = de(at, !0);
  U(2), b(Te);
  var $e = u(Te, 2);
  let he;
  var Ze = y($e), ot = y(Ze), yt = de(ot), ct = u(ot, 2), zt = de(ct);
  b(Ze);
  var pt = u(Ze, 2);
  Pt(pt, 21, () => p(a), (A) => A.label, (A, L) => {
    var m = Fd(), k = Ye(m), E = y(k), I = u(E), V = de(I);
    b(k);
    var Q = u(k, 2);
    Pt(Q, 17, () => p(L).items, (te) => te.provider + "::" + te.value, (te, Oe) => {
      var Pe = Wd(), He = y(Pe), et = de(He, !0), se = u(He, 2);
      Pt(se, 21, () => p(Oe).badges, (ye) => ye.text, (ye, tt) => {
        var F = Vd(), we = de(F, !0);
        ke(() => {
          var Me;
          bt(F, 1, `mbadge ${(Me = p(tt).cls) !== null && Me !== void 0 ? Me : ""}`), ne(we, p(tt).text);
        }), R(ye, F);
      }), b(se), b(Pe), ke(() => {
        var ye;
        je(Pe, "aria-selected", p(Oe).value === ((ye = p(n)) === null || ye === void 0 ? void 0 : ye.value)), ne(et, p(Oe).label);
      }), H("click", Pe, () => w(p(Oe).value, p(Oe).provider)), R(te, Pe);
    }), ke(() => {
      var te, Oe;
      ne(E, `${(te = p(L).label) !== null && te !== void 0 ? te : ""} `), ne(V, `(${(Oe = p(L).items.length) !== null && Oe !== void 0 ? Oe : ""})`);
    }), R(A, m);
  }), b(pt), b($e), b(Ee);
  var ft = u(Ee, 2), ht = u(y(ft), 2), wt = y(ht);
  wt.value = wt.__value = "stream";
  var Lt = u(wt);
  Lt.value = Lt.__value = "interactions", b(ht), b(ft);
  var kt = u(ft, 2), Nt = u(y(kt), 2), xt = y(Nt);
  xt.value = xt.__value = "minimal";
  var St = u(xt);
  St.value = St.__value = "low";
  var B = u(St);
  B.value = B.__value = "medium";
  var J = u(B);
  J.value = J.__value = "high", b(Nt), b(kt);
  var z = u(kt, 2), ge = u(y(z), 2), Ae = y(ge);
  Ae.value = Ae.__value = "auto", b(ge), U(2), b(z), U(6), b($), b(C);
  var Ce = u(C, 2), Le = y(Ce), Be = de(Le, !0), Ge = u(Le, 2), qe = y(Ge), st = u(qe, 2);
  U(2), b(Ge), b(Ce), b(T), ke((A, L) => {
    je(Te, "aria-expanded", p(i)), ne(vt, p(s)), he = bt($e, 1, "model-picker-popover", null, he, { open: p(i) }), ne(yt, `Google: ${A != null ? A : ""} key`), ne(zt, `${L != null ? L : ""} model`), ne(Be, p(h));
  }, [() => l(), () => p(a).reduce((A, L) => A + L.items.length, 0)]), H("click", ce, () => {
    var A, L;
    return (A = (L = window).openKnowledgeModal) === null || A === void 0 ? void 0 : A.call(L);
  }), H("click", Te, v), H("keydown", $e, x), H("click", qe, () => {
    var A, L;
    return (A = (L = window).openCloudSyncModal) === null || A === void 0 ? void 0 : A.call(L);
  }), H("click", st, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), R(e, T), hn();
}
_n(["click", "keydown"]);
var Qd = /* @__PURE__ */ j("<span> </span>"), Yd = /* @__PURE__ */ j('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Zd = /* @__PURE__ */ j('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), ev = /* @__PURE__ */ j('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button></div> <div class="header-center"><div class="model-picker header-model-picker" id="header-model-picker"><button type="button" id="header-model-trigger" class="model-picker-trigger header-model-trigger" aria-haspopup="listbox" aria-controls="header-model-popover"><span class="model-picker-label"> </span> <span id="header-thinking-badge" class="header-thinking-badge" aria-label="Mức suy luận hiện tại"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="header-model-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="header-model-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div> <div class="header-thinking-row"><label for="header-thinking-level" class="field-label">Mức suy luận:</label> <select id="header-thinking-level" class="modern-select"><option>Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div></div></div></div> <div class="header-right"><button id="btn-new-chat" class="icon-btn" type="button" title="Phiên chat mới" aria-label="Phiên chat mới"><svg class="icon" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button>  <button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function tv(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ Z("…");
  Je(() => {
    const m = document.querySelector('meta[name="jarvis-app-version"]');
    m && O(n, m.getAttribute("content") || "…", !0);
  });
  let i = /* @__PURE__ */ Z(null), a = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(Ct([])), r = /* @__PURE__ */ Z("Đang tải…"), l = /* @__PURE__ */ Z("minimal");
  const o = {
    minimal: "Min (Tối thiểu)",
    low: "Low (Thấp)",
    medium: "Med (Chuẩn)",
    high: "High (Sâu)"
  };
  function c(m) {
    const k = window, E = k.THINKING_LEVEL_LABELS && k.THINKING_LEVEL_LABELS[m] || "";
    return E ? String(E) : o[m] || m;
  }
  function d(m) {
    const k = [], E = window;
    let I = null;
    try {
      var V;
      I = ((V = E.getModelMeta) === null || V === void 0 || (V = V.call(E, m)) === null || V === void 0 ? void 0 : V.model) || null;
    } catch (Pe) {
      I = null;
    }
    const Q = String(m || "").toLowerCase();
    ((Array.isArray(I == null ? void 0 : I.inputModalities) ? I.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(Q)) && k.push({
      text: "Vision",
      cls: "b-vision"
    });
    const te = !!I && (Array.isArray(I.thinkingLevels) || !!I.reasoning || !!I.reasoningBudgets || Array.isArray(I.levels) && I.noReasoning !== !0 || !!I.nvThinking), Oe = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(Q);
    return (te || Oe) && k.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(Q) && k.push({
      text: "Fast",
      cls: "b-fast"
    }), k.slice(0, 3);
  }
  function f() {
    const m = p(i);
    if (!m) return;
    const k = m.options[m.selectedIndex];
    O(r, k ? k.textContent.trim() : "Chọn model", !0), x();
  }
  function h() {
    const m = p(i);
    if (!m) return;
    const k = [], E = (I, V) => ({
      value: I.value,
      label: I.textContent.trim(),
      provider: V,
      badges: d(I.value)
    });
    Array.from(m.children).forEach((I) => {
      if (I.tagName === "OPTGROUP") {
        const V = I, Q = Array.from(V.querySelectorAll("option")).map((te) => E(te, te.dataset.provider || ""));
        k.push({
          label: V.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || V.label,
          count: Q.length,
          items: Q
        });
      } else if (I.tagName === "OPTION") {
        const V = I;
        let Q = k.find((te) => te.label === "Khác");
        Q || (Q = {
          label: "Khác",
          count: 0,
          items: []
        }, k.push(Q)), Q.items.push(E(V, V.dataset.provider || "")), Q.count = Q.items.length;
      }
    }), O(s, k, !0), f();
  }
  function w(m, k) {
    const E = p(i);
    if (!E) return;
    const I = Array.from(E.options), V = I.find((te) => te.value === m && (!k || te.dataset.provider === k)) || I.find((te) => te.value === m);
    if (!V) return;
    E.selectedIndex = I.indexOf(V), E.dispatchEvent(new Event("change", { bubbles: !0 })), f(), S();
    const Q = window;
    typeof Q.renderKeyPoolMenu == "function" && Q.renderKeyPoolMenu();
  }
  function _() {
    O(a, !0), h(), x();
  }
  function S() {
    O(a, !1);
  }
  function v() {
    p(a) ? S() : _();
  }
  function x() {
    const m = document.getElementById("thinking-level");
    m && O(l, m.value || p(l), !0);
  }
  function T(m) {
    const k = m.target.value;
    O(l, k, !0);
    const E = document.getElementById("thinking-level");
    E && E.value !== k && (E.value = k, E.dispatchEvent(new Event("change", { bubbles: !0 })));
  }
  Je(() => {
    let m = null, k = 0, E = !1;
    const I = () => {
      if (E) return;
      const V = document.getElementById("model-select");
      if (!V) {
        k++ < 50 && setTimeout(I, 100);
        return;
      }
      O(i, V, !0), h(), m = new MutationObserver(() => h()), m.observe(V, {
        childList: !0,
        subtree: !0
      }), V.addEventListener("change", f);
      const Q = document.getElementById("thinking-level");
      Q && (x(), Q.addEventListener("change", x));
    };
    return I(), window.__jarvisRefreshHeaderModelPicker = f, window.__jarvisRefreshHeaderThinking = () => {
      x();
    }, () => {
      E = !0, m && m.disconnect();
      const V = document.getElementById("model-select");
      V && V.removeEventListener("change", f);
      const Q = document.getElementById("thinking-level");
      Q && Q.removeEventListener("change", x), delete window.__jarvisRefreshHeaderModelPicker, delete window.__jarvisRefreshHeaderThinking;
    };
  }), Je(() => {
    if (!p(a)) return;
    const m = (k) => {
      const E = document.getElementById("header-model-picker");
      E && !E.contains(k.target) && S();
    };
    return document.addEventListener("click", m, !0), () => document.removeEventListener("click", m, !0);
  });
  var C = ev(), $ = Ye(C), M = u(y($), 2), N = y(M), q = y(N), G = y(q), ee = de(G, !0), me = u(G, 2), _e = de(me, !0);
  U(2), b(q);
  var xe = u(q, 2);
  let Y;
  var ce = y(xe), Ee = y(ce), Te = de(Ee), at = u(Ee, 2), vt = de(at);
  b(ce);
  var $e = u(ce, 2);
  Pt($e, 21, () => p(s), (m) => m.label, (m, k) => {
    var E = Zd(), I = Ye(E), V = y(I), Q = u(V), te = de(Q);
    b(I);
    var Oe = u(I, 2);
    Pt(Oe, 17, () => p(k).items, (Pe) => Pe.provider + "::" + Pe.value, (Pe, He) => {
      var et = Yd(), se = y(et), ye = de(se, !0), tt = u(se, 2);
      Pt(tt, 21, () => p(He).badges, (F) => F.text, (F, we) => {
        var Me = Qd(), Bt = de(Me, !0);
        ke(() => {
          var Tt;
          bt(Me, 1, `mbadge ${(Tt = p(we).cls) !== null && Tt !== void 0 ? Tt : ""}`), ne(Bt, p(we).text);
        }), R(F, Me);
      }), b(tt), b(et), ke(() => {
        var F;
        je(et, "aria-selected", p(He).value === ((F = p(i)) === null || F === void 0 ? void 0 : F.value)), ne(ye, p(He).label);
      }), H("click", et, () => w(p(He).value, p(He).provider)), R(Pe, et);
    }), ke(() => {
      var Pe, He;
      ne(V, `${(Pe = p(k).label) !== null && Pe !== void 0 ? Pe : ""} `), ne(te, `(${(He = p(k).items.length) !== null && He !== void 0 ? He : ""})`);
    }), R(m, E);
  }), b($e);
  var he = u($e, 2), Ze = u(y(he), 2), ot = y(Ze);
  ot.value = ot.__value = "minimal";
  var yt = u(ot);
  yt.value = yt.__value = "low";
  var ct = u(yt);
  ct.value = ct.__value = "medium";
  var zt = u(ct);
  zt.value = zt.__value = "high", b(Ze), ku(Ze), b(he), b(xe), b(N), b(M);
  var pt = u(M, 2), ft = y(pt), ht = u(ft, 2), wt = u(ht, 2), Lt = u(wt, 2), kt = u(Lt, 6), Nt = y(kt), xt = u(Nt, 2), St = y(xt), B = u(St, 2), J = u(B, 2);
  U(6), b(xt), b(kt), b(pt), b($);
  var z = u($, 10), ge = u(y(z), 2), Ae = u(y(ge), 10), Ce = u(Ae, 2), Le = u(Ce, 2);
  b(ge);
  var Be = u(ge, 2), Ge = y(Be), qe = u(Ge, 2), st = u(qe, 2), A = u(st, 2), L = u(A, 2);
  b(Be), U(6), b(z), ke((m, k, E) => {
    je(q, "aria-expanded", p(a)), ne(ee, p(r)), ne(_e, m), Y = bt(xe, 1, "model-picker-popover header-model-popover", null, Y, { open: p(a) }), ne(Te, `Google: ${k != null ? k : ""} key`), ne(vt, `${E != null ? E : ""} model`);
  }, [
    () => c(p(l)),
    () => (() => {
      try {
        let k = 0;
        for (let E = 1; E <= 10; E++) {
          var m;
          (((m = window.localStorage) === null || m === void 0 ? void 0 : m.getItem(`jarvis_api_${E}`)) || "").trim() && k++;
        }
        return k;
      } catch (k) {
        return 0;
      }
    })(),
    () => p(s).reduce((m, k) => m + k.items.length, 0)
  ]), H("click", q, v), H("keydown", xe, (m) => {
    m.key === "Escape" && (m.preventDefault(), S());
  }), H("change", Ze, T), xu(Ze, () => p(l), (m) => O(l, m)), H("click", ft, () => {
    var m, k;
    return (m = (k = window).newSess) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", ht, () => {
    var m, k;
    return (m = (k = window).openCloudSyncModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", wt, () => {
    var m, k;
    return (m = (k = window).startLiveVoiceCall) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", Lt, () => {
    var m, k;
    return (m = (k = window).openKnowledgeModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", Nt, () => {
    var m, k;
    return (m = (k = window).toggleHeaderMore) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", St, () => {
    var m, k;
    return (m = (k = window).openLiveTranslateModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", B, () => {
    var m, k;
    return (m = (k = window).openDailyBriefing) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", J, () => {
    var m, k;
    return (m = (k = window).openTTSStudioModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", Ae, () => {
    var m, k;
    return (m = (k = window).openKnowledgeModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", Ce, () => {
    var m, k;
    return (m = (k = window).openTTSStudioModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", Le, () => {
    var m, k;
    return (m = (k = window).toggleComposerMore) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", Ge, () => {
    var m, k;
    return (m = (k = window).openKnowledgeModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", qe, () => {
    var m, k;
    return (m = (k = window).openTTSStudioModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", st, () => {
    var m, k;
    return (m = (k = window).openDailyBriefing) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", A, () => {
    var m, k;
    return (m = (k = window).openLiveTranslateModal) === null || m === void 0 ? void 0 : m.call(k);
  }), H("click", L, () => {
    var m, k;
    return (m = (k = window).openCloudSyncModal) === null || m === void 0 ? void 0 : m.call(k);
  }), R(e, C), hn();
}
_n([
  "click",
  "keydown",
  "change"
]);
var nv = /* @__PURE__ */ j('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), iv = /* @__PURE__ */ j('<div class="settings-nav-root" style="display: contents"></div>');
function oo(e, t) {
  fn(t, !0);
  const n = [
    {
      id: "giao-dien",
      icon: "🎨",
      name: "Giao diện",
      subtitle: "Cỡ chữ, màu nhấn, theme, ảnh nền",
      ariaLabel: "Mở mục Giao diện"
    },
    {
      id: "nhan-vat-giong",
      icon: "🎭",
      name: "Nhân vật & Giọng",
      subtitle: "Tính cách, danh tính, giọng đọc",
      ariaLabel: "Mở mục Nhân vật & Giọng"
    },
    {
      id: "model-api-key",
      icon: "⚙️",
      name: "Model & API Key",
      subtitle: "Google keys, provider, mã hoá",
      ariaLabel: "Mở mục Model & API Key"
    },
    {
      id: "chat-live",
      icon: "📞",
      name: "Chat & Live",
      subtitle: "Cuộc gọi, system prompt, nén",
      ariaLabel: "Mở mục Chat & Live"
    },
    {
      id: "cong-cu",
      icon: "🌐",
      name: "Công cụ",
      subtitle: "Tìm kiếm & đọc link web",
      ariaLabel: "Mở mục Công cụ"
    },
    {
      id: "bo-nho-du-lieu",
      icon: "💾",
      name: "Bộ nhớ & Dữ liệu",
      subtitle: "Lưu trữ, SQLite, xuất file",
      ariaLabel: "Mở mục Bộ nhớ & Dữ liệu"
    },
    {
      id: "he-thong",
      icon: "🔧",
      name: "Hệ thống",
      subtitle: "Hiệu năng, observability, phiên bản",
      ariaLabel: "Mở mục Hệ thống"
    }
  ];
  function i(s) {
    try {
      window.dispatchEvent(new CustomEvent("jarvis:settings-nav", { detail: {
        action: "open",
        category: s
      } }));
    } catch (r) {
    }
  }
  var a = iv();
  Pt(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = nv(), o = y(l), c = de(o, !0), d = u(o, 2), f = y(d), h = de(f, !0), w = u(f, 2), _ = de(w, !0);
    b(d), U(2), b(l), ke(() => {
      je(l, "data-category", p(r).id), je(l, "aria-label", p(r).ariaLabel), ne(c, p(r).icon), ne(h, p(r).name), ne(_, p(r).subtitle);
    }), H("click", l, () => i(p(r).id)), R(s, l);
  }), b(a), R(e, a), hn();
}
_n(["click"]);
var av = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function sv(e) {
  function t() {
    var w;
    const _ = window;
    (w = _.openMcpServersModal) === null || w === void 0 || w.call(_);
  }
  var n = av(), i = u(Ye(n), 2), a = y(i), s = u(y(a), 2), r = y(s), l = u(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = u(o);
  c.value = c.__value = "serper", b(l), b(r), U(8), b(s), b(a);
  var d = u(a, 2), f = u(y(d), 2), h = y(f);
  U(4), b(f), b(d), b(i), H("click", h, t), R(e, n);
}
_n(["click"]);
var rv = /* @__PURE__ */ j('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function lv(e) {
  var t = rv();
  U(2), R(e, t);
}
var ov = /* @__PURE__ */ j('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function cv(e) {
  var t = ov();
  U(2), R(e, t);
}
var uv = /* @__PURE__ */ j('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function dv(e) {
  var t = uv();
  U(2), R(e, t);
}
var vv = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function pv(e) {
  var t = vv(), n = u(Ye(t), 2), i = u(y(n), 4), a = u(y(i), 2), s = u(y(a), 2), r = u(y(s), 4), l = u(y(r)), o = y(l);
  o.value = o.__value = "light";
  var c = u(o);
  c.value = c.__value = "minimal";
  var d = u(c);
  d.value = d.__value = "none", b(l), b(r);
  var f = u(r, 2), h = u(y(f)), w = y(h);
  w.value = w.__value = "gentle";
  var _ = u(w);
  _.value = _.__value = "bright";
  var S = u(_);
  S.value = S.__value = "silent", b(h), b(f);
  var v = u(f, 2), x = u(y(v)), T = y(x);
  T.value = T.__value = "off";
  var C = u(T);
  C.value = C.__value = "light";
  var $ = u(C);
  $.value = $.__value = "strong", b(x), b(v), U(2), b(s);
  var M = u(s, 2), N = u(y(M), 2), q = u(y(N)), G = y(q);
  G.value = G.__value = "full";
  var ee = u(G);
  ee.value = ee.__value = "subtle";
  var me = u(ee);
  me.value = me.__value = "off", b(q), b(N), U(2), b(M), b(a), b(i), b(n), R(e, t);
}
var fv = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
                    display: inline-block;
                    width: 22px;
                    height: 14px;
                    border-radius: 8px;
                    background: var(--primary, #2563eb);
                    vertical-align: middle;
                    margin-right: 6px;
                  "></span> Mặc định</button> <button type="button" class="btn bubble-style-option" data-bubble-style-option="round" aria-pressed="false" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
                    display: inline-block;
                    width: 22px;
                    height: 14px;
                    border-radius: 14px;
                    background: var(--primary, #2563eb);
                    vertical-align: middle;
                    margin-right: 6px;
                  "></span> Bo tròn nhiều</button> <button type="button" class="btn bubble-style-option" data-bubble-style-option="sharp" aria-pressed="false" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
                    display: inline-block;
                    width: 22px;
                    height: 14px;
                    border-radius: 4px;
                    background: var(--primary, #2563eb);
                    vertical-align: middle;
                    margin-right: 6px;
                  "></span> Vuông/gọn</button></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎯 Chế độ tập trung (Focus mode)</legend> <label style="display: flex; align-items: center; gap: 10px; min-height: 44px"><input type="checkbox" id="focus-mode-toggle"/> <span>Ẩn thanh bên, nút header và công cụ soạn tin phụ; chỉ giữ hội thoại, ô nhập và nút gửi. Thoát bằng nút "✕
              Thoát tập trung" hoặc phím Esc.</span></label></fieldset> <fieldset class="settings-group collapsible-section" id="accent-settings"><legend>🎨 Màu nhấn giao diện (Accent Color)</legend> <div class="accent-picker" id="accent-picker" role="group" aria-label="Chọn màu nhấn"><button type="button" class="accent-swatch accent-swatch-default" data-accent-option="default" aria-pressed="true" title="Mặc định theo theme"><span class="accent-dot"></span><span>Mặc định</span></button> <button type="button" class="accent-swatch accent-swatch-cyan" data-accent-option="cyan" aria-pressed="false" title="Cyan"><span class="accent-dot"></span><span>Cyan</span></button> <button type="button" class="accent-swatch accent-swatch-violet" data-accent-option="violet" aria-pressed="false" title="Tím"><span class="accent-dot"></span><span>Tím</span></button> <button type="button" class="accent-swatch accent-swatch-emerald" data-accent-option="emerald" aria-pressed="false" title="Lục bảo"><span class="accent-dot"></span><span>Lục bảo</span></button> <button type="button" class="accent-swatch accent-swatch-rose" data-accent-option="rose" aria-pressed="false" title="Hồng"><span class="accent-dot"></span><span>Hồng</span></button> <button type="button" class="accent-swatch accent-swatch-amber" data-accent-option="amber" aria-pressed="false" title="Hổ phách"><span class="accent-dot"></span><span>Hổ phách</span></button> <button type="button" class="accent-swatch accent-swatch-indigo" data-accent-option="indigo" aria-pressed="false" title="Chàm"><span class="accent-dot"></span><span>Chàm</span></button></div> <div class="accent-custom-row"><label for="accent-custom-color">Màu tùy chỉnh:</label> <input type="color" id="accent-custom-color" value="#2563eb" aria-label="Chọn màu nhấn tùy chỉnh"/> <span class="accent-current">Đang dùng: <strong id="accent-current-label">Mặc định</strong></span></div> <p class="accent-hint">Màu được lưu cục bộ trên thiết bị và áp dụng qua design tokens cho cả Light, Dark, AMOLED và Sepia.</p></fieldset> <fieldset class="settings-group collapsible-section" id="theme-pack-settings"><legend>🎨 Gói giao diện (Theme Studio) — preset theme pack</legend> <div class="theme-pack-grid" role="group" aria-label="Chọn gói giao diện"><button type="button" class="theme-pack-card" data-theme-pack-option="default" aria-pressed="true"><span class="theme-pack-preview" style="background: #f5f8fd"><span class="theme-pack-dots"><span class="theme-pack-dot" style="background: #2563eb"></span> <span class="theme-pack-dot" style="background: #0f172a"></span></span></span> <span class="theme-pack-name">Mặc định</span></button> <button type="button" class="theme-pack-card" data-theme-pack-option="minimal" aria-pressed="false"><span class="theme-pack-preview" style="background: #fafafa"><span class="theme-pack-dots"><span class="theme-pack-dot" style="background: #18181b"></span> <span class="theme-pack-dot" style="background: #71717a"></span></span></span> <span class="theme-pack-name">Minimal</span></button> <button type="button" class="theme-pack-card" data-theme-pack-option="cyberpunk" aria-pressed="false"><span class="theme-pack-preview" style="background: #050816"><span class="theme-pack-dots"><span class="theme-pack-dot" style="background: #00ffff"></span> <span class="theme-pack-dot" style="background: #ff00ff"></span></span></span> <span class="theme-pack-name">Cyberpunk</span></button> <button type="button" class="theme-pack-card" data-theme-pack-option="nature" aria-pressed="false"><span class="theme-pack-preview" style="background: #f0fdf4"><span class="theme-pack-dots"><span class="theme-pack-dot" style="background: #16a34a"></span> <span class="theme-pack-dot" style="background: #84cc16"></span></span></span> <span class="theme-pack-name">Nature</span></button> <button type="button" class="theme-pack-card" data-theme-pack-option="pastel" aria-pressed="false"><span class="theme-pack-preview" style="background: #fdf2f8"><span class="theme-pack-dots"><span class="theme-pack-dot" style="background: #ec4899"></span> <span class="theme-pack-dot" style="background: #a78bfa"></span></span></span> <span class="theme-pack-name">Pastel</span></button> <button type="button" class="theme-pack-card" data-theme-pack-option="amoled" aria-pressed="false"><span class="theme-pack-preview" style="background: #000000"><span class="theme-pack-dots"><span class="theme-pack-dot" style="background: #4f8cff"></span> <span class="theme-pack-dot" style="background: #f8fafc"></span></span></span> <span class="theme-pack-name">AMOLED</span></button> <button type="button" class="theme-pack-card" data-theme-pack-option="sepia" aria-pressed="false"><span class="theme-pack-preview" style="background: #fdf6e3"><span class="theme-pack-dots"><span class="theme-pack-dot" style="background: #b8860b"></span> <span class="theme-pack-dot" style="background: #3d2b1f"></span></span></span> <span class="theme-pack-name">Sepia</span></button> <button type="button" class="theme-pack-card" data-theme-pack-option="dynamic" aria-pressed="false"><span class="theme-pack-preview" id="dynamic-preview-bg" style="background: #f5f8fd"><span class="theme-pack-dots"><span class="theme-pack-dot" data-dynamic-swatch="" style="background: #2563eb"></span> <span class="theme-pack-dot" data-dynamic-swatch="" style="background: #06b6d4"></span> <span class="theme-pack-dot" data-dynamic-swatch="" style="background: #0f172a"></span></span></span> <span class="theme-pack-name">Theo ảnh nền</span></button></div> <p class="theme-pack-hint">Chạm để áp dụng ngay (xem trước trực tiếp). Lưu cục bộ và đồng bộ qua Gist/backup. <strong id="theme-pack-current-label">Mặc định</strong></p></fieldset> <fieldset class="settings-group collapsible-section" id="wallpaper-settings"><legend>🖼️ Ảnh nền cá nhân (Wallpaper) — Dynamic Color</legend> <div class="wallpaper-panel"><div class="wallpaper-preview-row"><div class="wallpaper-preview" id="wallpaper-preview" aria-label="Xem trước ảnh nền"><span>Chưa có ảnh</span></div> <div class="wallpaper-controls"><div class="wallpaper-row"><label class="wallpaper-file-label" for="wallpaper-file-input">📁 Chọn ảnh nền <input type="file" id="wallpaper-file-input" class="wallpaper-file-input" accept="image/*" aria-label="Chọn ảnh nền cá nhân"/></label> <button type="button" class="wallpaper-btn wallpaper-btn-danger" id="wallpaper-remove-btn">Xoá ảnh nền</button></div> <label class="wallpaper-option"><input type="checkbox" id="wallpaper-enabled" checked=""/> Hiển thị ảnh nền sau chat</label> <div class="wallpaper-slider-row"><label for="wallpaper-blur-slider">Độ mờ nền</label> <input type="range" id="wallpaper-blur-slider" min="0" max="24" step="1" value="8"/> <span class="wallpaper-slider-value" id="wallpaper-blur-value">8px</span></div> <div class="wallpaper-slider-row"><label for="wallpaper-dim-slider">Độ tối</label> <input type="range" id="wallpaper-dim-slider" min="0" max="80" step="1" value="35"/> <span class="wallpaper-slider-value" id="wallpaper-dim-value">35%</span></div></div></div> <div class="wallpaper-status" id="wallpaper-status" role="status" aria-live="polite">Ảnh chỉ lưu trên thiết bị này (IndexedDB), không tải lên máy chủ.</div> <p class="wallpaper-hint">Ảnh được nén cục bộ (tối đa ~1600px, &lt;600KB). <strong>Ảnh gốc không đồng bộ Gist/backup</strong>; chỉ
              bảng màu Dynamic Color và thiết lập độ mờ/độ tối được đồng bộ. Trên mobile ≤768px chỉ phủ lớp tối, không
              blur thật để tiết kiệm GPU. Chọn "Theo ảnh nền" ở Theme Studio để áp dụng màu từ ảnh.</p></div></fieldset></div>`, 1);
function hv(e) {
  var t = fv(), n = u(Ye(t), 2), i = y(n), a = u(y(i), 4), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = u(r);
  l.value = l.__value = "compact", b(s), U(2), b(a), U(2), b(i), U(8), b(n), R(e, t);
}
var gv = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔑 10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">💾 Lưu Cấu Hình</button> <button id="btn-check-keys" class="btn">🔍 Kiểm tra Keys</button> <button id="btn-check-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">⚙️ Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
                đồng bộ qua Gist/backup. Google và Experiential Labs là built-in, không được xoá.</div></div> <span id="dp-toggle-icon" class="dp-toggle-icon u-75e42141">▼</span></div> <div id="dp-collapsible-content" class="dp-collapsible-content u-9d4c7be6"><div id="dp-status-msg" class="dp-status" role="status" aria-live="polite"></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">🔧 Thêm / Sửa Provider</span></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-id">ID provider <span class="dp-hint">(ví dụ: openrouter)</span></label> <input type="text" id="dp-provider-id" class="modern-input" placeholder="openrouter"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-label">Nhãn hiển thị</label> <input type="text" id="dp-provider-label" class="modern-input" placeholder="OpenRouter"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-baseurl">Base URL</label> <input type="text" id="dp-provider-baseurl" class="modern-input" placeholder="https://openrouter.ai/api/v1"/></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label" for="dp-provider-keycount">Số API Key (1-20)</label> <input type="number" id="dp-provider-keycount" class="modern-input" value="5" min="1" max="20"/></div> <div class="dp-form-half"><label class="dp-label" for="dp-provider-keyprefix">Key prefix</label> <input type="text" id="dp-provider-keyprefix" class="modern-input" placeholder="jarvis_provider_openrouter_api"/></div></div> <div class="dp-form-group"><span class="dp-label" id="dp-provider-keys-label">Danh sách Key</span> <div id="dp-provider-keys" class="dp-key-inputs" role="group" aria-labelledby="dp-provider-keys-label"></div> <div id="dp-provider-msg" class="dp-msg"></div></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-provider" class="btn dp-btn-primary">Lưu provider</button> <button id="dp-clear-provider" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">🤖 Thêm / Sửa Model</span></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-id">ID model</label> <input type="text" id="dp-model-id" class="modern-input" placeholder="nvidia/nemotron-3.5-lightning"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-label">Nhãn model</label> <input type="text" id="dp-model-label" class="modern-input" placeholder="Nemotron Lightning"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-provider">Provider</label> <select id="dp-model-provider" class="modern-select"></select></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label" for="dp-model-maxin">Max input (context)</label> <input type="number" id="dp-model-maxin" class="modern-input" placeholder="ví dụ: 128000"/></div> <div class="dp-form-half"><label class="dp-label" for="dp-model-maxout">Max output</label> <input type="number" id="dp-model-maxout" class="modern-input" placeholder="ví dụ: 8192"/></div></div> <div id="dp-model-msg" class="dp-msg"></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-model" class="btn dp-btn-primary">Lưu model</button> <button id="dp-clear-model" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">📋 Danh sách provider</span></div> <div class="dp-list-scroll" id="dp-provider-list-wrapper"><div id="dp-provider-list" class="dp-list"></div></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">📋 Danh sách model</span></div> <div class="dp-list-scroll" id="dp-model-list-wrapper"><div id="dp-model-list" class="dp-list"></div></div> <div class="dp-list-footer"><button id="dp-rebuild-select" class="btn dp-btn-outline">🔄 Cập nhật dropdown model trong chat</button></div></div> <div class="dp-block dp-shared-keys-block"><div class="dp-block-header"><span class="dp-block-title">🔑 API Keys — OpenRouter · Experiential Labs · NVIDIA · Cohere</span></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🛰️ OpenRouter API Key (xoay tua):</span> <select id="openrouter-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="openrouter-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-openrouter-keys" class="btn">🔍 Kiểm tra OpenRouter</button> <button id="btn-check-openrouter-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="openrouter-key-status-msg" class="u-6ca1df54"></span></div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">⚡ Experiential Labs Key (xoay tua):</span> <select id="explabs-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="explabs-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-explabs-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="explabs-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Dùng chung cho gpt-6-luna, gpt-6.2-astra:free, deepseek-v4.1-flash, qwen4-max:free và clef. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🟢 NVIDIA API Key (xoay tua):</span> <select id="nvidia-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="nvidia-keys-container"></div> <div class="u-3fe10881"><span class="field-label">🔀 NVIDIA Proxy URL (bắt buộc khi chạy trên trình duyệt):</span> <input type="text" id="nvidia-proxy-url" class="modern-input" placeholder="Để trống = dùng proxy mặc định" title="Để trống sẽ dùng proxy mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1; nhập URL khác để ghi đè"/></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-nvidia-duplicates" class="btn">👯 Kiểm tra Trùng</button> <button id="btn-test-nvidia" class="btn">🔌 Kiểm tra kết nối</button> <span id="nvidia-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Base URL: https://integrate.api.nvidia.com/v1 — dùng cho nvidia/nemotron-3.5-lightning-30b-a3b,
                  nvidia/nemotron-3.5-bolt-e4b, nvidia/nemotron-3.5-super-vl-120b-a12b,
                  nvidia/nemotron-3-ultra-550b-a55b và nvidia/nemotron-3-nano-omni-30b-a3b-reasoning. NVIDIA không trả
                  header CORS cho trình duyệt nên app đi qua proxy chuyển tiếp; để trống ô Proxy URL sẽ tự dùng proxy
                  mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1, nhập URL khác để ghi đè. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🤝 Cohere API Key (xoay tua):</span> <select id="cohere-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="cohere-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-cohere-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="cohere-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Base URL: https://api.cohere.ai/compatibility/v1 — dùng cho command-a-plus-05-2026 và
                  command-a-reasoning-08-2025. Model Cohere native API. Mỗi request tự chuyển sang key kế tiếp và ghi bộ
                  đếm riêng cho từng ô.</div></div></div></div></div> <fieldset class="settings-group collapsible-section"><legend>🔐 Mã hoá Key At-Rest (tuỳ chọn)</legend> <div style="display: flex" class="u-7ecd4568"><input type="password" id="keystore-passphrase-input" placeholder="Passphrase (để trống = không mã hoá)" class="modern-input u-9d7f4ef7"/> <button id="btn-set-passphrase" class="btn primary">🔐 Đặt Passphrase</button> <button id="btn-migrate-encrypted" class="btn">🔄 Migrate Plain→Encrypted</button> <button id="btn-clear-passphrase" class="btn danger">🗑️ Tắt Mã Hoá</button> <span id="keystore-status-msg" class="u-6ca1df54"></span></div> <p class="u-85baa836">Khi đặt passphrase, key sẽ được mã hoá AES-GCM (JVKS_) trong localStorage. Cần cùng passphrase trên mọi
            thiết bị để giải mã. Mất passphrase = mất key.</p></fieldset></div>`, 1);
function bv(e) {
  var t = gv(), n = u(Ye(t), 2), i = u(y(n), 2), a = u(y(i), 2), s = u(y(a), 10), r = u(y(s), 2), l = y(r), o = u(y(l), 2), c = y(o);
  c.value = c.__value = "auto", b(o), b(l), U(4), b(r);
  var d = u(r, 2), f = y(d), h = u(y(f), 2), w = y(h);
  w.value = w.__value = "auto", b(h), b(f), U(6), b(d);
  var _ = u(d, 2), S = y(_), v = u(y(S), 2), x = y(v);
  x.value = x.__value = "auto", b(v), b(S), U(8), b(_);
  var T = u(_, 2), C = y(T), $ = u(y(C), 2), M = y($);
  M.value = M.__value = "auto", b($), b(C), U(6), b(T), b(s), b(a), b(i), U(2), b(n), R(e, t);
}
var mv = /* @__PURE__ */ j('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function _v(e) {
  var t = mv(), n = u(Ye(t), 2), i = u(y(n), 2), a = y(i);
  oo(a, {}), b(i), U(2), b(n), R(e, t);
}
var yv = /* @__PURE__ */ j('<button type="button"> </button>'), wv = /* @__PURE__ */ j('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function kv(e, t) {
  fn(t, !0);
  const n = [
    {
      id: "memory",
      label: "🧠 Trí nhớ Cá nhân (Second Brain)"
    },
    {
      id: "docs",
      label: "📚 Tài liệu & PDF RAG Studio"
    },
    {
      id: "test",
      label: "🔍 Thử nghiệm Truy vấn (RAG Tester)"
    },
    {
      id: "tiers",
      label: "🕸️ Trí nhớ & Đồ thị"
    }
  ];
  let i = /* @__PURE__ */ Z("memory");
  function a(o) {
    var c, d;
    O(i, o, !0), (c = window.JarvisRAGKnowledgeModal) === null || c === void 0 || (d = c.switchRagTab) === null || d === void 0 || d.call(c, o);
  }
  function s(o) {
    var c;
    const d = (c = o.detail) === null || c === void 0 ? void 0 : c.tab;
    d && n.some((f) => f.id === d) && O(i, d, !0);
  }
  Je(() => (window.addEventListener("jarvis-rag-tab-changed", s), () => window.removeEventListener("jarvis-rag-tab-changed", s)));
  var r = wv(), l = u(Ye(r), 2);
  Pt(l, 21, () => n, Ql, (o, c) => {
    var d = yv();
    let f;
    var h = de(d, !0);
    ke(() => {
      f = bt(d, 1, "rag-tab-btn", null, f, { active: p(i) === p(c).id }), je(d, "data-tab", p(c).id), je(d, "id", `rag-tab-${p(c).id}`), ne(h, p(c).label);
    }), H("click", d, () => a(p(c).id)), R(o, d);
  }), b(l), U(2), R(e, r), hn();
}
_n(["click"]);
var xv = /* @__PURE__ */ j(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function Sv(e) {
  var t = xv(), n = u(Ye(t), 4), i = y(n), a = y(i), s = u(y(a), 4), r = u(y(s), 2), l = y(r);
  l.value = l.__value = "gemini-3.8-flash-lite-tts";
  var o = u(l);
  o.value = o.__value = "gemini-3.8-flash-tts", b(r), b(s);
  var c = u(s, 2), d = u(y(c), 2), f = y(d);
  f.value = f.__value = "auto";
  var h = u(f);
  h.value = h.__value = "1";
  var w = u(h);
  w.value = w.__value = "2";
  var _ = u(w);
  _.value = _.__value = "3";
  var S = u(_);
  S.value = S.__value = "4";
  var v = u(S);
  v.value = v.__value = "5";
  var x = u(v);
  x.value = x.__value = "6";
  var T = u(x);
  T.value = T.__value = "7";
  var C = u(T);
  C.value = C.__value = "8";
  var $ = u(C);
  $.value = $.__value = "9";
  var M = u($);
  M.value = M.__value = "10", b(d), U(2), b(c), b(a);
  var N = u(a, 2), q = u(y(N), 2), G = u(y(q), 2), ee = y(G);
  ee.value = ee.__value = "vi";
  var me = u(ee);
  me.value = me.__value = "en-US";
  var _e = u(me);
  _e.value = _e.__value = "en-GB";
  var xe = u(_e);
  xe.value = xe.__value = "en-AU";
  var Y = u(xe);
  Y.value = Y.__value = "ja-JP";
  var ce = u(Y);
  ce.value = ce.__value = "ko-KR";
  var Ee = u(ce);
  Ee.value = Ee.__value = "fr-FR";
  var Te = u(Ee);
  Te.value = Te.__value = "de-DE";
  var at = u(Te);
  at.value = at.__value = "zh-CN", b(G), b(q);
  var vt = u(q, 2), $e = u(y(vt), 2), he = y($e);
  he.value = he.__value = "Nam chuẩn Sài Gòn";
  var Ze = u(he);
  Ze.value = Ze.__value = "Bắc chuẩn Hà Nội";
  var ot = u(Ze);
  ot.value = ot.__value = "Trung Huế - Đà Nẵng";
  var yt = u(ot);
  yt.value = yt.__value = "Phát thanh toàn quốc", b($e), b(vt);
  var ct = u(vt, 2), zt = u(y(ct), 2), pt = y(zt);
  pt.value = pt.__value = "Charon", b(zt), b(ct);
  var ft = u(ct, 2), ht = y(ft), wt = u(y(ht), 2), Lt = y(wt);
  Lt.value = Lt.__value = "Charon";
  var kt = u(Lt);
  kt.value = kt.__value = "Puck";
  var Nt = u(kt);
  Nt.value = Nt.__value = "Fenrir";
  var xt = u(Nt);
  xt.value = xt.__value = "Enceladus";
  var St = u(xt);
  St.value = St.__value = "Aoede";
  var B = u(St);
  B.value = B.__value = "Kore";
  var J = u(B);
  J.value = J.__value = "Leda", b(wt), b(ht);
  var z = u(ht, 2), ge = u(y(z), 2), Ae = y(ge);
  Ae.value = Ae.__value = "Aoede";
  var Ce = u(Ae);
  Ce.value = Ce.__value = "Kore";
  var Le = u(Ce);
  Le.value = Le.__value = "Leda";
  var Be = u(Le);
  Be.value = Be.__value = "Zephyr";
  var Ge = u(Be);
  Ge.value = Ge.__value = "Charon";
  var qe = u(Ge);
  qe.value = qe.__value = "Puck", b(ge), b(z), b(ft);
  var st = u(ft, 2), A = u(y(st), 2), L = y(A);
  L.value = L.__value = "Tự nhiên, gần gũi";
  var m = u(L);
  m.value = m.__value = "Truyền hình, thời sự chuyên nghiệp";
  var k = u(m);
  k.value = k.__value = "Kể chuyện, audiobook truyền cảm";
  var E = u(k);
  E.value = E.__value = "Podcast chill, tâm sự đêm muộn";
  var I = u(E);
  I.value = I.__value = "Hào hứng, quảng cáo cuốn hút";
  var V = u(I);
  V.value = V.__value = "Thì thầm thư giãn, ASMR";
  var Q = u(V);
  Q.value = Q.__value = "Nghiêm túc, trang trọng, học thuật", b(A), b(st);
  var te = u(st, 2), Oe = u(y(te), 2), Pe = y(Oe);
  Pe.value = Pe.__value = "chậm rãi, khoan thai";
  var He = u(Pe);
  He.value = He.__value = "vừa phải, tự nhiên";
  var et = u(He);
  et.value = et.__value = "nhanh nhẹn, linh hoạt";
  var se = u(et);
  se.value = se.__value = "nhanh, dứt khoát";
  var ye = u(se);
  ye.value = ye.__value = "rất nhanh, tổng kết ngắn", b(Oe), b(te), b(N), b(i);
  var tt = u(i, 2), F = u(y(tt), 2), we = u(y(F), 4), Me = u(y(we), 2), Bt = y(Me);
  Bt.value = Bt.__value = "0.75";
  var Tt = u(Bt);
  Tt.value = Tt.__value = "1";
  var En = u(Tt);
  En.value = En.__value = "1.25";
  var sn = u(En);
  sn.value = sn.__value = "1.5";
  var zn = u(sn);
  zn.value = zn.__value = "2", b(Me), b(we), U(2), b(F), b(tt), U(2), b(n), R(e, t);
}
var Tv = /* @__PURE__ */ j('<div class="max-form-box"><div class="max-form-header"><h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3> <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button></div> <div class="max-form-body"><div class="max-field"><label for="max-input-name">Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label> <input type="text" id="max-input-name" class="modern-input" placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."/> <div class="max-quick-chips" id="max-name-chips"><span class="max-chip" data-name="Panadol Extra">Panadol</span> <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span> <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span> <span class="max-chip" data-name="Canxi D3">Canxi</span> <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span> <span class="max-chip" data-name="Glucosamine">Khớp</span> <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-type-label">Dạng thuốc</span> <div class="max-type-grid" id="max-type-selector" role="group" aria-labelledby="max-type-label"><div class="max-type-opt active" data-type="pill" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nén</span></div> <div class="max-type-opt" data-type="capsule" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nang</span></div> <div class="max-type-opt" data-type="liquid" data-icon="🧴"><span class="type-icon">🧴</span> <span class="type-name">Siro / Nước</span></div> <div class="max-type-opt" data-type="injection" data-icon="💉"><span class="type-icon">💉</span> <span class="type-name">Tiêm</span></div> <div class="max-type-opt" data-type="drop" data-icon="💧"><span class="type-icon">💧</span> <span class="type-name">Nhỏ mắt</span></div> <div class="max-type-opt" data-type="powder" data-icon="🧂"><span class="type-icon">🧂</span> <span class="type-name">Gói bột</span></div></div></div> <div class="max-field"><label for="max-input-dosage">Liều lượng mỗi lần</label> <input type="text" id="max-input-dosage" class="modern-input" placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..." value="1 viên"/> <div class="max-quick-chips" id="max-dosage-chips"><span class="max-chip" data-dose="1 viên">1 viên</span> <span class="max-chip" data-dose="2 viên">2 viên</span> <span class="max-chip" data-dose="1/2 viên">1/2 viên</span> <span class="max-chip" data-dose="5ml">5ml</span> <span class="max-chip" data-dose="10ml">10ml</span> <span class="max-chip" data-dose="1 gói">1 gói</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-time-label">Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</span> <div class="max-time-quick-grid" role="group" aria-labelledby="max-time-label"><button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button> <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button> <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button> <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button></div> <div class="max-selected-times-wrap"><span class="u-99d030e8">Các giờ đã chọn:</span> <div id="max-selected-times-list" class="max-selected-times-list"></div></div> <div style="display: flex" class="u-8c7572aa"><input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b"/> <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button></div></div> <div class="max-field"><label for="max-select-meal">Thời điểm uống</label> <select id="max-select-meal" class="modern-select"><option selected="">🍽️ Sau bữa ăn (30 phút)</option><option>⏰ Trước bữa ăn (30 phút)</option><option>🥗 Trong bữa ăn</option><option>⚡ Khi bụng đói</option><option>🌙 Trước khi đi ngủ</option><option>✨ Bất kỳ lúc nào</option></select></div> <div class="max-field"><label for="max-input-notes">Ghi chú thêm</label> <input type="text" id="max-input-notes" class="modern-input" placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."/></div></div> <div class="max-form-footer"><button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button> <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button></div></div>'), Mv = /* @__PURE__ */ j('<div class="max-med-container"><div class="max-med-header"><div class="max-med-brand"><div class="max-mascot-avatar">🐶</div> <div><div class="max-med-title">Max Care • Nhắc Uống Thuốc</div> <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div></div></div> <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button></div> <div class="max-progress-card"><div class="max-progress-info"><span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span> <span class="max-progress-percent" id="max-progress-percent">0%</span></div> <div class="max-progress-bar-bg"><div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div></div></div> <div class="max-nav-tabs"><button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button> <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button> <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button></div> <div id="max-tab-view-today" class="max-tab-content active"><div id="max-today-list" class="max-timeline-wrap"></div></div> <div id="max-tab-view-cabinet" class="max-tab-content"><div class="max-cabinet-actions"><button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button> <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">🔔 Thử chuông Max (3s)</button></div> <div id="max-cabinet-list" class="max-cabinet-grid"></div></div> <div id="max-tab-view-history" class="max-tab-content"><div class="max-history-header"><div class="max-history-stat-box"><div class="max-stat-val" id="max-history-total-taken">0</div> <div class="max-stat-lbl">Lần đã uống</div></div> <div class="max-history-stat-box"><div class="max-stat-val" id="max-history-streak">0 ngày</div> <div class="max-stat-lbl">Chuỗi duy trì</div></div> <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button></div> <div id="max-history-list" class="max-history-timeline"></div></div></div>');
function Or(e, t) {
  let n = Gu(t, "part", 3, "main");
  var i = ma(), a = Ye(i), s = (l) => {
    var o = Tv(), c = u(y(o), 2), d = u(y(c), 8), f = u(y(d), 2), h = y(f);
    h.value = h.__value = "Sau bữa ăn (30 phút) 🍽️";
    var w = u(h);
    w.value = w.__value = "Trước bữa ăn (30 phút) ⏰";
    var _ = u(w);
    _.value = _.__value = "Trong bữa ăn 🥗";
    var S = u(_);
    S.value = S.__value = "Khi bụng đói ⚡";
    var v = u(S);
    v.value = v.__value = "Trước khi đi ngủ 🌙";
    var x = u(v);
    x.value = x.__value = "Bất kỳ lúc nào ✨", b(f), b(d), U(2), b(c), U(2), b(o), R(l, o);
  }, r = (l) => {
    var o = Mv();
    R(l, o);
  };
  We(a, (l) => {
    n() === "form" ? l(s) : l(r, -1);
  }), R(e, i);
}
var Ev = /* @__PURE__ */ j(`<div class="modal-header"><h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="modal-scroll-body"><div class="u-9e75a73f">Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.</div> <div class="settings-group"><legend>🔑 Thông tin xác thực GitHub</legend> <label class="field-label" for="gist-pat-input">GitHub Personal Access Token (PAT):</label> <div style="display: flex" class="u-1c1a2431"><input type="password" id="gist-pat-input" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" class="modern-input u-40160d1b"/> <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button></div> <small style="display: block" class="u-a88c0e40">Token chỉ cần cấp quyền duy nhất: <code>gist</code>. <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync" target="_blank" rel="noopener" class="u-b6f5a40c">Bấm vào đây để tạo nhanh trên GitHub ↗</a></small> <label class="field-label u-77b5a338" for="gist-id-input">Gist ID (Để trống nếu lần đầu đẩy lên):</label> <div style="display: flex" class="u-1c1a2431"><input type="text" id="gist-id-input" placeholder="Tự sinh sau lần sao lưu đầu tiên..." class="modern-input u-40160d1b"/> <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button></div></div> <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a"><div><div class="u-ca49777d">Trạng thái đồng bộ:</div> <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong></div> <span id="gist-last-time" class="u-ca49777d">--:--</span></div> <div style="display: flex" class="u-a52d6ddc"><div><label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0">⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label> <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span></div> <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882"/></div> <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)</button> <div style="display: grid" class="u-12fb0b60"><button id="btn-gist-push" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại">☁️ Ghi đè Cloud (Backup)</button> <button id="btn-gist-pull" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud">📥 Ghi đè Máy (Restore)</button></div> <details class="u-7cc1852c"><summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary> <ol class="u-bd0163d7"><li><strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm <strong>Generate token</strong> rồi dán vào ô PAT.</li> <li><strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br/>• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br/>• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.</li> <li><strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!</li></ol></details></div>`, 1);
function $v(e) {
  var t = Ev();
  U(2), R(e, t);
}
var Cv = /* @__PURE__ */ j('<div id="translate-guest-half" class="translate-half translate-guest-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🗣️</span> <select id="translate-guest-lang-select" class="translate-lang-select"><option selected="">🇺🇸 English (US)</option></select></div> <button id="btn-toggle-flip-guest" class="translate-tool-btn" title="Xoay ngược / Thuận chiều hiển thị" aria-label="Xoay ngược hoặc thuận chiều hiển thị">🔄</button></div> <div class="translate-display"><div id="translate-guest-main-text" class="translate-text-main">Tap the button and start speaking...</div> <div id="translate-guest-trans-text" class="translate-text-sub"></div> <div id="translate-guest-status" class="translate-status-pill">🟢 Ready for conversation</div></div> <div class="translate-mic-zone"><button id="btn-translate-guest-mic" class="translate-mic-btn" title="Guest: Tap to Speak / Dành cho Khách" aria-label="Micro dành cho khách">🎙️</button> <div id="translate-guest-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div> <div class="translate-divider"><div style="display: flex" class="u-09fe1948"><select id="translate-model-select" class="translate-model-select" title="Chọn mô hình dịch"><option selected="">🚀 Gemini 4 Live (Khuyên dùng - Mới nhất)</option><option>⚡ Gemini 3.8 Live (Cực mượt)</option><option>🎧 Gemini Live 1</option><option>🧪 Gemini 3.5 Live (Bản thử nghiệm)</option></select> <span id="translate-active-model-tag" class="translate-model-tag">⚡ Chuẩn bị...</span></div> <button id="btn-close-live-translate" class="translate-close-btn">✕ Đóng</button></div> <div id="translate-user-half" class="translate-half translate-user-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🇻🇳</span> <span class="u-f13ee910">Tiếng Việt</span></div></div> <div class="translate-display"><div id="translate-user-main-text" class="translate-text-main">Bấm nút micro để nói tiếng Việt...</div> <div id="translate-user-trans-text" class="translate-text-sub"></div> <div id="translate-user-status" class="translate-status-pill">🟢 Đang chờ bạn nói</div></div> <div class="translate-mic-zone"><button id="btn-translate-user-mic" class="translate-mic-btn" title="Bấm để nói tiếng Việt" aria-label="Micro nói tiếng Việt">🎙️</button> <div id="translate-user-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div>', 1);
function Av(e) {
  var t = Cv(), n = Ye(t), i = y(n), a = y(i), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "en", b(s), b(a), U(2), b(i), U(4), b(n);
  var l = u(n, 2), o = y(l), c = y(o), d = y(c);
  d.value = d.__value = "models/gemini-4-live";
  var f = u(d);
  f.value = f.__value = "models/gemini-3.8-live";
  var h = u(f);
  h.value = h.__value = "models/gemini-live-1";
  var w = u(h);
  w.value = w.__value = "models/gemini-3.5-live-translate-preview", b(c), U(2), b(o), U(2), b(l), U(2), R(e, t);
}
var Pv = /* @__PURE__ */ j('<div class="modal-header u-93ff08a3" style="display: flex"><div style="display: flex" class="u-39e4ebae"><span class="u-39ad7956">🌅</span> <div><h3 class="u-1e69f978">Bản Tin Ngày Mới · Jarvis AI</h3> <div id="briefing-date-label" class="u-42442642">Đang tải...</div></div></div> <button id="btn-close-briefing" class="close-btn icon-btn u-22dae221" title="Đóng" aria-label="Đóng">×</button></div> <div class="modal-scroll-body u-40d2ff18" style="display: flex"><div style="display: flex" class="u-81bdf818"><div style="display: flex" class="u-ca43976a"><button id="btn-speak-briefing" class="btn primary u-af9e794a"><span>🔊 Nghe bản tin (Jarvis TTS)</span></button> <button id="btn-refresh-briefing" class="btn u-5a768e8e" title="Cập nhật lại tin tức mới nhất hôm nay"><span>🔄 Làm mới</span></button></div> <div style="display: flex" class="u-1c1a2431"><button id="btn-copy-briefing" class="btn u-696eacb0" title="Sao chép toàn bộ bản tin"><span>📋 Copy</span></button> <button id="btn-discuss-briefing" class="btn u-b723f370" title="Đưa vào ô chat để trao đổi sâu hơn"><span>💬 Thảo luận tiếp</span></button></div></div> <div style="display: flex" class="u-2497737e"><div style="display: flex" class="u-5ef8c3f3"><span>📍</span> <span class="u-e8cecc4d">Vị trí dự báo:</span> <strong id="briefing-location-label" class="u-ed5e0dc2">Đang xác định...</strong></div> <div style="display: flex" class="u-5ef8c3f3"><button type="button" id="btn-change-location" class="btn u-c165d0e2" title="Nhập thành phố của bạn">✏️ Đổi thành phố</button> <button type="button" id="btn-gps-location" class="btn u-f97d794d" title="Tự động lấy toạ độ GPS chính xác">🎯 Định vị GPS</button></div></div> <div id="briefing-loading-state" style="display: none" class="u-3005680c"><div class="pulse-dot u-86cbeaf9"></div> <div class="u-b5122d09">Jarvis đang tổng hợp dữ liệu ngày mới...</div> <div id="briefing-loading-status" class="u-9dde02f0">Đang đối chiếu thời tiết &amp; tin tức công nghệ...</div></div> <div id="briefing-content-body" class="briefing-content markdown-body u-a775ff8d"></div></div>', 1);
function Iv(e) {
  var t = Pv();
  U(2), R(e, t);
}
var co = class {
  constructor() {
    this.tools = /* @__PURE__ */ new Map();
  }
  register(e) {
    if (!e || typeof e.name != "string" || !e.name) throw new Error("Tool thiếu name");
    if (typeof e.handler != "function") throw new Error(`Tool ${e.name} thiếu handler`);
    return this.tools.set(e.name, {
      name: e.name,
      description: e.description || "",
      parameters: e.parameters || {
        type: "object",
        properties: {}
      },
      handler: e.handler
    }), this;
  }
  unregister(e) {
    return this.tools.delete(e);
  }
  has(e) {
    return this.tools.has(e);
  }
  get(e) {
    return this.tools.get(e) || null;
  }
  list() {
    return [...this.tools.values()].map((e) => ({
      name: e.name,
      description: e.description,
      parameters: e.parameters
    }));
  }
  async execute(e, t = {}, { timeoutMs: n = 15e3 } = {}) {
    var i;
    const a = this.tools.get(e);
    if (!a) return {
      ok: !1,
      error: `Tool không tồn tại: ${e}`
    };
    const s = Array.isArray((i = a.parameters) === null || i === void 0 ? void 0 : i.required) ? a.parameters.required : [];
    for (const c of s) if (t == null || t[c] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${c}'`
    };
    const r = Promise.resolve().then(() => a.handler(t)).then((c) => ({
      ok: !0,
      result: c
    })).catch((c) => ({
      ok: !1,
      error: String((c == null ? void 0 : c.message) || c)
    }));
    if (!n) return r;
    let l;
    const o = new Promise((c) => {
      l = setTimeout(() => c({
        ok: !1,
        error: `Tool ${e}: timeout ${n}ms`
      }), n);
    });
    try {
      return await Promise.race([r, o]);
    } finally {
      clearTimeout(l);
    }
  }
};
function Lv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function uo(e) {
  const t = Lv(String(e));
  let n = 0;
  const i = () => t[n], a = () => t[n++];
  function s() {
    const f = i();
    if (f === "(") {
      a();
      const w = c();
      if (a() !== ")") throw new Error("Thiếu đóng ngoặc");
      return w;
    }
    if (f === void 0 || !/^[0-9.]+$/.test(f)) throw new Error(`Token lạ: ${f}`);
    a();
    const h = Number(f);
    if (!Number.isFinite(h)) throw new Error("Số không hợp lệ");
    return h;
  }
  function r() {
    return i() === "-" ? (a(), -r()) : i() === "+" ? (a(), r()) : l();
  }
  function l() {
    const f = s();
    return i() === "^" ? (a(), Math.pow(f, r())) : f;
  }
  function o() {
    let f = r();
    for (; i() === "*" || i() === "/" || i() === "%"; ) {
      const h = a(), w = r();
      h === "*" ? f *= w : h === "/" ? f /= w : f %= w;
    }
    return f;
  }
  function c() {
    let f = o();
    for (; i() === "+" || i() === "-"; ) {
      const h = a(), w = o();
      f = h === "+" ? f + w : f - w;
    }
    return f;
  }
  const d = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return d;
}
function vo(e = {}) {
  const t = new co();
  return t.register({
    name: "get_current_time",
    description: "Lấy thời gian hiện tại (ISO + giờ Việt Nam).",
    parameters: {
      type: "object",
      properties: {},
      required: []
    },
    handler: () => {
      const n = /* @__PURE__ */ new Date();
      return {
        iso: n.toISOString(),
        vn: n.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
        epochMs: n.getTime()
      };
    }
  }), t.register({
    name: "calculate",
    description: 'Tính toán an toàn: + - * / % ^ và ngoặc. Ví dụ: "(12*8+5)/2". Không chạy code JS.',
    parameters: {
      type: "object",
      properties: { expression: {
        type: "string",
        description: "Biểu thức số học"
      } },
      required: ["expression"]
    },
    handler: ({ expression: n }) => ({
      expression: n,
      value: uo(n)
    })
  }), t.register({
    name: "search_knowledge",
    description: "Tìm trong kho tri thức cá nhân (RAG) theo ngữ nghĩa + từ khóa.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string" },
        topK: { type: "number" }
      },
      required: ["query"]
    },
    handler: async ({ query: n, topK: i = 4 }) => typeof e.ragSearch != "function" ? { error: "RAG search chưa sẵn sàng (module rag chưa nạp)" } : (await e.ragSearch(n, { topK: i }) || []).map((a) => {
      var s, r, l, o;
      return {
        text: ((s = a.item) === null || s === void 0 ? void 0 : s.text) || "",
        title: ((r = a.item) === null || r === void 0 ? void 0 : r.title) || ((l = a.item) === null || l === void 0 ? void 0 : l.docName) || "",
        similarity: (o = a.similarity) !== null && o !== void 0 ? o : a.finalScore
      };
    })
  }), t.register({
    name: "mcp_list_tools",
    description: "Liệt kê tool của các MCP server đã cấu hình.",
    parameters: {
      type: "object",
      properties: {},
      required: []
    },
    handler: async () => {
      var n;
      return typeof ((n = e.mcp) === null || n === void 0 ? void 0 : n.list) != "function" ? { error: "Chưa cấu hình MCP server" } : e.mcp.list();
    }
  }), t.register({
    name: "mcp_call_tool",
    description: "Gọi một tool trên MCP server.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string" },
        arguments: { type: "object" }
      },
      required: ["name"]
    },
    handler: async ({ name: n, arguments: i = {} }) => {
      var a;
      return typeof ((a = e.mcp) === null || a === void 0 ? void 0 : a.call) != "function" ? { error: "Chưa cấu hình MCP server" } : e.mcp.call(n, i);
    }
  }), t;
}
typeof window != "undefined" && (window.JarvisToolRegistry = {
  ToolRegistry: co,
  createDefaultRegistry: vo,
  safeCalc: uo
});
function Xs(e = []) {
  const t = e.map((n) => `- ${n.name}: ${n.description || "(không mô tả)"} Tham số: ${JSON.stringify(n.parameters || {})}`);
  return [
    "Bạn là Jarvis agent chỉ được trả lời ĐÚNG một JSON mỗi lượt, không thêm chữ nào khác.",
    "Có 2 dạng JSON:",
    '1) Điều phối công cụ: {"action":"tool","name":"<tên tool>","arguments":{...}}',
    '2) Kết luận: {"action":"final","answer":"<câu trả lời cuối cùng>"}',
    "",
    "Công cụ hiện có:",
    ...t.length ? t : ["(chưa đăng ký tool nào)"],
    "",
    "Sau khi nhận kết quả công cụ, hãy đánh giá: đủ thì final, thiếu thì gọi tiếp tool."
  ].join(`
`);
}
function po(e) {
  var t;
  if (!e) return null;
  let n = String(e).trim();
  const i = n.match(/```(?:json)?\s*([\s\S]*?)```/i);
  i && (n = i[1].trim());
  const a = (o) => {
    try {
      return JSON.parse(o);
    } catch (c) {
      return null;
    }
  };
  let s = a(n);
  if (!s) {
    const o = n.indexOf("{"), c = n.lastIndexOf("}");
    o >= 0 && c > o && (s = a(n.slice(o, c + 1)));
  }
  if (!s || typeof s != "object") return null;
  const r = s.action === "final" || s.action === "tool" ? s.action : void 0, l = s.name || s.tool;
  return !r && !l && !s.answer ? null : {
    action: r,
    name: l,
    arguments: s.arguments || s.args || s.input || {},
    answer: (t = s.answer) !== null && t !== void 0 ? t : s.response
  };
}
async function fo(e = {}) {
  const { goal: t, llm: n, registry: i, maxSteps: a = 50, onStep: s, systemPrompt: r, history: l = [] } = e;
  if (!t || typeof t != "string") return {
    done: !1,
    answer: "Thiếu goal",
    steps: []
  };
  if (typeof n != "function") return {
    done: !1,
    answer: "Thiếu hàm llm (chưa tiêm provider)",
    steps: []
  };
  if (!i || typeof i.execute != "function") return {
    done: !1,
    answer: "Thiếu tool registry",
    steps: []
  };
  const o = typeof i.list == "function" ? i.list() : [], c = r || Xs(o), d = [];
  let f = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), h = 0;
  for (let _ = 1; _ <= Math.max(1, a); _++) {
    const S = `${c}

${f}`;
    let v;
    try {
      v = await n(S);
    } catch (M) {
      return d.push({
        step: _,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(M == null ? void 0 : M.message) || M}`
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: d
      };
    }
    const x = po(v);
    if (!x) {
      if (h++, f += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, h >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: d,
        rawReply: v
      };
      continue;
    }
    if (x.action === "final" || x.action !== "tool" && x.answer) {
      var w;
      const M = (w = x.answer) !== null && w !== void 0 ? w : "";
      return d.push({
        step: _,
        tool: null,
        ok: !0,
        result: M,
        final: !0
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !0,
        answer: M,
        steps: d
      };
    }
    const T = x.name;
    if (!T) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
    };
    const C = await i.execute(T, x.arguments || {});
    h = C.ok ? 0 : h + 1;
    const $ = {
      step: _,
      tool: T,
      args: x.arguments || {},
      ok: !!C.ok,
      result: C.ok ? C.result : C.error
    };
    if (d.push($), s == null || s($, { goal: t }), f += `
Kết quả công cụ [${T}]: ${JSON.stringify(C).slice(0, 4e3)}`, h >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: d
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${a} bước mà chưa kết luận`,
    steps: d
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: Xs,
  extractJsonAction: po,
  runAgent: fo,
  ...window.JarvisAgent || {}
});
var ho = "jarvis_mcp_servers";
function Qs() {
  try {
    const e = localStorage.getItem(ho), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function go(e) {
  try {
    return localStorage.setItem(ho, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Nv(e = {}) {
  const { getClient: t } = e, n = Qs();
  if (!n.length) return null;
  let i = null;
  const a = () => (i || (i = (async () => {
    let s = null;
    return t || ({ McpClient: s } = await import("./mcp-client-DAPmEDQy.js")), n.map((r) => {
      const l = t ? t(r) : new s(r);
      return {
        name: r.name || r.url,
        client: l
      };
    });
  })()), i);
  return {
    list: async () => {
      const s = [];
      for (const { name: r, client: l } of await a()) try {
        (await l.listTools() || []).forEach((o) => s.push({
          server: r,
          ...o
        }));
      } catch (o) {
        s.push({
          server: r,
          error: String((o == null ? void 0 : o.message) || o)
        });
      }
      return s;
    },
    call: async (s, r) => {
      let l;
      for (const { client: o } of await a()) try {
        return await o.callTool(s, r);
      } catch (c) {
        l = c;
      }
      throw l || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${s}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: Qs,
  saveMcpServers: go,
  createMcpHandlers: Nv
});
function Kr(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Ie(ad, { target: t }) : null;
}
function Rr(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Ie(kd, { target: t }) : null;
}
function Gr(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Ie(Xd, { target: t }) : null;
}
function qr(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Ie(tv, { target: t }) : null;
}
function Bv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ie(oo, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function qa(e) {
  const t = e != null ? e : document.getElementById("settings-shell-root");
  if (!t || t.dataset.svelteSettingsShell === "1") return null;
  const n = t.innerHTML;
  try {
    const i = document.querySelector("#settings-modal > .modal-scroll-body"), a = i ? Array.from(i.children) : [];
    t.replaceChildren();
    const s = Ie(_v, { target: t });
    t.dataset.svelteSettingsShell = "1";
    const r = t.querySelector("#settings-category-list-shell");
    r && (r.id = "settings-category-list", r.dataset.svelteSettingsNav = "1");
    const l = t.querySelector("#settings-search-input-shell");
    l && (l.id = "settings-search-input");
    const o = t.querySelector("#settings-search-empty-shell");
    o && (o.id = "settings-search-empty");
    const c = t.querySelector("#settings-shell-pages-slot");
    if (c) {
      const d = t.querySelector("#settings-shell-scroll-body");
      if (d) for (const f of a) d.append(f);
      i == null || i.remove(), c.remove();
    }
    return s;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsShell mount failed:", i), null;
  }
}
function Ha(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ie(sv, { target: t });
    t.dataset.svelteSettingsTools = "1";
    try {
      var i, a;
      (i = (a = window).initCollapsibleSections) === null || i === void 0 || i.call(a);
    } catch (r) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsTools, console.error("[SvelteIsland] SettingsToolsPage mount failed:", s), null;
  }
}
function Ov(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ie(lv, { target: t });
    t.dataset.svelteSettingsChatLive = "1";
    try {
      var i, a;
      (i = (a = window).initCollapsibleSections) === null || i === void 0 || i.call(a);
    } catch (r) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsChatLive, console.error("[SvelteIsland] SettingsChatLivePage mount failed:", s), null;
  }
}
function Da(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ie(cv, { target: t });
    t.dataset.svelteSettingsMemoryData = "1";
    try {
      var i, a;
      (i = (a = window).initCollapsibleSections) === null || i === void 0 || i.call(a);
    } catch (r) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (r) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsMemoryData, console.error("[SvelteIsland] SettingsMemoryDataPage mount failed:", s), null;
  }
}
function ja(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ie(dv, { target: t });
    t.dataset.svelteSettingsSystem = "1";
    try {
      var i, a;
      (i = (a = window).initCollapsibleSections) === null || i === void 0 || i.call(a);
    } catch (r) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (r) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsSystem, console.error("[SvelteIsland] SettingsSystemPage mount failed:", s), null;
  }
}
function Hr(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Ie(pv, { target: t });
    t.dataset.svelteSettingsPersonaVoice = "1";
    try {
      var i, a;
      (i = (a = window).initCollapsibleSections) === null || i === void 0 || i.call(a);
    } catch (o) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (o) {
    }
    try {
      var s, r;
      (s = (r = window).initVoiceMotionSettings) === null || s === void 0 || s.call(r);
    } catch (o) {
    }
    return l;
  } catch (l) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsPersonaVoice, console.error("[SvelteIsland] SettingsPersonaVoicePage mount failed:", l), null;
  }
}
function Ja(e) {
  const t = e != null ? e : document.getElementById("settings-category-giao-dien");
  if (!t || t.dataset.svelteSettingsAppearance === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ie(hv, { target: t });
    t.dataset.svelteSettingsAppearance = "1";
    try {
      var i, a;
      (i = (a = window).initCollapsibleSections) === null || i === void 0 || i.call(a);
    } catch (r) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (r) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsAppearance, console.error("[SvelteIsland] SettingsAppearancePage mount failed:", s), null;
  }
}
function Dr(e) {
  const t = e != null ? e : document.getElementById("settings-category-model-api-key");
  if (!t || t.dataset.svelteSettingsModelApiKey === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ie(bv, { target: t });
    t.dataset.svelteSettingsModelApiKey = "1";
    try {
      var i, a;
      (i = (a = window).initCollapsibleSections) === null || i === void 0 || i.call(a);
    } catch (r) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (r) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsModelApiKey, console.error("[SvelteIsland] SettingsModelApiKeyPage mount failed:", s), null;
  }
}
function za(e) {
  const t = e != null ? e : document.getElementById("knowledge-modal-svelte-root");
  if (!t || t.dataset.svelteRagKnowledgeModal === "1") return null;
  const n = t.closest("#knowledge-modal"), i = n == null ? void 0 : n.querySelector(":scope > .rag-modal-body");
  if (!n || !i) return null;
  const a = t.innerHTML;
  try {
    var s, r;
    const l = Array.from(i.children);
    t.replaceChildren(), (s = n.querySelector(":scope > .modal-header")) === null || s === void 0 || s.remove(), (r = n.querySelector(":scope > .rag-tabs-header")) === null || r === void 0 || r.remove(), i.remove();
    const o = Ie(kv, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((d) => c.append(d)), t.dataset.svelteRagKnowledgeModal = "1", o;
  } catch (l) {
    return t.innerHTML = a, console.error("[SvelteIsland] RagKnowledgeModal mount failed:", l), null;
  }
}
function Va(e) {
  const t = e != null ? e : document.getElementById("tts-studio-svelte-root");
  if (!t || t.dataset.svelteTtsStudioModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ie(Sv, { target: t });
    return t.dataset.svelteTtsStudioModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TtsStudioModal mount failed:", i), null;
  }
}
function Wa(e) {
  const t = e != null ? e : document.getElementById("medication-svelte-root");
  let n = null;
  if (t && t.dataset.svelteMedicationModal !== "1") {
    const a = t.innerHTML;
    try {
      t.replaceChildren(), n = Ie(Or, {
        target: t,
        props: { part: "main" }
      }), t.dataset.svelteMedicationModal = "1";
    } catch (s) {
      return t.innerHTML = a, console.error("[SvelteIsland] MedicationModal mount failed:", s), null;
    }
  }
  const i = document.getElementById("medication-form-svelte-root");
  if (i && i.dataset.svelteMedicationForm !== "1") {
    const a = i.innerHTML;
    try {
      i.replaceChildren(), Ie(Or, {
        target: i,
        props: { part: "form" }
      }), i.dataset.svelteMedicationForm = "1";
    } catch (s) {
      i.innerHTML = a, console.error("[SvelteIsland] MedicationModal form mount failed:", s);
    }
  }
  return n;
}
function Fa(e) {
  const t = e != null ? e : document.getElementById("sync-modal-svelte-root");
  if (!t || t.dataset.svelteSyncModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ie($v, { target: t });
    return t.dataset.svelteSyncModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SyncModal mount failed:", i), null;
  }
}
function Ua(e) {
  const t = e != null ? e : document.getElementById("translate-svelte-root");
  if (!t || t.dataset.svelteTranslateModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ie(Av, { target: t });
    return t.dataset.svelteTranslateModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TranslateModal mount failed:", i), null;
  }
}
function Xa(e) {
  const t = e != null ? e : document.getElementById("briefing-modal-svelte-root");
  if (!t || t.dataset.svelteBriefingModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ie(Iv, { target: t });
    return t.dataset.svelteBriefingModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] BriefingModal mount failed:", i), null;
  }
}
function jr(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Ie(Gd, { target: t });
  let i = Se.state.rightPanelOpen;
  const a = (s = !1) => {
    const r = Se.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", Se.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", r), t.setAttribute("aria-hidden", r ? "false" : "true");
    }, o = r !== i;
    if (i = r, s && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(l);
        return;
      } catch (d) {
      }
    }
    l();
  };
  return a(!1), lo(() => a(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const a = () => {
      const s = Se.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => Se.toggleRightPanel()), lo(a), a();
  };
  jd(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => Pr("confirm", String(i != null ? i : "")).then((a) => a === !0), window.appPrompt = (i, a) => Pr("prompt", String(i != null ? i : ""), a).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => Se.toggleRightPanel(),
    setRightPanelOpen: (i) => Se.setRightPanelOpen(i),
    setRightPanelWidth: (i) => Se.setRightPanelWidth(i),
    setPanelTab: (i) => Se.setPanelTab(i),
    setComposerSending: (i) => Se.setComposerSending(i),
    pushAgentTrace: (i) => Se.pushAgentTrace(i),
    clearAgentTrace: () => Se.clearAgentTrace(),
    getSnapshot: () => bd()
  }, window.mountJarvisIsland = Kr, window.mountJarvisComposer = Rr, window.mountJarvisSidePanel = jr, window.mountJarvisSidebar = Gr, window.mountJarvisChatView = qr, window.mountJarvisSettingsNav = Bv, window.mountJarvisSettingsShell = qa, window.mountJarvisSettingsTools = Ha, window.mountJarvisSettingsChatLive = Ov, window.mountJarvisSettingsMemoryData = Da, window.mountJarvisSettingsSystem = ja, window.mountJarvisSettingsPersonaVoice = Hr, window.mountJarvisSettingsAppearance = Ja, window.mountJarvisSettingsModelApiKey = Dr, window.mountJarvisRagKnowledgeModal = za, window.mountJarvisTtsStudioModal = Va, window.mountJarvisMedicationModal = Wa, window.mountJarvisSyncModal = Fa, window.mountJarvisTranslateModal = Ua, window.mountJarvisBriefingModal = Xa;
  const e = vo({
    ragSearch: (i, a) => {
      var s, r, l;
      return (s = (r = window.JarvisRAG) === null || r === void 0 || (l = r.searchSimilar) === null || l === void 0 ? void 0 : l.call(r, i, a)) !== null && s !== void 0 ? s : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var i;
        const a = (i = window.JarvisMcpTools) === null || i === void 0 ? void 0 : i.createMcpHandlers();
        return a ? a.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (i, a) => {
        var s;
        const r = (s = window.JarvisMcpTools) === null || s === void 0 ? void 0 : s.createMcpHandlers();
        return r ? r.call(i, a) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (i, a) => e.execute(i, a),
    runAgent: (i) => fo({
      registry: e,
      ...i
    }),
    systemPrompt: () => Xs(e.list()),
    mcpServers: () => Qs(),
    setMcpServers: (i) => go(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && Kr();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Gr();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && qr();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Rr();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && jr();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        qa();
      }],
      ["SettingsToolsPage", () => {
        Ha();
      }],
      ["SettingsMemoryDataPage", () => {
        Da();
      }],
      ["SettingsSystemPage", () => {
        ja();
      }],
      ["SettingsPersonaVoicePage", () => {
        Hr();
      }],
      ["SettingsAppearancePage", () => {
        Ja();
      }],
      ["RagKnowledgeModal", () => {
        za();
      }],
      ["TtsStudioModal", () => {
        Va();
      }],
      ["MedicationModal", () => {
        Wa();
      }],
      ["SyncModal", () => {
        Fa();
      }],
      ["TranslateModal", () => {
        Ua();
      }],
      ["BriefingModal", () => {
        Xa();
      }]
    ];
    for (const [a, s] of i) try {
      s();
    } catch (r) {
      console.error("[SvelteIsland] mount failed:", a, r);
    }
    try {
      window.__jarvisIslandReady = !0, window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (a) {
    }
  };
  document.addEventListener("jarvis:partial-injected", (i) => {
    var a;
    const s = i == null || (a = i.detail) === null || a === void 0 ? void 0 : a.name;
    if (s === "rag") {
      try {
        za();
      } catch (r) {
        console.error("[SvelteIsland] RAG lazy mount failed:", r);
      }
      return;
    }
    if (s === "tts") {
      try {
        Va();
      } catch (r) {
        console.error("[SvelteIsland] TTS lazy mount failed:", r);
      }
      return;
    }
    if (s === "medication") {
      try {
        Wa();
      } catch (r) {
        console.error("[SvelteIsland] Medication lazy mount failed:", r);
      }
      return;
    }
    if (s === "sync") {
      try {
        Fa();
      } catch (r) {
        console.error("[SvelteIsland] Sync lazy mount failed:", r);
      }
      return;
    }
    if (s === "translate") {
      try {
        Ua();
      } catch (r) {
        console.error("[SvelteIsland] Translate lazy mount failed:", r);
      }
      return;
    }
    if (s === "briefing") {
      try {
        Xa();
      } catch (r) {
        console.error("[SvelteIsland] Briefing lazy mount failed:", r);
      }
      return;
    }
    if (s === "settings")
      try {
        qa(), Ha(), Da(), ja(), Ja(), Dr();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Xa as mountJarvisBriefingModal,
  qr as mountJarvisChatView,
  Rr as mountJarvisComposer,
  Kr as mountJarvisIsland,
  Wa as mountJarvisMedicationModal,
  za as mountJarvisRagKnowledgeModal,
  Ja as mountJarvisSettingsAppearance,
  Ov as mountJarvisSettingsChatLive,
  Da as mountJarvisSettingsMemoryData,
  Dr as mountJarvisSettingsModelApiKey,
  Bv as mountJarvisSettingsNav,
  Hr as mountJarvisSettingsPersonaVoice,
  qa as mountJarvisSettingsShell,
  ja as mountJarvisSettingsSystem,
  Ha as mountJarvisSettingsTools,
  jr as mountJarvisSidePanel,
  Gr as mountJarvisSidebar,
  Fa as mountJarvisSyncModal,
  Ua as mountJarvisTranslateModal,
  Va as mountJarvisTtsStudioModal
};
