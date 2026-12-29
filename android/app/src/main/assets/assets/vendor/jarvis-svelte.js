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
var _a, Bv = 1 << 24, Yt = 1024, Zt = 2048, ct = 4096, ys = 8192, Vr = 16384, ws = 32768, Qa = 1 << 25, ra = 65536, Ov = 1 << 17, Rv = 1 << 18, li = 1 << 19, xo = 1 << 20, Nn = 1 << 25, er = 1 << 21, ks = 1 << 22, Kn = 1 << 23, So = 1 << 27, Dn = 1 << 26, Bn = /* @__PURE__ */ Symbol("$state"), Wr = /* @__PURE__ */ Symbol("component"), Fr = /* @__PURE__ */ Symbol("legacy props"), To = /* @__PURE__ */ Symbol("proxy path"), Ya = /* @__PURE__ */ Symbol("attributes"), Za = /* @__PURE__ */ Symbol("class"), Mo = /* @__PURE__ */ Symbol("style"), Ni = /* @__PURE__ */ Symbol("text"), hi = /* @__PURE__ */ Symbol("form reset");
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
}, Sn = {}, ze = /* @__PURE__ */ Symbol("uninitialized");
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
var ve;
function ht(e) {
  if (e === null)
    throw la(), Sn;
  return ve = e;
}
function oa() {
  return ht(/* @__PURE__ */ tn(ve));
}
function _(e) {
  if (ie) {
    if (/* @__PURE__ */ tn(ve) !== null)
      throw la(), Sn;
    ve = e;
  }
}
function U(e = 1) {
  if (ie) {
    for (var t = e, n = ve; t--; ) n = /* @__PURE__ */ tn(n);
    ve = n;
  }
}
function Di(e = !0) {
  for (var t = 0, n = ve; ; ) {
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
function Ro() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ko() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Zr() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function qo(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Go() {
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
var he = !1, ca = !1;
var Le = !1;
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
      for (var u of Object.keys(e)) l[u] = Bi(e[u], t, n, i, null, s);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Bi(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (h) {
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
var Wo = ~(Zt | ct | Yt);
function st(e, t) {
  e.f = e.f & Wo | t;
}
function Ei(e) {
  (e.f & 512) !== 0 || e.edges === null ? st(e, Yt) : st(e, ct);
}
var De = null;
function ai(e) {
  De = e;
}
function fn(e, t = !1, n) {
  De = {
    p: De,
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
  var t = De, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) kl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, De = t.p, 0)
    var a;
  return Ss(e);
}
function Ss(e = {}) {
  return sa(e, Wr, { value: !0 }), e;
}
function $i() {
  return !ca || De !== null && De.l === null;
}
var $ = null;
function tl(e) {
  $ = e;
}
var ji = 0, Oi = [];
function gn(e) {
  var t = $;
  return $ = e, ji += 1, ie && e !== null && (At(!1), Oi.push(ji)), t;
}
function bn(e) {
  Oi[Oi.length - 1] === ji && (Oi.pop(), At(!0)), ji -= 1, $ = e;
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
function B(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function de(e, t, n) {
  return e.set(B(e, t), n), n;
}
function g(e, t) {
  return e.get(B(e, t));
}
function Fo(e, t, n, i) {
  var a = ae, s = t.map($i() ? mi : Ms);
  if (!he) {
    i(s);
    return;
  }
  var r = e.filter((u) => !u.settled);
  if (r.length > 0) {
    var l = Uo(), o = il();
    (r.length === 1 ? r[0].promise : Promise.all(r.map((u) => u.promise))).then(() => {
      if ((a.f & 16384) === 0) {
        l(r[0].run.get_batch());
        try {
          c();
        } catch (u) {
          Ut(u, a);
        }
        ts();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((f) => f.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var u = n.map((f) => /* @__PURE__ */ Yo(f)), h = null;
      fa(() => {
        for (var f of u) if (Zo(f)) {
          p(f);
          return;
        }
        h !== null ? K.revalidate_branch(h) : h = xt(() => {
          try {
            i([...s, ...u]);
          } catch (m) {
            Ut(m, a);
          }
        });
      }, ra);
    }
  }
}
function Uo() {
  var e = ae, t = le, n = De, i = K, a = Le ? $ : null;
  if (0) var s;
  return function(l = i) {
    en(e), Pt(t), ai(n), Le && tl(a), l !== null && (e.f & 16384) === 0 && Et(l).activate();
  };
}
var Xo = !1;
function ts(e = !0) {
  Xo = !1, en(null), Pt(null), ai(null), Le && tl(null), e && (K == null || K.deactivate());
}
var Qo = null;
function il() {
  var e = ae, t = e.b, n = Et(K);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), Et(n).decrement(e);
  };
}
function Et(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function mi(e) {
  var t = 2 | Zt;
  return ae !== null && (ae.f |= li), {
    ctx: De,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ur,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: ze,
    wv: 0,
    parent: ae,
    ac: null
  };
}
var Vt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Yo(e, t, n, i) {
  var a = ki(ze);
  a.f |= ks;
  var s = /* @__PURE__ */ new Set(), r = Qo, l = r && K, o = r && [];
  function c(u = !1) {
    var h = o;
    if (h !== null) {
      o = u ? null : [], u && (l = null);
      for (const f of h) f();
    }
  }
  return qc(() => {
    var u, h = ae, f = zr();
    try {
      var m = e();
      if (m === ze) return;
      var b = Promise.resolve(m), k = Ue == null ? void 0 : Ue.signal;
      b.then((C) => {
        ts(), k != null && k.aborted || f.resolve(C);
      }, (C) => {
        ts(), !(k != null && k.aborted || C === es && r === null) && f.reject(C === es ? Vt : C);
      });
    } catch (C) {
      f.reject(C);
    }
    var v = K, w = il();
    (u = v.async_deriveds.get(h)) === null || u === void 0 || u.reject(Vt), s.add(f), v.async_deriveds.set(h, f);
    const S = (C, E = void 0) => {
      if (o !== null && E !== Vt) {
        var T;
        if ((T = l) !== null && T !== void 0 || (l = v), Et(v) !== Et(l)) {
          o.push(() => {
            var O = (h.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(h) !== f : !Et(v).linked);
            S(C, O ? Vt : E);
          });
          return;
        }
      }
      if (w(), s.delete(f), E) {
        if (o !== null && l !== null && (s.size > 0 || E === Vt) && Et(l) === Et(v) && Et(v).async_deriveds.get(h) === f) {
          l = null, c();
          return;
        } else if (E === Vt) return;
      }
      var P = a.equals(C) && !E && (a.f & 8388608) === 0;
      Et(v).capture(a, E != null ? E : C, P, !!E), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i(E), i = void 0;
    };
    f.promise.then(S, (C) => S(null, C || "unknown"));
  }), pa(() => {
    i == null || i(Vt), i = void 0;
    for (const u of s) u.reject(Vt);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function Zo(e) {
  var t;
  return ((t = V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v === ze;
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
  const t = /* @__PURE__ */ mi(e);
  return he || Pl(t), t;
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
    for (var n = 0; n < t.length; n += 1) ut(t[n]);
  }
}
function ua(e) {
  var t = ae, n = e.parent;
  if (!Jt && n !== null && e.v !== ze && (n.f & 24576) !== 0)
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
    var n = me == null ? void 0 : me.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Zi(i.deps, i.dv) ? (n.delete(t), ql(t, i)) : ua(t);
  }
}
function Ji(e) {
  var t = Re, n = t.get(e);
  if (n !== void 0 || Fe !== null && (e.f & 512) === 0 && (n = Jc(e), n !== void 0))
    return n;
  var i = Si, a = me, s = V.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & Dn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !Gs((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && Zi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && Zi(e.deps, e.dv)) n = e;
  else {
    var c, u;
    ua(e), n = (c = (u = a.records) === null || u === void 0 ? void 0 : u.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Fe !== null && zc(e, n, i), n;
}
function tc(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ds(n), n.fn !== null && (n.teardown = Ln), js(n), Rs(n);
    }
  }
}
function al(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && si(t);
}
var sl, it = null, An = null, K = null, Ri = null, oe = null;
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
var V = null, Re = null, me = null, is = null, Ki = /* @__PURE__ */ new Set(), qn = /* @__PURE__ */ new Set(), gi = !1, yi = null, zi = null, ll = 0;
var $n = null, ya = 0, nc = 1, Vi = null, as = /* @__PURE__ */ new WeakMap(), wa = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), vi = /* @__PURE__ */ new WeakMap(), dn = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ new WeakMap(), Yn = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakMap(), ka = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakSet(), mn = class ol {
  constructor() {
    Ts(this, X), ue(this, "id", nc++), ue(this, "started", !1), ue(this, "linked", !0), ue(this, "prev", null), ue(this, "next", null), ue(this, "async_deriveds", /* @__PURE__ */ new Map()), ue(this, "current", /* @__PURE__ */ new Map()), ue(this, "previous", /* @__PURE__ */ new Map()), ue(this, "records", null), ue(this, "folded", []), re(this, as, /* @__PURE__ */ new Map()), re(this, wa, /* @__PURE__ */ new Map()), re(this, ft, /* @__PURE__ */ new Map()), re(this, cn, []), re(this, vi, null), re(this, dn, /* @__PURE__ */ new Map()), re(this, ln, []), re(this, Yn, /* @__PURE__ */ new Set()), re(this, Un, /* @__PURE__ */ new Set()), ue(this, "is_fork", !1), ue(this, "merged", null), ue(this, "merge_requests", /* @__PURE__ */ new Set()), re(this, ka, !1), re(this, ci, !1), An === null ? it = An = this : (An.next = this, this.prev = An), An = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (B(X, this, pi).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!he) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (B(X, this, pi).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!he) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || B(X, this, pi).call(this, n)) return !1;
    for (var i = it; i !== null; i = i.next)
      if (!(i !== this && !g(ka, i))) {
        for (const a of g(ft, i).keys()) if (this.is_blocked_by(a, t)) return !1;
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
      (i & 24576) === 0 && !B(X, this, pi).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, ct), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = dc(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== ze || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Kn) !== 0,
      assigned: (t.f & Dn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), Jt ? rl(t) : r !== void 0 && (oe == null || oe.reverted_values.set(t, r), oe == null || oe.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : qs(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ks) !== 0
    };
    if (this.current.set(t, o), qi) {
      var c;
      ((c = on) !== null && c !== void 0 ? c : on = /* @__PURE__ */ new Set()).add(t);
    }
    V == null || V.set(t, o), i && ga(), Re == null || Re.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && vc(t, o), i || ($n = null, ya = 0, this.mark(t, Zt, s), $n = null, dr && wi.size > 0 && hc === 0 && gc());
  }
  deactivate() {
    K = Ri = V = Re = me = null;
  }
  flush() {
    var t = da(this.previous);
    try {
      if (B(X, this, nr).call(this), Ki.size > 0) for (const n of Ki)
        Ki.delete(n), n.linked && !g(ci, n) && B(X, n, nr).call(n);
    } finally {
      ll = 0, is = null, yi = null, zi = null, oe = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    B(X, this, dl).call(this, g(wa, this));
    for (const n of this.async_deriveds.values()) n.reject(Vt);
    B(X, this, Fi).call(this), (t = g(vi, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    he && (de(ka, this, !0), B(X, this, lc).call(this), this.linked && this.prev !== null && B(X, this, oc).call(this));
  }
  increment(t) {
    var n;
    if (he) {
      var i = (n = g(ft, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(ft, this).set(t, i + 1);
    }
  }
  decrement(t) {
    he && (g(cn, this).push(t), !g(ci, this) && (de(ci, this, !0), Tn(() => {
      de(ci, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(as, this).set(t, Mt != null && Mt.size ? Mt : null);
  }
  ondiscard(t) {
    g(wa, this).set(t, Mt != null && Mt.size ? Mt : null);
  }
  settled() {
    var t;
    return ((t = g(vi, this)) !== null && t !== void 0 ? t : de(vi, this, zr())).promise;
  }
  static ensure() {
    if (K === null) {
      const t = K = new ol();
      Ri === null && !gi && Tn(() => {
        t.started || t.flush();
      });
    }
    return K;
  }
  activate() {
    if (K = this, me = this, Vi !== this.id && (Vi = null), !he) {
      V = Re = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      V = Re = null;
      return;
    }
    V = new Map(this.current), Re = /* @__PURE__ */ new Map();
    for (let t = it; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && B(X, t, ul).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !V.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && V.set(n, i);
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
          var u = (c & Zt) === 0;
          if (dr && (c & 131072) !== 0)
            this.is_fork || (u && st(o, n), wi.add(o));
          else if ((c & 2) !== 0) {
            u && st(o, n);
            var h = o;
            Re == null || Re.delete(h), this.mark(h, ct, i);
          } else if (u) {
            var f = o;
            (c & 16) !== 0 && wt !== null && (st(f, n), wt.add(f)), i !== null ? (st(f, n), i.push(f)) : this.schedule(f, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (is = t, me !== null && me !== this && t !== le) {
      B(X, this, Wi).call(this, t, (t.f & 2097152) !== 0 ? n : ct);
      return;
    }
    if (Ri !== this && le === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        B(X, this, Wi).call(this, t, ct);
        return;
      }
      n = ct;
    }
    B(X, this, vl).call(this, t, n);
  }
};
sl = mn;
function tr() {
  if (!he) return !1;
  if (this.is_fork) return !0;
  for (const e of g(ft, this).keys()) if (this.is_blocked_by(e)) return !0;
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
  return de(ln, this, []), e;
}
function nr() {
  for (var e = this; e !== null; ) e = B(X, e, ac).call(e);
}
function ac() {
  var e;
  if (K = Ri = this, g(cn, this).length > 0) {
    for (const v of g(cn, this)) {
      var t, n = (t = g(ft, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(ft, this).delete(v) : g(ft, this).set(v, n - 1);
    }
    g(cn, this).length = 0;
  }
  if (oe == null || oe.derived_cache.clear(), he && this.started && Vi !== this.id && B(X, this, cl).call(this, this.current.keys()), this.started = !0, Vi = this.id, g(dn, this).size > 0) {
    for (const [v, w] of g(dn, this)) B(X, this, vl).call(this, v, w);
    g(dn, this).clear();
  }
  this.activate();
  for (var i = yi = [], a = [], s = zi = []; g(ln, this).length > 0; ) {
    ll++ > 1e3 && (B(X, this, Fi).call(this), cc());
    for (const v of B(X, this, ic).call(this)) try {
      B(X, this, sc).call(this, v, i, a);
    } catch (w) {
      throw ss(v, !0), B(X, this, tr).call(this) || this.discard(), w;
    }
    if (g(ln, this).length > 0) {
      for (const v of a) g(ln, this).push(v);
      for (const v of i) g(ln, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (K = null, s.length > 0) {
    var r = sl.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, ct);
  }
  if (yi = null, zi = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, Et).filter((w) => w !== this && w.linked && !w.is_fork).sort((w, S) => w.id - S.id);
    if (this.merge_requests.clear(), v.length > 0) {
      B(X, this, Vn).call(this, a), B(X, this, Vn).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (B(X, c, ir).call(c, l), l = c);
      }
      return l;
    }
  }
  if (B(X, this, tr).call(this)) {
    B(X, this, Vn).call(this, a), B(X, this, Vn).call(this, i);
    for (const v of g(Yn, this)) ss(v);
    return s.length > 0 ? K : null;
  }
  const u = B(X, this, rc).call(this);
  if (u)
    return B(X, this, Vn).call(this, a), B(X, this, Vn).call(this, i), B(X, u, ir).call(u, this), u;
  if (he && qn.size > 0)
    for (const v of qn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  B(X, this, pl).call(this, !0), B(X, this, dl).call(this, g(as, this));
  var h = qi, f = on;
  try {
    qi = !0;
    var m = sr(a);
    Le && ar !== null && ar(), sr(i, m);
  } finally {
    qi = h, on = f;
  }
  (e = g(vi, this)) === null || e === void 0 || e.resolve();
  var b = K;
  if (g(ft, this).size === 0 && (g(ln, this).length === 0 || b !== null) && B(X, this, Fi).call(this), he && this.commit_writes(), b !== null && oe !== null)
    for (const [v, w] of oe.reverted_values) {
      var k;
      ((k = b.previous.get(v)) === null || k === void 0 ? void 0 : k.wv) !== w.wv && oe.reverted_values.delete(v);
    }
  return b;
}
function cl(e) {
  if (he) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const r of t) {
      var i = r.reactions;
      if (i !== null)
        for (const l of i) {
          var a = l.f;
          if ((a & 2) !== 0) {
            (a & 1024) !== 0 && st(l, ct), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (a & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ct));
        }
    }
  }
}
function sc(e, t, n) {
  e.f ^= Yt;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || B(X, this, pi).call(this, i)) && i.fn !== null) {
      s ? i.f ^= Yt : (a & 4) !== 0 ? t.push(i) : he && (a & 16777224) !== 0 ? n.push(i) : ba(i) && si(i);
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
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && B(X, this, ul).call(this, e)) return e;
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
      const u = e.previous.get(o);
      u && this.previous.set(o, u);
    }
    this.current.set(o, c);
  }
  for (const [o, c] of e.async_deriveds) {
    const u = this.async_deriveds.get(o);
    u && u !== c && c.promise.then(u.resolve, u.reject), this.async_deriveds.set(o, c);
  }
  for (const [o, c] of (t = e.records) !== null && t !== void 0 ? t : []) if ((o.f & 16) === 0) {
    var n, i, a, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (a = e.records) === null || a === void 0 || a.delete(o), ea(o, s);
  }
  if (e.async_deriveds.clear(), g(ft, e).size > 0) {
    for (const [o, c] of g(ft, e)) {
      var r;
      g(ft, this).set(o, ((r = g(ft, this).get(o)) !== null && r !== void 0 ? r : 0) + c);
    }
    g(ft, e).clear();
  }
  if (g(cn, e).length > 0) {
    for (const o of g(cn, e)) g(cn, this).push(o);
    g(cn, e).length = 0;
  }
  if (g(dn, e).size > 0) {
    for (const [o, c] of g(dn, e)) B(X, this, Wi).call(this, o, c);
    g(dn, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, B(X, e, Fi).call(e);
}
function Wi(e, t) {
  (t === 2048 || g(dn, this).get(e) !== 2048) && g(dn, this).set(e, t);
}
function Vn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (Zt | ct);
    i !== 0 && (B(X, this, Wi).call(this, n, n.dv === null ? ct : i), st(n, Yt));
  }
}
function lc() {
  if (he) {
    for (let a = it; a !== null; a = a.next)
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
          i && e ? a.discard() : t.length > 0 && (B(X, a, cl).call(a, t), Ki.add(a));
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
  (e.f & 2048) === 0 && st(e, t), g(ln, this).push(e);
}
function pl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && ls(r) && !ls(s);
        if (e && !n && (ql(s, r), (s.f & 4194304) !== 0))
          for (let l = it; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(Vt);
            }
          }
        Qc(s);
      }
      ea(s, r);
    }
  }
}
function oc() {
  if (he) {
    var e = this.prev, t = it;
    e.next = this.next, this.next === null ? An = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = it = this, this.id = t.id - 1;
  }
}
function Fi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? it = t : e.next = t, t === null ? An = e : t.prev = e, this.linked = !1, B(X, this, pl).call(this);
  }
}
var ar = null;
function Es(e) {
  var t = gi, n = me !== K ? me : null;
  gi = !0;
  try {
    var i;
    for (e && (Es(), i = e()); ; ) {
      if (Vo(), K === null) return i;
      K.flush();
    }
  } finally {
    gi = t, me = n;
  }
}
function cc() {
  if (0) {
    var e;
    for (const i of K.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    Ro();
  } catch (i) {
    Ut(i, is);
  }
}
var qi = !1, on = null, wt = null, Mt = null;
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
    if ((a.f & 24576) === 0 && !(K != null && K.is_skipped(a)) && !uc(a) && ba(a)) {
      wt = /* @__PURE__ */ new Set();
      var s = xi;
      if (si(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Tl(a), (wt == null ? void 0 : wt.size) > 0) {
        var r = oe;
        t !== null && da(t);
        var l = Mt;
        Mt = new Map(t);
        try {
          for (const u of wt) {
            if ((u.f & 24576) !== 0 || K != null && K.is_skipped(u)) continue;
            const h = [u];
            let f = u.parent;
            for (; f !== null; )
              wt.has(f) && (wt.delete(f), h.push(f)), f = f.parent;
            for (let m = h.length - 1; m >= 0; m--) {
              const b = h[m];
              (b.f & 24576) !== 0 || K != null && K.is_skipped(b) || si(b);
            }
          }
        } finally {
          Mt = l, wt == null || wt.clear(), oe = r;
        }
      }
      if (xi !== s && K !== null && on !== null) for (const u of on) {
        var o = K.current.get(u);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(u, o);
        }
      }
    }
    on == null || on.clear();
  }
  return wt = null, t;
}
function dc(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function vc(e, t) {
  ga(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Kn : e.f & ~Kn, (e.f & 2) !== 0 && (e.f |= Dn, Ei(e));
}
function pc(e) {
  var t = V, n = Re, i = me;
  V = Re = me = null;
  try {
    e();
  } finally {
    V = t, Re = n, me = i;
  }
}
function ss(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    st(e, Yt);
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
function te(e, t) {
  const n = ki(e, t);
  return Pl(n), n;
}
// @__NO_SIDE_EFFECTS__
function $s(e, t = !1, n = !0) {
  const i = ki(e);
  if (t || (i.equals = Qr), ca && n && De !== null && De.l !== null) {
    var a, s;
    ((s = (a = De.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function Gi(e) {
  le !== null && (!Kt || (le.f & 131072) !== 0) && $i() && (le.f & 4325394) !== 0 && (Ht === null || !Ht.has(e)) && Do();
}
function I(e, t, n = !1) {
  return Gi(e), kn(e, t, n);
}
function kn(e, t, n = !1) {
  let i = n ? Ct(t) : t;
  return Ui(e, i, zi);
}
function Ui(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = V == null ? void 0 : V.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = mn.ensure();
    if ((e.f & 67110914) === 2050 && ua(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ae !== null))
      var r, l, o;
    $i() && ae !== null && (ae.f & 1024) !== 0 && (ae.f & 96) === 0 && (Tt === null ? Dc([e]) : Tt.push(e));
  } else Jt && rl(e);
  return t;
}
function gc() {
  pc(bc);
}
function bc() {
  for (const e of wi) {
    (e.f & 1024) !== 0 && st(e, ct);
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
  return ((t = V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v;
}
function or(e) {
  var t, n = Jt && e.wv <= ha ? oe == null ? void 0 : oe.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Ct(e) {
  if (typeof e != "object" || e === null || Bn in e || Wr in e) return e;
  const t = _s(e);
  if (t !== Jr && t !== _o) return e;
  var n = /* @__PURE__ */ new Map(), i = Mi(e), a = /* @__PURE__ */ te(0), s = null, r = On, l = (f) => {
    if (On === r) return f();
    var m = le, b = On;
    Pt(null), hr(r);
    var k = f();
    return Pt(m), hr(b), k;
  };
  i && n.set("length", /* @__PURE__ */ te(e.length, s));
  var o = "";
  let c = !1;
  function u(f) {
    if (!c) {
      c = !0, o = f, rr(a, `${o} version`);
      for (const [m, b] of n) rr(b, _c(o, m));
      c = !1;
    }
  }
  var h = (f, m) => l(() => {
    var b = m != null && m.writable ? m.value : ze, k = /* @__PURE__ */ te(b, s);
    try {
      k.v = Ct(b);
    } catch (v) {
    }
    return k;
  });
  return new Proxy(e, {
    defineProperty(f, m, b) {
      (!("value" in b) || b.configurable === !1 || b.enumerable === !1 || b.writable === !1) && Go(), Gi(a);
      var k = n.get(m);
      return k === void 0 ? l(() => {
        var v = /* @__PURE__ */ te(b.value, s);
        return n.set(m, v), v;
      }) : kn(k, b.value, !0), !0;
    },
    deleteProperty(f, m) {
      Gi(a);
      var b = n.get(m);
      return b === void 0 && m in f && (b = h(m, xn(f, m)), n.set(m, b)), b !== void 0 && (kn(b, ze), lr(a)), !0;
    },
    get(f, m, b) {
      var k;
      if (m === Bn) return e;
      var v = n.get(m), w = m in f;
      if (v === void 0 && (!w || !((k = xn(f, m)) === null || k === void 0) && k.writable) && (v = l(() => {
        var C = Ct(w ? f[m] : ze), E = /* @__PURE__ */ te(C, s);
        return E;
      }), n.set(m, v)), v !== void 0) {
        var S = p(v);
        return S === ze ? void 0 : S;
      }
      return Reflect.get(f, m, b);
    },
    getOwnPropertyDescriptor(f, m) {
      var b;
      (b = this.has) === null || b === void 0 || b.call(this, f, m);
      var k = Reflect.getOwnPropertyDescriptor(f, m), v = n.get(m);
      if (v !== void 0) {
        var w = p(v);
        if (w === ze) return;
        if (k && "value" in k) k.value = w;
        else return {
          enumerable: !0,
          configurable: !0,
          value: w,
          writable: !0
        };
      }
      return k;
    },
    has(f, m) {
      var b;
      if (m === Bn) return !0;
      var k = n.get(m), v = k === void 0 && Reflect.has(f, m);
      return k !== void 0 || (ae !== null || le !== null) && (!v || !((b = xn(f, m)) === null || b === void 0) && b.writable) ? (k === void 0 && (k = l(() => {
        var w = v ? Ct(f[m]) : ze, S = /* @__PURE__ */ te(w, s);
        return S;
      }), n.set(m, k)), p(k) !== ze) : v;
    },
    set(f, m, b, k) {
      Gi(a);
      var v = n.get(m), w = m in f;
      if (i && m === "length") for (var S = b; S < xa(v); S += 1) {
        var C = n.get(S + "");
        C === void 0 && S in f && (C = h(S + "", xn(f, S)), n.set(S + "", C)), C !== void 0 && kn(C, ze);
      }
      var E = xn(f, m);
      if (v === void 0)
        (!w || E != null && E.writable) && (v = h(m, E), kn(v, Ct(b)), n.set(m, v));
      else {
        w = xa(v) !== ze;
        var T = l(() => Ct(b));
        kn(v, T);
      }
      if (E != null && E.set && E.set.call(k, b), !w) {
        if (i && typeof m == "string") {
          var P = n.get("length"), O = Number(m);
          Number.isInteger(O) && O >= xa(P) && kn(P, O + 1);
        }
        lr(a);
      }
      return !0;
    },
    ownKeys(f) {
      p(a);
      var m = Reflect.ownKeys(f).filter((v) => {
        var w = n.get(v);
        return w === void 0 || or(w) !== ze;
      });
      for (var [b, k] of n) or(k) !== ze && !(b in f) && m.push(b);
      return m;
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
  return $ ? $.createText("") : document.createTextNode("");
}
function Gn() {
  return $ ? $.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function pn(e) {
  return $ ? $.getFirstChild(e) : hl.call(e);
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
  return $ ? $.getNextSibling(e) : gl.call(e);
}
function y(e, t) {
  if (!ie) return /* @__PURE__ */ pn(e);
  var n = /* @__PURE__ */ pn(ve);
  if (n === null) n = Dt(ve, Xi());
  else if (t && nn(n) !== 3) {
    var i = Xi();
    return jn(n, i), ht(i), i;
  }
  return t && Ps(n), ht(n), n;
}
function rt(e, t = !1) {
  if (!ie) {
    var n = /* @__PURE__ */ pn(e);
    return xc(n) && Jn(n) === "" ? /* @__PURE__ */ tn(n) : n;
  }
  if (t) {
    if (nn(ve) !== 3) {
      var i = Xi();
      return ve && jn(ve, i), ht(i), i;
    }
    Ps(ve);
  }
  return ve;
}
function ke(e, t = !1) {
  if (!ie) return /* @__PURE__ */ pn(e);
  var n = y(e, t);
  return _(e), n;
}
function d(e, t = 1, n = !1) {
  let i = ie ? ve : e;
  for (var a; t--; )
    a = i, i = /* @__PURE__ */ tn(i);
  if (!ie) return i;
  if (n) {
    if (nn(i) !== 3) {
      var s = Xi();
      return i === null ? a && Sc(a, s) : jn(i, s), ht(s), s;
    }
    Ps(i);
  }
  return ht(i), i;
}
function Cs(e) {
  if ($) {
    for (var t = $.getFirstChild(e); t !== null; ) {
      var n = $.getNextSibling(t);
      $.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function bl() {
  return !he && Mt === null ? !1 : (ae.f & ws) !== 0;
}
function ml(e, t, n) {
  return $ ? $.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Hn() {
  return $ ? $.createFragment() : document.createDocumentFragment();
}
function kc(e = "") {
  return $ ? $.createComment(e) : document.createComment(e);
}
function As(e, t, n = "") {
  if ($) {
    $.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Ps(e) {
  if ($ || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && nn(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function xc(e) {
  return $ ? !!e && nn(e) === 8 : e instanceof Comment;
}
function nn(e) {
  if (e != null) {
    if ($) {
      const t = $.getNodeType(e);
      return $o[t];
    }
    return e.nodeType;
  }
}
function Is(e) {
  return $ ? "" : e.nodeName;
}
function _l(e) {
  return $ ? $.getLastChild(e) : e.lastChild;
}
function yl(e) {
  return $ ? $.getParent(e) : e.parentNode;
}
function Dt(e, t) {
  return $ ? ($.insert(e, t, null), t) : e.appendChild(t);
}
function jn(e, t) {
  if ($) {
    var n = $.getParent(e);
    $.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Sc(e, t) {
  if ($) {
    var n = $.getParent(e), i = $.getNextSibling(e);
    $.insert(n, t, i);
    return;
  }
  e.after(t);
}
function Ls(e) {
  if ($) {
    $.remove(e);
    return;
  }
  e.remove();
}
function Tc(e, t) {
  return $ ? ($.remove(t), t) : e.removeChild(t);
}
function Mc(e, t) {
  if ($) {
    $.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Jn(e) {
  return $ ? $.getText(e) : e.nodeValue;
}
function Ns(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function Ec(e, t) {
  if ($) {
    Ns($, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function $c(e, t) {
  if ($) {
    Ns($, e, "checked", t);
    return;
  }
  e.checked = t;
}
function va(e, t) {
  return $ ? $.getAttribute(e, t) : e.getAttribute(t);
}
function Bs(e, t) {
  if ($) {
    $.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function rs(e, t) {
  return $ ? $.hasAttribute(e, t) : e.hasAttribute(t);
}
function Cc(e, t) {
  $ && Yr("innerHTML"), e.innerHTML = t;
}
function Ac(e, t) {
  return $ && Yr("importNode"), document.importNode(e, t);
}
function wl(e, t, n, i) {
  if ($) {
    $.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function Pc(e, t, n, i) {
  if ($) {
    $.removeEventListener(e, t, n, i);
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
  Ut(e, t);
}
function Ut(e, t) {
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
    ctx: De,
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
    r: $
  }, a = i;
  if ((e & 4) !== 0)
    yi !== null ? yi.push(i) : mn.ensure().schedule(i, Zt);
  else if (t !== null) {
    try {
      si(i);
    } catch (l) {
      throw ut(i), l;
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
  return le !== null && !Kt;
}
function pa(e) {
  const t = an(8, null);
  return st(t, Yt), t.teardown = e, t;
}
function He(e) {
  Nc("$effect");
  var t = ae.f;
  if (!le && (t & 32) !== 0 && De !== null && !De.i) {
    var n, i = De;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return kl(e);
}
function kl(e) {
  return an(4 | xo, e);
}
var dr = !1;
function Rc(e) {
  mn.ensure();
  const t = an(64 | li, e);
  return () => {
    ut(t);
  };
}
function Kc(e) {
  mn.ensure();
  const t = an(64 | li, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? oi(t, () => {
      ut(t), i(void 0);
    }) : (ut(t), i(void 0));
  });
}
function xl(e) {
  return an(4, e);
}
function qc(e) {
  return an(ks | li, e);
}
function Os(e, t = 0) {
  return an(8 | t, e);
}
function Te(e, t = [], n = [], i = []) {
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
function xt(e) {
  return an(32 | li, e);
}
function Sl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Jt, i = ha, a = oe, s = le;
    fr(!0), Pt(null);
    try {
      t.call(null);
    } catch (r) {
      Ut(r, e.parent);
    } finally {
      fr(n, i), ns(a), Pt(s);
    }
  }
}
function Rs(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ds(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : ut(n, t), n = i;
  }
}
function Gc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && ut(t), t = n;
  }
}
function ut(e, t = !0) {
  var n = !1, i = Le ? gn(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Hc(e.nodes.start, e.nodes.end), n = !0), e.f |= Qa, Rs(e, t && !n), js(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    Sl(e);
  } finally {
    Le && bn(i);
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
    n && ut(e), t && t();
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
    var i = he && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && mn.ensure().schedule(e, ct);
    for (var a = e.first; a !== null; ) {
      var s = a.next, r = (a.f & 65536) !== 0 || (a.f & 32) !== 0;
      El(a, r ? t : !1), a = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Ks(e, t) {
  if (e.nodes) {
    var n = Le ? gn(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ tn(i);
        Dt(t, i), i = s;
      }
    } finally {
      Le && bn(n);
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
  Pt(null), en(null);
  try {
    return e();
  } finally {
    Pt(t), en(n);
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
}, le = null, Kt = !1;
function Pt(e) {
  le = e;
}
var ae = null;
function en(e) {
  ae = e;
}
var Ht = null;
function Pl(e) {
  if (le !== null && (!he && (le.f & 2097152) !== 0 || (le.f & 2) !== 0)) {
    var t;
    ((t = Ht) !== null && t !== void 0 ? t : Ht = /* @__PURE__ */ new Set()).add(e);
  }
}
var Ke = null, kt = 0, vn = null, Tt = null;
function Dc(e) {
  Tt = e;
}
var xi = 1, In = 0, On = In;
function hr(e) {
  On = e;
}
var Xt = 0, Fe = null, Si = 0;
function ga() {
  Xt !== 0 && (Fe == null || Fe.clear(), Si++);
}
function jc() {
  Xt = 0, Fe = null;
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
function qs(e = !1) {
  return e || ga(), ++xi;
}
function Il(e) {
  var t;
  return V === null ? (_i(e), e.wv) : (e.f & 2) !== 0 ? Ji(e).wv : ((t = V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Zi(e, t) {
  if (e !== null) {
    if (Xt !== 0 && V !== null) {
      var n;
      Xt += t.length, Xt > 1e5 && ((n = Fe) !== null && n !== void 0 || (Fe = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (Il(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Gs(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var a = e[i];
    if ((a.f & 2) === 0) {
      if (Il(a) > t) return !0;
      continue;
    }
    var s = a;
    if (V === null ? _i(a) : s = Ji(a), s.wv > t) {
      if (s === a ? (a.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Gs(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function Ll(e) {
  return (e.f & 4194320) !== 0 && (me == null ? void 0 : me.get_record(e)) || e;
}
function ba(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Gs(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = Ll(e), i = n.deps, a = n.dv;
    if (a === null) return !0;
    if (V === null) {
      var s = Xt !== 0, r = Si;
      if (s && (Xt += a.length, Xt > 1e5)) {
        var l;
        if ((l = Fe) !== null && l !== void 0 || (Fe = /* @__PURE__ */ new Map()), (t & 512) === 0 && Fe.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var u = i[o];
        if (_i(u), u.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === Si && (Fe == null || Fe.set(e, null));
    } else if (!Zi(i, a)) return !0;
  }
  return (t & 512) !== 0 && st(e, Yt), !1;
}
function Nl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!he && Ht !== null && Ht.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), Nl(l, t, n);
      } else t === s && K.schedule(t, n === void 0 ? Zt : ct);
    }
}
var Ue = null, jt = !1;
function Mn(e) {
  jt && e && Yi(() => e.abort(es));
}
function ea(e, t, n = !1) {
  if (!(!jt || !(t != null && t.ac))) {
    for (var i = it; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === me || Hs(K, i)))) return;
    }
    Mn(t.ac), t.ac = null;
  }
}
function Vc(e, t) {
  var n, i = K, a = (t & 2) !== 0;
  if (!(a && Jt)) {
    var s = i === null || !i.is_fork;
    ea(e, me == null || (n = me.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? V === null || s && ls(e) : s) && Mn(e.ac);
    for (var r = it; r !== null; r = r.next) {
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
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (V === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ds(e) {
  if (!jt || (e.f & 134217728) === 0) return !1;
  e.f ^= So, Mn(e.ac), e.ac = null;
  for (var t = it; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (Mn(i.ac), i.ac = null);
  }
  return !0;
}
function Wc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : me !== null && me === K;
}
function Ol(e) {
  const t = K;
  var n = Ke, i = kt, a = vn, s = Tt, r = le, l = Ht, o = De, c = Kt, u = On, h = e.f;
  Ke = null, kt = 0, vn = null, Tt = null, le = (h & 96) === 0 ? e : null, Ht = null, ai(e.ctx), Kt = !1, On = ++In;
  var f = Ue;
  Ue = null, jt && (h & 134217728) !== 0 && Vc(e, h);
  try {
    e.f |= er;
    var m = e.fn, b = m();
    if (e.f |= ws, gr(e, h, b, !1), $i() && Tt !== null && !Kt && (Ke !== null || kt > 0) && (e.f & 6146) === 0) for (var k = 0; k < Tt.length; k++) Nl(Tt[k], e);
    if (r !== null && r !== e) {
      if (In++, r.deps !== null) for (let S = 0; S < i; S += 1) r.deps[S].rv = In;
      if (n !== null) for (const S of n) S.rv = In;
      Tt !== null && (s === null ? s = Tt : s.push(...Tt));
    }
    return b;
  } catch (S) {
    var v = S;
    try {
      v = Lc(S);
    } finally {
      gr(e, h, v, v === S);
    }
    return v;
  } finally {
    var w = Ue == null ? void 0 : Ue.signal;
    jt && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (K !== null) {
        const S = Et(t);
        S !== K && S.linked && !S.is_fork && K.merge_requests.add(S);
      }
    }), e.f ^= er, Ke = n, kt = i, vn = a, Tt = s, le = r, Ht = l, ai(o), Kt = c, On = u, Ue = f;
  }
}
function gr(e, t, n, i) {
  var a = e.deps, s = kt + (Ke === null ? 0 : Ke.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    Mn(Ue);
    return;
  }
  if (jt && Ue !== null && (e.f & 134217728) === 0 && (Mn(Ue), Ue = null), (t & 2) !== 0 && Jt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < kt ? a[o] : Ke[o - kt];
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
  if ((t & 2) !== 0 && V === null && it !== null && it.next !== null && Kl(e, t), Ke === null && V === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var u = 0; u < s; u++) r[u] = a[u].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && Rl(e, n, i), jt && (e.ac || Ue) && Bl(e);
    return;
  }
  Fc(e, t, s, n, i);
}
function Rl(e, t, n) {
  var i = e.f & ~Dn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = qs(!0), i = n ? i | Kn : i & ~Kn), e.f = i, Ei(e);
}
function Fc(e, t, n, i, a) {
  var s = Wc(t);
  if (V !== null && (t & 2) !== 0) {
    var r = V.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (Ke !== null || kt !== (l == null ? void 0 : l.length)) {
    var c;
    o = kt === 0 ? Ke : l.slice(0, kt).concat((c = Ke) !== null && c !== void 0 ? c : []);
  }
  for (var u = !s && V === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var f = o[h];
    u[h] = Uc(f), V !== null && (t & 2) !== 0 && (u[h] !== f.wv || (f.f & 1026) === 2) && (s = !0);
  }
  u.length !== n && (u.length = n), !s && V !== null && (t & 2) !== 0 && Kl(e, t);
  var m = s || Gl(e), b = Oc() && (e.f & 512) !== 0, k = e.edges;
  if (s && k !== null) {
    if (Ke !== null) {
      e.edges = k = k.slice();
      for (f of Ke) if (!ri.call(k, f)) {
        var v, w;
        k.push(f), b && ((w = (v = f).reactions) !== null && w !== void 0 ? w : v.reactions = []).push(e);
      }
    }
  } else if (!m && k === l) {
    if (k !== null) for (h = kt; h < k.length; h++) ta(e, k[h]);
    if (b && Ke !== null) {
      var S, C;
      for (f of Ke) ((C = (S = f).reactions) !== null && C !== void 0 ? C : S.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var E, T = new Set(o);
    if (m) for (var P = it; P !== null; P = P.next) {
      var O, N;
      for (f of (O = (N = P.records) === null || N === void 0 || (N = N.get(e)) === null || N === void 0 ? void 0 : N.deps) !== null && O !== void 0 ? O : []) T.add(f);
    }
    var ne = m ? Array.from(T) : o;
    for (f of (E = k) !== null && E !== void 0 ? E : []) T.delete(f) || ta(e, f);
    if (b) {
      var _e, ye;
      for (f of T) ((ye = (_e = f).reactions) !== null && ye !== void 0 ? ye : _e.reactions = []).push(e);
    }
    e.edges = ne;
  }
  if (s) {
    var we, Y = me;
    ((we = Y.records) !== null && we !== void 0 ? we : Y.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: i,
      e: a,
      wv: Xc(e, Y, i, a),
      ac: Ue
    } : {
      deps: o,
      dv: u,
      ac: Ue
    });
  } else if (e.deps = o, e.dv = u, jt && (e.ac || Ue) && Bl(e), (t & 2) !== 0) {
    var ce;
    Rl(e, i, a), me == null || (ce = me.records) === null || ce === void 0 || ce.delete(e);
  }
}
function Kl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = jt ? e.ac : null, s = a !== null && K !== null && K.is_fork && !a.signal.aborted, r = it; r !== null; r = r.next) {
      var l;
      if (r !== me && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || Hs(K, r))) {
        var o, c, u;
        (o = i) !== null && o !== void 0 || (i = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((u = (c = r).records) !== null && u !== void 0 ? u : c.records = /* @__PURE__ */ new Map()).set(e, i);
      }
    }
    s && i !== void 0 && (i.ac = a, e.ac = null);
  }
}
function Uc(e) {
  var t;
  if (V === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Re.get(e);
    return i !== void 0 ? i.wv : (n = vn == null ? void 0 : vn.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Xc(e, t, n, i) {
  if (!i) {
    var a = t.get_record(e);
    if (a !== void 0 && !a.e && e.equals.call(a, n)) return a.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return qs(!0);
}
function ql(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | Kn : i.f & ~Kn) & ~Dn, Ei(i);
  }
  jt && Mn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Gl(e) {
  for (var t = it; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Qc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Gl(e))) {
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
  if (n === null && (t.f & 2) !== 0 && (Ke === null || !ri.call(Ke, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Re == null || Re.delete(s)), s.v !== ze && Ei(s), jt && Ds(s)) {
      var r;
      ga(), st(s, Zt), s.dv = null;
      for (var l = it; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
      Re == null || Re.delete(s);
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
    st(e, Yt);
    var n = ae;
    ae = e;
    var i = Le ? gn(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? Gc(e) : Rs(e), Sl(e);
      var l = Ol(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = xi, 0)
        for (var o of e.edges) ;
    } finally {
      ae = n, Le && bn(i);
    }
  }
}
async function Yc() {
  if (he) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Es();
}
function p(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  Sa == null || Sa.add(e);
  var a = null;
  if (le !== null && !Kt && !(ae !== null && (ae.f & 16384) !== 0) && (Ht === null || !Ht.has(e))) {
    i = n && (e.f & 512) === 0 && (le.f & 512) !== 0;
    var s = le.deps;
    if ((le.f & 2097152) !== 0)
      e.rv < In && (e.rv = In, Ke === null && s !== null && s[kt] === e ? kt++ : Ke === null ? Ke = [e] : Ke.push(e));
    else {
      a = le;
      var r = le.edges;
      (r === null || !ri.call(r, e)) && (le.edges = r === null ? [e] : [...r, e]), Hl(e, le);
    }
  }
  if (0) {
    if (!Kt && me === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Kt && tracing_expressions !== null && le !== null && tracing_expressions.reaction === le && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Jt) {
    var u = jl(e);
    if (u !== void 0) {
      if (u.e) throw u.v;
      return u.v;
    }
  }
  var h;
  if (n) {
    var f = e, m = (f.f & ws) === 0;
    if (i && (f.f |= 512), (t & 512) === 0 && !m && Xt === 0) {
      Xt = 1;
      try {
        V === null ? _i(f) : h = Ji(f);
      } finally {
        jc();
      }
    } else V === null ? _i(f) : h = Ji(f);
    if (h !== void 0 && (f.f & 512) === 0 && le !== null && !Kt && (le.f & 2097152) !== 0) {
      var b, k = ((b = vn) !== null && b !== void 0 ? b : vn = /* @__PURE__ */ new Map()).get(f);
      vn.set(f, k === void 0 || k === h.wv ? h.wv : -1);
    }
    i && !m && (al(f), Dl(f));
  } else V !== null && (h = V.get(e));
  if (a !== null && Zc(a, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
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
  var o = a != null ? a : V == null ? void 0 : V.get(s), c = o === void 0 ? (s.f & Dn) !== 0 : o.assigned, u = o === void 0 && !c ? s.dv : null, h = (t = s.deps) !== null && t !== void 0 ? t : [], f = c || u !== null, m = (n = u == null ? void 0 : u.length) !== null && n !== void 0 ? n : h.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var b = 0; f && b < m; b++) {
    var k = Jl(h[b]);
    f = u === null ? k <= o.wv : k === u[b];
  }
  return f ? l = o : (ua(s), l = Al, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function Jl(e) {
  var t, n;
  return ((t = (n = jl(e)) !== null && n !== void 0 ? n : V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ci(e) {
  var t = Kt;
  try {
    return Kt = !0, e();
  } finally {
    Kt = t;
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
], qv = [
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
], Gv = [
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
  var a = $ != null;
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
  $ == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && pa(() => {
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
      var u = r.indexOf(c);
      if (u !== -1 && (n === document || n === window)) {
        e[Zn] = n;
        return;
      }
      var h = r.indexOf(n);
      if (h === -1) return;
      u <= h && (o = u);
    }
    if (l = r[o] || e.target, l !== n) {
      sa(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || a;
        }
      });
      var f = le, m = ae;
      Pt(null), en(null);
      try {
        for (var b, k = []; l !== null && l !== n; ) {
          try {
            var v, w = (v = l[Zn]) === null || v === void 0 ? void 0 : v[s];
            w != null && (!l.disabled || e.target === l) && w.call(l, e);
          } catch (S) {
            b ? k.push(S) : b = S;
          }
          if (e.cancelBubble) {
            i || (e[Hi] = n);
            break;
          }
          o++, l = o < r.length ? r[o] : null;
        }
        if (b) {
          for (let S of k) queueMicrotask(() => {
            throw S;
          });
          throw b;
        }
      } finally {
        l = null, e[Zn] = n, delete e.currentTarget, Pt(f), en(m);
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
function D(e, t) {
  var n = (t & 1) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (ie)
      return ti(ve, null), ve;
    i === void 0 && (i = lu(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ pn(i)));
    var s = Ac(i, !0);
    return n ? ti(/* @__PURE__ */ pn(s), _l(s)) : ti(s, s), s;
  };
}
function ma() {
  if (ie)
    return ti(ve, null), ve;
  var e = Hn(), t = kc(""), n = Gn();
  return Dt(e, t), Dt(e, n), ti(t, n), e;
}
function R(e, t) {
  if (ie) {
    var n = ae;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = ve), oa();
    return;
  }
  e !== null && jn(e, t);
}
var ou = ra | li, Wl = !1, Ft = /* @__PURE__ */ new WeakMap(), us = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Ii = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ new WeakSet(), cu = class {
  constructor(e, t, n, i) {
    var a, s;
    Ts(this, Ge), ue(this, "parent", void 0), ue(this, "is_pending", !1), ue(this, "transform_error", void 0), re(this, Ft, void 0), re(this, us, ie ? ve : null), re(this, un, void 0), re(this, Ti, void 0), re(this, nt, void 0), re(this, qt, null), re(this, Rt, null), re(this, Gt, null), re(this, ei, null), ue(this, "local_pending_count", 0), re(this, Pi, !1), re(this, Ii, []), ue(this, "effect_pending", null), ue(this, "effect_pending_subscriber", null), de(Ft, this, e), de(un, this, t), de(Ti, this, (r) => {
      var l = ae;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = ae.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), de(nt, this, fa(() => {
      if (ie) {
        const r = xs(g(us, this));
        oa();
        const l = he && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          B(Ge, this, du).call(this, o);
        } else l ? B(Ge, this, vu).call(this) : B(Ge, this, uu).call(this);
      } else B(Ge, this, Ul).call(this);
      if (he && t.pending) return () => {
        qn.delete(this);
      };
    }, ou)), ie && de(Ft, this, ve);
  }
  defer_effect(e) {
    g(Ii, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(qt, this));
  }
  reveal() {
    if (this.is_pending = !1, he && qn.delete(this), g(Rt, this) && oi(g(Rt, this), () => {
      de(Rt, this, null);
    }), g(ei, this)) {
      var e = Le ? gn(g(nt, this).r) : null;
      try {
        jn(g(Ft, this), g(ei, this)), de(ei, this, null);
      } finally {
        Le && bn(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g(Ii, this))
      st(t, Zt), e.push(t);
    g(Ii, this).length = 0;
  }
  update_effect_pending(e) {
    he && (this.local_pending_count += e, !(!this.effect_pending || g(Pi, this)) && (de(Pi, this, !0), Tn(() => {
      de(Pi, this, !1), this.effect_pending && Ui(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Sn || !Wl || !g(un, this).onerror && !g(un, this).failed) throw e;
    he && (K != null && K.is_fork) ? (g(qt, this) && K.skip_effect(g(qt, this)), g(Rt, this) && K.skip_effect(g(Rt, this)), g(Gt, this) && K.skip_effect(g(Gt, this)), K.oncommit(() => {
      B(Ge, this, Rn).call(this) || B(Ge, this, br).call(this, e);
    })) : B(Ge, this, br).call(this, e);
  }
};
function uu() {
  var e = ie;
  try {
    de(qt, this, xt(() => g(Ti, this).call(this, g(Ft, this))));
  } catch (t) {
    e && At(!0), this.error(t);
  }
}
function du(e) {
  const t = g(un, this).failed, { reset: n, invoke_onerror: i } = B(Ge, this, Fl).call(this, e);
  Tn(i), t && de(Gt, this, xt(() => {
    t(g(Ft, this), () => e, () => n);
  }));
}
function Fl(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!B(Ge, this, Rn).call(this)) {
      if (t) {
        Io();
        return;
      }
      t = !0, n && jo(), g(Gt, this) !== null && oi(g(Gt, this), () => {
        de(Gt, this, null);
      }), B(Ge, this, Js).call(this, () => {
        B(Ge, this, Ul).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!B(Ge, this, Rn).call(this))
        try {
          var s, r;
          n = !0, (s = (r = g(un, this)).onerror) === null || s === void 0 || s.call(r, e, i), n = !1;
        } catch (l) {
          Ut(l, g(nt, this) && g(nt, this).parent);
        }
    }
  };
}
function Rn() {
  return (g(nt, this).f & (Vr | Qa)) !== 0;
}
function vu() {
  const e = g(un, this).pending;
  !he || !e || (this.is_pending = !0, de(Rt, this, xt(() => e(g(Ft, this)))), Tn(() => {
    if (!B(Ge, this, Rn).call(this)) {
      var t = Le ? gn(g(nt, this).r) : null, n = de(ei, this, Hn()), i = Gn();
      Dt(n, i);
      try {
        de(qt, this, B(Ge, this, Js).call(this, () => xt(() => g(Ti, this).call(this, i))));
        var a = mn.ensure();
        !he || this.is_ready(a) ? this.reveal() : qn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          Ut(r, g(nt, this).parent);
        }
      } finally {
        Le && bn(t);
      }
    }
  }));
}
function Ul() {
  try {
    this.local_pending_count = 0, de(qt, this, xt(() => {
      g(Ti, this).call(this, g(Ft, this));
    }));
    const n = he ? g(un, this).pending : void 0;
    var e = mn.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = de(ei, this, Hn());
      Ks(g(qt, this), t), de(Rt, this, xt(() => n(g(Ft, this)))), qn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Js(e) {
  var t = ae, n = le, i = De;
  en(g(nt, this)), Pt(g(nt, this)), ai(g(nt, this).ctx);
  var a = Le ? gn(g(nt, this).r) : null;
  try {
    return mn.ensure(), e();
  } finally {
    en(t), Pt(n), ai(i), Le && bn(a);
  }
}
function br(e) {
  if (!Wl) return;
  he && this.is_pending && (this.is_pending = !1, qn.delete(this)), g(qt, this) && (ut(g(qt, this)), de(qt, this, null)), g(Rt, this) && (ut(g(Rt, this)), de(Rt, this, null)), g(Gt, this) && (ut(g(Gt, this)), de(Gt, this, null)), ie && (ht(g(us, this)), U(), ht(Di()));
  let t = g(un, this).failed;
  const n = (i) => {
    if (B(Ge, this, Rn).call(this)) return;
    const { reset: a, invoke_onerror: s } = B(Ge, this, Fl).call(this, i);
    s(), t && !B(Ge, this, Rn).call(this) && de(Gt, this, B(Ge, this, Js).call(this, () => {
      try {
        return xt(() => {
          var r = ae;
          r.b = this, r.f |= 128, t(g(Ft, this), () => i, () => a);
        });
      } catch (r) {
        return Ut(r, g(nt, this).parent), null;
      }
    }));
  };
  Tn(() => {
    if (!B(Ge, this, Rn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        Ut(a, g(nt, this) && g(nt, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => Ut(a, g(nt, this) && g(nt, this).parent)) : n(i);
    }
  });
}
var mr = !0;
function ge(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ni]) !== null && n !== void 0 ? n : e[Ni] = Jn(e)) && (e[Ni] = i, Mc(e, `${i}`));
}
function Ae(e, t) {
  return Xl(e, t);
}
function pu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = ie, s = ve;
  try {
    for (var r = /* @__PURE__ */ pn(i); r && (nn(r) !== 8 || Jn(r) !== "["); ) r = /* @__PURE__ */ tn(r);
    if (!r) throw Sn;
    At(!0), ht(r);
    const l = Xl(e, {
      ...t,
      anchor: r
    });
    return he && K !== null && K.commit_writes(), At(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== Sn && console.warn("Failed to hydrate: ", l), t.recover === !1 && Ko(), Cs(i), At(!1), Ae(e, t);
  } finally {
    At(a), ht(s);
  }
}
function Xl(e, t) {
  if (Le && t.renderer) {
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
  var c = void 0, u = Kc(() => {
    var h = n != null ? n : Dt(t, Gn());
    new cu(h, { pending: () => {
    } }, (m) => {
      fn({});
      var b = De;
      if (s && (b.c = s), a && (i.$$events = a), ie && ti(m, null), mr = r, c = e(m, i) || Ss(), mr = !0, ie && (ae.nodes.end = ve, ve === null || nn(ve) !== 8 || Jn(ve) !== "]"))
        throw la(), Sn;
      hn();
    }, l);
    var f = o ? null : su(t);
    return () => {
      if (f == null || f(), h !== n) {
        var m = yl(h);
        m && Tc(m, h);
      }
    };
  });
  return ds.set(c, u), c;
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
        var i = Le ? gn(g(Ca, this)) : null;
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
                var u = Hn();
                Ks(o, u), Dt(u, Gn()), g(rn, this).set(l, {
                  effect: o,
                  fragment: u
                });
              } else ut(o);
              g(ui, this).delete(l), g(wn, this).delete(l);
            };
            g($a, this) || !s ? (g(ui, this).add(l), oi(o, c, !1)) : c();
          }
        } finally {
          Le && bn(i);
        }
      }
    }), re(this, Pa, (n) => {
      for (const a of g(yn, this).keys()) (a === n || !a.linked) && g(yn, this).delete(a);
      const i = Array.from(g(yn, this).values());
      for (const [a, s] of g(rn, this)) i.includes(a) || (ut(s.effect), g(rn, this).delete(a));
    }), this.anchor = e, de($a, this, t), de(Ca, this, $);
  }
  ensure(e, t) {
    var n = K, i = bl();
    if (t && !g(wn, this).has(e) && !g(rn, this).has(e))
      if (i) {
        var a = Hn(), s = Gn();
        Dt(a, s);
        var r = xt(() => t(s));
        r.f |= Nn, n.unskip_new_effect(r), g(rn, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(wn, this).set(e, xt(() => t(this.anchor)));
    if (g(yn, this).set(n, e), i) {
      for (const [l, o] of g(wn, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(rn, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g(Aa, this)), n.ondiscard(g(Pa, this));
    } else
      ie && (this.anchor = ve), g(Aa, this).call(this, n);
  }
};
function Ve(e, t, n = !1) {
  var i;
  ie && (i = ve, oa());
  var a = new hu(e), s = n ? ra : 0;
  function r(l, o) {
    if (ie) {
      var c = xs(i);
      if (l !== parseInt(c.substring(1))) {
        var u = Di();
        ht(u), a.anchor = u, At(!1), a.ensure(l, o), At(!0);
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
    let h = t[r];
    oi(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var f = e.outrogroups;
          vs(e, aa(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else i.push(h);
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
    var u;
    s = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const h of i) s.pending.delete(h);
    ((u = e.outrogroups) !== null && u !== void 0 ? u : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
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
      Ks(s, r), s !== e.effect.last && (Ot(e, s.prev, s.next), Ot(e, e.effect.last, s), Ot(e, s, null));
    } else ut(t[a], n);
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
  var e = wr.get($ != null ? $ : kr);
  if (e) return e;
  var t = Gn();
  if ($) {
    var n = Hn();
    Dt(n, t);
  }
  return wr.set($ != null ? $ : kr, t), t;
}
function Qt(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = $;
  if (o) {
    var u = e;
    r = ie ? ht(/* @__PURE__ */ pn(u)) : Dt(u, Gn());
  }
  ie && oa();
  var h = null, f = /* @__PURE__ */ Ms(() => {
    var C = n();
    return Mi(C) ? C : C == null ? [] : aa(C);
  }), m = /* @__PURE__ */ new Map(), b = !0;
  function k(C) {
    if ((S.effect.f & 16384) === 0) {
      var E = Le ? gn(c) : null;
      try {
        S.pending.delete(C);
        var T = p(f);
        S.fallback = h, _u(S, T, r, t, i), h !== null && (T.length === 0 ? (h.f & 33554432) === 0 ? Qi(h) : (h.f ^= Nn, fi(h, null, r)) : oi(h, () => {
          h = null;
        }));
      } finally {
        Le && bn(E);
      }
      w();
    }
  }
  function v(C) {
    S.pending.delete(C), (S.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var C, E = S.effect.last; E !== null; ) {
      var T = E.prev;
      if ((E.f & 32) !== 0 && E !== h) {
        var P;
        if ((E.f & 33554432) === 0) break;
        (P = C) !== null && P !== void 0 || (C = Yl(S)), !C.has(E) && !mu(S, E) && ut(E);
      }
      E = T;
    }
  }
  var S = {
    effect: fa(() => {
      var C = p(f), E = C.length;
      let T = !1;
      ie && xs(r) === "[!" != (E === 0) && (r = Di(), ht(r), At(!1), T = !0);
      for (var P = /* @__PURE__ */ new Set(), O = K, N = bl(), ne = 0; ne < E; ne += 1) {
        ie && nn(ve) === 8 && Jn(ve) === "]" && (r = ve, T = !0, At(!1));
        var _e = C[ne], ye = i(_e, ne);
        if (0)
          var we;
        var Y = b ? null : l.get(ye);
        Y ? (Y.v && Ui(Y.v, _e), Y.i && Ui(Y.i, ne), N && O.unskip_effect(Y.e)) : (Y = yu(l, b ? r : xr(), _e, ye, ne, a, t, n), b || (Y.e.f |= Nn, N && O.unskip_new_effect(Y.e)), l.set(ye, Y)), P.add(ye);
      }
      if (E === 0 && s && !h && (b ? h = xt(() => s(r)) : (h = xt(() => s(xr())), h.f |= Nn, N && O.unskip_new_effect(h))), N && h !== null && (E === 0 ? O.unskip_effect(h) : O.skip_effect(h)), E > P.size && Lo("", "", ""), ie && E > 0 && ht(Di()), !b)
        if (m.set(O, P), N) {
          for (const [ce, Ee] of l) P.has(ce) || O.skip_effect(Ee.e);
          O.oncommit(k), O.ondiscard(v);
        } else k(O);
      T && At(!0), p(f);
    }),
    flags: t,
    items: l,
    pending: m,
    outrogroups: null,
    fallback: h
  };
  b = !1, ie && (r = ve);
}
function di(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function _u(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = di(e.effect.first), c, u = null, h, f = [], m = [], b, k, v, w;
  if (s) {
    for (w = 0; w < r; w += 1)
      if (b = t[w], k = a(b, w), v = l.get(k).e, (v.f & 33554432) === 0) {
        var S, C;
        (S = v.nodes) === null || S === void 0 || (S = S.a) === null || S === void 0 || S.measure(), ((C = h) !== null && C !== void 0 ? C : h = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (w = 0; w < r; w += 1) {
    if (b = t[w], k = a(b, w), v = l.get(k).e, e.outrogroups !== null) for (const be of e.outrogroups)
      be.pending.delete(v), be.done.delete(v);
    if ((v.f & 8192) !== 0 && (Qi(v), s)) {
      var E, T;
      (E = v.nodes) === null || E === void 0 || (E = E.a) === null || E === void 0 || E.unfix(), ((T = h) !== null && T !== void 0 ? T : h = /* @__PURE__ */ new Set()).delete(v);
    }
    if ((v.f & 33554432) !== 0)
      if (v.f ^= Nn, v === o) fi(v, null, n);
      else {
        var P = u ? u.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Ot(e, u, v), Ot(e, v, P), fi(v, P, n), u = v, f = [], m = [], o = di(u.next);
        continue;
      }
    if (v !== o) {
      if (c !== void 0 && c.has(v)) {
        if (f.length < m.length) {
          var O = m[0], N;
          u = O.prev;
          var ne = f[0], _e = f[f.length - 1];
          for (N = 0; N < f.length; N += 1) fi(f[N], O, n);
          for (N = 0; N < m.length; N += 1) c.delete(m[N]);
          Ot(e, ne.prev, _e.next), Ot(e, u, ne), Ot(e, _e, O), o = O, u = _e, w -= 1, f = [], m = [];
        } else
          c.delete(v), fi(v, o, n), Ot(e, v.prev, v.next), Ot(e, v, u === null ? e.effect.first : u.next), Ot(e, u, v), u = v;
        continue;
      }
      for (f = [], m = []; o !== null && o !== v; ) {
        var ye;
        ((ye = c) !== null && ye !== void 0 ? ye : c = /* @__PURE__ */ new Set()).add(o), m.push(o), o = di(o.next);
      }
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && f.push(v), u = v, o = di(v.next);
  }
  if (e.outrogroups !== null) {
    for (const be of e.outrogroups) if (be.pending.size === 0) {
      var we;
      vs(e, aa(be.done)), (we = e.outrogroups) === null || we === void 0 || we.delete(be);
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
        var $e, Xe;
        for (w = 0; w < ce; w += 1) {
          var lt, Pe = (lt = Y[w].nodes) === null || lt === void 0 ? void 0 : lt.a;
          Pe == null || Pe.measure(), Pe == null || Pe.capture_size();
        }
        for (w = 0; w < ce; w += 1) ($e = Y[w].nodes) === null || $e === void 0 || ($e = $e.a) === null || $e === void 0 || $e.set_position();
        for (w = 0; w < ce; w += 1) (Xe = Y[w].nodes) === null || Xe === void 0 || (Xe = Xe.a) === null || Xe === void 0 || Xe.set_transform();
      }
      bu(e, Y, Ee);
    }
  }
  s && Tn(() => {
    if (h !== void 0)
      for (v of h) {
        var be;
        (be = v.nodes) === null || be === void 0 || (be = be.a) === null || be === void 0 || be.apply();
      }
  });
}
function yu(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ $s(n, !1, !1) : ki(n) : null, c = (r & 2) !== 0 ? ki(a) : null;
  return {
    v: o,
    i: c,
    e: xt(() => (s(t, o != null ? o : n, c != null ? c : a, l), () => {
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
function $t(e, t, n, i, a, s) {
  var r = e[Za];
  if (ie || r !== n || r === void 0 || Le && $ !== null) {
    var l = gu(n, i, s);
    (!ie || l !== va(e, "class")) && (l == null ? Bs(e, "class") : t ? e.className = l : As(e, "class", l)), e[Za] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && Ic(e, o, c);
  }
  return s;
}
function Zl(e, t) {
  if ($) {
    Ns($, e, "selected", t);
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
    n(l), e.__value = l, K !== null && i.add(K);
  }), xl(() => {
    var s = t();
    if (!(e === document.activeElement && i.has(me))) {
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
          We(e, "value", null), e.value = i;
        }
        if (rs(e, "checked")) {
          var a = e.checked;
          We(e, "checked", null), e.checked = a;
        }
      }
    };
    e[hi] = n, Tn(n), $l();
  }
}
function Ia(e, t) {
  var n = zs(e);
  n.value === (n.value = t != null ? t : void 0) || $ == null && typeof t == "string" && e.value === t || Ec(e, t);
}
function $u(e, t) {
  var n = zs(e);
  n.checked !== (n.checked = t != null ? t : void 0) && $c(e, t);
}
function We(e, t, n, i) {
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
    [Mu]: $ == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Sr = /* @__PURE__ */ new Map(), Cu = /* @__PURE__ */ new Set();
function Au(e) {
  if ($) return Cu;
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
  return e === t || $ != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function Tr(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Iu(e, t) {
  if ($ != null) return !0;
  var n = Tr(e.srcset), i = Tr(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (ps(n[r][0], a) || ps(a, n[r][0])));
}
function to(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Cl(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = La(e) ? Na(s) : s, n(s), K !== null && i.add(K), await Yc(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var u = e.value.length;
        l === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (ie && e.defaultValue !== e.value || Ci(t) == null && e.value) && (n(La(e) ? Na(e.value) : e.value), K !== null && i.add(K)), Os(() => {
    var a = t();
    e === document.activeElement && i.has(me) || La(e) && a === Na(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a != null ? a : "");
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
    Ts(this, Mr), re(this, Xn, /* @__PURE__ */ new WeakMap()), re(this, ia, void 0), re(this, Ba, void 0), de(Ba, this, e);
  }
  observe(e, t) {
    var n = g(Xn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(Xn, this).set(e, n), B(Mr, this, Lu).call(this).observe(e, g(Ba, this)), () => {
      var i = g(Xn, this).get(e);
      i.delete(t), i.size === 0 && (g(Xn, this).delete(e), g(ia, this).unobserve(e));
    };
  }
};
no = io;
function Lu() {
  var e;
  return (e = g(ia, this)) !== null && e !== void 0 ? e : de(ia, this, new ResizeObserver((t) => {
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
  var a = De.r, s = ae;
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
      }, u = o.teardown;
      o.teardown = () => {
        c(), u == null || u();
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
        s ? a.source.v = r : I(a.source, r);
      }), s = !1;
    }
  return e && fs in n ? Bu(e) : p(a.source);
}
function Ru() {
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
function Ku(e) {
  var t = Li;
  try {
    return Li = !1, [e(), Li];
  } finally {
    Li = t;
  }
}
function qu(e, t, n, i) {
  var a = !ca || (n & 2) !== 0, s = (n & 8) !== 0, r = (n & 16) !== 0, l = i, o = !0, c = void 0, u = () => {
    if (r && a) {
      var P;
      return (P = c) !== null && P !== void 0 || (c = /* @__PURE__ */ mi(i)), p(c);
    }
    return o && (o = !1, l = r ? Ci(i) : i), l;
  };
  let h;
  if (s) {
    var f, m, b = Bn in e || Fr in e;
    h = (f = (m = xn(e, t)) === null || m === void 0 ? void 0 : m.set) !== null && f !== void 0 ? f : b && t in e ? (P) => e[t] = P : void 0;
  }
  var k, v = !1;
  s ? [k, v] = Ku(() => e[t]) : k = e[t], k === void 0 && i !== void 0 && (k = u(), h && (a && qo(t), h(k)));
  var w;
  if (a ? w = () => {
    var P = e[t];
    return P === void 0 ? u() : (o = !0, P);
  } : w = () => {
    var P = e[t];
    return P !== void 0 && (l = void 0), P === void 0 ? l : P;
  }, a && (n & 4) === 0) return w;
  if (h) {
    var S = e.$$legacy;
    return (function(P, O) {
      return arguments.length > 0 ? ((!a || !O || S || v) && h(O ? w() : P), P) : w();
    });
  }
  var C = !1, E = ((n & 1) !== 0 ? mi : Ms)(() => (C = !1, w()));
  s && p(E);
  var T = ae;
  return (function(P, O) {
    if (arguments.length > 0) {
      const N = O ? p(E) : a && s ? Ct(P) : P;
      return I(E, N), C = !0, l !== void 0 && (l = N), P;
    }
    return Jt && C || (T.f & 16384) !== 0 ? E.v : p(E);
  });
}
function Gu(e) {
  return new Hu(e);
}
var Cn = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), Hu = class {
  constructor(e) {
    var t, n;
    re(this, Cn, void 0), re(this, zt, void 0);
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
        var u;
        return I((u = i.get(o)) !== null && u !== void 0 ? u : a(o, c), c), Reflect.set(l, o, c);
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
    de(zt, this, e.hydrate ? pu(e.component, r) : Ae(e.component, r)), !he && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Es(), de(Cn, this, s.$$events);
    for (const l of Object.keys(g(zt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || sa(this, l, {
        get() {
          return g(zt, this)[l];
        },
        set(o) {
          g(zt, this)[l] = o;
        },
        enumerable: !0
      });
    g(zt, this).$set = (l) => {
      Object.assign(s, l);
    }, g(zt, this).$destroy = () => {
      fu(g(zt, this));
    };
  }
  $set(e) {
    g(zt, this).$set(e);
  }
  $on(e, t) {
    g(Cn, this)[e] = g(Cn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return g(Cn, this)[e].push(n), () => {
      g(Cn, this)[e] = g(Cn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    g(zt, this).$destroy();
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
        a in this.$$d || (this.$$d[a] = Ra(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = Gu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Rc(() => {
        Os(() => {
          this.$$r = !0;
          for (const a of Ys(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[a]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[a] = this.$$c[a];
            const s = Ra(a, this.$$d[a], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ra(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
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
function Ra(e, t, n, i) {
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
  var Er, Ka, $r, qa;
  ((Ka = (Er = (qa = ($r = globalThis).__svelte) !== null && qa !== void 0 ? qa : $r.__svelte = {}).v) !== null && Ka !== void 0 ? Ka : Er.v = /* @__PURE__ */ new Set()).add("5");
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
var Vu = /* @__PURE__ */ D('<span class="cp-hint svelte-43etrz"> </span>'), Wu = /* @__PURE__ */ D('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Fu = /* @__PURE__ */ D('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Uu = /* @__PURE__ */ D('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Xu(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), a = /* @__PURE__ */ te(0), s = /* @__PURE__ */ te(void 0);
  const r = /* @__PURE__ */ Wt(() => zu(p(i)));
  function l() {
    I(n, !0), I(i, ""), I(a, 0), queueMicrotask(() => {
      var b;
      return (b = p(s)) === null || b === void 0 ? void 0 : b.focus();
    });
  }
  function o() {
    I(n, !1);
  }
  function c(b) {
    const k = p(r)[b];
    if (k) {
      o();
      try {
        k.run();
      } catch (v) {
        console.warn("[CommandPalette] command failed:", v);
      }
    }
  }
  function u(b) {
    if ((b.ctrlKey || b.metaKey) && (b.key === "k" || b.key === "K")) {
      b.preventDefault(), p(n) ? o() : l();
      return;
    }
    p(n) && (b.key === "Escape" ? (b.preventDefault(), o()) : b.key === "ArrowDown" ? (b.preventDefault(), I(a, (p(a) + 1) % Math.max(p(r).length, 1))) : b.key === "ArrowUp" ? (b.preventDefault(), I(a, (p(a) - 1 + Math.max(p(r).length, 1)) % Math.max(p(r).length, 1))) : b.key === "Enter" && (b.preventDefault(), c(p(a))));
  }
  He(() => (window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u)));
  var h = ma(), f = rt(h), m = (b) => {
    var k = Uu(), v = y(k), w = d(v, 2), S = y(w);
    na(S), ii(S, (E) => I(s, E), () => p(s));
    var C = d(S, 2);
    Qt(C, 23, () => p(r), (E) => E.id, (E, T, P) => {
      var O = Wu(), N = y(O);
      let ne;
      var _e = y(N), ye = ke(_e, !0), we = d(_e, 2), Y = (ce) => {
        var Ee = Vu(), $e = ke(Ee, !0);
        Te(() => ge($e, p(T).keywords)), R(ce, Ee);
      };
      Ve(we, (ce) => {
        p(T).keywords && ce(Y);
      }), _(N), _(O), Te(() => {
        ne = $t(N, 1, "cp-item svelte-43etrz", null, ne, { active: p(P) === p(a) }), We(N, "aria-selected", p(P) === p(a)), ge(ye, p(T).title);
      }), Vl("mouseenter", N, () => I(a, p(P), !0)), H("click", N, () => c(p(P))), R(E, O);
    }, (E) => {
      var T = Fu();
      R(E, T);
    }), _(C), U(2), _(w), _(k), H("click", v, o), H("input", S, () => I(a, 0)), to(S, () => p(i), (E) => I(i, E)), R(b, k);
  };
  Ve(f, (b) => {
    p(n) && b(m);
  }), R(e, h), hn();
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
var Zu = /* @__PURE__ */ D('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), ed = /* @__PURE__ */ D('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), td = /* @__PURE__ */ D('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function nd(e, t) {
  fn(t, !0);
  const n = () => Ou(Vs, "$confirmQueue", i), [i, a] = Ru();
  let s = /* @__PURE__ */ te(""), r = /* @__PURE__ */ te(void 0), l = /* @__PURE__ */ te(void 0), o = /* @__PURE__ */ te(void 0), c = null;
  const u = /* @__PURE__ */ Wt(() => {
    var T;
    return (T = n()[0]) !== null && T !== void 0 ? T : null;
  }), h = /* @__PURE__ */ Wt(() => {
    var T;
    return ((T = p(u)) === null || T === void 0 ? void 0 : T.type) === "prompt";
  });
  function f(T) {
    Yu(T), I(s, "");
  }
  function m() {
    p(u) && f(p(h) ? p(s) : !0);
  }
  function b() {
    p(u) && f(p(h) ? null : !1);
  }
  He(() => {
    const T = p(u), P = p(l);
    if (P) {
      if (!T) {
        if (c = null, P.open) {
          const N = window.__jarvisCloseModalDialog;
          typeof N == "function" ? N(P) : P.close();
        }
        return;
      }
      if (!P.open) {
        const N = window.__jarvisOpenModalDialog;
        typeof N == "function" ? N(P) : typeof P.showModal == "function" ? P.showModal() : P.setAttribute("open", "");
      }
      if (c !== T.id)
        if (c = T.id, T.type === "prompt") {
          var O;
          I(s, (O = T.defaultValue) !== null && O !== void 0 ? O : "", !0), queueMicrotask(() => {
            var N, ne;
            (N = p(r)) === null || N === void 0 || N.focus(), (ne = p(r)) === null || ne === void 0 || ne.select();
          });
        } else queueMicrotask(() => {
          var N;
          return (N = p(o)) === null || N === void 0 ? void 0 : N.focus();
        });
    }
  }), He(() => {
    const T = p(l);
    if (!(!T || !p(u)))
      return T.__jarvisCloseHandler = b, () => {
        T.__jarvisCloseHandler === b && (T.__jarvisCloseHandler = null);
      };
  });
  function k(T) {
    T.preventDefault(), b();
  }
  function v(T) {
    T.target === p(l) && b();
  }
  function w(T) {
    T.key === "Enter" ? (T.preventDefault(), m()) : T.key === "Escape" && (T.preventDefault(), b());
  }
  var S = td(), C = y(S), E = (T) => {
    var P = ed(), O = y(P), N = ke(O, !0), ne = d(O, 2), _e = (ce) => {
      var Ee = Zu();
      na(Ee), ii(Ee, ($e) => I(r, $e), () => p(r)), to(Ee, () => p(s), ($e) => I(s, $e)), R(ce, Ee);
    };
    Ve(ne, (ce) => {
      p(h) && ce(_e);
    });
    var ye = d(ne, 2), we = y(ye), Y = d(we, 2);
    ii(Y, (ce) => I(o, ce), () => p(o)), _(ye), _(P), Te(() => ge(N, p(u).message)), H("click", we, b), H("click", Y, m), R(T, P);
  };
  Ve(C, (T) => {
    p(u) && T(E);
  }), _(S), ii(S, (T) => I(l, T), () => p(l)), Te(() => {
    var T;
    return We(S, "aria-label", ((T = p(u)) === null || T === void 0 ? void 0 : T.message) || "Xác nhận");
  }), Vl("cancel", S, k), H("click", S, v), H("keydown", S, w), R(e, S), hn(), a();
}
_n(["click", "keydown"]);
var id = /* @__PURE__ */ D("<!> <!> <!>", 1);
function ad(e) {
  var t = id(), n = rt(t);
  var i = d(n, 2);
  Xu(i, {});
  var a = d(i, 2);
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
var Me = gd();
function lo(e) {
  return ms.add(e), () => ms.delete(e);
}
function bd() {
  return { ...Me.state };
}
var md = {
  min: gs,
  max: bs,
  default: ro
}, _d = /* @__PURE__ */ D("<span>Dừng</span> 🛑", 1), yd = /* @__PURE__ */ D('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), wd = /* @__PURE__ */ D('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function kd(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ te(null), i = /* @__PURE__ */ Wt(() => Me.state.composerSending);
  function a() {
    const v = p(n);
    v && (v.style.height = "auto", v.style.height = Math.min(v.scrollHeight, 150) + "px");
  }
  function s() {
    var v, w;
    const S = p(n);
    if (S) {
      try {
        localStorage.setItem("jarvis_draft", S.value);
      } catch (C) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }
  function r(v) {
    const w = p(n);
    if (w && v.key === "Enter") {
      var S, C;
      const P = w.value.trim();
      if (P.startsWith("/") && (!((S = (C = window).executeChatSlashCommand) === null || S === void 0) && S.call(C, P))) {
        var E, T;
        v.preventDefault(), w.value = "", w.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (O) {
        }
        (E = (T = window).updateTokenCount) === null || E === void 0 || E.call(T);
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
  He(() => {
    var v, w;
    if (p(n)) {
      try {
        p(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (S) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }), He(() => {
    const v = (w) => {
      const S = w.detail;
      typeof S != "string" || !p(n) || (p(n).value = S, p(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), He(() => {
    const v = () => {
      var w, S;
      if (p(n)) {
        p(n).value = "", p(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (C) {
        }
        (w = (S = window).updateTokenCount) === null || w === void 0 || w.call(S);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = wd(), u = y(c);
  ii(u, (v) => I(n, v), () => p(n));
  var h = d(u, 2);
  let f;
  var m = y(h), b = (v) => {
    var w = _d();
    U(), R(v, w);
  }, k = (v) => {
    var w = yd();
    U(2), R(v, w);
  };
  Ve(m, (v) => {
    p(i) ? v(b) : v(k, -1);
  }), _(h), _(c), Te(() => f = $t(h, 1, "svelte-1wgvafh", null, f, { "send-danger": p(i) })), H("input", u, s), H("keydown", u, r), H("click", h, l), R(e, c), hn();
}
_n([
  "input",
  "keydown",
  "click"
]);
var xd = /* @__PURE__ */ D('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Sd = /* @__PURE__ */ D('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Td = /* @__PURE__ */ D('<div class="citation-source-meta"> </div>'), Md = /* @__PURE__ */ D('<pre class="citation-source-passage"> </pre>'), Ed = /* @__PURE__ */ D('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), $d = /* @__PURE__ */ D('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), Cd = /* @__PURE__ */ D('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), Ad = /* @__PURE__ */ D('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), Pd = /* @__PURE__ */ D(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), Id = /* @__PURE__ */ D('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Nr = /* @__PURE__ */ D("<li><code> </code> </li>"), Ld = /* @__PURE__ */ D('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Nd = /* @__PURE__ */ D('<div class="agent-result"> </div>'), Bd = /* @__PURE__ */ D('<button class="link-btn">xoá</button>'), Od = /* @__PURE__ */ D('<li class="muted">Chưa có bước nào.</li>'), Rd = /* @__PURE__ */ D(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Kd = /* @__PURE__ */ D('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function qd(e, t) {
  fn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(!1), r = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(Ct([])), o = /* @__PURE__ */ te("(12*8+5)/2"), c = /* @__PURE__ */ te(0), u = /* @__PURE__ */ te(""), h = /* @__PURE__ */ te(!1), f = /* @__PURE__ */ te(""), m = /* @__PURE__ */ te(""), b = /* @__PURE__ */ te(""), k = /* @__PURE__ */ te(null);
  const v = /* @__PURE__ */ Wt(() => Me.state.panelTab), w = /* @__PURE__ */ Wt(() => Me.state.agentTrace), S = /* @__PURE__ */ Wt(() => C(p(m)));
  function C(A) {
    const G = String(A || "").trim();
    return G ? /^<!doctype\s+html/i.test(G) || /^<html[\s>]/i.test(G) ? G : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + G.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  He(() => {
    const A = () => {
      try {
        var G, z;
        I(h, !!(!((G = window.JarvisAgentChat) === null || G === void 0 || (z = G.isEnabled) === null || z === void 0) && z.call(G)));
      } catch (xe) {
        I(h, !1);
      }
    };
    return A(), window.addEventListener("jarvis:agent-mode", A), () => window.removeEventListener("jarvis:agent-mode", A);
  });
  function E(A) {
    var G, z, xe, qe;
    const Ne = A.currentTarget.checked;
    (G = window.JarvisAgentChat) === null || G === void 0 || (z = G.setEnabled) === null || z === void 0 || z.call(G, Ne), I(h, !!(!((xe = window.JarvisAgentChat) === null || xe === void 0 || (qe = xe.isEnabled) === null || qe === void 0) && qe.call(xe)));
  }
  He(() => {
    try {
      I(a, localStorage.getItem(n) || "", !0);
    } catch (A) {
    }
  });
  const T = /* @__PURE__ */ Wt(() => p(a).trim() ? p(a).trim().split(/\s+/).length : 0);
  function P(A) {
    I(a, A.currentTarget.value, !0);
    try {
      localStorage.setItem(n, p(a));
    } catch (G) {
    }
  }
  function O() {
    const A = p(a).trim();
    A && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: A }));
  }
  function N() {
    I(a, "");
    try {
      localStorage.removeItem(n);
    } catch (A) {
    }
  }
  He(() => {
    try {
      const A = localStorage.getItem(i) || "";
      A && (I(f, A, !0), I(m, A, !0));
    } catch (A) {
    }
  }), He(() => {
    const A = (G) => {
      const z = G.detail, xe = typeof z == "string" ? z : z && typeof z == "object" && (z.html || z.code) || "";
      if (!(typeof xe != "string" || !xe.trim())) {
        I(k, null), I(f, xe, !0), I(m, xe, !0), I(b, typeof z == "object" && z && z.title ? String(z.title) : "", !0);
        try {
          localStorage.setItem(i, xe);
        } catch (qe) {
        }
        Me.setPanelTab("preview"), Me.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", A), () => window.removeEventListener("jarvis:artifact-open", A);
  }), He(() => {
    const A = (G) => {
      const z = G.detail;
      !z || typeof z != "object" || (I(k, {
        index: Number(z.index) || 1,
        kind: z.kind === "web" ? "web" : "rag",
        title: String(z.title || "Nguồn"),
        url: String(z.url || ""),
        passage: String(z.passage || ""),
        source: String(z.source || "")
      }, !0), Me.setPanelTab("preview"), Me.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", A), () => window.removeEventListener("jarvis:citation-open", A);
  });
  function ne() {
    I(k, null);
  }
  function _e(A) {
    I(f, A.currentTarget.value, !0);
    try {
      p(f) ? localStorage.setItem(i, p(f)) : localStorage.removeItem(i);
    } catch (G) {
    }
  }
  function ye() {
    I(m, p(f).trim(), !0);
    try {
      p(m) ? localStorage.setItem(i, p(m)) : localStorage.removeItem(i);
    } catch (A) {
    }
  }
  function we() {
    I(f, ""), I(m, ""), I(b, "");
    try {
      localStorage.removeItem(i);
    } catch (A) {
    }
  }
  function Y() {
    const A = window.JarvisAgent;
    if (!A) {
      I(l, [], !0), I(c, 0);
      return;
    }
    try {
      var G, z;
      I(l, ((G = A.listTools) === null || G === void 0 ? void 0 : G.call(A)) || [], !0), I(c, (((z = A.mcpServers) === null || z === void 0 ? void 0 : z.call(A)) || []).length, !0);
    } catch (xe) {
      I(l, [], !0), I(c, 0);
    }
  }
  He(() => {
    p(v) === "agent" && Y();
  });
  async function ce() {
    const A = window.JarvisAgent;
    if (!A) {
      I(u, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    I(u, "…");
    const G = await A.runTool("calculate", { expression: p(o) });
    I(u, G.ok ? `= ${G.result.value}` : `Lỗi: ${G.error}`, !0), Me.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: p(o) },
      result: p(u),
      ok: !!G.ok
    });
  }
  function Ee() {
    Me.clearAgentTrace();
  }
  function $e(A) {
    A.preventDefault(), I(s, !0), A.currentTarget.setPointerCapture(A.pointerId);
  }
  function Xe(A) {
    if (!p(s) || !p(r)) return;
    const G = p(r).parentElement;
    G && Me.setRightPanelWidth(G.getBoundingClientRect().right - A.clientX);
  }
  function lt(A) {
    var G, z;
    I(s, !1), (G = (z = A.currentTarget).releasePointerCapture) === null || G === void 0 || G.call(z, A.pointerId);
  }
  var Pe = Kd();
  $t(Pe, 1, "side-panel", null, {}, { open });
  var be = y(Pe);
  let ot;
  var dt = d(be, 2), gt = y(dt), vt = y(gt);
  let It;
  var bt = d(vt, 2);
  let Lt;
  var L = d(bt, 2);
  let q;
  _(gt);
  var se = d(gt, 2);
  _(dt);
  var J = d(dt, 2), W = (A) => {
    var G = xd(), z = rt(G);
    vr(z);
    var xe = d(z, 2), qe = y(xe), Ne = ke(qe), je = d(qe, 2), Je = y(je), Qe = d(Je, 2);
    _(je), _(xe), Te(() => {
      var Ye;
      Ia(z, p(a)), ge(Ne, `${(Ye = p(T)) !== null && Ye !== void 0 ? Ye : ""} từ`);
    }), H("input", z, P), H("click", Je, O), H("click", Qe, N), R(A, G);
  }, Z = (A) => {
    var G = ma(), z = rt(G), xe = (Ne) => {
      var je = Cd(), Je = y(je), Qe = y(Je), Ye = ke(Qe), mt = d(Qe, 2), at = y(mt), _t = (fe) => {
        var Be = Sd();
        Te(() => We(Be, "href", p(k).url)), R(fe, Be);
      };
      Ve(at, (fe) => {
        p(k).url && fe(_t);
      });
      var x = d(at, 2);
      _(mt), _(Je);
      var M = d(Je, 2), j = y(M), F = ke(j, !0), Q = d(j, 2), pe = (fe) => {
        var Be = Td(), yt = ke(Be, !0);
        Te(() => ge(yt, p(k).source)), R(fe, Be);
      };
      Ve(Q, (fe) => {
        p(k).source && fe(pe);
      });
      var Ce = d(Q, 2), Nt = (fe) => {
        var Be = Md(), yt = ke(Be, !0);
        Te(() => ge(yt, p(k).passage)), R(fe, Be);
      }, Ze = (fe) => {
        var Be = Ed();
        R(fe, Be);
      };
      Ve(Ce, (fe) => {
        p(k).passage ? fe(Nt) : p(k).url || fe(Ze, 1);
      });
      var et = d(Ce, 2), pt = (fe) => {
        var Be = $d(), yt = ke(Be, !0);
        Te(() => {
          We(Be, "href", p(k).url), ge(yt, p(k).url);
        }), R(fe, Be);
      };
      Ve(et, (fe) => {
        p(k).url && fe(pt);
      }), _(M), _(je), Te(() => {
        var fe;
        ge(Ye, `🔗 Nguồn [${(fe = p(k).index) !== null && fe !== void 0 ? fe : ""}]`), ge(F, p(k).title);
      }), H("click", x, ne), R(Ne, je);
    }, qe = (Ne) => {
      var je = Id(), Je = y(je), Qe = d(y(Je), 2), Ye = y(Qe), mt = d(Ye, 2);
      _(Qe), _(Je);
      var at = d(Je, 2);
      vr(at);
      var _t = d(at, 2), x = (j) => {
        var F = Ad(), Q = ke(F);
        Te(() => {
          We(Q, "title", p(b) || "Xem trước artifact"), We(Q, "srcdoc", p(S));
        }), R(j, F);
      }, M = (j) => {
        var F = Pd();
        R(j, F);
      };
      Ve(_t, (j) => {
        p(m) ? j(x) : j(M, -1);
      }), _(je), Te(() => Ia(at, p(f))), H("click", Ye, ye), H("click", mt, we), H("input", at, _e), H("keydown", at, (j) => {
        (j.ctrlKey || j.metaKey) && j.key === "Enter" && (j.preventDefault(), ye());
      }), R(Ne, je);
    };
    Ve(z, (Ne) => {
      p(k) ? Ne(xe) : Ne(qe, -1);
    }), R(A, G);
  }, Ie = (A) => {
    var G = Rd(), z = y(G), xe = y(z), qe = y(xe);
    na(qe), U(2), _(xe), U(2), _(z);
    var Ne = d(z, 2), je = y(Ne), Je = ke(je), Qe = d(je, 2), Ye = y(Qe);
    Qt(Ye, 17, () => p(l), (ee) => ee.name, (ee, Se) => {
      var Oe = Nr(), Bt = y(Oe), St = ke(Bt, !0), En = d(Bt);
      _(Oe), Te(() => {
        var sn;
        ge(St, p(Se).name), ge(En, ` — ${(sn = p(Se).description) !== null && sn !== void 0 ? sn : ""}`);
      }), R(ee, Oe);
    });
    var mt = d(Ye, 2), at = (ee) => {
      var Se = Ld();
      R(ee, Se);
    };
    Ve(mt, (ee) => {
      p(l).length === 0 && ee(at);
    }), _(Qe), _(Ne);
    var _t = d(Ne, 2), x = d(y(_t), 2), M = y(x);
    na(M);
    var j = d(M, 2);
    _(x);
    var F = d(x, 2), Q = (ee) => {
      var Se = Nd(), Oe = ke(Se, !0);
      Te(() => ge(Oe, p(u))), R(ee, Se);
    };
    Ve(F, (ee) => {
      p(u) && ee(Q);
    }), _(_t);
    var pe = d(_t, 2), Ce = y(pe), Nt = y(Ce), Ze = d(Nt), et = (ee) => {
      var Se = Bd();
      H("click", Se, Ee), R(ee, Se);
    };
    Ve(Ze, (ee) => {
      p(w).length && ee(et);
    }), _(Ce);
    var pt = d(Ce, 2), fe = y(pt);
    Qt(fe, 17, () => p(w), Ql, (ee, Se) => {
      var Oe = Nr();
      let Bt;
      var St = y(Oe), En = ke(St, !0), sn = d(St);
      _(Oe), Te((zn) => {
        Bt = $t(Oe, 1, "", null, Bt, { err: p(Se).ok === !1 }), ge(En, p(Se).tool || p(Se).step), ge(sn, ` → ${zn != null ? zn : ""}`);
      }, [() => String(p(Se).result).slice(0, 120)]), R(ee, Oe);
    });
    var Be = d(fe, 2), yt = (ee) => {
      var Se = Od();
      R(ee, Se);
    };
    Ve(Be, (ee) => {
      p(w).length === 0 && ee(yt);
    }), _(pt), _(pe), _(G), Te(() => {
      var ee, Se, Oe;
      $u(qe, p(h)), ge(Je, `Tool đã đăng ký (${(ee = p(l).length) !== null && ee !== void 0 ? ee : ""}) · MCP server: ${(Se = p(c)) !== null && Se !== void 0 ? Se : ""}`), Ia(M, p(o)), ge(Nt, `Trace (${(Oe = p(w).length) !== null && Oe !== void 0 ? Oe : ""}) `);
    }), H("change", qe, E), H("input", M, (ee) => I(o, ee.currentTarget.value, !0)), H("keydown", M, (ee) => ee.key === "Enter" && ce()), H("click", j, ce), R(A, G);
  };
  Ve(J, (A) => {
    p(v) === "notes" ? A(W) : p(v) === "preview" ? A(Z, 1) : A(Ie, -1);
  }), _(Pe), ii(Pe, (A) => I(r, A), () => p(r)), Te(() => {
    var A;
    ot = $t(be, 1, "panel-resize-handle", null, ot, { dragging: p(s) }), We(be, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(A = md.min) !== null && A !== void 0 ? A : ""}px)`), It = $t(vt, 1, "panel-tab", null, It, { active: p(v) === "notes" }), We(vt, "aria-selected", p(v) === "notes"), Lt = $t(bt, 1, "panel-tab", null, Lt, { active: p(v) === "agent" }), We(bt, "aria-selected", p(v) === "agent"), q = $t(L, 1, "panel-tab", null, q, { active: p(v) === "preview" }), We(L, "aria-selected", p(v) === "preview");
  }), H("pointerdown", be, $e), H("pointermove", be, Xe), H("pointerup", be, lt), H("click", vt, () => Me.setPanelTab("notes")), H("click", bt, () => Me.setPanelTab("agent")), H("click", L, () => Me.setPanelTab("preview")), H("click", se, () => Me.setRightPanelOpen(!1)), R(e, Pe), hn();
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
var Gd = [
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
var tt = Hd();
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
  e === "sessions" ? tt.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? tt.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? tt.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? tt.activeId = t != null ? t : null : e === "sessionFilter" && (tt.sessionFilter = t == null ? "" : String(t));
}
function jd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of Gd) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => tt[t],
        set: (n) => Br(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: tt,
      snapshot: Dd,
      get: (t) => tt[t],
      set: (t, n) => Br(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Jd = /* @__PURE__ */ D("<option>(Không có phiên khớp)</option>"), zd = /* @__PURE__ */ D("<option> </option>"), Vd = /* @__PURE__ */ D('<button type="button"> </button>'), Wd = /* @__PURE__ */ D('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select" style="display: none"><!></select> <div id="session-list" class="session-list" role="list"></div> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div style="display: none"><select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Fd(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(!1), a = /* @__PURE__ */ te(Ct([])), s = /* @__PURE__ */ te("Đang tải…");
  function r(L) {
    const q = [], se = window;
    let J = null;
    try {
      var W;
      J = ((W = se.getModelMeta) === null || W === void 0 || (W = W.call(se, L)) === null || W === void 0 ? void 0 : W.model) || null;
    } catch (G) {
      J = null;
    }
    const Z = String(L || "").toLowerCase();
    ((Array.isArray(J == null ? void 0 : J.inputModalities) ? J.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(Z)) && q.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ie = !!J && (Array.isArray(J.thinkingLevels) || !!J.reasoning || !!J.reasoningBudgets || Array.isArray(J.levels) && J.noReasoning !== !0 || !!J.nvThinking), A = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(Z);
    return (Ie || A) && q.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(Z) && q.push({
      text: "Fast",
      cls: "b-fast"
    }), q.slice(0, 3);
  }
  function l() {
    const L = p(n);
    if (!L) return;
    const q = L.options[L.selectedIndex];
    I(s, q ? q.textContent.trim() : "Chọn model", !0);
  }
  function o() {
    const L = p(n);
    if (!L) return;
    const q = [], se = (J, W) => ({
      value: J.value,
      label: J.textContent.trim(),
      provider: W,
      badges: r(J.value)
    });
    Array.from(L.children).forEach((J) => {
      if (J.tagName === "OPTGROUP") {
        const W = J, Z = Array.from(W.querySelectorAll("option")).map((Ie) => se(Ie, Ie.dataset.provider || ""));
        q.push({
          label: W.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || W.label,
          count: Z.length,
          items: Z
        });
      } else if (J.tagName === "OPTION") {
        const W = J;
        let Z = q.find((Ie) => Ie.label === "Khác");
        Z || (Z = {
          label: "Khác",
          count: 0,
          items: []
        }, q.push(Z)), Z.items.push(se(W, W.dataset.provider || "")), Z.count = Z.items.length;
      }
    }), I(a, q, !0), l();
  }
  function c(L, q) {
    return L ? String(L.name || "").toLowerCase().includes(q) ? !0 : (L.his || []).some((se) => String(se.model || "").toLowerCase().includes(q) ? !0 : String(se.text || "").toLowerCase().includes(q)) : !1;
  }
  const u = /* @__PURE__ */ Wt(() => {
    const L = (tt.sessionFilter || "").trim().toLowerCase(), q = tt.sessions || [];
    let se = q;
    if (L) {
      const J = q.filter((Z) => c(Z, L)), W = q.find((Z) => Z.id === tt.activeId);
      se = W && !J.includes(W) ? [W, ...J] : J;
    }
    return se.map((J) => {
      var W, Z;
      const Ie = J.pinned ? "📌 " : J.color ? "● " : "";
      return {
        id: String((W = J.id) !== null && W !== void 0 ? W : ""),
        label: `${Ie}${(Z = J.name) !== null && Z !== void 0 ? Z : ""}`
      };
    });
  }), h = /* @__PURE__ */ Wt(() => {
    const L = tt.sessions.find((J) => J.id === tt.activeId), q = window.apiKeys, se = (L == null ? void 0 : L.engine) === "interactions" && (L != null && L.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(q) ? q.indexOf(L.assignedApiKey) : -1) + 1}` : "";
    return `${tt.chatHistory.length} tin nhắn${se}`;
  });
  He(() => {
    const L = tt.activeId, q = document.getElementById("session-select");
    q && L && q.value !== L && (q.value = L);
  }), He(() => (window.__jarvisRefreshModelPicker = l, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function f() {
    I(i, !1);
  }
  He(() => {
    let L = null, q = 0, se = !1;
    const J = () => {
      if (se) return;
      const W = document.getElementById("model-select");
      if (!W) {
        q++ < 50 && setTimeout(J, 100);
        return;
      }
      I(n, W, !0), o(), L = new MutationObserver(() => o()), L.observe(W, {
        childList: !0,
        subtree: !0
      }), W.addEventListener("change", l);
    };
    return J(), () => {
      se = !0, L && L.disconnect();
      const W = document.getElementById("model-select");
      W && W.removeEventListener("change", l);
    };
  }), He(() => {
    if (!p(i)) return;
    const L = (q) => {
      const se = document.getElementById("model-picker");
      se && !se.contains(q.target) && f();
    };
    return document.addEventListener("click", L, !0), () => document.removeEventListener("click", L, !0);
  });
  var m = Wd(), b = d(y(m), 2), k = d(y(b), 2), v = d(y(k), 2), w = y(v), S = (L) => {
    var q = Jd();
    q.value = q.__value = "", R(L, q);
  }, C = (L) => {
    var q = ma(), se = rt(q);
    Qt(se, 17, () => p(u), (J) => J.id, (J, W) => {
      var Z = zd(), Ie = ke(Z, !0), A = {};
      Te(() => {
        if (Zl(Z, p(W).id === tt.activeId), ge(Ie, p(W).label), A !== (A = p(W).id)) {
          var G;
          Z.value = (G = Z.__value = A) !== null && G !== void 0 ? G : "";
        }
      }), R(J, Z);
    }), R(L, q);
  };
  Ve(w, (L) => {
    p(u).length === 0 ? L(S) : L(C, -1);
  }), _(v);
  var E = d(v, 2);
  Qt(E, 21, () => p(u), (L) => L.id, (L, q) => {
    var se = Vd();
    let J;
    var W = ke(se, !0);
    Te(() => {
      J = $t(se, 1, "session-list-item", null, J, { active: p(q).id === tt.activeId }), ge(W, p(q).label);
    }), H("click", se, () => {
      var Z, Ie;
      return (Z = (Ie = window).switchSess) === null || Z === void 0 ? void 0 : Z.call(Ie, p(q).id);
    }), R(L, se);
  }), _(E);
  var T = d(E, 4), P = d(y(T), 4), O = y(P), N = y(O);
  N.value = N.__value = "tavily";
  var ne = d(N);
  ne.value = ne.__value = "serper", _(O), _(P), U(12), _(T);
  var _e = d(T, 2), ye = d(_e, 2), we = d(y(ye), 2), Y = y(we);
  Y.value = Y.__value = "stream";
  var ce = d(Y);
  ce.value = ce.__value = "interactions", _(we);
  var Ee = d(we, 2), $e = y(Ee);
  $e.value = $e.__value = "minimal";
  var Xe = d($e);
  Xe.value = Xe.__value = "low";
  var lt = d(Xe);
  lt.value = lt.__value = "medium";
  var Pe = d(lt);
  Pe.value = Pe.__value = "high", _(Ee);
  var be = d(Ee, 2), ot = y(be);
  ot.value = ot.__value = "auto", _(be), U(2), _(ye), U(6), _(k), _(b);
  var dt = d(b, 2), gt = y(dt), vt = ke(gt, !0), It = d(gt, 2), bt = y(It), Lt = d(bt, 2);
  U(2), _(It), _(dt), _(m), Te(() => ge(vt, p(h))), H("click", _e, () => {
    var L, q;
    return (L = (q = window).openKnowledgeModal) === null || L === void 0 ? void 0 : L.call(q);
  }), H("click", bt, () => {
    var L, q;
    return (L = (q = window).openCloudSyncModal) === null || L === void 0 ? void 0 : L.call(q);
  }), H("click", Lt, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), R(e, m), hn();
}
_n(["click"]);
var Ud = /* @__PURE__ */ D("<span> </span>"), Xd = /* @__PURE__ */ D('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Qd = /* @__PURE__ */ D('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Yd = /* @__PURE__ */ D('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button></div> <div class="header-center"><div class="model-picker header-model-picker" id="header-model-picker"><button type="button" id="header-model-trigger" class="model-picker-trigger header-model-trigger" aria-haspopup="listbox" aria-controls="header-model-popover"><span class="model-picker-label"> </span> <span id="header-thinking-badge" class="header-thinking-badge" aria-label="Mức suy luận hiện tại"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="header-model-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="header-model-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div> <div class="header-thinking-row"><label for="header-thinking-level" class="field-label">Mức suy luận:</label> <select id="header-thinking-level" class="modern-select"><option>Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div></div></div></div> <div class="header-right"><button id="btn-new-chat" class="icon-btn" type="button" title="Phiên chat mới" aria-label="Phiên chat mới"><svg class="icon" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button>  <button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container" style="display: none"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Zd(e, t) {
  fn(t, !0);
  let n = /* @__PURE__ */ te("…");
  He(() => {
    const x = document.querySelector('meta[name="jarvis-app-version"]');
    x && I(n, x.getAttribute("content") || "…", !0);
  });
  let i = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(Ct([])), r = /* @__PURE__ */ te("Đang tải…"), l = /* @__PURE__ */ te("minimal");
  const o = {
    minimal: "Min",
    low: "Low",
    medium: "Med",
    high: "High",
    xhigh: "XHigh"
  };
  function c(x) {
    return o[x] || x;
  }
  function u(x) {
    const M = [], j = window;
    let F = null;
    try {
      var Q;
      F = ((Q = j.getModelMeta) === null || Q === void 0 || (Q = Q.call(j, x)) === null || Q === void 0 ? void 0 : Q.model) || null;
    } catch (Ze) {
      F = null;
    }
    const pe = String(x || "").toLowerCase();
    ((Array.isArray(F == null ? void 0 : F.inputModalities) ? F.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(pe)) && M.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ce = !!F && (Array.isArray(F.thinkingLevels) || !!F.reasoning || !!F.reasoningBudgets || Array.isArray(F.levels) && F.noReasoning !== !0 || !!F.nvThinking), Nt = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(pe);
    return (Ce || Nt) && M.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(pe) && M.push({
      text: "Fast",
      cls: "b-fast"
    }), M.slice(0, 3);
  }
  function h() {
    const x = p(i);
    if (!x) return;
    const M = x.options[x.selectedIndex];
    I(r, M ? M.textContent.trim() : "Chọn model", !0), w();
  }
  function f() {
    const x = p(i);
    if (!x) return;
    const M = [], j = (F, Q) => ({
      value: F.value,
      label: F.textContent.trim(),
      provider: Q,
      badges: u(F.value)
    });
    Array.from(x.children).forEach((F) => {
      if (F.tagName === "OPTGROUP") {
        const Q = F, pe = Array.from(Q.querySelectorAll("option")).map((Ce) => j(Ce, Ce.dataset.provider || ""));
        M.push({
          label: Q.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || Q.label,
          count: pe.length,
          items: pe
        });
      } else if (F.tagName === "OPTION") {
        const Q = F;
        let pe = M.find((Ce) => Ce.label === "Khác");
        pe || (pe = {
          label: "Khác",
          count: 0,
          items: []
        }, M.push(pe)), pe.items.push(j(Q, Q.dataset.provider || "")), pe.count = pe.items.length;
      }
    }), I(s, M, !0), h();
  }
  function m(x, M) {
    const j = p(i);
    if (!j) return;
    const F = Array.from(j.options), Q = F.find((Ce) => Ce.value === x && (!M || Ce.dataset.provider === M)) || F.find((Ce) => Ce.value === x);
    if (!Q) return;
    j.selectedIndex = F.indexOf(Q), j.dispatchEvent(new Event("change", { bubbles: !0 })), h(), k();
    const pe = window;
    typeof pe.renderKeyPoolMenu == "function" && pe.renderKeyPoolMenu();
  }
  function b() {
    I(a, !0), f(), w();
  }
  function k() {
    I(a, !1);
  }
  function v() {
    p(a) ? k() : b();
  }
  function w() {
    const x = document.getElementById("thinking-level");
    x && I(l, x.value || p(l), !0);
  }
  function S(x) {
    const M = x.target.value;
    I(l, M, !0);
    const j = document.getElementById("thinking-level");
    j && j.value !== M && (j.value = M, j.dispatchEvent(new Event("change", { bubbles: !0 })));
  }
  He(() => {
    let x = null, M = 0, j = !1;
    const F = () => {
      if (j) return;
      const Q = document.getElementById("model-select");
      if (!Q) {
        M++ < 50 && setTimeout(F, 100);
        return;
      }
      I(i, Q, !0), f(), x = new MutationObserver(() => f()), x.observe(Q, {
        childList: !0,
        subtree: !0
      }), Q.addEventListener("change", h);
      const pe = document.getElementById("thinking-level");
      pe && (w(), pe.addEventListener("change", w));
    };
    return F(), window.__jarvisRefreshHeaderModelPicker = h, window.__jarvisRefreshHeaderThinking = () => {
      w();
    }, () => {
      j = !0, x && x.disconnect();
      const Q = document.getElementById("model-select");
      Q && Q.removeEventListener("change", h);
      const pe = document.getElementById("thinking-level");
      pe && pe.removeEventListener("change", w), delete window.__jarvisRefreshHeaderModelPicker, delete window.__jarvisRefreshHeaderThinking;
    };
  }), He(() => {
    if (!p(a)) return;
    const x = (M) => {
      const j = document.getElementById("header-model-picker");
      j && !j.contains(M.target) && k();
    };
    return document.addEventListener("click", x, !0), () => document.removeEventListener("click", x, !0);
  });
  var C = Yd(), E = rt(C), T = d(y(E), 2), P = y(T), O = y(P), N = y(O), ne = ke(N, !0), _e = d(N, 2), ye = ke(_e, !0);
  U(2), _(O);
  var we = d(O, 2);
  let Y;
  var ce = y(we), Ee = y(ce), $e = ke(Ee), Xe = d(Ee, 2), lt = ke(Xe);
  _(ce);
  var Pe = d(ce, 2);
  Qt(Pe, 21, () => p(s), (x) => x.label, (x, M) => {
    var j = Qd(), F = rt(j), Q = y(F), pe = d(Q), Ce = ke(pe);
    _(F);
    var Nt = d(F, 2);
    Qt(Nt, 17, () => p(M).items, (Ze) => Ze.provider + "::" + Ze.value, (Ze, et) => {
      var pt = Xd(), fe = y(pt), Be = ke(fe, !0), yt = d(fe, 2);
      Qt(yt, 21, () => p(et).badges, (ee) => ee.text, (ee, Se) => {
        var Oe = Ud(), Bt = ke(Oe, !0);
        Te(() => {
          var St;
          $t(Oe, 1, `mbadge ${(St = p(Se).cls) !== null && St !== void 0 ? St : ""}`), ge(Bt, p(Se).text);
        }), R(ee, Oe);
      }), _(yt), _(pt), Te(() => {
        var ee;
        We(pt, "aria-selected", p(et).value === ((ee = p(i)) === null || ee === void 0 ? void 0 : ee.value)), ge(Be, p(et).label);
      }), H("click", pt, () => m(p(et).value, p(et).provider)), R(Ze, pt);
    }), Te(() => {
      var Ze, et;
      ge(Q, `${(Ze = p(M).label) !== null && Ze !== void 0 ? Ze : ""} `), ge(Ce, `(${(et = p(M).items.length) !== null && et !== void 0 ? et : ""})`);
    }), R(x, j);
  }), _(Pe);
  var be = d(Pe, 2), ot = d(y(be), 2), dt = y(ot);
  dt.value = dt.__value = "minimal";
  var gt = d(dt);
  gt.value = gt.__value = "low";
  var vt = d(gt);
  vt.value = vt.__value = "medium";
  var It = d(vt);
  It.value = It.__value = "high", _(ot), ku(ot), _(be), _(we), _(P), _(T);
  var bt = d(T, 2), Lt = y(bt), L = d(Lt, 2), q = d(L, 2), se = d(q, 2), J = d(se, 2), W = y(J), Z = d(W, 2), Ie = d(y(Z), 4), A = d(Ie, 2), G = d(A, 2);
  U(6), _(Z), _(J), _(bt), _(E);
  var z = d(E, 10), xe = d(y(z), 2), qe = d(y(xe), 10), Ne = d(qe, 2), je = d(Ne, 2);
  _(xe);
  var Je = d(xe, 2), Qe = y(Je), Ye = d(Qe, 2), mt = d(Ye, 2), at = d(mt, 2), _t = d(at, 2);
  _(Je), U(6), _(z), Te((x, M, j) => {
    We(O, "aria-expanded", p(a)), ge(ne, p(r)), ge(ye, x), Y = $t(we, 1, "model-picker-popover header-model-popover", null, Y, { open: p(a) }), ge($e, `Google: ${M != null ? M : ""} key`), ge(lt, `${j != null ? j : ""} model`);
  }, [
    () => c(p(l)),
    () => (() => {
      try {
        let M = 0;
        for (let j = 1; j <= 10; j++) {
          var x;
          (((x = window.localStorage) === null || x === void 0 ? void 0 : x.getItem(`jarvis_api_${j}`)) || "").trim() && M++;
        }
        return M;
      } catch (M) {
        return 0;
      }
    })(),
    () => p(s).reduce((x, M) => x + M.items.length, 0)
  ]), H("click", O, v), H("keydown", we, (x) => {
    x.key === "Escape" && (x.preventDefault(), k());
  }), H("change", ot, S), xu(ot, () => p(l), (x) => I(l, x)), H("click", Lt, () => {
    var x, M;
    return (x = (M = window).newSess) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", L, () => {
    var x, M;
    return (x = (M = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", q, () => {
    var x, M;
    return (x = (M = window).startLiveVoiceCall) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", se, () => {
    var x, M;
    return (x = (M = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", W, () => {
    var x, M;
    return (x = (M = window).toggleHeaderMore) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", Ie, () => {
    var x, M;
    return (x = (M = window).openLiveTranslateModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", A, () => {
    var x, M;
    return (x = (M = window).openDailyBriefing) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", G, () => {
    var x, M;
    return (x = (M = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", qe, () => {
    var x, M;
    return (x = (M = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", Ne, () => {
    var x, M;
    return (x = (M = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", je, () => {
    var x, M;
    return (x = (M = window).toggleComposerMore) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", Qe, () => {
    var x, M;
    return (x = (M = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", Ye, () => {
    var x, M;
    return (x = (M = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", mt, () => {
    var x, M;
    return (x = (M = window).openDailyBriefing) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", at, () => {
    var x, M;
    return (x = (M = window).openLiveTranslateModal) === null || x === void 0 ? void 0 : x.call(M);
  }), H("click", _t, () => {
    var x, M;
    return (x = (M = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call(M);
  }), R(e, C), hn();
}
_n([
  "click",
  "keydown",
  "change"
]);
var ev = /* @__PURE__ */ D('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), tv = /* @__PURE__ */ D('<div class="settings-nav-root" style="display: contents"></div>');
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
  var a = tv();
  Qt(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = ev(), o = y(l), c = ke(o, !0), u = d(o, 2), h = y(u), f = ke(h, !0), m = d(h, 2), b = ke(m, !0);
    _(u), U(2), _(l), Te(() => {
      We(l, "data-category", p(r).id), We(l, "aria-label", p(r).ariaLabel), ge(c, p(r).icon), ge(f, p(r).name), ge(b, p(r).subtitle);
    }), H("click", l, () => i(p(r).id)), R(s, l);
  }), _(a), R(e, a), hn();
}
_n(["click"]);
var nv = /* @__PURE__ */ D(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function iv(e) {
  function t() {
    var m;
    const b = window;
    (m = b.openMcpServersModal) === null || m === void 0 || m.call(b);
  }
  var n = nv(), i = d(rt(n), 2), a = y(i), s = d(y(a), 2), r = y(s), l = d(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = d(o);
  c.value = c.__value = "serper", _(l), _(r), U(8), _(s), _(a);
  var u = d(a, 2), h = d(y(u), 2), f = y(h);
  U(4), _(h), _(u), _(i), H("click", f, t), R(e, n);
}
_n(["click"]);
var av = /* @__PURE__ */ D('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function sv(e) {
  var t = av();
  U(2), R(e, t);
}
var rv = /* @__PURE__ */ D('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function lv(e) {
  var t = rv();
  U(2), R(e, t);
}
var ov = /* @__PURE__ */ D('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function cv(e) {
  var t = ov();
  U(2), R(e, t);
}
var uv = /* @__PURE__ */ D(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function dv(e) {
  var t = uv(), n = d(rt(t), 2), i = d(y(n), 4), a = d(y(i), 2), s = d(y(a), 2), r = d(y(s), 4), l = d(y(r)), o = y(l);
  o.value = o.__value = "light";
  var c = d(o);
  c.value = c.__value = "minimal";
  var u = d(c);
  u.value = u.__value = "none", _(l), _(r);
  var h = d(r, 2), f = d(y(h)), m = y(f);
  m.value = m.__value = "gentle";
  var b = d(m);
  b.value = b.__value = "bright";
  var k = d(b);
  k.value = k.__value = "silent", _(f), _(h);
  var v = d(h, 2), w = d(y(v)), S = y(w);
  S.value = S.__value = "off";
  var C = d(S);
  C.value = C.__value = "light";
  var E = d(C);
  E.value = E.__value = "strong", _(w), _(v), U(2), _(s);
  var T = d(s, 2), P = d(y(T), 2), O = d(y(P)), N = y(O);
  N.value = N.__value = "full";
  var ne = d(N);
  ne.value = ne.__value = "subtle";
  var _e = d(ne);
  _e.value = _e.__value = "off", _(O), _(P), U(2), _(T), _(a), _(i), _(n), R(e, t);
}
var vv = /* @__PURE__ */ D(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function pv(e) {
  var t = vv(), n = d(rt(t), 2), i = y(n), a = d(y(i), 4), s = d(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = d(r);
  l.value = l.__value = "compact", _(s), U(2), _(a), U(2), _(i), U(8), _(n), R(e, t);
}
var fv = /* @__PURE__ */ D(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔑 10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">💾 Lưu Cấu Hình</button> <button id="btn-check-keys" class="btn">🔍 Kiểm tra Keys</button> <button id="btn-check-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">⚙️ Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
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
function hv(e) {
  var t = fv(), n = d(rt(t), 2), i = d(y(n), 2), a = d(y(i), 2), s = d(y(a), 10), r = d(y(s), 2), l = y(r), o = d(y(l), 2), c = y(o);
  c.value = c.__value = "auto", _(o), _(l), U(4), _(r);
  var u = d(r, 2), h = y(u), f = d(y(h), 2), m = y(f);
  m.value = m.__value = "auto", _(f), _(h), U(6), _(u);
  var b = d(u, 2), k = y(b), v = d(y(k), 2), w = y(v);
  w.value = w.__value = "auto", _(v), _(k), U(8), _(b);
  var S = d(b, 2), C = y(S), E = d(y(C), 2), T = y(E);
  T.value = T.__value = "auto", _(E), _(C), U(6), _(S), _(s), _(a), _(i), U(2), _(n), R(e, t);
}
var gv = /* @__PURE__ */ D('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function bv(e) {
  var t = gv(), n = d(rt(t), 2), i = d(y(n), 2), a = y(i);
  oo(a, {}), _(i), U(2), _(n), R(e, t);
}
var mv = /* @__PURE__ */ D('<button type="button"> </button>'), _v = /* @__PURE__ */ D('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function yv(e, t) {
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
  let i = /* @__PURE__ */ te("memory");
  function a(o) {
    var c, u;
    I(i, o, !0), (c = window.JarvisRAGKnowledgeModal) === null || c === void 0 || (u = c.switchRagTab) === null || u === void 0 || u.call(c, o);
  }
  function s(o) {
    var c;
    const u = (c = o.detail) === null || c === void 0 ? void 0 : c.tab;
    u && n.some((h) => h.id === u) && I(i, u, !0);
  }
  He(() => (window.addEventListener("jarvis-rag-tab-changed", s), () => window.removeEventListener("jarvis-rag-tab-changed", s)));
  var r = _v(), l = d(rt(r), 2);
  Qt(l, 21, () => n, Ql, (o, c) => {
    var u = mv();
    let h;
    var f = ke(u, !0);
    Te(() => {
      h = $t(u, 1, "rag-tab-btn", null, h, { active: p(i) === p(c).id }), We(u, "data-tab", p(c).id), We(u, "id", `rag-tab-${p(c).id}`), ge(f, p(c).label);
    }), H("click", u, () => a(p(c).id)), R(o, u);
  }), _(l), U(2), R(e, r), hn();
}
_n(["click"]);
var wv = /* @__PURE__ */ D(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function kv(e) {
  var t = wv(), n = d(rt(t), 4), i = y(n), a = y(i), s = d(y(a), 4), r = d(y(s), 2), l = y(r);
  l.value = l.__value = "gemini-3.8-flash-lite-tts";
  var o = d(l);
  o.value = o.__value = "gemini-3.8-flash-tts", _(r), _(s);
  var c = d(s, 2), u = d(y(c), 2), h = y(u);
  h.value = h.__value = "auto";
  var f = d(h);
  f.value = f.__value = "1";
  var m = d(f);
  m.value = m.__value = "2";
  var b = d(m);
  b.value = b.__value = "3";
  var k = d(b);
  k.value = k.__value = "4";
  var v = d(k);
  v.value = v.__value = "5";
  var w = d(v);
  w.value = w.__value = "6";
  var S = d(w);
  S.value = S.__value = "7";
  var C = d(S);
  C.value = C.__value = "8";
  var E = d(C);
  E.value = E.__value = "9";
  var T = d(E);
  T.value = T.__value = "10", _(u), U(2), _(c), _(a);
  var P = d(a, 2), O = d(y(P), 2), N = d(y(O), 2), ne = y(N);
  ne.value = ne.__value = "vi";
  var _e = d(ne);
  _e.value = _e.__value = "en-US";
  var ye = d(_e);
  ye.value = ye.__value = "en-GB";
  var we = d(ye);
  we.value = we.__value = "en-AU";
  var Y = d(we);
  Y.value = Y.__value = "ja-JP";
  var ce = d(Y);
  ce.value = ce.__value = "ko-KR";
  var Ee = d(ce);
  Ee.value = Ee.__value = "fr-FR";
  var $e = d(Ee);
  $e.value = $e.__value = "de-DE";
  var Xe = d($e);
  Xe.value = Xe.__value = "zh-CN", _(N), _(O);
  var lt = d(O, 2), Pe = d(y(lt), 2), be = y(Pe);
  be.value = be.__value = "Nam chuẩn Sài Gòn";
  var ot = d(be);
  ot.value = ot.__value = "Bắc chuẩn Hà Nội";
  var dt = d(ot);
  dt.value = dt.__value = "Trung Huế - Đà Nẵng";
  var gt = d(dt);
  gt.value = gt.__value = "Phát thanh toàn quốc", _(Pe), _(lt);
  var vt = d(lt, 2), It = d(y(vt), 2), bt = y(It);
  bt.value = bt.__value = "Charon", _(It), _(vt);
  var Lt = d(vt, 2), L = y(Lt), q = d(y(L), 2), se = y(q);
  se.value = se.__value = "Charon";
  var J = d(se);
  J.value = J.__value = "Puck";
  var W = d(J);
  W.value = W.__value = "Fenrir";
  var Z = d(W);
  Z.value = Z.__value = "Enceladus";
  var Ie = d(Z);
  Ie.value = Ie.__value = "Aoede";
  var A = d(Ie);
  A.value = A.__value = "Kore";
  var G = d(A);
  G.value = G.__value = "Leda", _(q), _(L);
  var z = d(L, 2), xe = d(y(z), 2), qe = y(xe);
  qe.value = qe.__value = "Aoede";
  var Ne = d(qe);
  Ne.value = Ne.__value = "Kore";
  var je = d(Ne);
  je.value = je.__value = "Leda";
  var Je = d(je);
  Je.value = Je.__value = "Zephyr";
  var Qe = d(Je);
  Qe.value = Qe.__value = "Charon";
  var Ye = d(Qe);
  Ye.value = Ye.__value = "Puck", _(xe), _(z), _(Lt);
  var mt = d(Lt, 2), at = d(y(mt), 2), _t = y(at);
  _t.value = _t.__value = "Tự nhiên, gần gũi";
  var x = d(_t);
  x.value = x.__value = "Truyền hình, thời sự chuyên nghiệp";
  var M = d(x);
  M.value = M.__value = "Kể chuyện, audiobook truyền cảm";
  var j = d(M);
  j.value = j.__value = "Podcast chill, tâm sự đêm muộn";
  var F = d(j);
  F.value = F.__value = "Hào hứng, quảng cáo cuốn hút";
  var Q = d(F);
  Q.value = Q.__value = "Thì thầm thư giãn, ASMR";
  var pe = d(Q);
  pe.value = pe.__value = "Nghiêm túc, trang trọng, học thuật", _(at), _(mt);
  var Ce = d(mt, 2), Nt = d(y(Ce), 2), Ze = y(Nt);
  Ze.value = Ze.__value = "chậm rãi, khoan thai";
  var et = d(Ze);
  et.value = et.__value = "vừa phải, tự nhiên";
  var pt = d(et);
  pt.value = pt.__value = "nhanh nhẹn, linh hoạt";
  var fe = d(pt);
  fe.value = fe.__value = "nhanh, dứt khoát";
  var Be = d(fe);
  Be.value = Be.__value = "rất nhanh, tổng kết ngắn", _(Nt), _(Ce), _(P), _(i);
  var yt = d(i, 2), ee = d(y(yt), 2), Se = d(y(ee), 4), Oe = d(y(Se), 2), Bt = y(Oe);
  Bt.value = Bt.__value = "0.75";
  var St = d(Bt);
  St.value = St.__value = "1";
  var En = d(St);
  En.value = En.__value = "1.25";
  var sn = d(En);
  sn.value = sn.__value = "1.5";
  var zn = d(sn);
  zn.value = zn.__value = "2", _(Oe), _(Se), U(2), _(ee), _(yt), U(2), _(n), R(e, t);
}
var xv = /* @__PURE__ */ D('<div class="max-form-box"><div class="max-form-header"><h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3> <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button></div> <div class="max-form-body"><div class="max-field"><label for="max-input-name">Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label> <input type="text" id="max-input-name" class="modern-input" placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."/> <div class="max-quick-chips" id="max-name-chips"><span class="max-chip" data-name="Panadol Extra">Panadol</span> <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span> <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span> <span class="max-chip" data-name="Canxi D3">Canxi</span> <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span> <span class="max-chip" data-name="Glucosamine">Khớp</span> <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-type-label">Dạng thuốc</span> <div class="max-type-grid" id="max-type-selector" role="group" aria-labelledby="max-type-label"><div class="max-type-opt active" data-type="pill" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nén</span></div> <div class="max-type-opt" data-type="capsule" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nang</span></div> <div class="max-type-opt" data-type="liquid" data-icon="🧴"><span class="type-icon">🧴</span> <span class="type-name">Siro / Nước</span></div> <div class="max-type-opt" data-type="injection" data-icon="💉"><span class="type-icon">💉</span> <span class="type-name">Tiêm</span></div> <div class="max-type-opt" data-type="drop" data-icon="💧"><span class="type-icon">💧</span> <span class="type-name">Nhỏ mắt</span></div> <div class="max-type-opt" data-type="powder" data-icon="🧂"><span class="type-icon">🧂</span> <span class="type-name">Gói bột</span></div></div></div> <div class="max-field"><label for="max-input-dosage">Liều lượng mỗi lần</label> <input type="text" id="max-input-dosage" class="modern-input" placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..." value="1 viên"/> <div class="max-quick-chips" id="max-dosage-chips"><span class="max-chip" data-dose="1 viên">1 viên</span> <span class="max-chip" data-dose="2 viên">2 viên</span> <span class="max-chip" data-dose="1/2 viên">1/2 viên</span> <span class="max-chip" data-dose="5ml">5ml</span> <span class="max-chip" data-dose="10ml">10ml</span> <span class="max-chip" data-dose="1 gói">1 gói</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-time-label">Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</span> <div class="max-time-quick-grid" role="group" aria-labelledby="max-time-label"><button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button> <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button> <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button> <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button></div> <div class="max-selected-times-wrap"><span class="u-99d030e8">Các giờ đã chọn:</span> <div id="max-selected-times-list" class="max-selected-times-list"></div></div> <div style="display: flex" class="u-8c7572aa"><input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b"/> <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button></div></div> <div class="max-field"><label for="max-select-meal">Thời điểm uống</label> <select id="max-select-meal" class="modern-select"><option selected="">🍽️ Sau bữa ăn (30 phút)</option><option>⏰ Trước bữa ăn (30 phút)</option><option>🥗 Trong bữa ăn</option><option>⚡ Khi bụng đói</option><option>🌙 Trước khi đi ngủ</option><option>✨ Bất kỳ lúc nào</option></select></div> <div class="max-field"><label for="max-input-notes">Ghi chú thêm</label> <input type="text" id="max-input-notes" class="modern-input" placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."/></div></div> <div class="max-form-footer"><button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button> <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button></div></div>'), Sv = /* @__PURE__ */ D('<div class="max-med-container"><div class="max-med-header"><div class="max-med-brand"><div class="max-mascot-avatar">🐶</div> <div><div class="max-med-title">Max Care • Nhắc Uống Thuốc</div> <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div></div></div> <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button></div> <div class="max-progress-card"><div class="max-progress-info"><span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span> <span class="max-progress-percent" id="max-progress-percent">0%</span></div> <div class="max-progress-bar-bg"><div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div></div></div> <div class="max-nav-tabs"><button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button> <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button> <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button></div> <div id="max-tab-view-today" class="max-tab-content active"><div id="max-today-list" class="max-timeline-wrap"></div></div> <div id="max-tab-view-cabinet" class="max-tab-content"><div class="max-cabinet-actions"><button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button> <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">🔔 Thử chuông Max (3s)</button></div> <div id="max-cabinet-list" class="max-cabinet-grid"></div></div> <div id="max-tab-view-history" class="max-tab-content"><div class="max-history-header"><div class="max-history-stat-box"><div class="max-stat-val" id="max-history-total-taken">0</div> <div class="max-stat-lbl">Lần đã uống</div></div> <div class="max-history-stat-box"><div class="max-stat-val" id="max-history-streak">0 ngày</div> <div class="max-stat-lbl">Chuỗi duy trì</div></div> <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button></div> <div id="max-history-list" class="max-history-timeline"></div></div></div>');
function Or(e, t) {
  let n = qu(t, "part", 3, "main");
  var i = ma(), a = rt(i), s = (l) => {
    var o = xv(), c = d(y(o), 2), u = d(y(c), 8), h = d(y(u), 2), f = y(h);
    f.value = f.__value = "Sau bữa ăn (30 phút) 🍽️";
    var m = d(f);
    m.value = m.__value = "Trước bữa ăn (30 phút) ⏰";
    var b = d(m);
    b.value = b.__value = "Trong bữa ăn 🥗";
    var k = d(b);
    k.value = k.__value = "Khi bụng đói ⚡";
    var v = d(k);
    v.value = v.__value = "Trước khi đi ngủ 🌙";
    var w = d(v);
    w.value = w.__value = "Bất kỳ lúc nào ✨", _(h), _(u), U(2), _(c), U(2), _(o), R(l, o);
  }, r = (l) => {
    var o = Sv();
    R(l, o);
  };
  Ve(a, (l) => {
    n() === "form" ? l(s) : l(r, -1);
  }), R(e, i);
}
var Tv = /* @__PURE__ */ D(`<div class="modal-header"><h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="modal-scroll-body"><div class="u-9e75a73f">Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.</div> <div class="settings-group"><legend>🔑 Thông tin xác thực GitHub</legend> <label class="field-label" for="gist-pat-input">GitHub Personal Access Token (PAT):</label> <div style="display: flex" class="u-1c1a2431"><input type="password" id="gist-pat-input" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" class="modern-input u-40160d1b"/> <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button></div> <small style="display: block" class="u-a88c0e40">Token chỉ cần cấp quyền duy nhất: <code>gist</code>. <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync" target="_blank" rel="noopener" class="u-b6f5a40c">Bấm vào đây để tạo nhanh trên GitHub ↗</a></small> <label class="field-label u-77b5a338" for="gist-id-input">Gist ID (Để trống nếu lần đầu đẩy lên):</label> <div style="display: flex" class="u-1c1a2431"><input type="text" id="gist-id-input" placeholder="Tự sinh sau lần sao lưu đầu tiên..." class="modern-input u-40160d1b"/> <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button></div></div> <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a"><div><div class="u-ca49777d">Trạng thái đồng bộ:</div> <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong></div> <span id="gist-last-time" class="u-ca49777d">--:--</span></div> <div style="display: flex" class="u-a52d6ddc"><div><label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0">⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label> <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span></div> <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882"/></div> <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)</button> <div style="display: grid" class="u-12fb0b60"><button id="btn-gist-push" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại">☁️ Ghi đè Cloud (Backup)</button> <button id="btn-gist-pull" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud">📥 Ghi đè Máy (Restore)</button></div> <details class="u-7cc1852c"><summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary> <ol class="u-bd0163d7"><li><strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm <strong>Generate token</strong> rồi dán vào ô PAT.</li> <li><strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br/>• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br/>• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.</li> <li><strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!</li></ol></details></div>`, 1);
function Mv(e) {
  var t = Tv();
  U(2), R(e, t);
}
var Ev = /* @__PURE__ */ D('<div id="translate-guest-half" class="translate-half translate-guest-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🗣️</span> <select id="translate-guest-lang-select" class="translate-lang-select"><option selected="">🇺🇸 English (US)</option></select></div> <button id="btn-toggle-flip-guest" class="translate-tool-btn" title="Xoay ngược / Thuận chiều hiển thị" aria-label="Xoay ngược hoặc thuận chiều hiển thị">🔄</button></div> <div class="translate-display"><div id="translate-guest-main-text" class="translate-text-main">Tap the button and start speaking...</div> <div id="translate-guest-trans-text" class="translate-text-sub"></div> <div id="translate-guest-status" class="translate-status-pill">🟢 Ready for conversation</div></div> <div class="translate-mic-zone"><button id="btn-translate-guest-mic" class="translate-mic-btn" title="Guest: Tap to Speak / Dành cho Khách" aria-label="Micro dành cho khách">🎙️</button> <div id="translate-guest-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div> <div class="translate-divider"><div style="display: flex" class="u-09fe1948"><select id="translate-model-select" class="translate-model-select" title="Chọn mô hình dịch"><option selected="">🚀 Gemini 4 Live (Khuyên dùng - Mới nhất)</option><option>⚡ Gemini 3.8 Live (Cực mượt)</option><option>🎧 Gemini Live 1</option><option>🧪 Gemini 3.5 Live (Bản thử nghiệm)</option></select> <span id="translate-active-model-tag" class="translate-model-tag">⚡ Chuẩn bị...</span></div> <button id="btn-close-live-translate" class="translate-close-btn">✕ Đóng</button></div> <div id="translate-user-half" class="translate-half translate-user-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🇻🇳</span> <span class="u-f13ee910">Tiếng Việt</span></div></div> <div class="translate-display"><div id="translate-user-main-text" class="translate-text-main">Bấm nút micro để nói tiếng Việt...</div> <div id="translate-user-trans-text" class="translate-text-sub"></div> <div id="translate-user-status" class="translate-status-pill">🟢 Đang chờ bạn nói</div></div> <div class="translate-mic-zone"><button id="btn-translate-user-mic" class="translate-mic-btn" title="Bấm để nói tiếng Việt" aria-label="Micro nói tiếng Việt">🎙️</button> <div id="translate-user-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div>', 1);
function $v(e) {
  var t = Ev(), n = rt(t), i = y(n), a = y(i), s = d(y(a), 2), r = y(s);
  r.value = r.__value = "en", _(s), _(a), U(2), _(i), U(4), _(n);
  var l = d(n, 2), o = y(l), c = y(o), u = y(c);
  u.value = u.__value = "models/gemini-4-live";
  var h = d(u);
  h.value = h.__value = "models/gemini-3.8-live";
  var f = d(h);
  f.value = f.__value = "models/gemini-live-1";
  var m = d(f);
  m.value = m.__value = "models/gemini-3.5-live-translate-preview", _(c), U(2), _(o), U(2), _(l), U(2), R(e, t);
}
var Cv = /* @__PURE__ */ D('<div class="modal-header u-93ff08a3" style="display: flex"><div style="display: flex" class="u-39e4ebae"><span class="u-39ad7956">🌅</span> <div><h3 class="u-1e69f978">Bản Tin Ngày Mới · Jarvis AI</h3> <div id="briefing-date-label" class="u-42442642">Đang tải...</div></div></div> <button id="btn-close-briefing" class="close-btn icon-btn u-22dae221" title="Đóng" aria-label="Đóng">×</button></div> <div class="modal-scroll-body u-40d2ff18" style="display: flex"><div style="display: flex" class="u-81bdf818"><div style="display: flex" class="u-ca43976a"><button id="btn-speak-briefing" class="btn primary u-af9e794a"><span>🔊 Nghe bản tin (Jarvis TTS)</span></button> <button id="btn-refresh-briefing" class="btn u-5a768e8e" title="Cập nhật lại tin tức mới nhất hôm nay"><span>🔄 Làm mới</span></button></div> <div style="display: flex" class="u-1c1a2431"><button id="btn-copy-briefing" class="btn u-696eacb0" title="Sao chép toàn bộ bản tin"><span>📋 Copy</span></button> <button id="btn-discuss-briefing" class="btn u-b723f370" title="Đưa vào ô chat để trao đổi sâu hơn"><span>💬 Thảo luận tiếp</span></button></div></div> <div style="display: flex" class="u-2497737e"><div style="display: flex" class="u-5ef8c3f3"><span>📍</span> <span class="u-e8cecc4d">Vị trí dự báo:</span> <strong id="briefing-location-label" class="u-ed5e0dc2">Đang xác định...</strong></div> <div style="display: flex" class="u-5ef8c3f3"><button type="button" id="btn-change-location" class="btn u-c165d0e2" title="Nhập thành phố của bạn">✏️ Đổi thành phố</button> <button type="button" id="btn-gps-location" class="btn u-f97d794d" title="Tự động lấy toạ độ GPS chính xác">🎯 Định vị GPS</button></div></div> <div id="briefing-loading-state" style="display: none" class="u-3005680c"><div class="pulse-dot u-86cbeaf9"></div> <div class="u-b5122d09">Jarvis đang tổng hợp dữ liệu ngày mới...</div> <div id="briefing-loading-status" class="u-9dde02f0">Đang đối chiếu thời tiết &amp; tin tức công nghệ...</div></div> <div id="briefing-content-body" class="briefing-content markdown-body u-a775ff8d"></div></div>', 1);
function Av(e) {
  var t = Cv();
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
function Pv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function uo(e) {
  const t = Pv(String(e));
  let n = 0;
  const i = () => t[n], a = () => t[n++];
  function s() {
    const h = i();
    if (h === "(") {
      a();
      const m = c();
      if (a() !== ")") throw new Error("Thiếu đóng ngoặc");
      return m;
    }
    if (h === void 0 || !/^[0-9.]+$/.test(h)) throw new Error(`Token lạ: ${h}`);
    a();
    const f = Number(h);
    if (!Number.isFinite(f)) throw new Error("Số không hợp lệ");
    return f;
  }
  function r() {
    return i() === "-" ? (a(), -r()) : i() === "+" ? (a(), r()) : l();
  }
  function l() {
    const h = s();
    return i() === "^" ? (a(), Math.pow(h, r())) : h;
  }
  function o() {
    let h = r();
    for (; i() === "*" || i() === "/" || i() === "%"; ) {
      const f = a(), m = r();
      f === "*" ? h *= m : f === "/" ? h /= m : h %= m;
    }
    return h;
  }
  function c() {
    let h = o();
    for (; i() === "+" || i() === "-"; ) {
      const f = a(), m = o();
      h = f === "+" ? h + m : h - m;
    }
    return h;
  }
  const u = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return u;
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
  const o = typeof i.list == "function" ? i.list() : [], c = r || Xs(o), u = [];
  let h = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), f = 0;
  for (let b = 1; b <= Math.max(1, a); b++) {
    const k = `${c}

${h}`;
    let v;
    try {
      v = await n(k);
    } catch (T) {
      return u.push({
        step: b,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(T == null ? void 0 : T.message) || T}`
      }), s == null || s(u[u.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: u
      };
    }
    const w = po(v);
    if (!w) {
      if (f++, h += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, f >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: u,
        rawReply: v
      };
      continue;
    }
    if (w.action === "final" || w.action !== "tool" && w.answer) {
      var m;
      const T = (m = w.answer) !== null && m !== void 0 ? m : "";
      return u.push({
        step: b,
        tool: null,
        ok: !0,
        result: T,
        final: !0
      }), s == null || s(u[u.length - 1], { goal: t }), {
        done: !0,
        answer: T,
        steps: u
      };
    }
    const S = w.name;
    if (!S) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: u
    };
    const C = await i.execute(S, w.arguments || {});
    f = C.ok ? 0 : f + 1;
    const E = {
      step: b,
      tool: S,
      args: w.arguments || {},
      ok: !!C.ok,
      result: C.ok ? C.result : C.error
    };
    if (u.push(E), s == null || s(E, { goal: t }), h += `
Kết quả công cụ [${S}]: ${JSON.stringify(C).slice(0, 4e3)}`, f >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: u
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${a} bước mà chưa kết luận`,
    steps: u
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
function Iv(e = {}) {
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
  createMcpHandlers: Iv
});
function Rr(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Ae(ad, { target: t }) : null;
}
function Kr(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Ae(kd, { target: t }) : null;
}
function qr(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Ae(Fd, { target: t }) : null;
}
function Gr(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Ae(Zd, { target: t }) : null;
}
function Lv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ae(oo, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function Ga(e) {
  const t = e != null ? e : document.getElementById("settings-shell-root");
  if (!t || t.dataset.svelteSettingsShell === "1") return null;
  const n = t.innerHTML;
  try {
    const i = document.querySelector("#settings-modal > .modal-scroll-body"), a = i ? Array.from(i.children) : [];
    t.replaceChildren();
    const s = Ae(bv, { target: t });
    t.dataset.svelteSettingsShell = "1";
    const r = t.querySelector("#settings-category-list-shell");
    r && (r.id = "settings-category-list", r.dataset.svelteSettingsNav = "1");
    const l = t.querySelector("#settings-search-input-shell");
    l && (l.id = "settings-search-input");
    const o = t.querySelector("#settings-search-empty-shell");
    o && (o.id = "settings-search-empty");
    const c = t.querySelector("#settings-shell-pages-slot");
    if (c) {
      const u = t.querySelector("#settings-shell-scroll-body");
      if (u) for (const h of a) u.append(h);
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
    const s = Ae(iv, { target: t });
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
function Nv(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ae(sv, { target: t });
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
    const s = Ae(lv, { target: t });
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
    const s = Ae(cv, { target: t });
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
    const l = Ae(dv, { target: t });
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
    const s = Ae(pv, { target: t });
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
    const s = Ae(hv, { target: t });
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
    const o = Ae(yv, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((u) => c.append(u)), t.dataset.svelteRagKnowledgeModal = "1", o;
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
    const i = Ae(kv, { target: t });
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
      t.replaceChildren(), n = Ae(Or, {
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
      i.replaceChildren(), Ae(Or, {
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
    const i = Ae(Mv, { target: t });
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
    const i = Ae($v, { target: t });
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
    const i = Ae(Av, { target: t });
    return t.dataset.svelteBriefingModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] BriefingModal mount failed:", i), null;
  }
}
function jr(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Ae(qd, { target: t });
  let i = Me.state.rightPanelOpen;
  const a = (s = !1) => {
    const r = Me.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", Me.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", r), t.setAttribute("aria-hidden", r ? "false" : "true");
    }, o = r !== i;
    if (i = r, s && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(l);
        return;
      } catch (u) {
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
      const s = Me.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => Me.toggleRightPanel()), lo(a), a();
  };
  jd(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => Pr("confirm", String(i != null ? i : "")).then((a) => a === !0), window.appPrompt = (i, a) => Pr("prompt", String(i != null ? i : ""), a).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => Me.toggleRightPanel(),
    setRightPanelOpen: (i) => Me.setRightPanelOpen(i),
    setRightPanelWidth: (i) => Me.setRightPanelWidth(i),
    setPanelTab: (i) => Me.setPanelTab(i),
    setComposerSending: (i) => Me.setComposerSending(i),
    pushAgentTrace: (i) => Me.pushAgentTrace(i),
    clearAgentTrace: () => Me.clearAgentTrace(),
    getSnapshot: () => bd()
  }, window.mountJarvisIsland = Rr, window.mountJarvisComposer = Kr, window.mountJarvisSidePanel = jr, window.mountJarvisSidebar = qr, window.mountJarvisChatView = Gr, window.mountJarvisSettingsNav = Lv, window.mountJarvisSettingsShell = Ga, window.mountJarvisSettingsTools = Ha, window.mountJarvisSettingsChatLive = Nv, window.mountJarvisSettingsMemoryData = Da, window.mountJarvisSettingsSystem = ja, window.mountJarvisSettingsPersonaVoice = Hr, window.mountJarvisSettingsAppearance = Ja, window.mountJarvisSettingsModelApiKey = Dr, window.mountJarvisRagKnowledgeModal = za, window.mountJarvisTtsStudioModal = Va, window.mountJarvisMedicationModal = Wa, window.mountJarvisSyncModal = Fa, window.mountJarvisTranslateModal = Ua, window.mountJarvisBriefingModal = Xa;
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
        document.getElementById("svelte-root") && Rr();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && qr();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Gr();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Kr();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && jr();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        Ga();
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
        Ga(), Ha(), Da(), ja(), Ja(), Dr();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Xa as mountJarvisBriefingModal,
  Gr as mountJarvisChatView,
  Kr as mountJarvisComposer,
  Rr as mountJarvisIsland,
  Wa as mountJarvisMedicationModal,
  za as mountJarvisRagKnowledgeModal,
  Ja as mountJarvisSettingsAppearance,
  Nv as mountJarvisSettingsChatLive,
  Da as mountJarvisSettingsMemoryData,
  Dr as mountJarvisSettingsModelApiKey,
  Lv as mountJarvisSettingsNav,
  Hr as mountJarvisSettingsPersonaVoice,
  Ga as mountJarvisSettingsShell,
  ja as mountJarvisSettingsSystem,
  Ha as mountJarvisSettingsTools,
  jr as mountJarvisSidePanel,
  qr as mountJarvisSidebar,
  Fa as mountJarvisSyncModal,
  Ua as mountJarvisTranslateModal,
  Va as mountJarvisTtsStudioModal
};
