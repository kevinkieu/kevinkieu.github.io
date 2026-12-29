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
function ce(e, t, n) {
  return (t = ko(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var _a, Kv = 1 << 24, Xt = 1024, Qt = 2048, st = 4096, ys = 8192, Vr = 16384, ws = 32768, Qa = 1 << 25, ra = 65536, Rv = 1 << 17, qv = 1 << 18, li = 1 << 19, xo = 1 << 20, Nn = 1 << 25, er = 1 << 21, ks = 1 << 22, Rn = 1 << 23, So = 1 << 27, Hn = 1 << 26, Bn = /* @__PURE__ */ Symbol("$state"), Wr = /* @__PURE__ */ Symbol("component"), Fr = /* @__PURE__ */ Symbol("legacy props"), To = /* @__PURE__ */ Symbol("proxy path"), Ya = /* @__PURE__ */ Symbol("attributes"), Za = /* @__PURE__ */ Symbol("class"), Mo = /* @__PURE__ */ Symbol("style"), Ni = /* @__PURE__ */ Symbol("text"), hi = /* @__PURE__ */ Symbol("form reset");
var es = new class extends Error {
  constructor(...t) {
    super(...t), ce(this, "name", "StaleReactionError"), ce(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Eo = !!(!((_a = globalThis.document) === null || _a === void 0) && _a.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var $o = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Sn = {}, We = /* @__PURE__ */ Symbol("uninitialized");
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
var ne = !1;
function $t(e) {
  ne = e;
}
var de;
function ot(e) {
  if (e === null)
    throw la(), Sn;
  return de = e;
}
function oa() {
  return ot(/* @__PURE__ */ Zt(de));
}
function b(e) {
  if (ne) {
    if (/* @__PURE__ */ Zt(de) !== null)
      throw la(), Sn;
    de = e;
  }
}
function U(e = 1) {
  if (ne) {
    for (var t = e, n = de; t--; ) n = /* @__PURE__ */ Zt(n);
    de = n;
  }
}
function Hi(e = !0) {
  for (var t = 0, n = de; ; ) {
    if (en(n) === 8) {
      var i, a = (i = Jn(n)) !== null && i !== void 0 ? i : "";
      if (a === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (a === "[" || a === "[!" || a.startsWith("[?") || a[0] === "[" && !isNaN(Number(a.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Zt(n);
    e && Ls(n), n = s;
  }
}
function xs(e) {
  var t;
  if (!e || en(e) !== 8)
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
function qo(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Go() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Do() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ho() {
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
var Wo = ~(Qt | st | Xt);
function tt(e, t) {
  e.f = e.f & Wo | t;
}
function Ei(e) {
  (e.f & 512) !== 0 || e.edges === null ? tt(e, Xt) : tt(e, st);
}
var je = null;
function ai(e) {
  je = e;
}
function pn(e, t = !1, n) {
  je = {
    p: je,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: ie,
    l: ca && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function fn(e) {
  var t = je, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) kl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, je = t.p, 0)
    var a;
  return Ss(e);
}
function Ss(e = {}) {
  return sa(e, Wr, { value: !0 }), e;
}
function $i() {
  return !ca || je !== null && je.l === null;
}
var I = null;
function tl(e) {
  I = e;
}
var ji = 0, Oi = [];
function hn(e) {
  var t = I;
  return I = e, ji += 1, ne && e !== null && ($t(!1), Oi.push(ji)), t;
}
function gn(e) {
  Oi[Oi.length - 1] === ji && (Oi.pop(), $t(!0)), ji -= 1, I = e;
}
function nl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Ts(e, t) {
  nl(e, t), t.add(e);
}
function se(e, t, n) {
  nl(e, t), t.set(e, n);
}
function q(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function ue(e, t, n) {
  return e.set(q(e, t), n), n;
}
function g(e, t) {
  return e.get(q(e, t));
}
function Fo(e, t, n, i) {
  var a = ie, s = t.map($i() ? mi : Ms);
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
          Ft(d, a);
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
      var d = n.map((f) => /* @__PURE__ */ Yo(f)), h = null;
      fa(() => {
        for (var f of d) if (Zo(f)) {
          p(f);
          return;
        }
        h !== null ? H.revalidate_branch(h) : h = yt(() => {
          try {
            i([...s, ...d]);
          } catch (m) {
            Ft(m, a);
          }
        });
      }, ra);
    }
  }
}
function Uo() {
  var e = ie, t = re, n = je, i = H, a = Ne ? I : null;
  if (0) var s;
  return function(l = i) {
    Yt(e), At(t), ai(n), Ne && tl(a), l !== null && (e.f & 16384) === 0 && Mt(l).activate();
  };
}
var Xo = !1;
function ts(e = !0) {
  Xo = !1, Yt(null), At(null), ai(null), Ne && tl(null), e && (H == null || H.deactivate());
}
var Qo = null;
function il() {
  var e = ie, t = e.b, n = Mt(H);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), Mt(n).decrement(e);
  };
}
function Mt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function mi(e) {
  var t = 2 | Qt;
  return ie !== null && (ie.f |= li), {
    ctx: je,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ur,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: We,
    wv: 0,
    parent: ie,
    ac: null
  };
}
var zt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Yo(e, t, n, i) {
  var a = ki(We);
  a.f |= ks;
  var s = /* @__PURE__ */ new Set(), r = Qo, l = r && H, o = r && [];
  function c(d = !1) {
    var h = o;
    if (h !== null) {
      o = d ? null : [], d && (l = null);
      for (const f of h) f();
    }
  }
  return qc(() => {
    var d, h = ie, f = zr();
    try {
      var m = e();
      if (m === We) return;
      var _ = Promise.resolve(m), k = Xe == null ? void 0 : Xe.signal;
      _.then((A) => {
        ts(), k != null && k.aborted || f.resolve(A);
      }, (A) => {
        ts(), !(k != null && k.aborted || A === es && r === null) && f.reject(A === es ? zt : A);
      });
    } catch (A) {
      f.reject(A);
    }
    var v = H, w = il();
    (d = v.async_deriveds.get(h)) === null || d === void 0 || d.reject(zt), s.add(f), v.async_deriveds.set(h, f);
    const S = (A, C = void 0) => {
      if (o !== null && C !== zt) {
        var E;
        if ((E = l) !== null && E !== void 0 || (l = v), Mt(v) !== Mt(l)) {
          o.push(() => {
            var z = (h.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(h) !== f : !Mt(v).linked);
            S(A, z ? zt : C);
          });
          return;
        }
      }
      if (w(), s.delete(f), C) {
        if (o !== null && l !== null && (s.size > 0 || C === zt) && Mt(l) === Mt(v) && Mt(v).async_deriveds.get(h) === f) {
          l = null, c();
          return;
        } else if (C === zt) return;
      }
      var O = a.equals(A) && !C && (a.f & 8388608) === 0;
      Mt(v).capture(a, C != null ? C : A, O, !!C), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i(C), i = void 0;
    };
    f.promise.then(S, (A) => S(null, A || "unknown"));
  }), pa(() => {
    i == null || i(zt), i = void 0;
    for (const d of s) d.reject(zt);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function Zo(e) {
  var t;
  return ((t = F == null ? void 0 : F.get(e)) !== null && t !== void 0 ? t : e).v === We;
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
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
    for (var n = 0; n < t.length; n += 1) rt(t[n]);
  }
}
function ua(e) {
  var t = ie, n = e.parent;
  if (!Dt && n !== null && e.v !== We && (n.f & 24576) !== 0)
    return Co(), Ei(e), e.v;
  Yt(n);
  var i = wi;
  try {
    return ec(e), Ol(e);
  } finally {
    Yt(t);
  }
}
function _i(e) {
  var t = e;
  if (ba(t)) {
    var n = _e == null ? void 0 : _e.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Zi(i.deps, i.dv) ? (n.delete(t), ql(t, i)) : ua(t);
  }
}
function Ji(e) {
  var t = Ke, n = t.get(e);
  if (n !== void 0 || Ue !== null && (e.f & 512) === 0 && (n = Jc(e), n !== void 0))
    return n;
  var i = Si, a = _e, s = F.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & Hn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !Gs((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && Zi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && Zi(e.deps, e.dv)) n = e;
  else {
    var c, d;
    ua(e), n = (c = (d = a.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Ue !== null && zc(e, n, i), n;
}
function tc(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Hs(n), n.fn !== null && (n.teardown = Ln), js(n), Ks(n);
    }
  }
}
function al(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && si(t);
}
var sl, Ye = null, An = null, H = null, Ki = null, le = null;
function ns(e) {
  le = e;
}
function da(e) {
  var t = le = {
    reverted_values: new Map(le == null ? void 0 : le.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: le
  };
  for (const [n, i] of e != null ? e : []) t.reverted_values.set(n, i);
  return t;
}
function rl(e) {
  for (var t = le; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var F = null, Ke = null, _e = null, is = null, Ri = /* @__PURE__ */ new Set(), qn = /* @__PURE__ */ new Set(), gi = !1, yi = null, zi = null, ll = 0;
var $n = null, ya = 0, nc = 1, Vi = null, as = /* @__PURE__ */ new WeakMap(), wa = /* @__PURE__ */ new WeakMap(), lt = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ new WeakMap(), vi = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), Yn = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakMap(), ka = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakSet(), bn = class ol {
  constructor() {
    Ts(this, X), ce(this, "id", nc++), ce(this, "started", !1), ce(this, "linked", !0), ce(this, "prev", null), ce(this, "next", null), ce(this, "async_deriveds", /* @__PURE__ */ new Map()), ce(this, "current", /* @__PURE__ */ new Map()), ce(this, "previous", /* @__PURE__ */ new Map()), ce(this, "records", null), ce(this, "folded", []), se(this, as, /* @__PURE__ */ new Map()), se(this, wa, /* @__PURE__ */ new Map()), se(this, lt, /* @__PURE__ */ new Map()), se(this, on, []), se(this, vi, null), se(this, un, /* @__PURE__ */ new Map()), se(this, rn, []), se(this, Yn, /* @__PURE__ */ new Set()), se(this, Un, /* @__PURE__ */ new Set()), ce(this, "is_fork", !1), ce(this, "merged", null), ce(this, "merge_requests", /* @__PURE__ */ new Set()), se(this, ka, !1), se(this, ci, !1), An === null ? Ye = An = this : (An.next = this, this.prev = An), An = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (q(X, this, pi).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!fe) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (q(X, this, pi).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!fe) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || q(X, this, pi).call(this, n)) return !1;
    for (var i = Ye; i !== null; i = i.next)
      if (!(i !== this && !g(ka, i))) {
        for (const a of g(lt, i).keys()) if (this.is_blocked_by(a, t)) return !1;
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
      (i & 24576) === 0 && !q(X, this, pi).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, st), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = dc(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== We || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Rn) !== 0,
      assigned: (t.f & Hn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), Dt ? rl(t) : r !== void 0 && (le == null || le.reverted_values.set(t, r), le == null || le.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : qs(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ks) !== 0
    };
    if (this.current.set(t, o), qi) {
      var c;
      ((c = ln) !== null && c !== void 0 ? c : ln = /* @__PURE__ */ new Set()).add(t);
    }
    F == null || F.set(t, o), i && ga(), Ke == null || Ke.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && vc(t, o), i || ($n = null, ya = 0, this.mark(t, Qt, s), $n = null, dr && wi.size > 0 && hc === 0 && gc());
  }
  deactivate() {
    H = Ki = F = Ke = _e = null;
  }
  flush() {
    var t = da(this.previous);
    try {
      if (q(X, this, nr).call(this), Ri.size > 0) for (const n of Ri)
        Ri.delete(n), n.linked && !g(ci, n) && q(X, n, nr).call(n);
    } finally {
      ll = 0, is = null, yi = null, zi = null, le = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    q(X, this, dl).call(this, g(wa, this));
    for (const n of this.async_deriveds.values()) n.reject(zt);
    q(X, this, Fi).call(this), (t = g(vi, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    fe && (ue(ka, this, !0), q(X, this, lc).call(this), this.linked && this.prev !== null && q(X, this, oc).call(this));
  }
  increment(t) {
    var n;
    if (fe) {
      var i = (n = g(lt, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(lt, this).set(t, i + 1);
    }
  }
  decrement(t) {
    fe && (g(on, this).push(t), !g(ci, this) && (ue(ci, this, !0), Tn(() => {
      ue(ci, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(as, this).set(t, Tt != null && Tt.size ? Tt : null);
  }
  ondiscard(t) {
    g(wa, this).set(t, Tt != null && Tt.size ? Tt : null);
  }
  settled() {
    var t;
    return ((t = g(vi, this)) !== null && t !== void 0 ? t : ue(vi, this, zr())).promise;
  }
  static ensure() {
    if (H === null) {
      const t = H = new ol();
      Ki === null && !gi && Tn(() => {
        t.started || t.flush();
      });
    }
    return H;
  }
  activate() {
    if (H = this, _e = this, Vi !== this.id && (Vi = null), !fe) {
      F = Ke = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      F = Ke = null;
      return;
    }
    F = new Map(this.current), Ke = /* @__PURE__ */ new Map();
    for (let t = Ye; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && q(X, t, ul).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !F.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && F.set(n, i);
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
        if (!(!s && o === ie)) {
          var d = (c & Qt) === 0;
          if (dr && (c & 131072) !== 0)
            this.is_fork || (d && tt(o, n), wi.add(o));
          else if ((c & 2) !== 0) {
            d && tt(o, n);
            var h = o;
            Ke == null || Ke.delete(h), this.mark(h, st, i);
          } else if (d) {
            var f = o;
            (c & 16) !== 0 && bt !== null && (tt(f, n), bt.add(f)), i !== null ? (tt(f, n), i.push(f)) : this.schedule(f, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (is = t, _e !== null && _e !== this && t !== re) {
      q(X, this, Wi).call(this, t, (t.f & 2097152) !== 0 ? n : st);
      return;
    }
    if (Ki !== this && re === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        q(X, this, Wi).call(this, t, st);
        return;
      }
      n = st;
    }
    q(X, this, vl).call(this, t, n);
  }
};
sl = bn;
function tr() {
  if (!fe) return !1;
  if (this.is_fork) return !0;
  for (const e of g(lt, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function pi(e) {
  return g(Yn, this).has(e) || (e.f & 33554432) !== 0 && !g(Un, this).has(e);
}
function ic() {
  var e = [];
  for (const a of g(rn, this))
    if (!((a.f & 16384) !== 0 || (a.f & 6144) === 0)) {
      for (var t = a, n = !1; t.parent !== null; ) {
        t = t.parent;
        var i = t.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= Xt;
        }
      }
      n || e.push(t);
    }
  return ue(rn, this, []), e;
}
function nr() {
  for (var e = this; e !== null; ) e = q(X, e, ac).call(e);
}
function ac() {
  var e;
  if (H = Ki = this, g(on, this).length > 0) {
    for (const v of g(on, this)) {
      var t, n = (t = g(lt, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(lt, this).delete(v) : g(lt, this).set(v, n - 1);
    }
    g(on, this).length = 0;
  }
  if (le == null || le.derived_cache.clear(), fe && this.started && Vi !== this.id && q(X, this, cl).call(this, this.current.keys()), this.started = !0, Vi = this.id, g(un, this).size > 0) {
    for (const [v, w] of g(un, this)) q(X, this, vl).call(this, v, w);
    g(un, this).clear();
  }
  this.activate();
  for (var i = yi = [], a = [], s = zi = []; g(rn, this).length > 0; ) {
    ll++ > 1e3 && (q(X, this, Fi).call(this), cc());
    for (const v of q(X, this, ic).call(this)) try {
      q(X, this, sc).call(this, v, i, a);
    } catch (w) {
      throw ss(v, !0), q(X, this, tr).call(this) || this.discard(), w;
    }
    if (g(rn, this).length > 0) {
      for (const v of a) g(rn, this).push(v);
      for (const v of i) g(rn, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (H = null, s.length > 0) {
    var r = sl.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, st);
  }
  if (yi = null, zi = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, Mt).filter((w) => w !== this && w.linked && !w.is_fork).sort((w, S) => w.id - S.id);
    if (this.merge_requests.clear(), v.length > 0) {
      q(X, this, Vn).call(this, a), q(X, this, Vn).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (q(X, c, ir).call(c, l), l = c);
      }
      return l;
    }
  }
  if (q(X, this, tr).call(this)) {
    q(X, this, Vn).call(this, a), q(X, this, Vn).call(this, i);
    for (const v of g(Yn, this)) ss(v);
    return s.length > 0 ? H : null;
  }
  const d = q(X, this, rc).call(this);
  if (d)
    return q(X, this, Vn).call(this, a), q(X, this, Vn).call(this, i), q(X, d, ir).call(d, this), d;
  if (fe && qn.size > 0)
    for (const v of qn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  q(X, this, pl).call(this, !0), q(X, this, dl).call(this, g(as, this));
  var h = qi, f = ln;
  try {
    qi = !0;
    var m = sr(a);
    Ne && ar !== null && ar(), sr(i, m);
  } finally {
    qi = h, ln = f;
  }
  (e = g(vi, this)) === null || e === void 0 || e.resolve();
  var _ = H;
  if (g(lt, this).size === 0 && (g(rn, this).length === 0 || _ !== null) && q(X, this, Fi).call(this), fe && this.commit_writes(), _ !== null && le !== null)
    for (const [v, w] of le.reverted_values) {
      var k;
      ((k = _.previous.get(v)) === null || k === void 0 ? void 0 : k.wv) !== w.wv && le.reverted_values.delete(v);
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
            (a & 1024) !== 0 && tt(l, st), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (a & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, st));
        }
    }
  }
}
function sc(e, t, n) {
  e.f ^= Xt;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || q(X, this, pi).call(this, i)) && i.fn !== null) {
      s ? i.f ^= Xt : (a & 4) !== 0 ? t.push(i) : fe && (a & 16777224) !== 0 ? n.push(i) : ba(i) && si(i);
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
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && q(X, this, ul).call(this, e)) return e;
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
  if (e.async_deriveds.clear(), g(lt, e).size > 0) {
    for (const [o, c] of g(lt, e)) {
      var r;
      g(lt, this).set(o, ((r = g(lt, this).get(o)) !== null && r !== void 0 ? r : 0) + c);
    }
    g(lt, e).clear();
  }
  if (g(on, e).length > 0) {
    for (const o of g(on, e)) g(on, this).push(o);
    g(on, e).length = 0;
  }
  if (g(un, e).size > 0) {
    for (const [o, c] of g(un, e)) q(X, this, Wi).call(this, o, c);
    g(un, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, q(X, e, Fi).call(e);
}
function Wi(e, t) {
  (t === 2048 || g(un, this).get(e) !== 2048) && g(un, this).set(e, t);
}
function Vn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (Qt | st);
    i !== 0 && (q(X, this, Wi).call(this, n, n.dv === null ? st : i), tt(n, Xt));
  }
}
function lc() {
  if (fe) {
    for (let a = Ye; a !== null; a = a.next)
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
          i && e ? a.discard() : t.length > 0 && (q(X, a, cl).call(a, t), Ri.add(a));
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
        le = t.parent;
      }
    }
  }), e.clear();
}
function vl(e, t) {
  (e.f & 2048) === 0 && tt(e, t), g(rn, this).push(e);
}
function pl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && ls(r) && !ls(s);
        if (e && !n && (ql(s, r), (s.f & 4194304) !== 0))
          for (let l = Ye; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(zt);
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
    var e = this.prev, t = Ye;
    e.next = this.next, this.next === null ? An = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Ye = this, this.id = t.id - 1;
  }
}
function Fi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Ye = t : e.next = t, t === null ? An = e : t.prev = e, this.linked = !1, q(X, this, pl).call(this);
  }
}
var ar = null;
function Es(e) {
  var t = gi, n = _e !== H ? _e : null;
  gi = !0;
  try {
    var i;
    for (e && (Es(), i = e()); ; ) {
      if (Vo(), H === null) return i;
      H.flush();
    }
  } finally {
    gi = t, _e = n;
  }
}
function cc() {
  if (0) {
    var e;
    for (const i of H.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    Ko();
  } catch (i) {
    Ft(i, is);
  }
}
var qi = !1, ln = null, bt = null, Tt = null;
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
    if ((a.f & 24576) === 0 && !(H != null && H.is_skipped(a)) && !uc(a) && ba(a)) {
      bt = /* @__PURE__ */ new Set();
      var s = xi;
      if (si(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Tl(a), (bt == null ? void 0 : bt.size) > 0) {
        var r = le;
        t !== null && da(t);
        var l = Tt;
        Tt = new Map(t);
        try {
          for (const d of bt) {
            if ((d.f & 24576) !== 0 || H != null && H.is_skipped(d)) continue;
            const h = [d];
            let f = d.parent;
            for (; f !== null; )
              bt.has(f) && (bt.delete(f), h.push(f)), f = f.parent;
            for (let m = h.length - 1; m >= 0; m--) {
              const _ = h[m];
              (_.f & 24576) !== 0 || H != null && H.is_skipped(_) || si(_);
            }
          }
        } finally {
          Tt = l, bt == null || bt.clear(), le = r;
        }
      }
      if (xi !== s && H !== null && ln !== null) for (const d of ln) {
        var o = H.current.get(d);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(d, o);
        }
      }
    }
    ln == null || ln.clear();
  }
  return bt = null, t;
}
function dc(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function vc(e, t) {
  ga(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Rn : e.f & ~Rn, (e.f & 2) !== 0 && (e.f |= Hn, Ei(e));
}
function pc(e) {
  var t = F, n = Ke, i = _e;
  F = Ke = _e = null;
  try {
    e();
  } finally {
    F = t, Ke = n, _e = i;
  }
}
function ss(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    tt(e, Xt);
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
function ee(e, t) {
  const n = ki(e, t);
  return Pl(n), n;
}
// @__NO_SIDE_EFFECTS__
function $s(e, t = !1, n = !0) {
  const i = ki(e);
  if (t || (i.equals = Qr), ca && n && je !== null && je.l !== null) {
    var a, s;
    ((s = (a = je.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function Gi(e) {
  re !== null && (!Bt || (re.f & 131072) !== 0) && $i() && (re.f & 4325394) !== 0 && (Rt === null || !Rt.has(e)) && Ho();
}
function K(e, t, n = !1) {
  return Gi(e), kn(e, t, n);
}
function kn(e, t, n = !1) {
  let i = n ? Et(t) : t;
  return Ui(e, i, zi);
}
function Ui(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = F == null ? void 0 : F.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = bn.ensure();
    if ((e.f & 67110914) === 2050 && ua(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ie !== null))
      var r, l, o;
    $i() && ie !== null && (ie.f & 1024) !== 0 && (ie.f & 96) === 0 && (St === null ? Hc([e]) : St.push(e));
  } else Dt && rl(e);
  return t;
}
function gc() {
  pc(bc);
}
function bc() {
  for (const e of wi) {
    (e.f & 1024) !== 0 && tt(e, st);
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
  return ((t = F == null ? void 0 : F.get(e)) !== null && t !== void 0 ? t : e).v;
}
function or(e) {
  var t, n = Dt && e.wv <= ha ? le == null ? void 0 : le.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : F == null ? void 0 : F.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Et(e) {
  if (typeof e != "object" || e === null || Bn in e || Wr in e) return e;
  const t = _s(e);
  if (t !== Jr && t !== _o) return e;
  var n = /* @__PURE__ */ new Map(), i = Mi(e), a = /* @__PURE__ */ ee(0), s = null, r = On, l = (f) => {
    if (On === r) return f();
    var m = re, _ = On;
    At(null), hr(r);
    var k = f();
    return At(m), hr(_), k;
  };
  i && n.set("length", /* @__PURE__ */ ee(e.length, s));
  var o = "";
  let c = !1;
  function d(f) {
    if (!c) {
      c = !0, o = f, rr(a, `${o} version`);
      for (const [m, _] of n) rr(_, _c(o, m));
      c = !1;
    }
  }
  var h = (f, m) => l(() => {
    var _ = m != null && m.writable ? m.value : We, k = /* @__PURE__ */ ee(_, s);
    try {
      k.v = Et(_);
    } catch (v) {
    }
    return k;
  });
  return new Proxy(e, {
    defineProperty(f, m, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && Go(), Gi(a);
      var k = n.get(m);
      return k === void 0 ? l(() => {
        var v = /* @__PURE__ */ ee(_.value, s);
        return n.set(m, v), v;
      }) : kn(k, _.value, !0), !0;
    },
    deleteProperty(f, m) {
      Gi(a);
      var _ = n.get(m);
      return _ === void 0 && m in f && (_ = h(m, xn(f, m)), n.set(m, _)), _ !== void 0 && (kn(_, We), lr(a)), !0;
    },
    get(f, m, _) {
      var k;
      if (m === Bn) return e;
      var v = n.get(m), w = m in f;
      if (v === void 0 && (!w || !((k = xn(f, m)) === null || k === void 0) && k.writable) && (v = l(() => {
        var A = Et(w ? f[m] : We), C = /* @__PURE__ */ ee(A, s);
        return C;
      }), n.set(m, v)), v !== void 0) {
        var S = p(v);
        return S === We ? void 0 : S;
      }
      return Reflect.get(f, m, _);
    },
    getOwnPropertyDescriptor(f, m) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, f, m);
      var k = Reflect.getOwnPropertyDescriptor(f, m), v = n.get(m);
      if (v !== void 0) {
        var w = p(v);
        if (w === We) return;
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
      var _;
      if (m === Bn) return !0;
      var k = n.get(m), v = k === void 0 && Reflect.has(f, m);
      return k !== void 0 || (ie !== null || re !== null) && (!v || !((_ = xn(f, m)) === null || _ === void 0) && _.writable) ? (k === void 0 && (k = l(() => {
        var w = v ? Et(f[m]) : We, S = /* @__PURE__ */ ee(w, s);
        return S;
      }), n.set(m, k)), p(k) !== We) : v;
    },
    set(f, m, _, k) {
      Gi(a);
      var v = n.get(m), w = m in f;
      if (i && m === "length") for (var S = _; S < xa(v); S += 1) {
        var A = n.get(S + "");
        A === void 0 && S in f && (A = h(S + "", xn(f, S)), n.set(S + "", A)), A !== void 0 && kn(A, We);
      }
      var C = xn(f, m);
      if (v === void 0)
        (!w || C != null && C.writable) && (v = h(m, C), kn(v, Et(_)), n.set(m, v));
      else {
        w = xa(v) !== We;
        var E = l(() => Et(_));
        kn(v, E);
      }
      if (C != null && C.set && C.set.call(k, _), !w) {
        if (i && typeof m == "string") {
          var O = n.get("length"), z = Number(m);
          Number.isInteger(z) && z >= xa(O) && kn(O, z + 1);
        }
        lr(a);
      }
      return !0;
    },
    ownKeys(f) {
      p(a);
      var m = Reflect.ownKeys(f).filter((v) => {
        var w = n.get(v);
        return w === void 0 || or(w) !== We;
      });
      for (var [_, k] of n) or(k) !== We && !(_ in f) && m.push(_);
      return m;
    },
    setPrototypeOf() {
      Do();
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
  return I ? I.createText("") : document.createTextNode("");
}
function Gn() {
  return I ? I.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function vn(e) {
  return I ? I.getFirstChild(e) : hl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
  return I ? I.getNextSibling(e) : gl.call(e);
}
function y(e, t) {
  if (!ne) return /* @__PURE__ */ vn(e);
  var n = /* @__PURE__ */ vn(de);
  if (n === null) n = qt(de, Xi());
  else if (t && en(n) !== 3) {
    var i = Xi();
    return jn(n, i), ot(i), i;
  }
  return t && Ps(n), ot(n), n;
}
function Ze(e, t = !1) {
  if (!ne) {
    var n = /* @__PURE__ */ vn(e);
    return xc(n) && Jn(n) === "" ? /* @__PURE__ */ Zt(n) : n;
  }
  if (t) {
    if (en(de) !== 3) {
      var i = Xi();
      return de && jn(de, i), ot(i), i;
    }
    Ps(de);
  }
  return de;
}
function pe(e, t = !1) {
  if (!ne) return /* @__PURE__ */ vn(e);
  var n = y(e, t);
  return b(e), n;
}
function u(e, t = 1, n = !1) {
  let i = ne ? de : e;
  for (var a; t--; )
    a = i, i = /* @__PURE__ */ Zt(i);
  if (!ne) return i;
  if (n) {
    if (en(i) !== 3) {
      var s = Xi();
      return i === null ? a && Sc(a, s) : jn(i, s), ot(s), s;
    }
    Ps(i);
  }
  return ot(i), i;
}
function Cs(e) {
  if (I) {
    for (var t = I.getFirstChild(e); t !== null; ) {
      var n = I.getNextSibling(t);
      I.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function bl() {
  return !fe && Tt === null ? !1 : (ie.f & ws) !== 0;
}
function ml(e, t, n) {
  return I ? I.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Dn() {
  return I ? I.createFragment() : document.createDocumentFragment();
}
function kc(e = "") {
  return I ? I.createComment(e) : document.createComment(e);
}
function As(e, t, n = "") {
  if (I) {
    I.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Ps(e) {
  if (I || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && en(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function xc(e) {
  return I ? !!e && en(e) === 8 : e instanceof Comment;
}
function en(e) {
  if (e != null) {
    if (I) {
      const t = I.getNodeType(e);
      return $o[t];
    }
    return e.nodeType;
  }
}
function Is(e) {
  return I ? "" : e.nodeName;
}
function _l(e) {
  return I ? I.getLastChild(e) : e.lastChild;
}
function yl(e) {
  return I ? I.getParent(e) : e.parentNode;
}
function qt(e, t) {
  return I ? (I.insert(e, t, null), t) : e.appendChild(t);
}
function jn(e, t) {
  if (I) {
    var n = I.getParent(e);
    I.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Sc(e, t) {
  if (I) {
    var n = I.getParent(e), i = I.getNextSibling(e);
    I.insert(n, t, i);
    return;
  }
  e.after(t);
}
function Ls(e) {
  if (I) {
    I.remove(e);
    return;
  }
  e.remove();
}
function Tc(e, t) {
  return I ? (I.remove(t), t) : e.removeChild(t);
}
function Mc(e, t) {
  if (I) {
    I.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Jn(e) {
  return I ? I.getText(e) : e.nodeValue;
}
function Ns(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function Ec(e, t) {
  if (I) {
    Ns(I, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function $c(e, t) {
  if (I) {
    Ns(I, e, "checked", t);
    return;
  }
  e.checked = t;
}
function va(e, t) {
  return I ? I.getAttribute(e, t) : e.getAttribute(t);
}
function Bs(e, t) {
  if (I) {
    I.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function rs(e, t) {
  return I ? I.hasAttribute(e, t) : e.hasAttribute(t);
}
function Cc(e, t) {
  I && Yr("innerHTML"), e.innerHTML = t;
}
function Ac(e, t) {
  return I && Yr("importNode"), document.importNode(e, t);
}
function wl(e, t, n, i) {
  if (I) {
    I.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function Pc(e, t, n, i) {
  if (I) {
    I.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function Ic(e, t, n) {
  e.classList.toggle(t, n);
}
function Lc(e) {
  var t = ie;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Ft(e, t);
}
function Ft(e, t) {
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
  ie === null && (re === null && Oo(e), Bo()), Dt && No(e);
}
function Bc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function tn(e, t) {
  var n = ie;
  n !== null && (n.f & 8192) !== 0 && (e |= ys);
  var i = {
    ctx: je,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Qt | 512,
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
    r: I
  }, a = i;
  if ((e & 4) !== 0)
    yi !== null ? yi.push(i) : bn.ensure().schedule(i, Qt);
  else if (t !== null) {
    try {
      si(i);
    } catch (l) {
      throw rt(i), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && (a.f & 524288) === 0 && (a = a.first, (e & 16) !== 0 && (e & 65536) !== 0 && a !== null && (a.f |= ra));
  }
  if (a !== null && (a.parent = n, n !== null && Bc(a, n), re !== null && (re.f & 2) !== 0 && (e & 64) === 0)) {
    var s, r = re;
    ((s = r.effects) !== null && s !== void 0 ? s : r.effects = []).push(a);
  }
  return i;
}
function Oc() {
  return re !== null && !Bt;
}
function pa(e) {
  const t = tn(8, null);
  return tt(t, Xt), t.teardown = e, t;
}
function He(e) {
  Nc("$effect");
  var t = ie.f;
  if (!re && (t & 32) !== 0 && je !== null && !je.i) {
    var n, i = je;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return kl(e);
}
function kl(e) {
  return tn(4 | xo, e);
}
var dr = !1;
function Kc(e) {
  bn.ensure();
  const t = tn(64 | li, e);
  return () => {
    rt(t);
  };
}
function Rc(e) {
  bn.ensure();
  const t = tn(64 | li, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? oi(t, () => {
      rt(t), i(void 0);
    }) : (rt(t), i(void 0));
  });
}
function xl(e) {
  return tn(4, e);
}
function qc(e) {
  return tn(ks | li, e);
}
function Os(e, t = 0) {
  return tn(8 | t, e);
}
function ke(e, t = [], n = [], i = []) {
  Fo(i, t, n, (a) => {
    tn(8, () => {
      e(...a.map(p));
    });
  });
}
function fa(e, t = 0) {
  var n = tn(16 | t, e);
  return n;
}
function yt(e) {
  return tn(32 | li, e);
}
function Sl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Dt, i = ha, a = le, s = re;
    fr(!0), At(null);
    try {
      t.call(null);
    } catch (r) {
      Ft(r, e.parent);
    } finally {
      fr(n, i), ns(a), At(s);
    }
  }
}
function Ks(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Hs(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : rt(n, t), n = i;
  }
}
function Gc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && rt(t), t = n;
  }
}
function rt(e, t = !0) {
  var n = !1, i = Ne ? hn(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Dc(e.nodes.start, e.nodes.end), n = !0), e.f |= Qa, Ks(e, t && !n), js(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    Sl(e);
  } finally {
    Ne && gn(i);
  }
  e.f ^= Qa, e.f |= Vr;
  var s = e.parent;
  s !== null && s.first !== null && Tl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Dc(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Zt(e);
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
    n && rt(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var r = le, l = () => {
      if (!--s) {
        var c = le;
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
    ((e.f & 1024) === 0 || i) && bn.ensure().schedule(e, st);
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
    var n = Ne ? hn(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ Zt(i);
        qt(t, i), i = s;
      }
    } finally {
      Ne && gn(n);
    }
  }
}
var Sa = null;
function vr(e) {
  ne && /* @__PURE__ */ vn(e) !== null && Cs(e);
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
  var t = re, n = ie;
  At(null), Yt(null);
  try {
    return e();
  } finally {
    At(t), Yt(n);
  }
}
function Cl(e, t, n, i = n) {
  e.addEventListener(t, () => Yi(n));
  const a = e[hi];
  a ? e[hi] = () => {
    a(), i(!0);
  } : e[hi] = () => i(!0), $l();
}
var Dt = !1, ha = 0;
function fr(e, t = xi) {
  Dt = e, ha = t;
}
var Al = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, re = null, Bt = !1;
function At(e) {
  re = e;
}
var ie = null;
function Yt(e) {
  ie = e;
}
var Rt = null;
function Pl(e) {
  if (re !== null && (!fe && (re.f & 2097152) !== 0 || (re.f & 2) !== 0)) {
    var t;
    ((t = Rt) !== null && t !== void 0 ? t : Rt = /* @__PURE__ */ new Set()).add(e);
  }
}
var Re = null, _t = 0, dn = null, St = null;
function Hc(e) {
  St = e;
}
var xi = 1, In = 0, On = In;
function hr(e) {
  On = e;
}
var Ut = 0, Ue = null, Si = 0;
function ga() {
  Ut !== 0 && (Ue == null || Ue.clear(), Si++);
}
function jc() {
  Ut = 0, Ue = null;
}
function Jc(e) {
  if (Ue !== null) {
    var t = Ue.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function zc(e, t, n) {
  Ue !== null && n === Si && Ue.set(e, {
    entry: t,
    wv: t.wv
  });
}
function qs(e = !1) {
  return e || ga(), ++xi;
}
function Il(e) {
  var t;
  return F === null ? (_i(e), e.wv) : (e.f & 2) !== 0 ? Ji(e).wv : ((t = F.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Zi(e, t) {
  if (e !== null) {
    if (Ut !== 0 && F !== null) {
      var n;
      Ut += t.length, Ut > 1e5 && ((n = Ue) !== null && n !== void 0 || (Ue = /* @__PURE__ */ new Map()));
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
    if (F === null ? _i(a) : s = Ji(a), s.wv > t) {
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
  return (e.f & 4194320) !== 0 && (_e == null ? void 0 : _e.get_record(e)) || e;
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
    if (F === null) {
      var s = Ut !== 0, r = Si;
      if (s && (Ut += a.length, Ut > 1e5)) {
        var l;
        if ((l = Ue) !== null && l !== void 0 || (Ue = /* @__PURE__ */ new Map()), (t & 512) === 0 && Ue.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var d = i[o];
        if (_i(d), d.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === Si && (Ue == null || Ue.set(e, null));
    } else if (!Zi(i, a)) return !0;
  }
  return (t & 512) !== 0 && tt(e, Xt), !1;
}
function Nl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!fe && Rt !== null && Rt.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), Nl(l, t, n);
      } else t === s && H.schedule(t, n === void 0 ? Qt : st);
    }
}
var Xe = null, Gt = !1;
function Mn(e) {
  Gt && e && Yi(() => e.abort(es));
}
function ea(e, t, n = !1) {
  if (!(!Gt || !(t != null && t.ac))) {
    for (var i = Ye; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === _e || Ds(H, i)))) return;
    }
    Mn(t.ac), t.ac = null;
  }
}
function Vc(e, t) {
  var n, i = H, a = (t & 2) !== 0;
  if (!(a && Dt)) {
    var s = i === null || !i.is_fork;
    ea(e, _e == null || (n = _e.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? F === null || s && ls(e) : s) && Mn(e.ac);
    for (var r = Ye; r !== null; r = r.next) {
      var l;
      Ds(i, r) && ea(e, (l = r.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function Bl(e) {
  Mn(e.ac), e.ac = Xe;
}
function ls({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function Ds(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (F === null || t.previous.size === 0 || e.folded.includes(t));
}
function Hs(e) {
  if (!Gt || (e.f & 134217728) === 0) return !1;
  e.f ^= So, Mn(e.ac), e.ac = null;
  for (var t = Ye; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (Mn(i.ac), i.ac = null);
  }
  return !0;
}
function Wc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : _e !== null && _e === H;
}
function Ol(e) {
  const t = H;
  var n = Re, i = _t, a = dn, s = St, r = re, l = Rt, o = je, c = Bt, d = On, h = e.f;
  Re = null, _t = 0, dn = null, St = null, re = (h & 96) === 0 ? e : null, Rt = null, ai(e.ctx), Bt = !1, On = ++In;
  var f = Xe;
  Xe = null, Gt && (h & 134217728) !== 0 && Vc(e, h);
  try {
    e.f |= er;
    var m = e.fn, _ = m();
    if (e.f |= ws, gr(e, h, _, !1), $i() && St !== null && !Bt && (Re !== null || _t > 0) && (e.f & 6146) === 0) for (var k = 0; k < St.length; k++) Nl(St[k], e);
    if (r !== null && r !== e) {
      if (In++, r.deps !== null) for (let S = 0; S < i; S += 1) r.deps[S].rv = In;
      if (n !== null) for (const S of n) S.rv = In;
      St !== null && (s === null ? s = St : s.push(...St));
    }
    return _;
  } catch (S) {
    var v = S;
    try {
      v = Lc(S);
    } finally {
      gr(e, h, v, v === S);
    }
    return v;
  } finally {
    var w = Xe == null ? void 0 : Xe.signal;
    Gt && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (H !== null) {
        const S = Mt(t);
        S !== H && S.linked && !S.is_fork && H.merge_requests.add(S);
      }
    }), e.f ^= er, Re = n, _t = i, dn = a, St = s, re = r, Rt = l, ai(o), Bt = c, On = d, Xe = f;
  }
}
function gr(e, t, n, i) {
  var a = e.deps, s = _t + (Re === null ? 0 : Re.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    Mn(Xe);
    return;
  }
  if (Gt && Xe !== null && (e.f & 134217728) === 0 && (Mn(Xe), Xe = null), (t & 2) !== 0 && Dt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < _t ? a[o] : Re[o - _t];
      l = Math.max(l, Jl(c));
    }
    Al = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & Hn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && F === null && Ye !== null && Ye.next !== null && Rl(e, t), Re === null && F === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) r[d] = a[d].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && Kl(e, n, i), Gt && (e.ac || Xe) && Bl(e);
    return;
  }
  Fc(e, t, s, n, i);
}
function Kl(e, t, n) {
  var i = e.f & ~Hn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = qs(!0), i = n ? i | Rn : i & ~Rn), e.f = i, Ei(e);
}
function Fc(e, t, n, i, a) {
  var s = Wc(t);
  if (F !== null && (t & 2) !== 0) {
    var r = F.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (Re !== null || _t !== (l == null ? void 0 : l.length)) {
    var c;
    o = _t === 0 ? Re : l.slice(0, _t).concat((c = Re) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && F === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var f = o[h];
    d[h] = Uc(f), F !== null && (t & 2) !== 0 && (d[h] !== f.wv || (f.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && F !== null && (t & 2) !== 0 && Rl(e, t);
  var m = s || Gl(e), _ = Oc() && (e.f & 512) !== 0, k = e.edges;
  if (s && k !== null) {
    if (Re !== null) {
      e.edges = k = k.slice();
      for (f of Re) if (!ri.call(k, f)) {
        var v, w;
        k.push(f), _ && ((w = (v = f).reactions) !== null && w !== void 0 ? w : v.reactions = []).push(e);
      }
    }
  } else if (!m && k === l) {
    if (k !== null) for (h = _t; h < k.length; h++) ta(e, k[h]);
    if (_ && Re !== null) {
      var S, A;
      for (f of Re) ((A = (S = f).reactions) !== null && A !== void 0 ? A : S.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var C, E = new Set(o);
    if (m) for (var O = Ye; O !== null; O = O.next) {
      var z, R;
      for (f of (z = (R = O.records) === null || R === void 0 || (R = R.get(e)) === null || R === void 0 ? void 0 : R.deps) !== null && z !== void 0 ? z : []) E.add(f);
    }
    var Y = m ? Array.from(E) : o;
    for (f of (C = k) !== null && C !== void 0 ? C : []) E.delete(f) || ta(e, f);
    if (_) {
      var he, me;
      for (f of E) ((me = (he = f).reactions) !== null && me !== void 0 ? me : he.reactions = []).push(e);
    }
    e.edges = Y;
  }
  if (s) {
    var Me, Z = _e;
    ((Me = Z.records) !== null && Me !== void 0 ? Me : Z.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: a,
      wv: Xc(e, Z, i, a),
      ac: Xe
    } : {
      deps: o,
      dv: d,
      ac: Xe
    });
  } else if (e.deps = o, e.dv = d, Gt && (e.ac || Xe) && Bl(e), (t & 2) !== 0) {
    var ve;
    Kl(e, i, a), _e == null || (ve = _e.records) === null || ve === void 0 || ve.delete(e);
  }
}
function Rl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = Gt ? e.ac : null, s = a !== null && H !== null && H.is_fork && !a.signal.aborted, r = Ye; r !== null; r = r.next) {
      var l;
      if (r !== _e && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || Ds(H, r))) {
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
  if (F === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Ke.get(e);
    return i !== void 0 ? i.wv : (n = dn == null ? void 0 : dn.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = F.get(e)) !== null && t !== void 0 ? t : e).wv;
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
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | Rn : i.f & ~Rn) & ~Hn, Ei(i);
  }
  Gt && Mn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Gl(e) {
  for (var t = Ye; t !== null; t = t.next) {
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
function Dl(e, t) {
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
    if ((s.f & 512) !== 0 && (s.f ^= 512, Ke == null || Ke.delete(s)), s.v !== We && Ei(s), Gt && Hs(s)) {
      var r;
      ga(), tt(s, Qt), s.dv = null;
      for (var l = Ye; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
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
    tt(e, Xt);
    var n = ie;
    ie = e;
    var i = Ne ? hn(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? Gc(e) : Ks(e), Sl(e);
      var l = Ol(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = xi, 0)
        for (var o of e.edges) ;
    } finally {
      ie = n, Ne && gn(i);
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
  if (re !== null && !Bt && !(ie !== null && (ie.f & 16384) !== 0) && (Rt === null || !Rt.has(e))) {
    i = n && (e.f & 512) === 0 && (re.f & 512) !== 0;
    var s = re.deps;
    if ((re.f & 2097152) !== 0)
      e.rv < In && (e.rv = In, Re === null && s !== null && s[_t] === e ? _t++ : Re === null ? Re = [e] : Re.push(e));
    else {
      a = re;
      var r = re.edges;
      (r === null || !ri.call(r, e)) && (re.edges = r === null ? [e] : [...r, e]), Dl(e, re);
    }
  }
  if (0) {
    if (!Bt && _e === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Bt && tracing_expressions !== null && re !== null && tracing_expressions.reaction === re && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Dt) {
    var d = jl(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (n) {
    var f = e, m = (f.f & ws) === 0;
    if (i && (f.f |= 512), (t & 512) === 0 && !m && Ut === 0) {
      Ut = 1;
      try {
        F === null ? _i(f) : h = Ji(f);
      } finally {
        jc();
      }
    } else F === null ? _i(f) : h = Ji(f);
    if (h !== void 0 && (f.f & 512) === 0 && re !== null && !Bt && (re.f & 2097152) !== 0) {
      var _, k = ((_ = dn) !== null && _ !== void 0 ? _ : dn = /* @__PURE__ */ new Map()).get(f);
      dn.set(f, k === void 0 || k === h.wv ? h.wv : -1);
    }
    i && !m && (al(f), Hl(f));
  } else F !== null && (h = F.get(e));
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
function Hl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Dl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (al(t), Hl(t));
}
function jl(e) {
  var t, n, i, a = e.wv > ha || le == null ? void 0 : le.reverted_values.get(e);
  if ((e.f & 2) === 0) return a;
  var s = e, r = (le != null ? le : da()).derived_cache, l = r.get(s);
  if (l !== void 0) return l;
  var o = a != null ? a : F == null ? void 0 : F.get(s), c = o === void 0 ? (s.f & Hn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, h = (t = s.deps) !== null && t !== void 0 ? t : [], f = c || d !== null, m = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : h.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var _ = 0; f && _ < m; _++) {
    var k = Jl(h[_]);
    f = d === null ? k <= o.wv : k === d[_];
  }
  return f ? l = o : (ua(s), l = Al, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function Jl(e) {
  var t, n;
  return ((t = (n = jl(e)) !== null && n !== void 0 ? n : F == null ? void 0 : F.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ci(e) {
  var t = Bt;
  try {
    return Bt = !0, e();
  } finally {
    Bt = t;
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
], Dv = [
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
], Hv = [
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
], Zn = /* @__PURE__ */ Symbol("events"), Di = /* @__PURE__ */ Symbol("propagation stopped at"), zl = /* @__PURE__ */ new Set(), os = /* @__PURE__ */ new Set();
function au(e, t, n, i = {}) {
  var a = I != null;
  function s(...r) {
    if (a) return Yi(() => n == null ? void 0 : n.apply(this, r));
    var l = r[0];
    if (i.capture || cs.call(t, l), i.capture || l[Di] !== t) return Yi(() => n == null ? void 0 : n.call(this, l));
  }
  return wl(t, e, s, i), s;
}
function Vl(e, t, n, i, a) {
  var s = {
    capture: i,
    passive: a
  }, r = au(e, t, n, s);
  I == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && pa(() => {
    Pc(t, e, r, s);
  });
}
function D(e, t, n) {
  var i;
  ((i = t[Zn]) !== null && i !== void 0 ? i : t[Zn] = {})[e] = n;
}
function mn(e) {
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
  if (!(i && e[Di] === n)) {
    i || delete e[Di];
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
      var h = r.indexOf(n);
      if (h === -1) return;
      d <= h && (o = d);
    }
    if (l = r[o] || e.target, l !== n) {
      sa(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || a;
        }
      });
      var f = re, m = ie;
      At(null), Yt(null);
      try {
        for (var _, k = []; l !== null && l !== n; ) {
          try {
            var v, w = (v = l[Zn]) === null || v === void 0 ? void 0 : v[s];
            w != null && (!l.disabled || e.target === l) && w.call(l, e);
          } catch (S) {
            _ ? k.push(S) : _ = S;
          }
          if (e.cancelBubble) {
            i || (e[Di] = n);
            break;
          }
          o++, l = o < r.length ? r[o] : null;
        }
        if (_) {
          for (let S of k) queueMicrotask(() => {
            throw S;
          });
          throw _;
        }
      } finally {
        l = null, e[Zn] = n, delete e.currentTarget, At(f), Yt(m);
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
  var n = ie;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  var n = (t & 1) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (ne)
      return ti(de, null), de;
    i === void 0 && (i = lu(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ vn(i)));
    var s = Ac(i, !0);
    return n ? ti(/* @__PURE__ */ vn(s), _l(s)) : ti(s, s), s;
  };
}
function ma() {
  if (ne)
    return ti(de, null), de;
  var e = Dn(), t = kc(""), n = Gn();
  return qt(e, t), qt(e, n), ti(t, n), e;
}
function G(e, t) {
  if (ne) {
    var n = ie;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = de), oa();
    return;
  }
  e !== null && jn(e, t);
}
var ou = ra | li, Wl = !1, Wt = /* @__PURE__ */ new WeakMap(), us = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Ii = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ new WeakSet(), cu = class {
  constructor(e, t, n, i) {
    var a, s;
    Ts(this, Ge), ce(this, "parent", void 0), ce(this, "is_pending", !1), ce(this, "transform_error", void 0), se(this, Wt, void 0), se(this, us, ne ? de : null), se(this, cn, void 0), se(this, Ti, void 0), se(this, Qe, void 0), se(this, Ot, null), se(this, Nt, null), se(this, Kt, null), se(this, ei, null), ce(this, "local_pending_count", 0), se(this, Pi, !1), se(this, Ii, []), ce(this, "effect_pending", null), ce(this, "effect_pending_subscriber", null), ue(Wt, this, e), ue(cn, this, t), ue(Ti, this, (r) => {
      var l = ie;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = ie.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), ue(Qe, this, fa(() => {
      if (ne) {
        const r = xs(g(us, this));
        oa();
        const l = fe && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          q(Ge, this, du).call(this, o);
        } else l ? q(Ge, this, vu).call(this) : q(Ge, this, uu).call(this);
      } else q(Ge, this, Ul).call(this);
      if (fe && t.pending) return () => {
        qn.delete(this);
      };
    }, ou)), ne && ue(Wt, this, de);
  }
  defer_effect(e) {
    g(Ii, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(Ot, this));
  }
  reveal() {
    if (this.is_pending = !1, fe && qn.delete(this), g(Nt, this) && oi(g(Nt, this), () => {
      ue(Nt, this, null);
    }), g(ei, this)) {
      var e = Ne ? hn(g(Qe, this).r) : null;
      try {
        jn(g(Wt, this), g(ei, this)), ue(ei, this, null);
      } finally {
        Ne && gn(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g(Ii, this))
      tt(t, Qt), e.push(t);
    g(Ii, this).length = 0;
  }
  update_effect_pending(e) {
    fe && (this.local_pending_count += e, !(!this.effect_pending || g(Pi, this)) && (ue(Pi, this, !0), Tn(() => {
      ue(Pi, this, !1), this.effect_pending && Ui(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Sn || !Wl || !g(cn, this).onerror && !g(cn, this).failed) throw e;
    fe && (H != null && H.is_fork) ? (g(Ot, this) && H.skip_effect(g(Ot, this)), g(Nt, this) && H.skip_effect(g(Nt, this)), g(Kt, this) && H.skip_effect(g(Kt, this)), H.oncommit(() => {
      q(Ge, this, Kn).call(this) || q(Ge, this, br).call(this, e);
    })) : q(Ge, this, br).call(this, e);
  }
};
function uu() {
  var e = ne;
  try {
    ue(Ot, this, yt(() => g(Ti, this).call(this, g(Wt, this))));
  } catch (t) {
    e && $t(!0), this.error(t);
  }
}
function du(e) {
  const t = g(cn, this).failed, { reset: n, invoke_onerror: i } = q(Ge, this, Fl).call(this, e);
  Tn(i), t && ue(Kt, this, yt(() => {
    t(g(Wt, this), () => e, () => n);
  }));
}
function Fl(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!q(Ge, this, Kn).call(this)) {
      if (t) {
        Io();
        return;
      }
      t = !0, n && jo(), g(Kt, this) !== null && oi(g(Kt, this), () => {
        ue(Kt, this, null);
      }), q(Ge, this, Js).call(this, () => {
        q(Ge, this, Ul).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!q(Ge, this, Kn).call(this))
        try {
          var s, r;
          n = !0, (s = (r = g(cn, this)).onerror) === null || s === void 0 || s.call(r, e, i), n = !1;
        } catch (l) {
          Ft(l, g(Qe, this) && g(Qe, this).parent);
        }
    }
  };
}
function Kn() {
  return (g(Qe, this).f & (Vr | Qa)) !== 0;
}
function vu() {
  const e = g(cn, this).pending;
  !fe || !e || (this.is_pending = !0, ue(Nt, this, yt(() => e(g(Wt, this)))), Tn(() => {
    if (!q(Ge, this, Kn).call(this)) {
      var t = Ne ? hn(g(Qe, this).r) : null, n = ue(ei, this, Dn()), i = Gn();
      qt(n, i);
      try {
        ue(Ot, this, q(Ge, this, Js).call(this, () => yt(() => g(Ti, this).call(this, i))));
        var a = bn.ensure();
        !fe || this.is_ready(a) ? this.reveal() : qn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          Ft(r, g(Qe, this).parent);
        }
      } finally {
        Ne && gn(t);
      }
    }
  }));
}
function Ul() {
  try {
    this.local_pending_count = 0, ue(Ot, this, yt(() => {
      g(Ti, this).call(this, g(Wt, this));
    }));
    const n = fe ? g(cn, this).pending : void 0;
    var e = bn.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ue(ei, this, Dn());
      Rs(g(Ot, this), t), ue(Nt, this, yt(() => n(g(Wt, this)))), qn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Js(e) {
  var t = ie, n = re, i = je;
  Yt(g(Qe, this)), At(g(Qe, this)), ai(g(Qe, this).ctx);
  var a = Ne ? hn(g(Qe, this).r) : null;
  try {
    return bn.ensure(), e();
  } finally {
    Yt(t), At(n), ai(i), Ne && gn(a);
  }
}
function br(e) {
  if (!Wl) return;
  fe && this.is_pending && (this.is_pending = !1, qn.delete(this)), g(Ot, this) && (rt(g(Ot, this)), ue(Ot, this, null)), g(Nt, this) && (rt(g(Nt, this)), ue(Nt, this, null)), g(Kt, this) && (rt(g(Kt, this)), ue(Kt, this, null)), ne && (ot(g(us, this)), U(), ot(Hi()));
  let t = g(cn, this).failed;
  const n = (i) => {
    if (q(Ge, this, Kn).call(this)) return;
    const { reset: a, invoke_onerror: s } = q(Ge, this, Fl).call(this, i);
    s(), t && !q(Ge, this, Kn).call(this) && ue(Kt, this, q(Ge, this, Js).call(this, () => {
      try {
        return yt(() => {
          var r = ie;
          r.b = this, r.f |= 128, t(g(Wt, this), () => i, () => a);
        });
      } catch (r) {
        return Ft(r, g(Qe, this).parent), null;
      }
    }));
  };
  Tn(() => {
    if (!q(Ge, this, Kn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        Ft(a, g(Qe, this) && g(Qe, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => Ft(a, g(Qe, this) && g(Qe, this).parent)) : n(i);
    }
  });
}
var mr = !0;
function te(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ni]) !== null && n !== void 0 ? n : e[Ni] = Jn(e)) && (e[Ni] = i, Mc(e, `${i}`));
}
function Le(e, t) {
  return Xl(e, t);
}
function pu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = ne, s = de;
  try {
    for (var r = /* @__PURE__ */ vn(i); r && (en(r) !== 8 || Jn(r) !== "["); ) r = /* @__PURE__ */ Zt(r);
    if (!r) throw Sn;
    $t(!0), ot(r);
    const l = Xl(e, {
      ...t,
      anchor: r
    });
    return fe && H !== null && H.commit_writes(), $t(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== Sn && console.warn("Failed to hydrate: ", l), t.recover === !1 && Ro(), Cs(i), $t(!1), Le(e, t);
  } finally {
    $t(a), ot(s);
  }
}
function Xl(e, t) {
  if (Ne && t.renderer) {
    var n = hn(t.renderer);
    try {
      return _r(e, t);
    } finally {
      gn(n);
    }
  }
  return _r(e, t);
}
function _r(e, { target: t, anchor: n, props: i = {}, events: a, context: s, intro: r = !0, transformError: l, renderer: o }) {
  var c = void 0, d = Rc(() => {
    var h = n != null ? n : qt(t, Gn());
    new cu(h, { pending: () => {
    } }, (m) => {
      pn({});
      var _ = je;
      if (s && (_.c = s), a && (i.$$events = a), ne && ti(m, null), mr = r, c = e(m, i) || Ss(), mr = !0, ne && (ie.nodes.end = de, de === null || en(de) !== 8 || Jn(de) !== "]"))
        throw la(), Sn;
      fn();
    }, l);
    var f = o ? null : su(t);
    return () => {
      if (f == null || f(), h !== n) {
        var m = yl(h);
        m && Tc(m, h);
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
var yn = /* @__PURE__ */ new WeakMap(), wn = /* @__PURE__ */ new WeakMap(), sn = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), $a = /* @__PURE__ */ new WeakMap(), Ca = /* @__PURE__ */ new WeakMap(), Aa = /* @__PURE__ */ new WeakMap(), Pa = /* @__PURE__ */ new WeakMap(), hu = class {
  constructor(e, t = !0) {
    ce(this, "anchor", void 0), se(this, yn, /* @__PURE__ */ new Map()), se(this, wn, /* @__PURE__ */ new Map()), se(this, sn, /* @__PURE__ */ new Map()), se(this, ui, /* @__PURE__ */ new Set()), se(this, $a, !0), se(this, Ca, null), se(this, Aa, (n) => {
      if (g(yn, this).has(n)) {
        var i = Ne ? hn(g(Ca, this)) : null;
        try {
          var a = g(yn, this).get(n), s = g(wn, this).get(a);
          if (s)
            Qi(s), g(ui, this).delete(a);
          else {
            var r = g(sn, this).get(a);
            r && (Qi(r.effect), g(wn, this).set(a, r.effect), g(sn, this).delete(a), Ls(_l(r.fragment)), jn(this.anchor, r.fragment), s = r.effect, s.f &= ~Nn);
          }
          g(Pa, this).call(this, n);
          for (const [l, o] of g(wn, this)) {
            if (l === a || g(ui, this).has(l)) continue;
            const c = () => {
              if (Array.from(g(yn, this).values()).includes(l)) {
                var d = Dn();
                Rs(o, d), qt(d, Gn()), g(sn, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else rt(o);
              g(ui, this).delete(l), g(wn, this).delete(l);
            };
            g($a, this) || !s ? (g(ui, this).add(l), oi(o, c, !1)) : c();
          }
        } finally {
          Ne && gn(i);
        }
      }
    }), se(this, Pa, (n) => {
      for (const a of g(yn, this).keys()) (a === n || !a.linked) && g(yn, this).delete(a);
      const i = Array.from(g(yn, this).values());
      for (const [a, s] of g(sn, this)) i.includes(a) || (rt(s.effect), g(sn, this).delete(a));
    }), this.anchor = e, ue($a, this, t), ue(Ca, this, I);
  }
  ensure(e, t) {
    var n = H, i = bl();
    if (t && !g(wn, this).has(e) && !g(sn, this).has(e))
      if (i) {
        var a = Dn(), s = Gn();
        qt(a, s);
        var r = yt(() => t(s));
        r.f |= Nn, n.unskip_new_effect(r), g(sn, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(wn, this).set(e, yt(() => t(this.anchor)));
    if (g(yn, this).set(n, e), i) {
      for (const [l, o] of g(wn, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(sn, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g(Aa, this)), n.ondiscard(g(Pa, this));
    } else
      ne && (this.anchor = de), g(Aa, this).call(this, n);
  }
};
function Fe(e, t, n = !1) {
  var i;
  ne && (i = de, oa());
  var a = new hu(e), s = n ? ra : 0;
  function r(l, o) {
    if (ne) {
      var c = xs(i);
      if (l !== parseInt(c.substring(1))) {
        var d = Hi();
        ot(d), a.anchor = d, $t(!1), a.ensure(l, o), $t(!0);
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
      Cs(c), qt(c, o), e.items.clear();
    }
    vs(e, t, !l);
  } else {
    var d;
    s = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const h of i) s.pending.delete(h);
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
      const r = Dn();
      Rs(s, r), s !== e.effect.last && (Lt(e, s.prev, s.next), Lt(e, e.effect.last, s), Lt(e, s, null));
    } else rt(t[a], n);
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
  var e = wr.get(I != null ? I : kr);
  if (e) return e;
  var t = Gn();
  if (I) {
    var n = Dn();
    qt(n, t);
  }
  return wr.set(I != null ? I : kr, t), t;
}
function Ct(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = I;
  if (o) {
    var d = e;
    r = ne ? ot(/* @__PURE__ */ vn(d)) : qt(d, Gn());
  }
  ne && oa();
  var h = null, f = /* @__PURE__ */ Ms(() => {
    var A = n();
    return Mi(A) ? A : A == null ? [] : aa(A);
  }), m = /* @__PURE__ */ new Map(), _ = !0;
  function k(A) {
    if ((S.effect.f & 16384) === 0) {
      var C = Ne ? hn(c) : null;
      try {
        S.pending.delete(A);
        var E = p(f);
        S.fallback = h, _u(S, E, r, t, i), h !== null && (E.length === 0 ? (h.f & 33554432) === 0 ? Qi(h) : (h.f ^= Nn, fi(h, null, r)) : oi(h, () => {
          h = null;
        }));
      } finally {
        Ne && gn(C);
      }
      w();
    }
  }
  function v(A) {
    S.pending.delete(A), (S.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var A, C = S.effect.last; C !== null; ) {
      var E = C.prev;
      if ((C.f & 32) !== 0 && C !== h) {
        var O;
        if ((C.f & 33554432) === 0) break;
        (O = A) !== null && O !== void 0 || (A = Yl(S)), !A.has(C) && !mu(S, C) && rt(C);
      }
      C = E;
    }
  }
  var S = {
    effect: fa(() => {
      var A = p(f), C = A.length;
      let E = !1;
      ne && xs(r) === "[!" != (C === 0) && (r = Hi(), ot(r), $t(!1), E = !0);
      for (var O = /* @__PURE__ */ new Set(), z = H, R = bl(), Y = 0; Y < C; Y += 1) {
        ne && en(de) === 8 && Jn(de) === "]" && (r = de, E = !0, $t(!1));
        var he = A[Y], me = i(he, Y);
        if (0)
          var Me;
        var Z = _ ? null : l.get(me);
        Z ? (Z.v && Ui(Z.v, he), Z.i && Ui(Z.i, Y), R && z.unskip_effect(Z.e)) : (Z = yu(l, _ ? r : xr(), he, me, Y, a, t, n), _ || (Z.e.f |= Nn, R && z.unskip_new_effect(Z.e)), l.set(me, Z)), O.add(me);
      }
      if (C === 0 && s && !h && (_ ? h = yt(() => s(r)) : (h = yt(() => s(xr())), h.f |= Nn, R && z.unskip_new_effect(h))), R && h !== null && (C === 0 ? z.unskip_effect(h) : z.skip_effect(h)), C > O.size && Lo("", "", ""), ne && C > 0 && ot(Hi()), !_)
        if (m.set(z, O), R) {
          for (const [ve, Ee] of l) O.has(ve) || z.skip_effect(Ee.e);
          z.oncommit(k), z.ondiscard(v);
        } else k(z);
      E && $t(!0), p(f);
    }),
    flags: t,
    items: l,
    pending: m,
    outrogroups: null,
    fallback: h
  };
  _ = !1, ne && (r = de);
}
function di(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function _u(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = di(e.effect.first), c, d = null, h, f = [], m = [], _, k, v, w;
  if (s) {
    for (w = 0; w < r; w += 1)
      if (_ = t[w], k = a(_, w), v = l.get(k).e, (v.f & 33554432) === 0) {
        var S, A;
        (S = v.nodes) === null || S === void 0 || (S = S.a) === null || S === void 0 || S.measure(), ((A = h) !== null && A !== void 0 ? A : h = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (w = 0; w < r; w += 1) {
    if (_ = t[w], k = a(_, w), v = l.get(k).e, e.outrogroups !== null) for (const ge of e.outrogroups)
      ge.pending.delete(v), ge.done.delete(v);
    if ((v.f & 8192) !== 0 && (Qi(v), s)) {
      var C, E;
      (C = v.nodes) === null || C === void 0 || (C = C.a) === null || C === void 0 || C.unfix(), ((E = h) !== null && E !== void 0 ? E : h = /* @__PURE__ */ new Set()).delete(v);
    }
    if ((v.f & 33554432) !== 0)
      if (v.f ^= Nn, v === o) fi(v, null, n);
      else {
        var O = d ? d.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Lt(e, d, v), Lt(e, v, O), fi(v, O, n), d = v, f = [], m = [], o = di(d.next);
        continue;
      }
    if (v !== o) {
      if (c !== void 0 && c.has(v)) {
        if (f.length < m.length) {
          var z = m[0], R;
          d = z.prev;
          var Y = f[0], he = f[f.length - 1];
          for (R = 0; R < f.length; R += 1) fi(f[R], z, n);
          for (R = 0; R < m.length; R += 1) c.delete(m[R]);
          Lt(e, Y.prev, he.next), Lt(e, d, Y), Lt(e, he, z), o = z, d = he, w -= 1, f = [], m = [];
        } else
          c.delete(v), fi(v, o, n), Lt(e, v.prev, v.next), Lt(e, v, d === null ? e.effect.first : d.next), Lt(e, d, v), d = v;
        continue;
      }
      for (f = [], m = []; o !== null && o !== v; ) {
        var me;
        ((me = c) !== null && me !== void 0 ? me : c = /* @__PURE__ */ new Set()).add(o), m.push(o), o = di(o.next);
      }
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && f.push(v), d = v, o = di(v.next);
  }
  if (e.outrogroups !== null) {
    for (const ge of e.outrogroups) if (ge.pending.size === 0) {
      var Me;
      vs(e, aa(ge.done)), (Me = e.outrogroups) === null || Me === void 0 || Me.delete(ge);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var Z = [];
    if (c !== void 0)
      for (v of c) (v.f & 8192) === 0 && Z.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && Z.push(o), o = di(o.next);
    var ve = Z.length;
    if (ve > 0) {
      var Ee = (i & 4) !== 0 && r === 0 ? n : null;
      if (s) {
        var xe, Je;
        for (w = 0; w < ve; w += 1) {
          var nt, Ce = (nt = Z[w].nodes) === null || nt === void 0 ? void 0 : nt.a;
          Ce == null || Ce.measure(), Ce == null || Ce.capture_size();
        }
        for (w = 0; w < ve; w += 1) (xe = Z[w].nodes) === null || xe === void 0 || (xe = xe.a) === null || xe === void 0 || xe.set_position();
        for (w = 0; w < ve; w += 1) (Je = Z[w].nodes) === null || Je === void 0 || (Je = Je.a) === null || Je === void 0 || Je.set_transform();
      }
      bu(e, Z, Ee);
    }
  }
  s && Tn(() => {
    if (h !== void 0)
      for (v of h) {
        var ge;
        (ge = v.nodes) === null || ge === void 0 || (ge = ge.a) === null || ge === void 0 || ge.apply();
      }
  });
}
function yu(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ $s(n, !1, !1) : ki(n) : null, c = (r & 2) !== 0 ? ki(a) : null;
  return {
    v: o,
    i: c,
    e: yt(() => (s(t, o != null ? o : n, c != null ? c : a, l), () => {
      e.delete(i);
    }))
  };
}
function fi(e, t, n) {
  if (e.nodes)
    for (var i = e.nodes.start, a = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; i !== null; ) {
      var r = /* @__PURE__ */ Zt(i);
      if (jn(s, i), i === a) return;
      i = r;
    }
}
function Lt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function mt(e, t, n, i, a, s) {
  var r = e[Za];
  if (ne || r !== n || r === void 0 || Ne && I !== null) {
    var l = gu(n, i, s);
    (!ne || l !== va(e, "class")) && (l == null ? Bs(e, "class") : t ? e.className = l : As(e, "class", l)), e[Za] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && Ic(e, o, c);
  }
  return s;
}
function Zl(e, t) {
  if (I) {
    Ns(I, e, "selected", t);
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
    n(l), e.__value = l, H !== null && i.add(H);
  }), xl(() => {
    var s = t();
    if (!(e === document.activeElement && i.has(_e))) {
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
  if (ne) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, rs(e, "value")) {
          var i = e.value;
          De(e, "value", null), e.value = i;
        }
        if (rs(e, "checked")) {
          var a = e.checked;
          De(e, "checked", null), e.checked = a;
        }
      }
    };
    e[hi] = n, Tn(n), $l();
  }
}
function Ia(e, t) {
  var n = zs(e);
  n.value === (n.value = t != null ? t : void 0) || I == null && typeof t == "string" && e.value === t || Ec(e, t);
}
function $u(e, t) {
  var n = zs(e);
  n.checked !== (n.checked = t != null ? t : void 0) && $c(e, t);
}
function De(e, t, n, i) {
  var a = zs(e);
  if (ne && (a[t] = va(e, t), t === "src" || t === "srcset" || t === "href" && Is(e) === Eu)) {
    i || Pu(e, t, n != null ? n : "");
    return;
  }
  var s = a[t];
  s !== (a[t] = n) && (n == null ? Bs(e, t) : typeof n != "string" && Au(e).has(t) ? e[t] = n : ne && (typeof n == "number" || typeof n == "boolean") && s === String(n) || As(e, t, n));
}
function zs(e) {
  var t;
  return (t = e[Ya]) !== null && t !== void 0 ? t : e[Ya] = {
    [Tu]: Is(e).includes("-"),
    [Mu]: I == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Sr = /* @__PURE__ */ new Map(), Cu = /* @__PURE__ */ new Set();
function Au(e) {
  if (I) return Cu;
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
  return e === t || I != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function Tr(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Iu(e, t) {
  if (I != null) return !0;
  var n = Tr(e.srcset), i = Tr(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (ps(n[r][0], a) || ps(a, n[r][0])));
}
function to(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Cl(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = La(e) ? Na(s) : s, n(s), H !== null && i.add(H), await Yc(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (ne && e.defaultValue !== e.value || Ci(t) == null && e.value) && (n(La(e) ? Na(e.value) : e.value), H !== null && i.add(H)), Os(() => {
    var a = t();
    e === document.activeElement && i.has(_e) || La(e) && a === Na(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a != null ? a : "");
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
    Ts(this, Mr), se(this, Xn, /* @__PURE__ */ new WeakMap()), se(this, ia, void 0), se(this, Ba, void 0), ue(Ba, this, e);
  }
  observe(e, t) {
    var n = g(Xn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(Xn, this).set(e, n), q(Mr, this, Lu).call(this).observe(e, g(Ba, this)), () => {
      var i = g(Xn, this).get(e);
      i.delete(t), i.size === 0 && (g(Xn, this).delete(e), g(ia, this).unobserve(e));
    };
  }
};
no = io;
function Lu() {
  var e;
  return (e = g(ia, this)) !== null && e !== void 0 ? e : ue(ia, this, new ResizeObserver((t) => {
    for (var n of t) {
      no.entries.set(n.target, n);
      for (var i of g(Xn, this).get(n.target) || []) i(n);
    }
  }));
}
ce(io, "entries", /* @__PURE__ */ new WeakMap());
function Oa(e, t) {
  return e === t || (e == null ? void 0 : e[Bn]) === t;
}
function ii(e = Ss(), t, n, i) {
  var a = je.r, s = ie;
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
        s ? a.source.v = r : K(a.source, r);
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
function qu(e, t, n, i) {
  var a = !ca || (n & 2) !== 0, s = (n & 8) !== 0, r = (n & 16) !== 0, l = i, o = !0, c = void 0, d = () => {
    if (r && a) {
      var O;
      return (O = c) !== null && O !== void 0 || (c = /* @__PURE__ */ mi(i)), p(c);
    }
    return o && (o = !1, l = r ? Ci(i) : i), l;
  };
  let h;
  if (s) {
    var f, m, _ = Bn in e || Fr in e;
    h = (f = (m = xn(e, t)) === null || m === void 0 ? void 0 : m.set) !== null && f !== void 0 ? f : _ && t in e ? (O) => e[t] = O : void 0;
  }
  var k, v = !1;
  s ? [k, v] = Ru(() => e[t]) : k = e[t], k === void 0 && i !== void 0 && (k = d(), h && (a && qo(t), h(k)));
  var w;
  if (a ? w = () => {
    var O = e[t];
    return O === void 0 ? d() : (o = !0, O);
  } : w = () => {
    var O = e[t];
    return O !== void 0 && (l = void 0), O === void 0 ? l : O;
  }, a && (n & 4) === 0) return w;
  if (h) {
    var S = e.$$legacy;
    return (function(O, z) {
      return arguments.length > 0 ? ((!a || !z || S || v) && h(z ? w() : O), O) : w();
    });
  }
  var A = !1, C = ((n & 1) !== 0 ? mi : Ms)(() => (A = !1, w()));
  s && p(C);
  var E = ie;
  return (function(O, z) {
    if (arguments.length > 0) {
      const R = z ? p(C) : a && s ? Et(O) : O;
      return K(C, R), A = !0, l !== void 0 && (l = R), O;
    }
    return Dt && A || (E.f & 16384) !== 0 ? C.v : p(C);
  });
}
function Gu(e) {
  return new Du(e);
}
var Cn = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ new WeakMap(), Du = class {
  constructor(e) {
    var t, n;
    se(this, Cn, void 0), se(this, Jt, void 0);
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
        return K((d = i.get(o)) !== null && d !== void 0 ? d : a(o, c), c), Reflect.set(l, o, c);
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
    ue(Jt, this, e.hydrate ? pu(e.component, r) : Le(e.component, r)), !fe && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Es(), ue(Cn, this, s.$$events);
    for (const l of Object.keys(g(Jt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || sa(this, l, {
        get() {
          return g(Jt, this)[l];
        },
        set(o) {
          g(Jt, this)[l] = o;
        },
        enumerable: !0
      });
    g(Jt, this).$set = (l) => {
      Object.assign(s, l);
    }, g(Jt, this).$destroy = () => {
      fu(g(Jt, this));
    };
  }
  $set(e) {
    g(Jt, this).$set(e);
  }
  $on(e, t) {
    g(Cn, this)[e] = g(Cn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return g(Cn, this)[e].push(n), () => {
      g(Cn, this)[e] = g(Cn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    g(Jt, this).$destroy();
  }
}, Hu;
typeof HTMLElement == "function" && (Hu = class extends HTMLElement {
  constructor(e, t, n) {
    super(), ce(this, "$$ctor", void 0), ce(this, "$$s", void 0), ce(this, "$$c", void 0), ce(this, "$$cn", !1), ce(this, "$$d", {}), ce(this, "$$r", !1), ce(this, "$$p_d", {}), ce(this, "$$l", {}), ce(this, "$$l_u", /* @__PURE__ */ new Map()), ce(this, "$$me", void 0), ce(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          i !== "default" && (s.name = i), G(a, s);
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
      this.$$c = Gu({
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
  var Er, Ra, $r, qa;
  ((Ra = (Er = (qa = ($r = globalThis).__svelte) !== null && qa !== void 0 ? qa : $r.__svelte = {}).v) !== null && Ra !== void 0 ? Ra : Er.v = /* @__PURE__ */ new Set()).add("5");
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
var Vu = /* @__PURE__ */ J('<span class="cp-hint svelte-43etrz"> </span>'), Wu = /* @__PURE__ */ J('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Fu = /* @__PURE__ */ J('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Uu = /* @__PURE__ */ J('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Xu(e, t) {
  pn(t, !0);
  let n = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), a = /* @__PURE__ */ ee(0), s = /* @__PURE__ */ ee(void 0);
  const r = /* @__PURE__ */ Vt(() => zu(p(i)));
  function l() {
    K(n, !0), K(i, ""), K(a, 0), queueMicrotask(() => {
      var _;
      return (_ = p(s)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    K(n, !1);
  }
  function c(_) {
    const k = p(r)[_];
    if (k) {
      o();
      try {
        k.run();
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
    p(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), K(a, (p(a) + 1) % Math.max(p(r).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), K(a, (p(a) - 1 + Math.max(p(r).length, 1)) % Math.max(p(r).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(p(a))));
  }
  He(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var h = ma(), f = Ze(h), m = (_) => {
    var k = Uu(), v = y(k), w = u(v, 2), S = y(w);
    na(S), ii(S, (C) => K(s, C), () => p(s));
    var A = u(S, 2);
    Ct(A, 23, () => p(r), (C) => C.id, (C, E, O) => {
      var z = Wu(), R = y(z);
      let Y;
      var he = y(R), me = pe(he, !0), Me = u(he, 2), Z = (ve) => {
        var Ee = Vu(), xe = pe(Ee, !0);
        ke(() => te(xe, p(E).keywords)), G(ve, Ee);
      };
      Fe(Me, (ve) => {
        p(E).keywords && ve(Z);
      }), b(R), b(z), ke(() => {
        Y = mt(R, 1, "cp-item svelte-43etrz", null, Y, { active: p(O) === p(a) }), De(R, "aria-selected", p(O) === p(a)), te(me, p(E).title);
      }), Vl("mouseenter", R, () => K(a, p(O), !0)), D("click", R, () => c(p(O))), G(C, z);
    }, (C) => {
      var E = Fu();
      G(C, E);
    }), b(A), U(2), b(w), b(k), D("click", v, o), D("input", S, () => K(a, 0)), to(S, () => p(i), (C) => K(i, C)), G(_, k);
  };
  Fe(f, (_) => {
    p(n) && _(m);
  }), G(e, h), fn();
}
mn(["click", "input"]);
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
var Zu = /* @__PURE__ */ J('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), ed = /* @__PURE__ */ J('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), td = /* @__PURE__ */ J('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function nd(e, t) {
  pn(t, !0);
  const n = () => Ou(Vs, "$confirmQueue", i), [i, a] = Ku();
  let s = /* @__PURE__ */ ee(""), r = /* @__PURE__ */ ee(void 0), l = /* @__PURE__ */ ee(void 0), o = /* @__PURE__ */ ee(void 0), c = null;
  const d = /* @__PURE__ */ Vt(() => {
    var E;
    return (E = n()[0]) !== null && E !== void 0 ? E : null;
  }), h = /* @__PURE__ */ Vt(() => {
    var E;
    return ((E = p(d)) === null || E === void 0 ? void 0 : E.type) === "prompt";
  });
  function f(E) {
    Yu(E), K(s, "");
  }
  function m() {
    p(d) && f(p(h) ? p(s) : !0);
  }
  function _() {
    p(d) && f(p(h) ? null : !1);
  }
  He(() => {
    const E = p(d), O = p(l);
    if (O) {
      if (!E) {
        if (c = null, O.open) {
          const R = window.__jarvisCloseModalDialog;
          typeof R == "function" ? R(O) : O.close();
        }
        return;
      }
      if (!O.open) {
        const R = window.__jarvisOpenModalDialog;
        typeof R == "function" ? R(O) : typeof O.showModal == "function" ? O.showModal() : O.setAttribute("open", "");
      }
      if (c !== E.id)
        if (c = E.id, E.type === "prompt") {
          var z;
          K(s, (z = E.defaultValue) !== null && z !== void 0 ? z : "", !0), queueMicrotask(() => {
            var R, Y;
            (R = p(r)) === null || R === void 0 || R.focus(), (Y = p(r)) === null || Y === void 0 || Y.select();
          });
        } else queueMicrotask(() => {
          var R;
          return (R = p(o)) === null || R === void 0 ? void 0 : R.focus();
        });
    }
  }), He(() => {
    const E = p(l);
    if (!(!E || !p(d)))
      return E.__jarvisCloseHandler = _, () => {
        E.__jarvisCloseHandler === _ && (E.__jarvisCloseHandler = null);
      };
  });
  function k(E) {
    E.preventDefault(), _();
  }
  function v(E) {
    E.target === p(l) && _();
  }
  function w(E) {
    E.key === "Enter" ? (E.preventDefault(), m()) : E.key === "Escape" && (E.preventDefault(), _());
  }
  var S = td(), A = y(S), C = (E) => {
    var O = ed(), z = y(O), R = pe(z, !0), Y = u(z, 2), he = (ve) => {
      var Ee = Zu();
      na(Ee), ii(Ee, (xe) => K(r, xe), () => p(r)), to(Ee, () => p(s), (xe) => K(s, xe)), G(ve, Ee);
    };
    Fe(Y, (ve) => {
      p(h) && ve(he);
    });
    var me = u(Y, 2), Me = y(me), Z = u(Me, 2);
    ii(Z, (ve) => K(o, ve), () => p(o)), b(me), b(O), ke(() => te(R, p(d).message)), D("click", Me, _), D("click", Z, m), G(E, O);
  };
  Fe(A, (E) => {
    p(d) && E(C);
  }), b(S), ii(S, (E) => K(l, E), () => p(l)), ke(() => {
    var E;
    return De(S, "aria-label", ((E = p(d)) === null || E === void 0 ? void 0 : E.message) || "Xác nhận");
  }), Vl("cancel", S, k), D("click", S, v), D("keydown", S, w), G(e, S), fn(), a();
}
mn(["click", "keydown"]);
var id = /* @__PURE__ */ J("<!> <!> <!>", 1);
function ad(e) {
  var t = id(), n = Ze(t);
  var i = u(n, 2);
  Xu(i, {});
  var a = u(i, 2);
  nd(a, {}), G(e, t);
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
  const e = Et({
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
}, _d = /* @__PURE__ */ J("<span>Dừng</span> 🛑", 1), yd = /* @__PURE__ */ J('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), wd = /* @__PURE__ */ J('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function kd(e, t) {
  pn(t, !0);
  let n = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ Vt(() => Se.state.composerSending);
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
      } catch (A) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }
  function r(v) {
    const w = p(n);
    if (w && v.key === "Enter") {
      var S, A;
      const O = w.value.trim();
      if (O.startsWith("/") && (!((S = (A = window).executeChatSlashCommand) === null || S === void 0) && S.call(A, O))) {
        var C, E;
        v.preventDefault(), w.value = "", w.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (z) {
        }
        (C = (E = window).updateTokenCount) === null || C === void 0 || C.call(E);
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
        } catch (A) {
        }
        (w = (S = window).updateTokenCount) === null || w === void 0 || w.call(S);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = wd(), d = y(c);
  ii(d, (v) => K(n, v), () => p(n));
  var h = u(d, 2);
  let f;
  var m = y(h), _ = (v) => {
    var w = _d();
    U(), G(v, w);
  }, k = (v) => {
    var w = yd();
    U(2), G(v, w);
  };
  Fe(m, (v) => {
    p(i) ? v(_) : v(k, -1);
  }), b(h), b(c), ke(() => f = mt(h, 1, "svelte-1wgvafh", null, f, { "send-danger": p(i) })), D("input", d, s), D("keydown", d, r), D("click", h, l), G(e, c), fn();
}
mn([
  "input",
  "keydown",
  "click"
]);
var xd = /* @__PURE__ */ J('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Sd = /* @__PURE__ */ J('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Td = /* @__PURE__ */ J('<div class="citation-source-meta"> </div>'), Md = /* @__PURE__ */ J('<pre class="citation-source-passage"> </pre>'), Ed = /* @__PURE__ */ J('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), $d = /* @__PURE__ */ J('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), Cd = /* @__PURE__ */ J('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), Ad = /* @__PURE__ */ J('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), Pd = /* @__PURE__ */ J(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), Id = /* @__PURE__ */ J('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Nr = /* @__PURE__ */ J("<li><code> </code> </li>"), Ld = /* @__PURE__ */ J('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Nd = /* @__PURE__ */ J('<div class="agent-result"> </div>'), Bd = /* @__PURE__ */ J('<button class="link-btn">xoá</button>'), Od = /* @__PURE__ */ J('<li class="muted">Chưa có bước nào.</li>'), Kd = /* @__PURE__ */ J(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Rd = /* @__PURE__ */ J('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function qd(e, t) {
  pn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(!1), r = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(Et([])), o = /* @__PURE__ */ ee("(12*8+5)/2"), c = /* @__PURE__ */ ee(0), d = /* @__PURE__ */ ee(""), h = /* @__PURE__ */ ee(!1), f = /* @__PURE__ */ ee(""), m = /* @__PURE__ */ ee(""), _ = /* @__PURE__ */ ee(""), k = /* @__PURE__ */ ee(null);
  const v = /* @__PURE__ */ Vt(() => Se.state.panelTab), w = /* @__PURE__ */ Vt(() => Se.state.agentTrace), S = /* @__PURE__ */ Vt(() => A(p(m)));
  function A(B) {
    const j = String(B || "").trim();
    return j ? /^<!doctype\s+html/i.test(j) || /^<html[\s>]/i.test(j) ? j : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + j.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  He(() => {
    const B = () => {
      try {
        var j, V;
        K(h, !!(!((j = window.JarvisAgentChat) === null || j === void 0 || (V = j.isEnabled) === null || V === void 0) && V.call(j)));
      } catch (ye) {
        K(h, !1);
      }
    };
    return B(), window.addEventListener("jarvis:agent-mode", B), () => window.removeEventListener("jarvis:agent-mode", B);
  });
  function C(B) {
    var j, V, ye, Pe;
    const Ae = B.currentTarget.checked;
    (j = window.JarvisAgentChat) === null || j === void 0 || (V = j.setEnabled) === null || V === void 0 || V.call(j, Ae), K(h, !!(!((ye = window.JarvisAgentChat) === null || ye === void 0 || (Pe = ye.isEnabled) === null || Pe === void 0) && Pe.call(ye)));
  }
  He(() => {
    try {
      K(a, localStorage.getItem(n) || "", !0);
    } catch (B) {
    }
  });
  const E = /* @__PURE__ */ Vt(() => p(a).trim() ? p(a).trim().split(/\s+/).length : 0);
  function O(B) {
    K(a, B.currentTarget.value, !0);
    try {
      localStorage.setItem(n, p(a));
    } catch (j) {
    }
  }
  function z() {
    const B = p(a).trim();
    B && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: B }));
  }
  function R() {
    K(a, "");
    try {
      localStorage.removeItem(n);
    } catch (B) {
    }
  }
  He(() => {
    try {
      const B = localStorage.getItem(i) || "";
      B && (K(f, B, !0), K(m, B, !0));
    } catch (B) {
    }
  }), He(() => {
    const B = (j) => {
      const V = j.detail, ye = typeof V == "string" ? V : V && typeof V == "object" && (V.html || V.code) || "";
      if (!(typeof ye != "string" || !ye.trim())) {
        K(k, null), K(f, ye, !0), K(m, ye, !0), K(_, typeof V == "object" && V && V.title ? String(V.title) : "", !0);
        try {
          localStorage.setItem(i, ye);
        } catch (Pe) {
        }
        Se.setPanelTab("preview"), Se.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", B), () => window.removeEventListener("jarvis:artifact-open", B);
  }), He(() => {
    const B = (j) => {
      const V = j.detail;
      !V || typeof V != "object" || (K(k, {
        index: Number(V.index) || 1,
        kind: V.kind === "web" ? "web" : "rag",
        title: String(V.title || "Nguồn"),
        url: String(V.url || ""),
        passage: String(V.passage || ""),
        source: String(V.source || "")
      }, !0), Se.setPanelTab("preview"), Se.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", B), () => window.removeEventListener("jarvis:citation-open", B);
  });
  function Y() {
    K(k, null);
  }
  function he(B) {
    K(f, B.currentTarget.value, !0);
    try {
      p(f) ? localStorage.setItem(i, p(f)) : localStorage.removeItem(i);
    } catch (j) {
    }
  }
  function me() {
    K(m, p(f).trim(), !0);
    try {
      p(m) ? localStorage.setItem(i, p(m)) : localStorage.removeItem(i);
    } catch (B) {
    }
  }
  function Me() {
    K(f, ""), K(m, ""), K(_, "");
    try {
      localStorage.removeItem(i);
    } catch (B) {
    }
  }
  function Z() {
    const B = window.JarvisAgent;
    if (!B) {
      K(l, [], !0), K(c, 0);
      return;
    }
    try {
      var j, V;
      K(l, ((j = B.listTools) === null || j === void 0 ? void 0 : j.call(B)) || [], !0), K(c, (((V = B.mcpServers) === null || V === void 0 ? void 0 : V.call(B)) || []).length, !0);
    } catch (ye) {
      K(l, [], !0), K(c, 0);
    }
  }
  He(() => {
    p(v) === "agent" && Z();
  });
  async function ve() {
    const B = window.JarvisAgent;
    if (!B) {
      K(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    K(d, "…");
    const j = await B.runTool("calculate", { expression: p(o) });
    K(d, j.ok ? `= ${j.result.value}` : `Lỗi: ${j.error}`, !0), Se.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: p(o) },
      result: p(d),
      ok: !!j.ok
    });
  }
  function Ee() {
    Se.clearAgentTrace();
  }
  function xe(B) {
    B.preventDefault(), K(s, !0), B.currentTarget.setPointerCapture(B.pointerId);
  }
  function Je(B) {
    if (!p(s) || !p(r)) return;
    const j = p(r).parentElement;
    j && Se.setRightPanelWidth(j.getBoundingClientRect().right - B.clientX);
  }
  function nt(B) {
    var j, V;
    K(s, !1), (j = (V = B.currentTarget).releasePointerCapture) === null || j === void 0 || j.call(V, B.pointerId);
  }
  var Ce = Rd();
  mt(Ce, 1, "side-panel", null, {}, { open });
  var ge = y(Ce);
  let ct;
  var ut = u(ge, 2), Pt = y(ut), dt = y(Pt);
  let Ht;
  var vt = u(dt, 2);
  let pt;
  var ft = u(vt, 2);
  let wt;
  b(Pt);
  var It = u(Pt, 2);
  b(ut);
  var kt = u(ut, 2), jt = (B) => {
    var j = xd(), V = Ze(j);
    vr(V);
    var ye = u(V, 2), Pe = y(ye), Ae = pe(Pe), Ie = u(Pe, 2), Be = y(Ie), ze = u(Be, 2);
    b(Ie), b(ye), ke(() => {
      var x;
      Ia(V, p(a)), te(Ae, `${(x = p(E)) !== null && x !== void 0 ? x : ""} từ`);
    }), D("input", V, O), D("click", Be, z), D("click", ze, R), G(B, j);
  }, xt = (B) => {
    var j = ma(), V = Ze(j), ye = (Ae) => {
      var Ie = Cd(), Be = y(Ie), ze = y(Be), x = pe(ze), $ = u(ze, 2), T = y($), M = (ae) => {
        var be = Sd();
        ke(() => De(be, "href", p(k).url)), G(ae, be);
      };
      Fe(T, (ae) => {
        p(k).url && ae(M);
      });
      var N = u(T, 2);
      b($), b(Be);
      var P = u(Be, 2), L = y(P), W = pe(L, !0), oe = u(L, 2), $e = (ae) => {
        var be = Td(), at = pe(be, !0);
        ke(() => te(at, p(k).source)), G(ae, be);
      };
      Fe(oe, (ae) => {
        p(k).source && ae($e);
      });
      var we = u(oe, 2), qe = (ae) => {
        var be = Md(), at = pe(be, !0);
        ke(() => te(at, p(k).passage)), G(ae, be);
      }, it = (ae) => {
        var be = Ed();
        G(ae, be);
      };
      Fe(we, (ae) => {
        p(k).passage ? ae(qe) : p(k).url || ae(it, 1);
      });
      var gt = u(we, 2), Ve = (ae) => {
        var be = $d(), at = pe(be, !0);
        ke(() => {
          De(be, "href", p(k).url), te(at, p(k).url);
        }), G(ae, be);
      };
      Fe(gt, (ae) => {
        p(k).url && ae(Ve);
      }), b(P), b(Ie), ke(() => {
        var ae;
        te(x, `🔗 Nguồn [${(ae = p(k).index) !== null && ae !== void 0 ? ae : ""}]`), te(W, p(k).title);
      }), D("click", N, Y), G(Ae, Ie);
    }, Pe = (Ae) => {
      var Ie = Id(), Be = y(Ie), ze = u(y(Be), 2), x = y(ze), $ = u(x, 2);
      b(ze), b(Be);
      var T = u(Be, 2);
      vr(T);
      var M = u(T, 2), N = (L) => {
        var W = Ad(), oe = pe(W);
        ke(() => {
          De(oe, "title", p(_) || "Xem trước artifact"), De(oe, "srcdoc", p(S));
        }), G(L, W);
      }, P = (L) => {
        var W = Pd();
        G(L, W);
      };
      Fe(M, (L) => {
        p(m) ? L(N) : L(P, -1);
      }), b(Ie), ke(() => Ia(T, p(f))), D("click", x, me), D("click", $, Me), D("input", T, he), D("keydown", T, (L) => {
        (L.ctrlKey || L.metaKey) && L.key === "Enter" && (L.preventDefault(), me());
      }), G(Ae, Ie);
    };
    Fe(V, (Ae) => {
      p(k) ? Ae(ye) : Ae(Pe, -1);
    }), G(B, j);
  }, ht = (B) => {
    var j = Kd(), V = y(j), ye = y(V), Pe = y(ye);
    na(Pe), U(2), b(ye), U(2), b(V);
    var Ae = u(V, 2), Ie = y(Ae), Be = pe(Ie), ze = u(Ie, 2), x = y(ze);
    Ct(x, 17, () => p(l), (Q) => Q.name, (Q, Te) => {
      var Oe = Nr(), nn = y(Oe), _n = pe(nn, !0), En = u(nn);
      b(Oe), ke(() => {
        var an;
        te(_n, p(Te).name), te(En, ` — ${(an = p(Te).description) !== null && an !== void 0 ? an : ""}`);
      }), G(Q, Oe);
    });
    var $ = u(x, 2), T = (Q) => {
      var Te = Ld();
      G(Q, Te);
    };
    Fe($, (Q) => {
      p(l).length === 0 && Q(T);
    }), b(ze), b(Ae);
    var M = u(Ae, 2), N = u(y(M), 2), P = y(N);
    na(P);
    var L = u(P, 2);
    b(N);
    var W = u(N, 2), oe = (Q) => {
      var Te = Nd(), Oe = pe(Te, !0);
      ke(() => te(Oe, p(d))), G(Q, Te);
    };
    Fe(W, (Q) => {
      p(d) && Q(oe);
    }), b(M);
    var $e = u(M, 2), we = y($e), qe = y(we), it = u(qe), gt = (Q) => {
      var Te = Bd();
      D("click", Te, Ee), G(Q, Te);
    };
    Fe(it, (Q) => {
      p(w).length && Q(gt);
    }), b(we);
    var Ve = u(we, 2), ae = y(Ve);
    Ct(ae, 17, () => p(w), Ql, (Q, Te) => {
      var Oe = Nr();
      let nn;
      var _n = y(Oe), En = pe(_n, !0), an = u(_n);
      b(Oe), ke((zn) => {
        nn = mt(Oe, 1, "", null, nn, { err: p(Te).ok === !1 }), te(En, p(Te).tool || p(Te).step), te(an, ` → ${zn != null ? zn : ""}`);
      }, [() => String(p(Te).result).slice(0, 120)]), G(Q, Oe);
    });
    var be = u(ae, 2), at = (Q) => {
      var Te = Od();
      G(Q, Te);
    };
    Fe(be, (Q) => {
      p(w).length === 0 && Q(at);
    }), b(Ve), b($e), b(j), ke(() => {
      var Q, Te, Oe;
      $u(Pe, p(h)), te(Be, `Tool đã đăng ký (${(Q = p(l).length) !== null && Q !== void 0 ? Q : ""}) · MCP server: ${(Te = p(c)) !== null && Te !== void 0 ? Te : ""}`), Ia(P, p(o)), te(qe, `Trace (${(Oe = p(w).length) !== null && Oe !== void 0 ? Oe : ""}) `);
    }), D("change", Pe, C), D("input", P, (Q) => K(o, Q.currentTarget.value, !0)), D("keydown", P, (Q) => Q.key === "Enter" && ve()), D("click", L, ve), G(B, j);
  };
  Fe(kt, (B) => {
    p(v) === "notes" ? B(jt) : p(v) === "preview" ? B(xt, 1) : B(ht, -1);
  }), b(Ce), ii(Ce, (B) => K(r, B), () => p(r)), ke(() => {
    var B;
    ct = mt(ge, 1, "panel-resize-handle", null, ct, { dragging: p(s) }), De(ge, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(B = md.min) !== null && B !== void 0 ? B : ""}px)`), Ht = mt(dt, 1, "panel-tab", null, Ht, { active: p(v) === "notes" }), De(dt, "aria-selected", p(v) === "notes"), pt = mt(vt, 1, "panel-tab", null, pt, { active: p(v) === "agent" }), De(vt, "aria-selected", p(v) === "agent"), wt = mt(ft, 1, "panel-tab", null, wt, { active: p(v) === "preview" }), De(ft, "aria-selected", p(v) === "preview");
  }), D("pointerdown", ge, xe), D("pointermove", ge, Je), D("pointerup", ge, nt), D("click", dt, () => Se.setPanelTab("notes")), D("click", vt, () => Se.setPanelTab("agent")), D("click", ft, () => Se.setPanelTab("preview")), D("click", It, () => Se.setRightPanelOpen(!1)), G(e, Ce), fn();
}
mn([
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
function Dd() {
  return Et({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var et = Dd();
function Hd(e) {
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
  e === "sessions" ? et.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? et.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? et.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? et.activeId = t != null ? t : null : e === "sessionFilter" && (et.sessionFilter = t == null ? "" : String(t));
}
function jd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of Gd) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => et[t],
        set: (n) => Br(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: et,
      snapshot: Hd,
      get: (t) => et[t],
      set: (t, n) => Br(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Jd = /* @__PURE__ */ J("<option>(Không có phiên khớp)</option>"), zd = /* @__PURE__ */ J("<option> </option>"), Vd = /* @__PURE__ */ J("<span> </span>"), Wd = /* @__PURE__ */ J('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Fd = /* @__PURE__ */ J('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Ud = /* @__PURE__ */ J('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Xd(e, t) {
  pn(t, !0);
  let n = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(!1), a = /* @__PURE__ */ ee(Et([])), s = /* @__PURE__ */ ee("Đang tải…");
  function r(T) {
    const M = [], N = window;
    let P = null;
    try {
      var L;
      P = ((L = N.getModelMeta) === null || L === void 0 || (L = L.call(N, T)) === null || L === void 0 ? void 0 : L.model) || null;
    } catch (we) {
      P = null;
    }
    const W = String(T || "").toLowerCase();
    ((Array.isArray(P == null ? void 0 : P.inputModalities) ? P.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(W)) && M.push({
      text: "Vision",
      cls: "b-vision"
    });
    const oe = !!P && (Array.isArray(P.thinkingLevels) || !!P.reasoning || !!P.reasoningBudgets || Array.isArray(P.levels) && P.noReasoning !== !0 || !!P.nvThinking), $e = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(W);
    return (oe || $e) && M.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(W) && M.push({
      text: "Fast",
      cls: "b-fast"
    }), M.slice(0, 3);
  }
  function l() {
    try {
      let M = 0;
      for (let N = 1; N <= 10; N++) {
        var T;
        (((T = window.localStorage) === null || T === void 0 ? void 0 : T.getItem(`jarvis_api_${N}`)) || "").trim() && M++;
      }
      return M;
    } catch (M) {
      return 0;
    }
  }
  function o() {
    const T = p(n);
    if (!T) return;
    const M = T.options[T.selectedIndex];
    K(s, M ? M.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const T = p(n);
    if (!T) return;
    const M = [], N = (P, L) => ({
      value: P.value,
      label: P.textContent.trim(),
      provider: L,
      badges: r(P.value)
    });
    Array.from(T.children).forEach((P) => {
      if (P.tagName === "OPTGROUP") {
        const L = P, W = Array.from(L.querySelectorAll("option")).map((oe) => N(oe, oe.dataset.provider || ""));
        M.push({
          label: L.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || L.label,
          count: W.length,
          items: W
        });
      } else if (P.tagName === "OPTION") {
        const L = P;
        let W = M.find((oe) => oe.label === "Khác");
        W || (W = {
          label: "Khác",
          count: 0,
          items: []
        }, M.push(W)), W.items.push(N(L, L.dataset.provider || "")), W.count = W.items.length;
      }
    }), K(a, M, !0), o();
  }
  function d(T, M) {
    return T ? String(T.name || "").toLowerCase().includes(M) ? !0 : (T.his || []).some((N) => String(N.model || "").toLowerCase().includes(M) ? !0 : String(N.text || "").toLowerCase().includes(M)) : !1;
  }
  const h = /* @__PURE__ */ Vt(() => {
    const T = (et.sessionFilter || "").trim().toLowerCase(), M = et.sessions || [];
    let N = M;
    if (T) {
      const P = M.filter((W) => d(W, T)), L = M.find((W) => W.id === et.activeId);
      N = L && !P.includes(L) ? [L, ...P] : P;
    }
    return N.map((P) => {
      var L, W;
      const oe = P.pinned ? "📌 " : P.color ? "● " : "";
      return {
        id: String((L = P.id) !== null && L !== void 0 ? L : ""),
        label: `${oe}${(W = P.name) !== null && W !== void 0 ? W : ""}`
      };
    });
  }), f = /* @__PURE__ */ Vt(() => {
    const T = et.sessions.find((P) => P.id === et.activeId), M = window.apiKeys, N = (T == null ? void 0 : T.engine) === "interactions" && (T != null && T.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(M) ? M.indexOf(T.assignedApiKey) : -1) + 1}` : "";
    return `${et.chatHistory.length} tin nhắn${N}`;
  });
  He(() => {
    const T = et.activeId, M = document.getElementById("session-select");
    M && T && M.value !== T && (M.value = T);
  }), He(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function m(T, M) {
    const N = p(n);
    if (!N) return;
    const P = Array.from(N.options), L = P.find((W) => W.value === T && (!M || W.dataset.provider === M)) || P.find((W) => W.value === T);
    L && (N.selectedIndex = P.indexOf(L), N.dispatchEvent(new Event("change", { bubbles: !0 })), o(), k(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function _() {
    K(i, !0), c();
  }
  function k() {
    K(i, !1);
  }
  function v() {
    p(i) ? k() : _();
  }
  function w(T) {
    T.key === "Escape" && (T.preventDefault(), k());
  }
  He(() => {
    let T = null, M = 0, N = !1;
    const P = () => {
      if (N) return;
      const L = document.getElementById("model-select");
      if (!L) {
        M++ < 50 && setTimeout(P, 100);
        return;
      }
      K(n, L, !0), c(), T = new MutationObserver(() => c()), T.observe(L, {
        childList: !0,
        subtree: !0
      }), L.addEventListener("change", o);
    };
    return P(), () => {
      N = !0, T && T.disconnect();
      const L = document.getElementById("model-select");
      L && L.removeEventListener("change", o);
    };
  }), He(() => {
    if (!p(i)) return;
    const T = (M) => {
      const N = document.getElementById("model-picker");
      N && !N.contains(M.target) && k();
    };
    return document.addEventListener("click", T, !0), () => document.removeEventListener("click", T, !0);
  });
  var S = Ud(), A = u(y(S), 2), C = u(y(A), 2), E = u(y(C), 2), O = y(E), z = (T) => {
    var M = Jd();
    M.value = M.__value = "", G(T, M);
  }, R = (T) => {
    var M = ma(), N = Ze(M);
    Ct(N, 17, () => p(h), (P) => P.id, (P, L) => {
      var W = zd(), oe = pe(W, !0), $e = {};
      ke(() => {
        if (Zl(W, p(L).id === et.activeId), te(oe, p(L).label), $e !== ($e = p(L).id)) {
          var we;
          W.value = (we = W.__value = $e) !== null && we !== void 0 ? we : "";
        }
      }), G(P, W);
    }), G(T, M);
  };
  Fe(O, (T) => {
    p(h).length === 0 ? T(z) : T(R, -1);
  }), b(E);
  var Y = u(E, 4), he = u(y(Y), 4), me = y(he), Me = y(me);
  Me.value = Me.__value = "tavily";
  var Z = u(Me);
  Z.value = Z.__value = "serper", b(me), b(he), U(12), b(Y);
  var ve = u(Y, 2), Ee = u(ve, 2), xe = u(y(Ee), 4), Je = y(xe), nt = pe(Je, !0);
  U(2), b(xe);
  var Ce = u(xe, 2);
  let ge;
  var ct = y(Ce), ut = y(ct), Pt = pe(ut), dt = u(ut, 2), Ht = pe(dt);
  b(ct);
  var vt = u(ct, 2);
  Ct(vt, 21, () => p(a), (T) => T.label, (T, M) => {
    var N = Fd(), P = Ze(N), L = y(P), W = u(L), oe = pe(W);
    b(P);
    var $e = u(P, 2);
    Ct($e, 17, () => p(M).items, (we) => we.provider + "::" + we.value, (we, qe) => {
      var it = Wd(), gt = y(it), Ve = pe(gt, !0), ae = u(gt, 2);
      Ct(ae, 21, () => p(qe).badges, (be) => be.text, (be, at) => {
        var Q = Vd(), Te = pe(Q, !0);
        ke(() => {
          var Oe;
          mt(Q, 1, `mbadge ${(Oe = p(at).cls) !== null && Oe !== void 0 ? Oe : ""}`), te(Te, p(at).text);
        }), G(be, Q);
      }), b(ae), b(it), ke(() => {
        var be;
        De(it, "aria-selected", p(qe).value === ((be = p(n)) === null || be === void 0 ? void 0 : be.value)), te(Ve, p(qe).label);
      }), D("click", it, () => m(p(qe).value, p(qe).provider)), G(we, it);
    }), ke(() => {
      var we, qe;
      te(L, `${(we = p(M).label) !== null && we !== void 0 ? we : ""} `), te(oe, `(${(qe = p(M).items.length) !== null && qe !== void 0 ? qe : ""})`);
    }), G(T, N);
  }), b(vt), b(Ce), b(Ee);
  var pt = u(Ee, 2), ft = u(y(pt), 2), wt = y(ft);
  wt.value = wt.__value = "stream";
  var It = u(wt);
  It.value = It.__value = "interactions", b(ft), b(pt);
  var kt = u(pt, 2), jt = u(y(kt), 2), xt = y(jt);
  xt.value = xt.__value = "minimal";
  var ht = u(xt);
  ht.value = ht.__value = "low";
  var B = u(ht);
  B.value = B.__value = "medium";
  var j = u(B);
  j.value = j.__value = "high", b(jt), b(kt);
  var V = u(kt, 2), ye = u(y(V), 2), Pe = y(ye);
  Pe.value = Pe.__value = "auto", b(ye), U(2), b(V), U(6), b(C), b(A);
  var Ae = u(A, 2), Ie = y(Ae), Be = pe(Ie, !0), ze = u(Ie, 2), x = y(ze), $ = u(x, 2);
  U(2), b(ze), b(Ae), b(S), ke((T, M) => {
    De(xe, "aria-expanded", p(i)), te(nt, p(s)), ge = mt(Ce, 1, "model-picker-popover", null, ge, { open: p(i) }), te(Pt, `Google: ${T != null ? T : ""} key`), te(Ht, `${M != null ? M : ""} model`), te(Be, p(f));
  }, [() => l(), () => p(a).reduce((T, M) => T + M.items.length, 0)]), D("click", ve, () => {
    var T, M;
    return (T = (M = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(M);
  }), D("click", xe, v), D("keydown", Ce, w), D("click", x, () => {
    var T, M;
    return (T = (M = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(M);
  }), D("click", $, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), G(e, S), fn();
}
mn(["click", "keydown"]);
var Qd = /* @__PURE__ */ J("<span> </span>"), Yd = /* @__PURE__ */ J('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Zd = /* @__PURE__ */ J('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), ev = /* @__PURE__ */ J('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button></div> <div class="header-center"><div class="model-picker header-model-picker" id="header-model-picker"><button type="button" id="header-model-trigger" class="model-picker-trigger header-model-trigger" aria-haspopup="listbox" aria-controls="header-model-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="header-model-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="header-model-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div> <div class="header-thinking-row"><label for="header-thinking-level" class="field-label">Mức suy luận:</label> <select id="header-thinking-level" class="modern-select"><option>Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div></div></div></div> <div class="header-right"><button id="btn-new-chat" class="icon-btn" type="button" title="Phiên chat mới" aria-label="Phiên chat mới"><svg class="icon" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button>  <button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function tv(e, t) {
  pn(t, !0);
  let n = /* @__PURE__ */ ee("…");
  He(() => {
    const x = document.querySelector('meta[name="jarvis-app-version"]');
    x && K(n, x.getAttribute("content") || "…", !0);
  });
  let i = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(Et([])), r = /* @__PURE__ */ ee("Đang tải…"), l = /* @__PURE__ */ ee("minimal");
  function o(x) {
    const $ = [], T = window;
    let M = null;
    try {
      var N;
      M = ((N = T.getModelMeta) === null || N === void 0 || (N = N.call(T, x)) === null || N === void 0 ? void 0 : N.model) || null;
    } catch (oe) {
      M = null;
    }
    const P = String(x || "").toLowerCase();
    ((Array.isArray(M == null ? void 0 : M.inputModalities) ? M.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(P)) && $.push({
      text: "Vision",
      cls: "b-vision"
    });
    const L = !!M && (Array.isArray(M.thinkingLevels) || !!M.reasoning || !!M.reasoningBudgets || Array.isArray(M.levels) && M.noReasoning !== !0 || !!M.nvThinking), W = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(P);
    return (L || W) && $.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(P) && $.push({
      text: "Fast",
      cls: "b-fast"
    }), $.slice(0, 3);
  }
  function c() {
    const x = p(i);
    if (!x) return;
    const $ = x.options[x.selectedIndex];
    K(r, $ ? $.textContent.trim() : "Chọn model", !0);
  }
  function d() {
    const x = p(i);
    if (!x) return;
    const $ = [], T = (M, N) => ({
      value: M.value,
      label: M.textContent.trim(),
      provider: N,
      badges: o(M.value)
    });
    Array.from(x.children).forEach((M) => {
      if (M.tagName === "OPTGROUP") {
        const N = M, P = Array.from(N.querySelectorAll("option")).map((L) => T(L, L.dataset.provider || ""));
        $.push({
          label: N.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || N.label,
          count: P.length,
          items: P
        });
      } else if (M.tagName === "OPTION") {
        const N = M;
        let P = $.find((L) => L.label === "Khác");
        P || (P = {
          label: "Khác",
          count: 0,
          items: []
        }, $.push(P)), P.items.push(T(N, N.dataset.provider || "")), P.count = P.items.length;
      }
    }), K(s, $, !0), c();
  }
  function h(x, $) {
    const T = p(i);
    if (!T) return;
    const M = Array.from(T.options), N = M.find((L) => L.value === x && (!$ || L.dataset.provider === $)) || M.find((L) => L.value === x);
    if (!N) return;
    T.selectedIndex = M.indexOf(N), T.dispatchEvent(new Event("change", { bubbles: !0 })), c(), m();
    const P = window;
    typeof P.renderKeyPoolMenu == "function" && P.renderKeyPoolMenu();
  }
  function f() {
    K(a, !0), d();
  }
  function m() {
    K(a, !1);
  }
  function _() {
    p(a) ? m() : f();
  }
  function k() {
    const x = document.getElementById("thinking-level");
    x && K(l, x.value, !0);
  }
  function v(x) {
    const $ = x.target.value;
    K(l, $, !0);
    const T = document.getElementById("thinking-level");
    T && T.value !== $ && (T.value = $, T.dispatchEvent(new Event("change", { bubbles: !0 })));
  }
  He(() => {
    let x = null, $ = 0, T = !1;
    const M = () => {
      if (T) return;
      const N = document.getElementById("model-select");
      if (!N) {
        $++ < 50 && setTimeout(M, 100);
        return;
      }
      K(i, N, !0), d(), x = new MutationObserver(() => d()), x.observe(N, {
        childList: !0,
        subtree: !0
      }), N.addEventListener("change", c);
      const P = document.getElementById("thinking-level");
      P && (k(), P.addEventListener("change", k));
    };
    return M(), window.__jarvisRefreshHeaderModelPicker = c, () => {
      T = !0, x && x.disconnect();
      const N = document.getElementById("model-select");
      N && N.removeEventListener("change", c);
      const P = document.getElementById("thinking-level");
      P && P.removeEventListener("change", k), delete window.__jarvisRefreshHeaderModelPicker;
    };
  }), He(() => {
    if (!p(a)) return;
    const x = ($) => {
      const T = document.getElementById("header-model-picker");
      T && !T.contains($.target) && m();
    };
    return document.addEventListener("click", x, !0), () => document.removeEventListener("click", x, !0);
  });
  var w = ev(), S = Ze(w), A = u(y(S), 2), C = y(A), E = y(C), O = y(E), z = pe(O, !0);
  U(2), b(E);
  var R = u(E, 2);
  let Y;
  var he = y(R), me = y(he), Me = pe(me), Z = u(me, 2), ve = pe(Z);
  b(he);
  var Ee = u(he, 2);
  Ct(Ee, 21, () => p(s), (x) => x.label, (x, $) => {
    var T = Zd(), M = Ze(T), N = y(M), P = u(N), L = pe(P);
    b(M);
    var W = u(M, 2);
    Ct(W, 17, () => p($).items, (oe) => oe.provider + "::" + oe.value, (oe, $e) => {
      var we = Yd(), qe = y(we), it = pe(qe, !0), gt = u(qe, 2);
      Ct(gt, 21, () => p($e).badges, (Ve) => Ve.text, (Ve, ae) => {
        var be = Qd(), at = pe(be, !0);
        ke(() => {
          var Q;
          mt(be, 1, `mbadge ${(Q = p(ae).cls) !== null && Q !== void 0 ? Q : ""}`), te(at, p(ae).text);
        }), G(Ve, be);
      }), b(gt), b(we), ke(() => {
        var Ve;
        De(we, "aria-selected", p($e).value === ((Ve = p(i)) === null || Ve === void 0 ? void 0 : Ve.value)), te(it, p($e).label);
      }), D("click", we, () => h(p($e).value, p($e).provider)), G(oe, we);
    }), ke(() => {
      var oe, $e;
      te(N, `${(oe = p($).label) !== null && oe !== void 0 ? oe : ""} `), te(L, `(${($e = p($).items.length) !== null && $e !== void 0 ? $e : ""})`);
    }), G(x, T);
  }), b(Ee);
  var xe = u(Ee, 2), Je = u(y(xe), 2), nt = y(Je);
  nt.value = nt.__value = "minimal";
  var Ce = u(nt);
  Ce.value = Ce.__value = "low";
  var ge = u(Ce);
  ge.value = ge.__value = "medium";
  var ct = u(ge);
  ct.value = ct.__value = "high", b(Je), ku(Je), b(xe), b(R), b(C), b(A);
  var ut = u(A, 2), Pt = y(ut), dt = u(Pt, 2), Ht = u(dt, 2), vt = u(Ht, 2), pt = u(vt, 6), ft = y(pt), wt = u(ft, 2), It = y(wt), kt = u(It, 2), jt = u(kt, 2);
  U(6), b(wt), b(pt), b(ut), b(S);
  var xt = u(S, 10), ht = u(y(xt), 2), B = u(y(ht), 10), j = u(B, 2), V = u(j, 2);
  b(ht);
  var ye = u(ht, 2), Pe = y(ye), Ae = u(Pe, 2), Ie = u(Ae, 2), Be = u(Ie, 2), ze = u(Be, 2);
  b(ye), U(6), b(xt), ke((x, $) => {
    De(E, "aria-expanded", p(a)), te(z, p(r)), Y = mt(R, 1, "model-picker-popover header-model-popover", null, Y, { open: p(a) }), te(Me, `Google: ${x != null ? x : ""} key`), te(ve, `${$ != null ? $ : ""} model`);
  }, [() => (() => {
    try {
      let $ = 0;
      for (let T = 1; T <= 10; T++) {
        var x;
        (((x = window.localStorage) === null || x === void 0 ? void 0 : x.getItem(`jarvis_api_${T}`)) || "").trim() && $++;
      }
      return $;
    } catch ($) {
      return 0;
    }
  })(), () => p(s).reduce((x, $) => x + $.items.length, 0)]), D("click", E, _), D("keydown", R, (x) => {
    x.key === "Escape" && (x.preventDefault(), m());
  }), D("change", Je, v), xu(Je, () => p(l), (x) => K(l, x)), D("click", Pt, () => {
    var x, $;
    return (x = ($ = window).newSess) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", dt, () => {
    var x, $;
    return (x = ($ = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", Ht, () => {
    var x, $;
    return (x = ($ = window).startLiveVoiceCall) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", vt, () => {
    var x, $;
    return (x = ($ = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", ft, () => {
    var x, $;
    return (x = ($ = window).toggleHeaderMore) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", It, () => {
    var x, $;
    return (x = ($ = window).openLiveTranslateModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", kt, () => {
    var x, $;
    return (x = ($ = window).openDailyBriefing) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", jt, () => {
    var x, $;
    return (x = ($ = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", B, () => {
    var x, $;
    return (x = ($ = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", j, () => {
    var x, $;
    return (x = ($ = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", V, () => {
    var x, $;
    return (x = ($ = window).toggleComposerMore) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", Pe, () => {
    var x, $;
    return (x = ($ = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", Ae, () => {
    var x, $;
    return (x = ($ = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", Ie, () => {
    var x, $;
    return (x = ($ = window).openDailyBriefing) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", Be, () => {
    var x, $;
    return (x = ($ = window).openLiveTranslateModal) === null || x === void 0 ? void 0 : x.call($);
  }), D("click", ze, () => {
    var x, $;
    return (x = ($ = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call($);
  }), G(e, w), fn();
}
mn([
  "click",
  "keydown",
  "change"
]);
var nv = /* @__PURE__ */ J('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), iv = /* @__PURE__ */ J('<div class="settings-nav-root" style="display: contents"></div>');
function oo(e, t) {
  pn(t, !0);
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
  Ct(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = nv(), o = y(l), c = pe(o, !0), d = u(o, 2), h = y(d), f = pe(h, !0), m = u(h, 2), _ = pe(m, !0);
    b(d), U(2), b(l), ke(() => {
      De(l, "data-category", p(r).id), De(l, "aria-label", p(r).ariaLabel), te(c, p(r).icon), te(f, p(r).name), te(_, p(r).subtitle);
    }), D("click", l, () => i(p(r).id)), G(s, l);
  }), b(a), G(e, a), fn();
}
mn(["click"]);
var av = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function sv(e) {
  function t() {
    var m;
    const _ = window;
    (m = _.openMcpServersModal) === null || m === void 0 || m.call(_);
  }
  var n = av(), i = u(Ze(n), 2), a = y(i), s = u(y(a), 2), r = y(s), l = u(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = u(o);
  c.value = c.__value = "serper", b(l), b(r), U(8), b(s), b(a);
  var d = u(a, 2), h = u(y(d), 2), f = y(h);
  U(4), b(h), b(d), b(i), D("click", f, t), G(e, n);
}
mn(["click"]);
var rv = /* @__PURE__ */ J('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function lv(e) {
  var t = rv();
  U(2), G(e, t);
}
var ov = /* @__PURE__ */ J('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function cv(e) {
  var t = ov();
  U(2), G(e, t);
}
var uv = /* @__PURE__ */ J('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function dv(e) {
  var t = uv();
  U(2), G(e, t);
}
var vv = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function pv(e) {
  var t = vv(), n = u(Ze(t), 2), i = u(y(n), 4), a = u(y(i), 2), s = u(y(a), 2), r = u(y(s), 4), l = u(y(r)), o = y(l);
  o.value = o.__value = "light";
  var c = u(o);
  c.value = c.__value = "minimal";
  var d = u(c);
  d.value = d.__value = "none", b(l), b(r);
  var h = u(r, 2), f = u(y(h)), m = y(f);
  m.value = m.__value = "gentle";
  var _ = u(m);
  _.value = _.__value = "bright";
  var k = u(_);
  k.value = k.__value = "silent", b(f), b(h);
  var v = u(h, 2), w = u(y(v)), S = y(w);
  S.value = S.__value = "off";
  var A = u(S);
  A.value = A.__value = "light";
  var C = u(A);
  C.value = C.__value = "strong", b(w), b(v), U(2), b(s);
  var E = u(s, 2), O = u(y(E), 2), z = u(y(O)), R = y(z);
  R.value = R.__value = "full";
  var Y = u(R);
  Y.value = Y.__value = "subtle";
  var he = u(Y);
  he.value = he.__value = "off", b(z), b(O), U(2), b(E), b(a), b(i), b(n), G(e, t);
}
var fv = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
  var t = fv(), n = u(Ze(t), 2), i = y(n), a = u(y(i), 4), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = u(r);
  l.value = l.__value = "compact", b(s), U(2), b(a), U(2), b(i), U(8), b(n), G(e, t);
}
var gv = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔑 10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">💾 Lưu Cấu Hình</button> <button id="btn-check-keys" class="btn">🔍 Kiểm tra Keys</button> <button id="btn-check-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">⚙️ Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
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
  var t = gv(), n = u(Ze(t), 2), i = u(y(n), 2), a = u(y(i), 2), s = u(y(a), 10), r = u(y(s), 2), l = y(r), o = u(y(l), 2), c = y(o);
  c.value = c.__value = "auto", b(o), b(l), U(4), b(r);
  var d = u(r, 2), h = y(d), f = u(y(h), 2), m = y(f);
  m.value = m.__value = "auto", b(f), b(h), U(6), b(d);
  var _ = u(d, 2), k = y(_), v = u(y(k), 2), w = y(v);
  w.value = w.__value = "auto", b(v), b(k), U(8), b(_);
  var S = u(_, 2), A = y(S), C = u(y(A), 2), E = y(C);
  E.value = E.__value = "auto", b(C), b(A), U(6), b(S), b(s), b(a), b(i), U(2), b(n), G(e, t);
}
var mv = /* @__PURE__ */ J('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function _v(e) {
  var t = mv(), n = u(Ze(t), 2), i = u(y(n), 2), a = y(i);
  oo(a, {}), b(i), U(2), b(n), G(e, t);
}
var yv = /* @__PURE__ */ J('<button type="button"> </button>'), wv = /* @__PURE__ */ J('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function kv(e, t) {
  pn(t, !0);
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
  let i = /* @__PURE__ */ ee("memory");
  function a(o) {
    var c, d;
    K(i, o, !0), (c = window.JarvisRAGKnowledgeModal) === null || c === void 0 || (d = c.switchRagTab) === null || d === void 0 || d.call(c, o);
  }
  function s(o) {
    var c;
    const d = (c = o.detail) === null || c === void 0 ? void 0 : c.tab;
    d && n.some((h) => h.id === d) && K(i, d, !0);
  }
  He(() => (window.addEventListener("jarvis-rag-tab-changed", s), () => window.removeEventListener("jarvis-rag-tab-changed", s)));
  var r = wv(), l = u(Ze(r), 2);
  Ct(l, 21, () => n, Ql, (o, c) => {
    var d = yv();
    let h;
    var f = pe(d, !0);
    ke(() => {
      h = mt(d, 1, "rag-tab-btn", null, h, { active: p(i) === p(c).id }), De(d, "data-tab", p(c).id), De(d, "id", `rag-tab-${p(c).id}`), te(f, p(c).label);
    }), D("click", d, () => a(p(c).id)), G(o, d);
  }), b(l), U(2), G(e, r), fn();
}
mn(["click"]);
var xv = /* @__PURE__ */ J(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function Sv(e) {
  var t = xv(), n = u(Ze(t), 4), i = y(n), a = y(i), s = u(y(a), 4), r = u(y(s), 2), l = y(r);
  l.value = l.__value = "gemini-3.8-flash-lite-tts";
  var o = u(l);
  o.value = o.__value = "gemini-3.8-flash-tts", b(r), b(s);
  var c = u(s, 2), d = u(y(c), 2), h = y(d);
  h.value = h.__value = "auto";
  var f = u(h);
  f.value = f.__value = "1";
  var m = u(f);
  m.value = m.__value = "2";
  var _ = u(m);
  _.value = _.__value = "3";
  var k = u(_);
  k.value = k.__value = "4";
  var v = u(k);
  v.value = v.__value = "5";
  var w = u(v);
  w.value = w.__value = "6";
  var S = u(w);
  S.value = S.__value = "7";
  var A = u(S);
  A.value = A.__value = "8";
  var C = u(A);
  C.value = C.__value = "9";
  var E = u(C);
  E.value = E.__value = "10", b(d), U(2), b(c), b(a);
  var O = u(a, 2), z = u(y(O), 2), R = u(y(z), 2), Y = y(R);
  Y.value = Y.__value = "vi";
  var he = u(Y);
  he.value = he.__value = "en-US";
  var me = u(he);
  me.value = me.__value = "en-GB";
  var Me = u(me);
  Me.value = Me.__value = "en-AU";
  var Z = u(Me);
  Z.value = Z.__value = "ja-JP";
  var ve = u(Z);
  ve.value = ve.__value = "ko-KR";
  var Ee = u(ve);
  Ee.value = Ee.__value = "fr-FR";
  var xe = u(Ee);
  xe.value = xe.__value = "de-DE";
  var Je = u(xe);
  Je.value = Je.__value = "zh-CN", b(R), b(z);
  var nt = u(z, 2), Ce = u(y(nt), 2), ge = y(Ce);
  ge.value = ge.__value = "Nam chuẩn Sài Gòn";
  var ct = u(ge);
  ct.value = ct.__value = "Bắc chuẩn Hà Nội";
  var ut = u(ct);
  ut.value = ut.__value = "Trung Huế - Đà Nẵng";
  var Pt = u(ut);
  Pt.value = Pt.__value = "Phát thanh toàn quốc", b(Ce), b(nt);
  var dt = u(nt, 2), Ht = u(y(dt), 2), vt = y(Ht);
  vt.value = vt.__value = "Charon", b(Ht), b(dt);
  var pt = u(dt, 2), ft = y(pt), wt = u(y(ft), 2), It = y(wt);
  It.value = It.__value = "Charon";
  var kt = u(It);
  kt.value = kt.__value = "Puck";
  var jt = u(kt);
  jt.value = jt.__value = "Fenrir";
  var xt = u(jt);
  xt.value = xt.__value = "Enceladus";
  var ht = u(xt);
  ht.value = ht.__value = "Aoede";
  var B = u(ht);
  B.value = B.__value = "Kore";
  var j = u(B);
  j.value = j.__value = "Leda", b(wt), b(ft);
  var V = u(ft, 2), ye = u(y(V), 2), Pe = y(ye);
  Pe.value = Pe.__value = "Aoede";
  var Ae = u(Pe);
  Ae.value = Ae.__value = "Kore";
  var Ie = u(Ae);
  Ie.value = Ie.__value = "Leda";
  var Be = u(Ie);
  Be.value = Be.__value = "Zephyr";
  var ze = u(Be);
  ze.value = ze.__value = "Charon";
  var x = u(ze);
  x.value = x.__value = "Puck", b(ye), b(V), b(pt);
  var $ = u(pt, 2), T = u(y($), 2), M = y(T);
  M.value = M.__value = "Tự nhiên, gần gũi";
  var N = u(M);
  N.value = N.__value = "Truyền hình, thời sự chuyên nghiệp";
  var P = u(N);
  P.value = P.__value = "Kể chuyện, audiobook truyền cảm";
  var L = u(P);
  L.value = L.__value = "Podcast chill, tâm sự đêm muộn";
  var W = u(L);
  W.value = W.__value = "Hào hứng, quảng cáo cuốn hút";
  var oe = u(W);
  oe.value = oe.__value = "Thì thầm thư giãn, ASMR";
  var $e = u(oe);
  $e.value = $e.__value = "Nghiêm túc, trang trọng, học thuật", b(T), b($);
  var we = u($, 2), qe = u(y(we), 2), it = y(qe);
  it.value = it.__value = "chậm rãi, khoan thai";
  var gt = u(it);
  gt.value = gt.__value = "vừa phải, tự nhiên";
  var Ve = u(gt);
  Ve.value = Ve.__value = "nhanh nhẹn, linh hoạt";
  var ae = u(Ve);
  ae.value = ae.__value = "nhanh, dứt khoát";
  var be = u(ae);
  be.value = be.__value = "rất nhanh, tổng kết ngắn", b(qe), b(we), b(O), b(i);
  var at = u(i, 2), Q = u(y(at), 2), Te = u(y(Q), 4), Oe = u(y(Te), 2), nn = y(Oe);
  nn.value = nn.__value = "0.75";
  var _n = u(nn);
  _n.value = _n.__value = "1";
  var En = u(_n);
  En.value = En.__value = "1.25";
  var an = u(En);
  an.value = an.__value = "1.5";
  var zn = u(an);
  zn.value = zn.__value = "2", b(Oe), b(Te), U(2), b(Q), b(at), U(2), b(n), G(e, t);
}
var Tv = /* @__PURE__ */ J('<div class="max-form-box"><div class="max-form-header"><h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3> <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button></div> <div class="max-form-body"><div class="max-field"><label for="max-input-name">Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label> <input type="text" id="max-input-name" class="modern-input" placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."/> <div class="max-quick-chips" id="max-name-chips"><span class="max-chip" data-name="Panadol Extra">Panadol</span> <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span> <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span> <span class="max-chip" data-name="Canxi D3">Canxi</span> <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span> <span class="max-chip" data-name="Glucosamine">Khớp</span> <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-type-label">Dạng thuốc</span> <div class="max-type-grid" id="max-type-selector" role="group" aria-labelledby="max-type-label"><div class="max-type-opt active" data-type="pill" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nén</span></div> <div class="max-type-opt" data-type="capsule" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nang</span></div> <div class="max-type-opt" data-type="liquid" data-icon="🧴"><span class="type-icon">🧴</span> <span class="type-name">Siro / Nước</span></div> <div class="max-type-opt" data-type="injection" data-icon="💉"><span class="type-icon">💉</span> <span class="type-name">Tiêm</span></div> <div class="max-type-opt" data-type="drop" data-icon="💧"><span class="type-icon">💧</span> <span class="type-name">Nhỏ mắt</span></div> <div class="max-type-opt" data-type="powder" data-icon="🧂"><span class="type-icon">🧂</span> <span class="type-name">Gói bột</span></div></div></div> <div class="max-field"><label for="max-input-dosage">Liều lượng mỗi lần</label> <input type="text" id="max-input-dosage" class="modern-input" placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..." value="1 viên"/> <div class="max-quick-chips" id="max-dosage-chips"><span class="max-chip" data-dose="1 viên">1 viên</span> <span class="max-chip" data-dose="2 viên">2 viên</span> <span class="max-chip" data-dose="1/2 viên">1/2 viên</span> <span class="max-chip" data-dose="5ml">5ml</span> <span class="max-chip" data-dose="10ml">10ml</span> <span class="max-chip" data-dose="1 gói">1 gói</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-time-label">Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</span> <div class="max-time-quick-grid" role="group" aria-labelledby="max-time-label"><button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button> <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button> <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button> <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button></div> <div class="max-selected-times-wrap"><span class="u-99d030e8">Các giờ đã chọn:</span> <div id="max-selected-times-list" class="max-selected-times-list"></div></div> <div style="display: flex" class="u-8c7572aa"><input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b"/> <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button></div></div> <div class="max-field"><label for="max-select-meal">Thời điểm uống</label> <select id="max-select-meal" class="modern-select"><option selected="">🍽️ Sau bữa ăn (30 phút)</option><option>⏰ Trước bữa ăn (30 phút)</option><option>🥗 Trong bữa ăn</option><option>⚡ Khi bụng đói</option><option>🌙 Trước khi đi ngủ</option><option>✨ Bất kỳ lúc nào</option></select></div> <div class="max-field"><label for="max-input-notes">Ghi chú thêm</label> <input type="text" id="max-input-notes" class="modern-input" placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."/></div></div> <div class="max-form-footer"><button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button> <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button></div></div>'), Mv = /* @__PURE__ */ J('<div class="max-med-container"><div class="max-med-header"><div class="max-med-brand"><div class="max-mascot-avatar">🐶</div> <div><div class="max-med-title">Max Care • Nhắc Uống Thuốc</div> <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div></div></div> <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button></div> <div class="max-progress-card"><div class="max-progress-info"><span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span> <span class="max-progress-percent" id="max-progress-percent">0%</span></div> <div class="max-progress-bar-bg"><div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div></div></div> <div class="max-nav-tabs"><button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button> <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button> <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button></div> <div id="max-tab-view-today" class="max-tab-content active"><div id="max-today-list" class="max-timeline-wrap"></div></div> <div id="max-tab-view-cabinet" class="max-tab-content"><div class="max-cabinet-actions"><button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button> <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">🔔 Thử chuông Max (3s)</button></div> <div id="max-cabinet-list" class="max-cabinet-grid"></div></div> <div id="max-tab-view-history" class="max-tab-content"><div class="max-history-header"><div class="max-history-stat-box"><div class="max-stat-val" id="max-history-total-taken">0</div> <div class="max-stat-lbl">Lần đã uống</div></div> <div class="max-history-stat-box"><div class="max-stat-val" id="max-history-streak">0 ngày</div> <div class="max-stat-lbl">Chuỗi duy trì</div></div> <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button></div> <div id="max-history-list" class="max-history-timeline"></div></div></div>');
function Or(e, t) {
  let n = qu(t, "part", 3, "main");
  var i = ma(), a = Ze(i), s = (l) => {
    var o = Tv(), c = u(y(o), 2), d = u(y(c), 8), h = u(y(d), 2), f = y(h);
    f.value = f.__value = "Sau bữa ăn (30 phút) 🍽️";
    var m = u(f);
    m.value = m.__value = "Trước bữa ăn (30 phút) ⏰";
    var _ = u(m);
    _.value = _.__value = "Trong bữa ăn 🥗";
    var k = u(_);
    k.value = k.__value = "Khi bụng đói ⚡";
    var v = u(k);
    v.value = v.__value = "Trước khi đi ngủ 🌙";
    var w = u(v);
    w.value = w.__value = "Bất kỳ lúc nào ✨", b(h), b(d), U(2), b(c), U(2), b(o), G(l, o);
  }, r = (l) => {
    var o = Mv();
    G(l, o);
  };
  Fe(a, (l) => {
    n() === "form" ? l(s) : l(r, -1);
  }), G(e, i);
}
var Ev = /* @__PURE__ */ J(`<div class="modal-header"><h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="modal-scroll-body"><div class="u-9e75a73f">Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.</div> <div class="settings-group"><legend>🔑 Thông tin xác thực GitHub</legend> <label class="field-label" for="gist-pat-input">GitHub Personal Access Token (PAT):</label> <div style="display: flex" class="u-1c1a2431"><input type="password" id="gist-pat-input" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" class="modern-input u-40160d1b"/> <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button></div> <small style="display: block" class="u-a88c0e40">Token chỉ cần cấp quyền duy nhất: <code>gist</code>. <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync" target="_blank" rel="noopener" class="u-b6f5a40c">Bấm vào đây để tạo nhanh trên GitHub ↗</a></small> <label class="field-label u-77b5a338" for="gist-id-input">Gist ID (Để trống nếu lần đầu đẩy lên):</label> <div style="display: flex" class="u-1c1a2431"><input type="text" id="gist-id-input" placeholder="Tự sinh sau lần sao lưu đầu tiên..." class="modern-input u-40160d1b"/> <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button></div></div> <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a"><div><div class="u-ca49777d">Trạng thái đồng bộ:</div> <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong></div> <span id="gist-last-time" class="u-ca49777d">--:--</span></div> <div style="display: flex" class="u-a52d6ddc"><div><label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0">⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label> <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span></div> <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882"/></div> <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)</button> <div style="display: grid" class="u-12fb0b60"><button id="btn-gist-push" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại">☁️ Ghi đè Cloud (Backup)</button> <button id="btn-gist-pull" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud">📥 Ghi đè Máy (Restore)</button></div> <details class="u-7cc1852c"><summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary> <ol class="u-bd0163d7"><li><strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm <strong>Generate token</strong> rồi dán vào ô PAT.</li> <li><strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br/>• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br/>• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.</li> <li><strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!</li></ol></details></div>`, 1);
function $v(e) {
  var t = Ev();
  U(2), G(e, t);
}
var Cv = /* @__PURE__ */ J('<div id="translate-guest-half" class="translate-half translate-guest-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🗣️</span> <select id="translate-guest-lang-select" class="translate-lang-select"><option selected="">🇺🇸 English (US)</option></select></div> <button id="btn-toggle-flip-guest" class="translate-tool-btn" title="Xoay ngược / Thuận chiều hiển thị" aria-label="Xoay ngược hoặc thuận chiều hiển thị">🔄</button></div> <div class="translate-display"><div id="translate-guest-main-text" class="translate-text-main">Tap the button and start speaking...</div> <div id="translate-guest-trans-text" class="translate-text-sub"></div> <div id="translate-guest-status" class="translate-status-pill">🟢 Ready for conversation</div></div> <div class="translate-mic-zone"><button id="btn-translate-guest-mic" class="translate-mic-btn" title="Guest: Tap to Speak / Dành cho Khách" aria-label="Micro dành cho khách">🎙️</button> <div id="translate-guest-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div> <div class="translate-divider"><div style="display: flex" class="u-09fe1948"><select id="translate-model-select" class="translate-model-select" title="Chọn mô hình dịch"><option selected="">🚀 Gemini 4 Live (Khuyên dùng - Mới nhất)</option><option>⚡ Gemini 3.8 Live (Cực mượt)</option><option>🎧 Gemini Live 1</option><option>🧪 Gemini 3.5 Live (Bản thử nghiệm)</option></select> <span id="translate-active-model-tag" class="translate-model-tag">⚡ Chuẩn bị...</span></div> <button id="btn-close-live-translate" class="translate-close-btn">✕ Đóng</button></div> <div id="translate-user-half" class="translate-half translate-user-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🇻🇳</span> <span class="u-f13ee910">Tiếng Việt</span></div></div> <div class="translate-display"><div id="translate-user-main-text" class="translate-text-main">Bấm nút micro để nói tiếng Việt...</div> <div id="translate-user-trans-text" class="translate-text-sub"></div> <div id="translate-user-status" class="translate-status-pill">🟢 Đang chờ bạn nói</div></div> <div class="translate-mic-zone"><button id="btn-translate-user-mic" class="translate-mic-btn" title="Bấm để nói tiếng Việt" aria-label="Micro nói tiếng Việt">🎙️</button> <div id="translate-user-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div>', 1);
function Av(e) {
  var t = Cv(), n = Ze(t), i = y(n), a = y(i), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "en", b(s), b(a), U(2), b(i), U(4), b(n);
  var l = u(n, 2), o = y(l), c = y(o), d = y(c);
  d.value = d.__value = "models/gemini-4-live";
  var h = u(d);
  h.value = h.__value = "models/gemini-3.8-live";
  var f = u(h);
  f.value = f.__value = "models/gemini-live-1";
  var m = u(f);
  m.value = m.__value = "models/gemini-3.5-live-translate-preview", b(c), U(2), b(o), U(2), b(l), U(2), G(e, t);
}
var Pv = /* @__PURE__ */ J('<div class="modal-header u-93ff08a3" style="display: flex"><div style="display: flex" class="u-39e4ebae"><span class="u-39ad7956">🌅</span> <div><h3 class="u-1e69f978">Bản Tin Ngày Mới · Jarvis AI</h3> <div id="briefing-date-label" class="u-42442642">Đang tải...</div></div></div> <button id="btn-close-briefing" class="close-btn icon-btn u-22dae221" title="Đóng" aria-label="Đóng">×</button></div> <div class="modal-scroll-body u-40d2ff18" style="display: flex"><div style="display: flex" class="u-81bdf818"><div style="display: flex" class="u-ca43976a"><button id="btn-speak-briefing" class="btn primary u-af9e794a"><span>🔊 Nghe bản tin (Jarvis TTS)</span></button> <button id="btn-refresh-briefing" class="btn u-5a768e8e" title="Cập nhật lại tin tức mới nhất hôm nay"><span>🔄 Làm mới</span></button></div> <div style="display: flex" class="u-1c1a2431"><button id="btn-copy-briefing" class="btn u-696eacb0" title="Sao chép toàn bộ bản tin"><span>📋 Copy</span></button> <button id="btn-discuss-briefing" class="btn u-b723f370" title="Đưa vào ô chat để trao đổi sâu hơn"><span>💬 Thảo luận tiếp</span></button></div></div> <div style="display: flex" class="u-2497737e"><div style="display: flex" class="u-5ef8c3f3"><span>📍</span> <span class="u-e8cecc4d">Vị trí dự báo:</span> <strong id="briefing-location-label" class="u-ed5e0dc2">Đang xác định...</strong></div> <div style="display: flex" class="u-5ef8c3f3"><button type="button" id="btn-change-location" class="btn u-c165d0e2" title="Nhập thành phố của bạn">✏️ Đổi thành phố</button> <button type="button" id="btn-gps-location" class="btn u-f97d794d" title="Tự động lấy toạ độ GPS chính xác">🎯 Định vị GPS</button></div></div> <div id="briefing-loading-state" style="display: none" class="u-3005680c"><div class="pulse-dot u-86cbeaf9"></div> <div class="u-b5122d09">Jarvis đang tổng hợp dữ liệu ngày mới...</div> <div id="briefing-loading-status" class="u-9dde02f0">Đang đối chiếu thời tiết &amp; tin tức công nghệ...</div></div> <div id="briefing-content-body" class="briefing-content markdown-body u-a775ff8d"></div></div>', 1);
function Iv(e) {
  var t = Pv();
  U(2), G(e, t);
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
  let h = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), f = 0;
  for (let _ = 1; _ <= Math.max(1, a); _++) {
    const k = `${c}

${h}`;
    let v;
    try {
      v = await n(k);
    } catch (E) {
      return d.push({
        step: _,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(E == null ? void 0 : E.message) || E}`
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: d
      };
    }
    const w = po(v);
    if (!w) {
      if (f++, h += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, f >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: d,
        rawReply: v
      };
      continue;
    }
    if (w.action === "final" || w.action !== "tool" && w.answer) {
      var m;
      const E = (m = w.answer) !== null && m !== void 0 ? m : "";
      return d.push({
        step: _,
        tool: null,
        ok: !0,
        result: E,
        final: !0
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !0,
        answer: E,
        steps: d
      };
    }
    const S = w.name;
    if (!S) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
    };
    const A = await i.execute(S, w.arguments || {});
    f = A.ok ? 0 : f + 1;
    const C = {
      step: _,
      tool: S,
      args: w.arguments || {},
      ok: !!A.ok,
      result: A.ok ? A.result : A.error
    };
    if (d.push(C), s == null || s(C, { goal: t }), h += `
Kết quả công cụ [${S}]: ${JSON.stringify(A).slice(0, 4e3)}`, f >= 3) return {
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
  return t ? Le(ad, { target: t }) : null;
}
function Rr(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Le(kd, { target: t }) : null;
}
function qr(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Le(Xd, { target: t }) : null;
}
function Gr(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Le(tv, { target: t }) : null;
}
function Bv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Le(oo, { target: t });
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
    const s = Le(_v, { target: t });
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
      if (d) for (const h of a) d.append(h);
      i == null || i.remove(), c.remove();
    }
    return s;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsShell mount failed:", i), null;
  }
}
function Da(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Le(sv, { target: t });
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
    const s = Le(lv, { target: t });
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
function Ha(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Le(cv, { target: t });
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
    const s = Le(dv, { target: t });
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
function Dr(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Le(pv, { target: t });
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
    const s = Le(hv, { target: t });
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
function Hr(e) {
  const t = e != null ? e : document.getElementById("settings-category-model-api-key");
  if (!t || t.dataset.svelteSettingsModelApiKey === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Le(bv, { target: t });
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
    const o = Le(kv, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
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
    const i = Le(Sv, { target: t });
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
      t.replaceChildren(), n = Le(Or, {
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
      i.replaceChildren(), Le(Or, {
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
    const i = Le($v, { target: t });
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
    const i = Le(Av, { target: t });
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
    const i = Le(Iv, { target: t });
    return t.dataset.svelteBriefingModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] BriefingModal mount failed:", i), null;
  }
}
function jr(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Le(qd, { target: t });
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
  }, window.mountJarvisIsland = Kr, window.mountJarvisComposer = Rr, window.mountJarvisSidePanel = jr, window.mountJarvisSidebar = qr, window.mountJarvisChatView = Gr, window.mountJarvisSettingsNav = Bv, window.mountJarvisSettingsShell = Ga, window.mountJarvisSettingsTools = Da, window.mountJarvisSettingsChatLive = Ov, window.mountJarvisSettingsMemoryData = Ha, window.mountJarvisSettingsSystem = ja, window.mountJarvisSettingsPersonaVoice = Dr, window.mountJarvisSettingsAppearance = Ja, window.mountJarvisSettingsModelApiKey = Hr, window.mountJarvisRagKnowledgeModal = za, window.mountJarvisTtsStudioModal = Va, window.mountJarvisMedicationModal = Wa, window.mountJarvisSyncModal = Fa, window.mountJarvisTranslateModal = Ua, window.mountJarvisBriefingModal = Xa;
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
        document.getElementById("sidebar-root") && qr();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Gr();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Rr();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && jr();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        Ga();
      }],
      ["SettingsToolsPage", () => {
        Da();
      }],
      ["SettingsMemoryDataPage", () => {
        Ha();
      }],
      ["SettingsSystemPage", () => {
        ja();
      }],
      ["SettingsPersonaVoicePage", () => {
        Dr();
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
        Ga(), Da(), Ha(), ja(), Ja(), Hr();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Xa as mountJarvisBriefingModal,
  Gr as mountJarvisChatView,
  Rr as mountJarvisComposer,
  Kr as mountJarvisIsland,
  Wa as mountJarvisMedicationModal,
  za as mountJarvisRagKnowledgeModal,
  Ja as mountJarvisSettingsAppearance,
  Ov as mountJarvisSettingsChatLive,
  Ha as mountJarvisSettingsMemoryData,
  Hr as mountJarvisSettingsModelApiKey,
  Bv as mountJarvisSettingsNav,
  Dr as mountJarvisSettingsPersonaVoice,
  Ga as mountJarvisSettingsShell,
  ja as mountJarvisSettingsSystem,
  Da as mountJarvisSettingsTools,
  jr as mountJarvisSidePanel,
  qr as mountJarvisSidebar,
  Fa as mountJarvisSyncModal,
  Ua as mountJarvisTranslateModal,
  Va as mountJarvisTtsStudioModal
};
