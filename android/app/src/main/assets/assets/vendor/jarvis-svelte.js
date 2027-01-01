var Mi = Array.isArray, wo = Array.prototype.indexOf, ri = Array.prototype.includes, aa = Array.from, tr = Object.keys, sa = Object.defineProperty, Tn = Object.getOwnPropertyDescriptor, ko = Object.getOwnPropertyDescriptors, Wr = Object.prototype, xo = Array.prototype, ws = Object.getPrototypeOf, nr = Object.isExtensible, Nn = () => {
};
function So(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Fr() {
  var e, t;
  return {
    promise: new Promise((n, i) => {
      e = n, t = i;
    }),
    resolve: e,
    reject: t
  };
}
function mi(e) {
  "@babel/helpers - typeof";
  return mi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, mi(e);
}
function To(e, t) {
  if (mi(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (mi(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Mo(e) {
  var t = To(e, "string");
  return mi(t) == "symbol" ? t : t + "";
}
function pe(e, t, n) {
  return (t = Mo(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var wa, Gv = 1 << 24, en = 1024, tn = 2048, dt = 4096, ks = 8192, Ur = 16384, xs = 32768, Za = 1 << 25, ra = 65536, qv = 1 << 17, Dv = 1 << 18, li = 1 << 19, Eo = 1 << 20, Bn = 1 << 25, ir = 1 << 21, Ss = 1 << 22, Gn = 1 << 23, $o = 1 << 27, jn = 1 << 26, On = /* @__PURE__ */ Symbol("$state"), Xr = /* @__PURE__ */ Symbol("component"), Qr = /* @__PURE__ */ Symbol("legacy props"), Co = /* @__PURE__ */ Symbol("proxy path"), es = /* @__PURE__ */ Symbol("attributes"), ts = /* @__PURE__ */ Symbol("class"), Ao = /* @__PURE__ */ Symbol("style"), Ni = /* @__PURE__ */ Symbol("text"), hi = /* @__PURE__ */ Symbol("form reset");
var ns = new class extends Error {
  constructor(...t) {
    super(...t), pe(this, "name", "StaleReactionError"), pe(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Po = !!(!((wa = globalThis.document) === null || wa === void 0) && wa.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Lo = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Mn = {}, Ue = /* @__PURE__ */ Symbol("uninitialized");
function Io() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function No(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function la(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Bo() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Oo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var re = !1;
function Pt(e) {
  re = e;
}
var he;
function _t(e) {
  if (e === null)
    throw la(), Mn;
  return he = e;
}
function oa() {
  return _t(/* @__PURE__ */ an(he));
}
function m(e) {
  if (re) {
    if (/* @__PURE__ */ an(he) !== null)
      throw la(), Mn;
    he = e;
  }
}
function Q(e = 1) {
  if (re) {
    for (var t = e, n = he; t--; ) n = /* @__PURE__ */ an(n);
    he = n;
  }
}
function Hi(e = !0) {
  for (var t = 0, n = he; ; ) {
    if (sn(n) === 8) {
      var i, a = (i = zn(n)) !== null && i !== void 0 ? i : "";
      if (a === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (a === "[" || a === "[!" || a.startsWith("[?") || a[0] === "[" && !isNaN(Number(a.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ an(n);
    e && Bs(n), n = s;
  }
}
function Ts(e) {
  var t;
  if (!e || sn(e) !== 8)
    throw la(), Mn;
  return (t = zn(e)) !== null && t !== void 0 ? t : "";
}
function Yr(e) {
  return e === this.v;
}
function Zr(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function el(e) {
  return !Zr(e, this.v);
}
function tl(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Ro(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ko(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Go() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function qo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Do() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ho() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function nl() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function jo(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Jo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function zo() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Vo() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Wo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ge = !1, ca = !1;
var De = !1;
var Fo = [];
function Uo(e, t = !1, n = !1) {
  return Bi(e, /* @__PURE__ */ new Map(), "", Fo, null, n);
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
    if (ws(e) === Wr) {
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
var Ln = [];
function il() {
  var e = Ln;
  Ln = [], So(e);
}
function En(e) {
  if (Ln.length === 0 && !gi) {
    var t = Ln;
    queueMicrotask(() => {
      t === Ln && il();
    });
  }
  Ln.push(e);
}
function Xo() {
  for (; Ln.length > 0; ) il();
}
var Qo = ~(tn | dt | en);
function rt(e, t) {
  e.f = e.f & Qo | t;
}
function Ei(e) {
  (e.f & 512) !== 0 || e.edges === null ? rt(e, en) : rt(e, dt);
}
var We = null;
function ai(e) {
  We = e;
}
function gn(e, t = !1, n) {
  We = {
    p: We,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: le,
    l: ca && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function mn(e) {
  var t = We, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) Tl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, We = t.p, 0)
    var a;
  return Ms(e);
}
function Ms(e = {}) {
  return sa(e, Xr, { value: !0 }), e;
}
function $i() {
  return !ca || We !== null && We.l === null;
}
var C = null;
function al(e) {
  C = e;
}
var ji = 0, Oi = [];
function bn(e) {
  var t = C;
  return C = e, ji += 1, re && e !== null && (Pt(!1), Oi.push(ji)), t;
}
function _n(e) {
  Oi[Oi.length - 1] === ji && (Oi.pop(), Pt(!0)), ji -= 1, C = e;
}
function sl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Es(e, t) {
  sl(e, t), t.add(e);
}
function oe(e, t, n) {
  sl(e, t), t.set(e, n);
}
function R(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function fe(e, t, n) {
  return e.set(R(e, t), n), n;
}
function g(e, t) {
  return e.get(R(e, t));
}
function Yo(e, t, n, i) {
  var a = le, s = t.map($i() ? bi : $s);
  if (!ge) {
    i(s);
    return;
  }
  var r = e.filter((d) => !d.settled);
  if (r.length > 0) {
    var l = Zo(), o = rl();
    (r.length === 1 ? r[0].promise : Promise.all(r.map((d) => d.promise))).then(() => {
      if ((a.f & 16384) === 0) {
        l(r[0].run.get_batch());
        try {
          c();
        } catch (d) {
          Qt(d, a);
        }
        is();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((f) => f.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var d = n.map((f) => /* @__PURE__ */ nc(f)), h = null;
      fa(() => {
        for (var f of d) if (ic(f)) {
          p(f);
          return;
        }
        h !== null ? H.revalidate_branch(h) : h = St(() => {
          try {
            i([...s, ...d]);
          } catch (_) {
            Qt(_, a);
          }
        });
      }, ra);
    }
  }
}
function Zo() {
  var e = le, t = ce, n = We, i = H, a = De ? C : null;
  if (0) var s;
  return function(l = i) {
    nn(e), Lt(t), ai(n), De && al(a), l !== null && (e.f & 16384) === 0 && $t(l).activate();
  };
}
var ec = !1;
function is(e = !0) {
  ec = !1, nn(null), Lt(null), ai(null), De && al(null), e && (H == null || H.deactivate());
}
var tc = null;
function rl() {
  var e = le, t = e.b, n = $t(H);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), $t(n).decrement(e);
  };
}
function $t(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function bi(e) {
  var t = 2 | tn;
  return le !== null && (le.f |= li), {
    ctx: We,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Yr,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ue,
    wv: 0,
    parent: le,
    ac: null
  };
}
var Ft = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function nc(e, t, n, i) {
  var a = ki(Ue);
  a.f |= Ss;
  var s = /* @__PURE__ */ new Set(), r = tc, l = r && H, o = r && [];
  function c(d = !1) {
    var h = o;
    if (h !== null) {
      o = d ? null : [], d && (l = null);
      for (const f of h) f();
    }
  }
  return jc(() => {
    var d, h = le, f = Fr();
    try {
      var _ = e();
      if (_ === Ue) return;
      var b = Promise.resolve(_), x = Ze == null ? void 0 : Ze.signal;
      b.then(($) => {
        is(), x != null && x.aborted || f.resolve($);
      }, ($) => {
        is(), !(x != null && x.aborted || $ === ns && r === null) && f.reject($ === ns ? Ft : $);
      });
    } catch ($) {
      f.reject($);
    }
    var v = H, w = rl();
    (d = v.async_deriveds.get(h)) === null || d === void 0 || d.reject(Ft), s.add(f), v.async_deriveds.set(h, f);
    const S = ($, M = void 0) => {
      if (o !== null && M !== Ft) {
        var T;
        if ((T = l) !== null && T !== void 0 || (l = v), $t(v) !== $t(l)) {
          o.push(() => {
            var N = (h.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(h) !== f : !$t(v).linked);
            S($, N ? Ft : M);
          });
          return;
        }
      }
      if (w(), s.delete(f), M) {
        if (o !== null && l !== null && (s.size > 0 || M === Ft) && $t(l) === $t(v) && $t(v).async_deriveds.get(h) === f) {
          l = null, c();
          return;
        } else if (M === Ft) return;
      }
      var A = a.equals($) && !M && (a.f & 8388608) === 0;
      $t(v).capture(a, M != null ? M : $, A, !!M), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i(M), i = void 0;
    };
    f.promise.then(S, ($) => S(null, $ || "unknown"));
  }), pa(() => {
    i == null || i(Ft), i = void 0;
    for (const d of s) d.reject(Ft);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function ic(e) {
  var t;
  return ((t = W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).v === Ue;
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
  const t = /* @__PURE__ */ bi(e);
  return ge || Nl(t), t;
}
// @__NO_SIDE_EFFECTS__
function $s(e) {
  const t = /* @__PURE__ */ bi(e);
  return t.equals = el, t;
}
function ac(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) vt(t[n]);
  }
}
function ua(e) {
  var t = le, n = e.parent;
  if (!zt && n !== null && e.v !== Ue && (n.f & 24576) !== 0)
    return Io(), Ei(e), e.v;
  nn(n);
  var i = wi;
  try {
    return ac(e), Gl(e);
  } finally {
    nn(t);
  }
}
function _i(e) {
  var t = e;
  if (ma(t)) {
    var n = ke == null ? void 0 : ke.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Zi(i.deps, i.dv) ? (n.delete(t), Hl(t, i)) : ua(t);
  }
}
function Ji(e) {
  var t = He, n = t.get(e);
  if (n !== void 0 || Ye !== null && (e.f & 512) === 0 && (n = Fc(e), n !== void 0))
    return n;
  var i = Si, a = ke, s = W.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & jn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !Hs((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && Zi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && Zi(e.deps, e.dv)) n = e;
  else {
    var c, d;
    ua(e), n = (c = (d = a.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Ye !== null && Uc(e, n, i), n;
}
function sc(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Js(n), n.fn !== null && (n.teardown = Nn), zs(n), Gs(n);
    }
  }
}
function ll(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && si(t);
}
var ol, at = null, Pn = null, H = null, Ri = null, ue = null;
function as(e) {
  ue = e;
}
function da(e) {
  var t = ue = {
    reverted_values: new Map(ue == null ? void 0 : ue.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: ue
  };
  for (const [n, i] of e != null ? e : []) t.reverted_values.set(n, i);
  return t;
}
function cl(e) {
  for (var t = ue; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var W = null, He = null, ke = null, ss = null, Ki = /* @__PURE__ */ new Set(), qn = /* @__PURE__ */ new Set(), gi = !1, yi = null, zi = null, ul = 0;
var Cn = null, ka = 0, rc = 1, Vi = null, rs = /* @__PURE__ */ new WeakMap(), xa = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), dn = /* @__PURE__ */ new WeakMap(), vi = /* @__PURE__ */ new WeakMap(), pn = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), Yn = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakMap(), Sa = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new WeakSet(), yn = class dl {
  constructor() {
    Es(this, Z), pe(this, "id", rc++), pe(this, "started", !1), pe(this, "linked", !0), pe(this, "prev", null), pe(this, "next", null), pe(this, "async_deriveds", /* @__PURE__ */ new Map()), pe(this, "current", /* @__PURE__ */ new Map()), pe(this, "previous", /* @__PURE__ */ new Map()), pe(this, "records", null), pe(this, "folded", []), oe(this, rs, /* @__PURE__ */ new Map()), oe(this, xa, /* @__PURE__ */ new Map()), oe(this, bt, /* @__PURE__ */ new Map()), oe(this, dn, []), oe(this, vi, null), oe(this, pn, /* @__PURE__ */ new Map()), oe(this, cn, []), oe(this, Yn, /* @__PURE__ */ new Set()), oe(this, Un, /* @__PURE__ */ new Set()), pe(this, "is_fork", !1), pe(this, "merged", null), pe(this, "merge_requests", /* @__PURE__ */ new Set()), oe(this, Sa, !1), oe(this, ci, !1), Pn === null ? at = Pn = this : (Pn.next = this, this.prev = Pn), Pn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (R(Z, this, pi).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ge) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (R(Z, this, pi).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!ge) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || R(Z, this, pi).call(this, n)) return !1;
    for (var i = at; i !== null; i = i.next)
      if (!(i !== this && !g(Sa, i))) {
        for (const a of g(bt, i).keys()) if (this.is_blocked_by(a, t)) return !1;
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
      (i & 24576) === 0 && !R(Z, this, pi).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, dt), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = hc(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== Ue || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Gn) !== 0,
      assigned: (t.f & jn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), zt ? cl(t) : r !== void 0 && (ue == null || ue.reverted_values.set(t, r), ue == null || ue.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Ds(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Ss) !== 0
    };
    if (this.current.set(t, o), Gi) {
      var c;
      ((c = un) !== null && c !== void 0 ? c : un = /* @__PURE__ */ new Set()).add(t);
    }
    W == null || W.set(t, o), i && ga(), He == null || He.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && gc(t, o), i || (Cn = null, ka = 0, this.mark(t, tn, s), Cn = null, fr && wi.size > 0 && _c === 0 && yc());
  }
  deactivate() {
    H = Ri = W = He = ke = null;
  }
  flush() {
    var t = da(this.previous);
    try {
      if (R(Z, this, sr).call(this), Ki.size > 0) for (const n of Ki)
        Ki.delete(n), n.linked && !g(ci, n) && R(Z, n, sr).call(n);
    } finally {
      ul = 0, ss = null, yi = null, zi = null, ue = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    R(Z, this, fl).call(this, g(xa, this));
    for (const n of this.async_deriveds.values()) n.reject(Ft);
    R(Z, this, Fi).call(this), (t = g(vi, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ge && (fe(Sa, this, !0), R(Z, this, dc).call(this), this.linked && this.prev !== null && R(Z, this, vc).call(this));
  }
  increment(t) {
    var n;
    if (ge) {
      var i = (n = g(bt, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(bt, this).set(t, i + 1);
    }
  }
  decrement(t) {
    ge && (g(dn, this).push(t), !g(ci, this) && (fe(ci, this, !0), En(() => {
      fe(ci, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(rs, this).set(t, Et != null && Et.size ? Et : null);
  }
  ondiscard(t) {
    g(xa, this).set(t, Et != null && Et.size ? Et : null);
  }
  settled() {
    var t;
    return ((t = g(vi, this)) !== null && t !== void 0 ? t : fe(vi, this, Fr())).promise;
  }
  static ensure() {
    if (H === null) {
      const t = H = new dl();
      Ri === null && !gi && En(() => {
        t.started || t.flush();
      });
    }
    return H;
  }
  activate() {
    if (H = this, ke = this, Vi !== this.id && (Vi = null), !ge) {
      W = He = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      W = He = null;
      return;
    }
    W = new Map(this.current), He = /* @__PURE__ */ new Map();
    for (let t = at; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && R(Z, t, pl).call(t, this)) this.folded.push(t);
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
      if (ka += r, ka > 1e5 && Cn === null && (Cn = /* @__PURE__ */ new Set()), Cn !== null) {
        if (Cn.has(t)) return;
        Cn.add(t);
      }
      for (var l = 0; l < r; l++) {
        var o = a[l], c = o.f;
        if (!(!s && o === le)) {
          var d = (c & tn) === 0;
          if (fr && (c & 131072) !== 0)
            this.is_fork || (d && rt(o, n), wi.add(o));
          else if ((c & 2) !== 0) {
            d && rt(o, n);
            var h = o;
            He == null || He.delete(h), this.mark(h, dt, i);
          } else if (d) {
            var f = o;
            (c & 16) !== 0 && kt !== null && (rt(f, n), kt.add(f)), i !== null ? (rt(f, n), i.push(f)) : this.schedule(f, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (ss = t, ke !== null && ke !== this && t !== ce) {
      R(Z, this, Wi).call(this, t, (t.f & 2097152) !== 0 ? n : dt);
      return;
    }
    if (Ri !== this && ce === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        R(Z, this, Wi).call(this, t, dt);
        return;
      }
      n = dt;
    }
    R(Z, this, hl).call(this, t, n);
  }
};
ol = yn;
function ar() {
  if (!ge) return !1;
  if (this.is_fork) return !0;
  for (const e of g(bt, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function pi(e) {
  return g(Yn, this).has(e) || (e.f & 33554432) !== 0 && !g(Un, this).has(e);
}
function lc() {
  var e = [];
  for (const a of g(cn, this))
    if (!((a.f & 16384) !== 0 || (a.f & 6144) === 0)) {
      for (var t = a, n = !1; t.parent !== null; ) {
        t = t.parent;
        var i = t.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= en;
        }
      }
      n || e.push(t);
    }
  return fe(cn, this, []), e;
}
function sr() {
  for (var e = this; e !== null; ) e = R(Z, e, oc).call(e);
}
function oc() {
  var e;
  if (H = Ri = this, g(dn, this).length > 0) {
    for (const v of g(dn, this)) {
      var t, n = (t = g(bt, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(bt, this).delete(v) : g(bt, this).set(v, n - 1);
    }
    g(dn, this).length = 0;
  }
  if (ue == null || ue.derived_cache.clear(), ge && this.started && Vi !== this.id && R(Z, this, vl).call(this, this.current.keys()), this.started = !0, Vi = this.id, g(pn, this).size > 0) {
    for (const [v, w] of g(pn, this)) R(Z, this, hl).call(this, v, w);
    g(pn, this).clear();
  }
  this.activate();
  for (var i = yi = [], a = [], s = zi = []; g(cn, this).length > 0; ) {
    ul++ > 1e3 && (R(Z, this, Fi).call(this), pc());
    for (const v of R(Z, this, lc).call(this)) try {
      R(Z, this, cc).call(this, v, i, a);
    } catch (w) {
      throw ls(v, !0), R(Z, this, ar).call(this) || this.discard(), w;
    }
    if (g(cn, this).length > 0) {
      for (const v of a) g(cn, this).push(v);
      for (const v of i) g(cn, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (H = null, s.length > 0) {
    var r = ol.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, dt);
  }
  if (yi = null, zi = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, $t).filter((w) => w !== this && w.linked && !w.is_fork).sort((w, S) => w.id - S.id);
    if (this.merge_requests.clear(), v.length > 0) {
      R(Z, this, Vn).call(this, a), R(Z, this, Vn).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (R(Z, c, rr).call(c, l), l = c);
      }
      return l;
    }
  }
  if (R(Z, this, ar).call(this)) {
    R(Z, this, Vn).call(this, a), R(Z, this, Vn).call(this, i);
    for (const v of g(Yn, this)) ls(v);
    return s.length > 0 ? H : null;
  }
  const d = R(Z, this, uc).call(this);
  if (d)
    return R(Z, this, Vn).call(this, a), R(Z, this, Vn).call(this, i), R(Z, d, rr).call(d, this), d;
  if (ge && qn.size > 0)
    for (const v of qn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  R(Z, this, gl).call(this, !0), R(Z, this, fl).call(this, g(rs, this));
  var h = Gi, f = un;
  try {
    Gi = !0;
    var _ = or(a);
    De && lr !== null && lr(), or(i, _);
  } finally {
    Gi = h, un = f;
  }
  (e = g(vi, this)) === null || e === void 0 || e.resolve();
  var b = H;
  if (g(bt, this).size === 0 && (g(cn, this).length === 0 || b !== null) && R(Z, this, Fi).call(this), ge && this.commit_writes(), b !== null && ue !== null)
    for (const [v, w] of ue.reverted_values) {
      var x;
      ((x = b.previous.get(v)) === null || x === void 0 ? void 0 : x.wv) !== w.wv && ue.reverted_values.delete(v);
    }
  return b;
}
function vl(e) {
  if (ge) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const r of t) {
      var i = r.reactions;
      if (i !== null)
        for (const l of i) {
          var a = l.f;
          if ((a & 2) !== 0) {
            (a & 1024) !== 0 && rt(l, dt), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (a & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, dt));
        }
    }
  }
}
function cc(e, t, n) {
  e.f ^= en;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || R(Z, this, pi).call(this, i)) && i.fn !== null) {
      s ? i.f ^= en : (a & 4) !== 0 ? t.push(i) : ge && (a & 16777224) !== 0 ? n.push(i) : ma(i) && si(i);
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
function uc() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && R(Z, this, pl).call(this, e)) return e;
  return null;
}
function pl(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function rr(e) {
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
  if (e.async_deriveds.clear(), g(bt, e).size > 0) {
    for (const [o, c] of g(bt, e)) {
      var r;
      g(bt, this).set(o, ((r = g(bt, this).get(o)) !== null && r !== void 0 ? r : 0) + c);
    }
    g(bt, e).clear();
  }
  if (g(dn, e).length > 0) {
    for (const o of g(dn, e)) g(dn, this).push(o);
    g(dn, e).length = 0;
  }
  if (g(pn, e).size > 0) {
    for (const [o, c] of g(pn, e)) R(Z, this, Wi).call(this, o, c);
    g(pn, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, R(Z, e, Fi).call(e);
}
function Wi(e, t) {
  (t === 2048 || g(pn, this).get(e) !== 2048) && g(pn, this).set(e, t);
}
function Vn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (tn | dt);
    i !== 0 && (R(Z, this, Wi).call(this, n, n.dv === null ? dt : i), rt(n, en));
  }
}
function dc() {
  if (ge) {
    for (let a = at; a !== null; a = a.next)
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
          i && e ? a.discard() : t.length > 0 && (R(Z, a, vl).call(a, t), Ki.add(a));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function fl(e) {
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
        ue = t.parent;
      }
    }
  }), e.clear();
}
function hl(e, t) {
  (e.f & 2048) === 0 && rt(e, t), g(cn, this).push(e);
}
function gl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && cs(r) && !cs(s);
        if (e && !n && (Hl(s, r), (s.f & 4194304) !== 0))
          for (let l = at; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(Ft);
            }
          }
        tu(s);
      }
      ea(s, r);
    }
  }
}
function vc() {
  if (ge) {
    var e = this.prev, t = at;
    e.next = this.next, this.next === null ? Pn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = at = this, this.id = t.id - 1;
  }
}
function Fi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? at = t : e.next = t, t === null ? Pn = e : t.prev = e, this.linked = !1, R(Z, this, gl).call(this);
  }
}
var lr = null;
function Cs(e) {
  var t = gi, n = ke !== H ? ke : null;
  gi = !0;
  try {
    var i;
    for (e && (Cs(), i = e()); ; ) {
      if (Xo(), H === null) return i;
      H.flush();
    }
  } finally {
    gi = t, ke = n;
  }
}
function pc() {
  if (0) {
    var e;
    for (const i of H.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    Do();
  } catch (i) {
    Qt(i, ss);
  }
}
var Gi = !1, un = null, kt = null, Et = null;
function fc(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function or(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var a = e[i++];
    if ((a.f & 24576) === 0 && !(H != null && H.is_skipped(a)) && !fc(a) && ma(a)) {
      kt = /* @__PURE__ */ new Set();
      var s = xi;
      if (si(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && $l(a), (kt == null ? void 0 : kt.size) > 0) {
        var r = ue;
        t !== null && da(t);
        var l = Et;
        Et = new Map(t);
        try {
          for (const d of kt) {
            if ((d.f & 24576) !== 0 || H != null && H.is_skipped(d)) continue;
            const h = [d];
            let f = d.parent;
            for (; f !== null; )
              kt.has(f) && (kt.delete(f), h.push(f)), f = f.parent;
            for (let _ = h.length - 1; _ >= 0; _--) {
              const b = h[_];
              (b.f & 24576) !== 0 || H != null && H.is_skipped(b) || si(b);
            }
          }
        } finally {
          Et = l, kt == null || kt.clear(), ue = r;
        }
      }
      if (xi !== s && H !== null && un !== null) for (const d of un) {
        var o = H.current.get(d);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(d, o);
        }
      }
    }
    un == null || un.clear();
  }
  return kt = null, t;
}
function hc(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function gc(e, t) {
  ga(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Gn : e.f & ~Gn, (e.f & 2) !== 0 && (e.f |= jn, Ei(e));
}
function mc(e) {
  var t = W, n = He, i = ke;
  W = He = ke = null;
  try {
    e();
  } finally {
    W = t, He = n, ke = i;
  }
}
function ls(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    rt(e, en);
    for (var n = e.first; n !== null; )
      ls(n, t), n = n.next;
  }
}
function cr(e, t) {
  return e.label = t, bc(e.v, t), e;
}
function bc(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Co];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var wi = /* @__PURE__ */ new Set();
var _c = 0;
function ki(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Yr,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function ie(e, t) {
  const n = ki(e, t);
  return Nl(n), n;
}
// @__NO_SIDE_EFFECTS__
function As(e, t = !1, n = !0) {
  const i = ki(e);
  if (t || (i.equals = el), ca && n && We !== null && We.l !== null) {
    var a, s;
    ((s = (a = We.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function qi(e) {
  ce !== null && (!Gt || (ce.f & 131072) !== 0) && $i() && (ce.f & 4325394) !== 0 && (Ht === null || !Ht.has(e)) && Vo();
}
function B(e, t, n = !1) {
  return qi(e), Sn(e, t, n);
}
function Sn(e, t, n = !1) {
  let i = n ? At(t) : t;
  return Ui(e, i, zi);
}
function Ui(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = W == null ? void 0 : W.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = yn.ensure();
    if ((e.f & 67110914) === 2050 && ua(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || le !== null))
      var r, l, o;
    $i() && le !== null && (le.f & 1024) !== 0 && (le.f & 96) === 0 && (Mt === null ? Vc([e]) : Mt.push(e));
  } else zt && cl(e);
  return t;
}
function yc() {
  mc(wc);
}
function wc() {
  for (const e of wi) {
    (e.f & 1024) !== 0 && rt(e, dt);
    let t;
    try {
      t = ma(e);
    } catch (n) {
      t = !0;
    }
    t && si(e);
  }
  wi.clear();
}
function ur(e) {
  Sn(e, e.v + 1);
}
var kc = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Ta(e) {
  var t;
  return ((t = W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).v;
}
function dr(e) {
  var t, n = zt && e.wv <= ha ? ue == null ? void 0 : ue.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).v;
}
function At(e) {
  if (typeof e != "object" || e === null || On in e || Xr in e) return e;
  const t = ws(e);
  if (t !== Wr && t !== xo) return e;
  var n = /* @__PURE__ */ new Map(), i = Mi(e), a = /* @__PURE__ */ ie(0), s = null, r = Rn, l = (f) => {
    if (Rn === r) return f();
    var _ = ce, b = Rn;
    Lt(null), br(r);
    var x = f();
    return Lt(_), br(b), x;
  };
  i && n.set("length", /* @__PURE__ */ ie(e.length, s));
  var o = "";
  let c = !1;
  function d(f) {
    if (!c) {
      c = !0, o = f, cr(a, `${o} version`);
      for (const [_, b] of n) cr(b, xc(o, _));
      c = !1;
    }
  }
  var h = (f, _) => l(() => {
    var b = _ != null && _.writable ? _.value : Ue, x = /* @__PURE__ */ ie(b, s);
    try {
      x.v = At(b);
    } catch (v) {
    }
    return x;
  });
  return new Proxy(e, {
    defineProperty(f, _, b) {
      (!("value" in b) || b.configurable === !1 || b.enumerable === !1 || b.writable === !1) && Jo(), qi(a);
      var x = n.get(_);
      return x === void 0 ? l(() => {
        var v = /* @__PURE__ */ ie(b.value, s);
        return n.set(_, v), v;
      }) : Sn(x, b.value, !0), !0;
    },
    deleteProperty(f, _) {
      qi(a);
      var b = n.get(_);
      return b === void 0 && _ in f && (b = h(_, Tn(f, _)), n.set(_, b)), b !== void 0 && (Sn(b, Ue), ur(a)), !0;
    },
    get(f, _, b) {
      var x;
      if (_ === On) return e;
      var v = n.get(_), w = _ in f;
      if (v === void 0 && (!w || !((x = Tn(f, _)) === null || x === void 0) && x.writable) && (v = l(() => {
        var $ = At(w ? f[_] : Ue), M = /* @__PURE__ */ ie($, s);
        return M;
      }), n.set(_, v)), v !== void 0) {
        var S = p(v);
        return S === Ue ? void 0 : S;
      }
      return Reflect.get(f, _, b);
    },
    getOwnPropertyDescriptor(f, _) {
      var b;
      (b = this.has) === null || b === void 0 || b.call(this, f, _);
      var x = Reflect.getOwnPropertyDescriptor(f, _), v = n.get(_);
      if (v !== void 0) {
        var w = p(v);
        if (w === Ue) return;
        if (x && "value" in x) x.value = w;
        else return {
          enumerable: !0,
          configurable: !0,
          value: w,
          writable: !0
        };
      }
      return x;
    },
    has(f, _) {
      var b;
      if (_ === On) return !0;
      var x = n.get(_), v = x === void 0 && Reflect.has(f, _);
      return x !== void 0 || (le !== null || ce !== null) && (!v || !((b = Tn(f, _)) === null || b === void 0) && b.writable) ? (x === void 0 && (x = l(() => {
        var w = v ? At(f[_]) : Ue, S = /* @__PURE__ */ ie(w, s);
        return S;
      }), n.set(_, x)), p(x) !== Ue) : v;
    },
    set(f, _, b, x) {
      qi(a);
      var v = n.get(_), w = _ in f;
      if (i && _ === "length") for (var S = b; S < Ta(v); S += 1) {
        var $ = n.get(S + "");
        $ === void 0 && S in f && ($ = h(S + "", Tn(f, S)), n.set(S + "", $)), $ !== void 0 && Sn($, Ue);
      }
      var M = Tn(f, _);
      if (v === void 0)
        (!w || M != null && M.writable) && (v = h(_, M), Sn(v, At(b)), n.set(_, v));
      else {
        w = Ta(v) !== Ue;
        var T = l(() => At(b));
        Sn(v, T);
      }
      if (M != null && M.set && M.set.call(x, b), !w) {
        if (i && typeof _ == "string") {
          var A = n.get("length"), N = Number(_);
          Number.isInteger(N) && N >= Ta(A) && Sn(A, N + 1);
        }
        ur(a);
      }
      return !0;
    },
    ownKeys(f) {
      p(a);
      var _ = Reflect.ownKeys(f).filter((v) => {
        var w = n.get(v);
        return w === void 0 || dr(w) !== Ue;
      });
      for (var [b, x] of n) dr(x) !== Ue && !(b in f) && _.push(b);
      return _;
    },
    setPrototypeOf() {
      zo();
    }
  });
}
function xc(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : kc.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function vr(e) {
  try {
    if (e !== null && typeof e == "object" && On in e) return e[On];
  } catch (t) {
  }
  return e;
}
function ml(e, t) {
  return Object.is(vr(e), vr(t));
}
var pr, Sc;
var bl = nl, _l = nl;
function Tc() {
  if (pr === void 0) {
    pr = window, Sc = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    bl = Tn(t, "firstChild").get, _l = Tn(t, "nextSibling").get, nr(e) && (e[ts] = void 0, e[es] = null, e[Ao] = void 0, e.__e = void 0), nr(n) && (n[Ni] = void 0);
  }
}
function Xi() {
  return C ? C.createText("") : document.createTextNode("");
}
function Dn() {
  return C ? C.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function hn(e) {
  return C ? C.getFirstChild(e) : bl.call(e);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
  return C ? C.getNextSibling(e) : _l.call(e);
}
function y(e, t) {
  if (!re) return /* @__PURE__ */ hn(e);
  var n = /* @__PURE__ */ hn(he);
  if (n === null) n = jt(he, Xi());
  else if (t && sn(n) !== 3) {
    var i = Xi();
    return Jn(n, i), _t(i), i;
  }
  return t && Is(n), _t(n), n;
}
function lt(e, t = !1) {
  if (!re) {
    var n = /* @__PURE__ */ hn(e);
    return Ec(n) && zn(n) === "" ? /* @__PURE__ */ an(n) : n;
  }
  if (t) {
    if (sn(he) !== 3) {
      var i = Xi();
      return he && Jn(he, i), _t(i), i;
    }
    Is(he);
  }
  return he;
}
function Te(e, t = !1) {
  if (!re) return /* @__PURE__ */ hn(e);
  var n = y(e, t);
  return m(e), n;
}
function u(e, t = 1, n = !1) {
  let i = re ? he : e;
  for (var a; t--; )
    a = i, i = /* @__PURE__ */ an(i);
  if (!re) return i;
  if (n) {
    if (sn(i) !== 3) {
      var s = Xi();
      return i === null ? a && $c(a, s) : Jn(i, s), _t(s), s;
    }
    Is(i);
  }
  return _t(i), i;
}
function Ps(e) {
  if (C) {
    for (var t = C.getFirstChild(e); t !== null; ) {
      var n = C.getNextSibling(t);
      C.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function yl() {
  return !ge && Et === null ? !1 : (le.f & xs) !== 0;
}
function wl(e, t, n) {
  return C ? C.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Hn() {
  return C ? C.createFragment() : document.createDocumentFragment();
}
function Mc(e = "") {
  return C ? C.createComment(e) : document.createComment(e);
}
function Ls(e, t, n = "") {
  if (C) {
    C.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Is(e) {
  if (C || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && sn(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Ec(e) {
  return C ? !!e && sn(e) === 8 : e instanceof Comment;
}
function sn(e) {
  if (e != null) {
    if (C) {
      const t = C.getNodeType(e);
      return Lo[t];
    }
    return e.nodeType;
  }
}
function Ns(e) {
  return C ? "" : e.nodeName;
}
function kl(e) {
  return C ? C.getLastChild(e) : e.lastChild;
}
function xl(e) {
  return C ? C.getParent(e) : e.parentNode;
}
function jt(e, t) {
  return C ? (C.insert(e, t, null), t) : e.appendChild(t);
}
function Jn(e, t) {
  if (C) {
    var n = C.getParent(e);
    C.insert(n, t, e);
    return;
  }
  e.before(t);
}
function $c(e, t) {
  if (C) {
    var n = C.getParent(e), i = C.getNextSibling(e);
    C.insert(n, t, i);
    return;
  }
  e.after(t);
}
function Bs(e) {
  if (C) {
    C.remove(e);
    return;
  }
  e.remove();
}
function Cc(e, t) {
  return C ? (C.remove(t), t) : e.removeChild(t);
}
function Ac(e, t) {
  if (C) {
    C.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function zn(e) {
  return C ? C.getText(e) : e.nodeValue;
}
function Os(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function Pc(e, t) {
  if (C) {
    Os(C, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function Lc(e, t) {
  if (C) {
    Os(C, e, "checked", t);
    return;
  }
  e.checked = t;
}
function va(e, t) {
  return C ? C.getAttribute(e, t) : e.getAttribute(t);
}
function Rs(e, t) {
  if (C) {
    C.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function os(e, t) {
  return C ? C.hasAttribute(e, t) : e.hasAttribute(t);
}
function Ic(e, t) {
  C && tl("innerHTML"), e.innerHTML = t;
}
function Nc(e, t) {
  return C && tl("importNode"), document.importNode(e, t);
}
function Sl(e, t, n, i) {
  if (C) {
    C.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function Bc(e, t, n, i) {
  if (C) {
    C.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function Oc(e, t, n) {
  e.classList.toggle(t, n);
}
function Rc(e) {
  var t = le;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Qt(e, t);
}
function Qt(e, t) {
  if (e === Mn) throw e;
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
function Kc(e) {
  le === null && (ce === null && qo(e), Go()), zt && Ko(e);
}
function Gc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function rn(e, t) {
  var n = le;
  n !== null && (n.f & 8192) !== 0 && (e |= ks);
  var i = {
    ctx: We,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | tn | 512,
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
    r: C
  }, a = i;
  if ((e & 4) !== 0)
    yi !== null ? yi.push(i) : yn.ensure().schedule(i, tn);
  else if (t !== null) {
    try {
      si(i);
    } catch (l) {
      throw vt(i), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && (a.f & 524288) === 0 && (a = a.first, (e & 16) !== 0 && (e & 65536) !== 0 && a !== null && (a.f |= ra));
  }
  if (a !== null && (a.parent = n, n !== null && Gc(a, n), ce !== null && (ce.f & 2) !== 0 && (e & 64) === 0)) {
    var s, r = ce;
    ((s = r.effects) !== null && s !== void 0 ? s : r.effects = []).push(a);
  }
  return i;
}
function qc() {
  return ce !== null && !Gt;
}
function pa(e) {
  const t = rn(8, null);
  return rt(t, en), t.teardown = e, t;
}
function Je(e) {
  Kc("$effect");
  var t = le.f;
  if (!ce && (t & 32) !== 0 && We !== null && !We.i) {
    var n, i = We;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return Tl(e);
}
function Tl(e) {
  return rn(4 | Eo, e);
}
var fr = !1;
function Dc(e) {
  yn.ensure();
  const t = rn(64 | li, e);
  return () => {
    vt(t);
  };
}
function Hc(e) {
  yn.ensure();
  const t = rn(64 | li, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? oi(t, () => {
      vt(t), i(void 0);
    }) : (vt(t), i(void 0));
  });
}
function Ml(e) {
  return rn(4, e);
}
function jc(e) {
  return rn(Ss | li, e);
}
function Ks(e, t = 0) {
  return rn(8 | t, e);
}
function $e(e, t = [], n = [], i = []) {
  Yo(i, t, n, (a) => {
    rn(8, () => {
      e(...a.map(p));
    });
  });
}
function fa(e, t = 0) {
  var n = rn(16 | t, e);
  return n;
}
function St(e) {
  return rn(32 | li, e);
}
function El(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = zt, i = ha, a = ue, s = ce;
    mr(!0), Lt(null);
    try {
      t.call(null);
    } catch (r) {
      Qt(r, e.parent);
    } finally {
      mr(n, i), as(a), Lt(s);
    }
  }
}
function Gs(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Js(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : vt(n, t), n = i;
  }
}
function Jc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && vt(t), t = n;
  }
}
function vt(e, t = !0) {
  var n = !1, i = De ? bn(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (zc(e.nodes.start, e.nodes.end), n = !0), e.f |= Za, Gs(e, t && !n), zs(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    El(e);
  } finally {
    De && _n(i);
  }
  e.f ^= Za, e.f |= Ur;
  var s = e.parent;
  s !== null && s.first !== null && $l(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function zc(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ an(e);
    Bs(e), e = n;
  }
}
function $l(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function oi(e, t, n = !0) {
  var i = [];
  e.f |= 256, Cl(e, i, !0);
  var a = () => {
    n && vt(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var r = ue, l = () => {
      if (!--s) {
        var c = ue;
        try {
          r && (r.derived_cache.clear(), as(r)), a();
        } finally {
          r && as(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else a();
}
function Cl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ks;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var a = e.first; a !== null; ) {
      var s = a.next;
      if ((a.f & 64) === 0) {
        var r = (a.f & 65536) !== 0 || (a.f & 32) !== 0 && (e.f & 16) !== 0;
        Cl(a, t, r ? n : !1);
      }
      a = s;
    }
  }
}
function Qi(e) {
  e.f &= -257, Al(e, !0);
}
function Al(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ks;
    var i = ge && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && yn.ensure().schedule(e, dt);
    for (var a = e.first; a !== null; ) {
      var s = a.next, r = (a.f & 65536) !== 0 || (a.f & 32) !== 0;
      Al(a, r ? t : !1), a = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function qs(e, t) {
  if (e.nodes) {
    var n = De ? bn(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ an(i);
        jt(t, i), i = s;
      }
    } finally {
      De && _n(n);
    }
  }
}
var Ma = null;
function hr(e) {
  re && /* @__PURE__ */ hn(e) !== null && Ps(e);
}
var gr = !1;
function Pl() {
  gr || (gr = !0, Sl(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[hi]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Yi(e) {
  var t = ce, n = le;
  Lt(null), nn(null);
  try {
    return e();
  } finally {
    Lt(t), nn(n);
  }
}
function Ll(e, t, n, i = n) {
  e.addEventListener(t, () => Yi(n));
  const a = e[hi];
  a ? e[hi] = () => {
    a(), i(!0);
  } : e[hi] = () => i(!0), Pl();
}
var zt = !1, ha = 0;
function mr(e, t = xi) {
  zt = e, ha = t;
}
var Il = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, ce = null, Gt = !1;
function Lt(e) {
  ce = e;
}
var le = null;
function nn(e) {
  le = e;
}
var Ht = null;
function Nl(e) {
  if (ce !== null && (!ge && (ce.f & 2097152) !== 0 || (ce.f & 2) !== 0)) {
    var t;
    ((t = Ht) !== null && t !== void 0 ? t : Ht = /* @__PURE__ */ new Set()).add(e);
  }
}
var je = null, xt = 0, fn = null, Mt = null;
function Vc(e) {
  Mt = e;
}
var xi = 1, In = 0, Rn = In;
function br(e) {
  Rn = e;
}
var Yt = 0, Ye = null, Si = 0;
function ga() {
  Yt !== 0 && (Ye == null || Ye.clear(), Si++);
}
function Wc() {
  Yt = 0, Ye = null;
}
function Fc(e) {
  if (Ye !== null) {
    var t = Ye.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Uc(e, t, n) {
  Ye !== null && n === Si && Ye.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Ds(e = !1) {
  return e || ga(), ++xi;
}
function Bl(e) {
  var t;
  return W === null ? (_i(e), e.wv) : (e.f & 2) !== 0 ? Ji(e).wv : ((t = W.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Zi(e, t) {
  if (e !== null) {
    if (Yt !== 0 && W !== null) {
      var n;
      Yt += t.length, Yt > 1e5 && ((n = Ye) !== null && n !== void 0 || (Ye = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (Bl(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Hs(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var a = e[i];
    if ((a.f & 2) === 0) {
      if (Bl(a) > t) return !0;
      continue;
    }
    var s = a;
    if (W === null ? _i(a) : s = Ji(a), s.wv > t) {
      if (s === a ? (a.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Hs(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function Ol(e) {
  return (e.f & 4194320) !== 0 && (ke == null ? void 0 : ke.get_record(e)) || e;
}
function ma(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Hs(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = Ol(e), i = n.deps, a = n.dv;
    if (a === null) return !0;
    if (W === null) {
      var s = Yt !== 0, r = Si;
      if (s && (Yt += a.length, Yt > 1e5)) {
        var l;
        if ((l = Ye) !== null && l !== void 0 || (Ye = /* @__PURE__ */ new Map()), (t & 512) === 0 && Ye.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var d = i[o];
        if (_i(d), d.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === Si && (Ye == null || Ye.set(e, null));
    } else if (!Zi(i, a)) return !0;
  }
  return (t & 512) !== 0 && rt(e, en), !1;
}
function Rl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!ge && Ht !== null && Ht.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), Rl(l, t, n);
      } else t === s && H.schedule(t, n === void 0 ? tn : dt);
    }
}
var Ze = null, Jt = !1;
function $n(e) {
  Jt && e && Yi(() => e.abort(ns));
}
function ea(e, t, n = !1) {
  if (!(!Jt || !(t != null && t.ac))) {
    for (var i = at; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === ke || js(H, i)))) return;
    }
    $n(t.ac), t.ac = null;
  }
}
function Xc(e, t) {
  var n, i = H, a = (t & 2) !== 0;
  if (!(a && zt)) {
    var s = i === null || !i.is_fork;
    ea(e, ke == null || (n = ke.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? W === null || s && cs(e) : s) && $n(e.ac);
    for (var r = at; r !== null; r = r.next) {
      var l;
      js(i, r) && ea(e, (l = r.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function Kl(e) {
  $n(e.ac), e.ac = Ze;
}
function cs({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function js(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (W === null || t.previous.size === 0 || e.folded.includes(t));
}
function Js(e) {
  if (!Jt || (e.f & 134217728) === 0) return !1;
  e.f ^= $o, $n(e.ac), e.ac = null;
  for (var t = at; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && ($n(i.ac), i.ac = null);
  }
  return !0;
}
function Qc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ke !== null && ke === H;
}
function Gl(e) {
  const t = H;
  var n = je, i = xt, a = fn, s = Mt, r = ce, l = Ht, o = We, c = Gt, d = Rn, h = e.f;
  je = null, xt = 0, fn = null, Mt = null, ce = (h & 96) === 0 ? e : null, Ht = null, ai(e.ctx), Gt = !1, Rn = ++In;
  var f = Ze;
  Ze = null, Jt && (h & 134217728) !== 0 && Xc(e, h);
  try {
    e.f |= ir;
    var _ = e.fn, b = _();
    if (e.f |= xs, _r(e, h, b, !1), $i() && Mt !== null && !Gt && (je !== null || xt > 0) && (e.f & 6146) === 0) for (var x = 0; x < Mt.length; x++) Rl(Mt[x], e);
    if (r !== null && r !== e) {
      if (In++, r.deps !== null) for (let S = 0; S < i; S += 1) r.deps[S].rv = In;
      if (n !== null) for (const S of n) S.rv = In;
      Mt !== null && (s === null ? s = Mt : s.push(...Mt));
    }
    return b;
  } catch (S) {
    var v = S;
    try {
      v = Rc(S);
    } finally {
      _r(e, h, v, v === S);
    }
    return v;
  } finally {
    var w = Ze == null ? void 0 : Ze.signal;
    Jt && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (H !== null) {
        const S = $t(t);
        S !== H && S.linked && !S.is_fork && H.merge_requests.add(S);
      }
    }), e.f ^= ir, je = n, xt = i, fn = a, Mt = s, ce = r, Ht = l, ai(o), Gt = c, Rn = d, Ze = f;
  }
}
function _r(e, t, n, i) {
  var a = e.deps, s = xt + (je === null ? 0 : je.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    $n(Ze);
    return;
  }
  if (Jt && Ze !== null && (e.f & 134217728) === 0 && ($n(Ze), Ze = null), (t & 2) !== 0 && zt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < xt ? a[o] : je[o - xt];
      l = Math.max(l, Wl(c));
    }
    Il = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & jn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && W === null && at !== null && at.next !== null && Dl(e, t), je === null && W === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) r[d] = a[d].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && ql(e, n, i), Jt && (e.ac || Ze) && Kl(e);
    return;
  }
  Yc(e, t, s, n, i);
}
function ql(e, t, n) {
  var i = e.f & ~jn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ds(!0), i = n ? i | Gn : i & ~Gn), e.f = i, Ei(e);
}
function Yc(e, t, n, i, a) {
  var s = Qc(t);
  if (W !== null && (t & 2) !== 0) {
    var r = W.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (je !== null || xt !== (l == null ? void 0 : l.length)) {
    var c;
    o = xt === 0 ? je : l.slice(0, xt).concat((c = je) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && W === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var f = o[h];
    d[h] = Zc(f), W !== null && (t & 2) !== 0 && (d[h] !== f.wv || (f.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && W !== null && (t & 2) !== 0 && Dl(e, t);
  var _ = s || jl(e), b = qc() && (e.f & 512) !== 0, x = e.edges;
  if (s && x !== null) {
    if (je !== null) {
      e.edges = x = x.slice();
      for (f of je) if (!ri.call(x, f)) {
        var v, w;
        x.push(f), b && ((w = (v = f).reactions) !== null && w !== void 0 ? w : v.reactions = []).push(e);
      }
    }
  } else if (!_ && x === l) {
    if (x !== null) for (h = xt; h < x.length; h++) ta(e, x[h]);
    if (b && je !== null) {
      var S, $;
      for (f of je) (($ = (S = f).reactions) !== null && $ !== void 0 ? $ : S.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var M, T = new Set(o);
    if (_) for (var A = at; A !== null; A = A.next) {
      var N, O;
      for (f of (N = (O = A.records) === null || O === void 0 || (O = O.get(e)) === null || O === void 0 ? void 0 : O.deps) !== null && N !== void 0 ? N : []) T.add(f);
    }
    var ee = _ ? Array.from(T) : o;
    for (f of (M = x) !== null && M !== void 0 ? M : []) T.delete(f) || ta(e, f);
    if (b) {
      var be, _e;
      for (f of T) ((_e = (be = f).reactions) !== null && _e !== void 0 ? _e : be.reactions = []).push(e);
    }
    e.edges = ee;
  }
  if (s) {
    var Se, ne = ke;
    ((Se = ne.records) !== null && Se !== void 0 ? Se : ne.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: a,
      wv: eu(e, ne, i, a),
      ac: Ze
    } : {
      deps: o,
      dv: d,
      ac: Ze
    });
  } else if (e.deps = o, e.dv = d, Jt && (e.ac || Ze) && Kl(e), (t & 2) !== 0) {
    var de;
    ql(e, i, a), ke == null || (de = ke.records) === null || de === void 0 || de.delete(e);
  }
}
function Dl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = Jt ? e.ac : null, s = a !== null && H !== null && H.is_fork && !a.signal.aborted, r = at; r !== null; r = r.next) {
      var l;
      if (r !== ke && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || js(H, r))) {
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
function Zc(e) {
  var t;
  if (W === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = He.get(e);
    return i !== void 0 ? i.wv : (n = fn == null ? void 0 : fn.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = W.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function eu(e, t, n, i) {
  if (!i) {
    var a = t.get_record(e);
    if (a !== void 0 && !a.e && e.equals.call(a, n)) return a.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Ds(!0);
}
function Hl(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | Gn : i.f & ~Gn) & ~jn, Ei(i);
  }
  Jt && $n(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function jl(e) {
  for (var t = at; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function tu(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || jl(e))) {
    for (var i of t) (n === null || !ri.call(n, i)) && ta(e, i);
    e.edges = n;
  }
}
function Jl(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  ri.call(i, t) || i.push(t);
}
function ta(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = wo.call(n, e);
    if (i !== -1) {
      var a = n.length - 1;
      a === 0 ? n = t.reactions = null : (n[i] = n[a], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (je === null || !ri.call(je, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, He == null || He.delete(s)), s.v !== Ue && Ei(s), Jt && Js(s)) {
      var r;
      ga(), rt(s, tn), s.dv = null;
      for (var l = at; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
      He == null || He.delete(s);
    }
    sc(s), zs(s);
  }
}
function zs(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) ta(e, t[n]);
}
function si(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    rt(e, en);
    var n = le;
    le = e;
    var i = De ? bn(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? Jc(e) : Gs(e), El(e);
      var l = Gl(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = xi, 0)
        for (var o of e.edges) ;
    } finally {
      le = n, De && _n(i);
    }
  }
}
async function nu() {
  if (ge) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Cs();
}
function p(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  Ma == null || Ma.add(e);
  var a = null;
  if (ce !== null && !Gt && !(le !== null && (le.f & 16384) !== 0) && (Ht === null || !Ht.has(e))) {
    i = n && (e.f & 512) === 0 && (ce.f & 512) !== 0;
    var s = ce.deps;
    if ((ce.f & 2097152) !== 0)
      e.rv < In && (e.rv = In, je === null && s !== null && s[xt] === e ? xt++ : je === null ? je = [e] : je.push(e));
    else {
      a = ce;
      var r = ce.edges;
      (r === null || !ri.call(r, e)) && (ce.edges = r === null ? [e] : [...r, e]), Jl(e, ce);
    }
  }
  if (0) {
    if (!Gt && ke === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Gt && tracing_expressions !== null && ce !== null && tracing_expressions.reaction === ce && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (zt) {
    var d = Vl(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (n) {
    var f = e, _ = (f.f & xs) === 0;
    if (i && (f.f |= 512), (t & 512) === 0 && !_ && Yt === 0) {
      Yt = 1;
      try {
        W === null ? _i(f) : h = Ji(f);
      } finally {
        Wc();
      }
    } else W === null ? _i(f) : h = Ji(f);
    if (h !== void 0 && (f.f & 512) === 0 && ce !== null && !Gt && (ce.f & 2097152) !== 0) {
      var b, x = ((b = fn) !== null && b !== void 0 ? b : fn = /* @__PURE__ */ new Map()).get(f);
      fn.set(f, x === void 0 || x === h.wv ? h.wv : -1);
    }
    i && !_ && (ll(f), zl(f));
  } else W !== null && (h = W.get(e));
  if (a !== null && iu(a, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function iu(e, t, n) {
  var i = Ol(e), a = i.deps;
  i.dv !== null && (a === null || !ri.call(a, t)) && (i.deps = a === null ? [t] : [...a, t], i.dv.push(n));
}
function zl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Jl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (ll(t), zl(t));
}
function Vl(e) {
  var t, n, i, a = e.wv > ha || ue == null ? void 0 : ue.reverted_values.get(e);
  if ((e.f & 2) === 0) return a;
  var s = e, r = (ue != null ? ue : da()).derived_cache, l = r.get(s);
  if (l !== void 0) return l;
  var o = a != null ? a : W == null ? void 0 : W.get(s), c = o === void 0 ? (s.f & jn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, h = (t = s.deps) !== null && t !== void 0 ? t : [], f = c || d !== null, _ = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : h.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var b = 0; f && b < _; b++) {
    var x = Wl(h[b]);
    f = d === null ? x <= o.wv : x === d[b];
  }
  return f ? l = o : (ua(s), l = Il, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function Wl(e) {
  var t, n;
  return ((t = (n = Vl(e)) !== null && n !== void 0 ? n : W == null ? void 0 : W.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ci(e) {
  var t = Gt;
  try {
    return Gt = !0, e();
  } finally {
    Gt = t;
  }
}
var au = [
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
], jv = [
  ...au,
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
], su = ["touchstart", "touchmove"];
function ru(e) {
  return su.includes(e);
}
var lu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Jv = [
  ...lu,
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
], Zn = /* @__PURE__ */ Symbol("events"), Di = /* @__PURE__ */ Symbol("propagation stopped at"), Fl = /* @__PURE__ */ new Set(), us = /* @__PURE__ */ new Set();
function ou(e, t, n, i = {}) {
  var a = C != null;
  function s(...r) {
    if (a) return Yi(() => n == null ? void 0 : n.apply(this, r));
    var l = r[0];
    if (i.capture || ds.call(t, l), i.capture || l[Di] !== t) return Yi(() => n == null ? void 0 : n.call(this, l));
  }
  return Sl(t, e, s, i), s;
}
function Ul(e, t, n, i, a) {
  var s = {
    capture: i,
    passive: a
  }, r = ou(e, t, n, s);
  C == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && pa(() => {
    Bc(t, e, r, s);
  });
}
function D(e, t, n) {
  var i;
  ((i = t[Zn]) !== null && i !== void 0 ? i : t[Zn] = {})[e] = n;
}
function wn(e) {
  for (var t = 0; t < e.length; t++) Fl.add(e[t]);
  for (var n of us) n(e);
}
var Ai = /* @__PURE__ */ new Map();
function cu(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if (!t.has(s)) {
        t.add(s);
        var r = ru(s);
        for (const c of [e, document]) {
          var l = Ai.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ai.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, ds, { passive: r }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(aa(Fl)), us.add(n), () => {
    for (var i of t) for (const r of [e, document]) {
      var a = Ai.get(r), s = a.get(i);
      --s == 0 ? (r.removeEventListener(i, ds), a.delete(i), a.size === 0 && Ai.delete(r)) : a.set(i, s);
    }
    us.delete(n);
  };
}
var Ea = null, $a = !1;
function ds(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Di] === n)) {
    i || delete e[Di];
    var a = n.ownerDocument, s = e.type, r = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = r[0] || e.target;
    Ea = e, $a || ($a = !0, setTimeout(() => {
      $a = !1, Ea = null;
    }));
    var o = 0, c = Ea === e && e[Zn];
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
      var f = ce, _ = le;
      Lt(null), nn(null);
      try {
        for (var b, x = []; l !== null && l !== n; ) {
          try {
            var v, w = (v = l[Zn]) === null || v === void 0 ? void 0 : v[s];
            w != null && (!l.disabled || e.target === l) && w.call(l, e);
          } catch (S) {
            b ? x.push(S) : b = S;
          }
          if (e.cancelBubble) {
            i || (e[Di] = n);
            break;
          }
          o++, l = o < r.length ? r[o] : null;
        }
        if (b) {
          for (let S of x) queueMicrotask(() => {
            throw S;
          });
          throw b;
        }
      } finally {
        l = null, e[Zn] = n, delete e.currentTarget, Lt(f), nn(_);
      }
    }
  }
}
var Wn, Ca = ((Wn = globalThis) === null || Wn === void 0 || (Wn = Wn.window) === null || Wn === void 0 ? void 0 : Wn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function uu(e) {
  var t;
  return (t = Ca == null ? void 0 : Ca.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function du(e) {
  var t = wl("template");
  return Ic(t, uu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function ti(e, t) {
  var n = le;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
  var n = (t & 1) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (re)
      return ti(he, null), he;
    i === void 0 && (i = du(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ hn(i)));
    var s = Nc(i, !0);
    return n ? ti(/* @__PURE__ */ hn(s), kl(s)) : ti(s, s), s;
  };
}
function ba() {
  if (re)
    return ti(he, null), he;
  var e = Hn(), t = Mc(""), n = Dn();
  return jt(e, t), jt(e, n), ti(t, n), e;
}
function G(e, t) {
  if (re) {
    var n = le;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = he), oa();
    return;
  }
  e !== null && Jn(e, t);
}
var vu = ra | li, Xl = !1, Xt = /* @__PURE__ */ new WeakMap(), vs = /* @__PURE__ */ new WeakMap(), vn = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap(), Li = /* @__PURE__ */ new WeakMap(), Ve = /* @__PURE__ */ new WeakSet(), pu = class {
  constructor(e, t, n, i) {
    var a, s;
    Es(this, Ve), pe(this, "parent", void 0), pe(this, "is_pending", !1), pe(this, "transform_error", void 0), oe(this, Xt, void 0), oe(this, vs, re ? he : null), oe(this, vn, void 0), oe(this, Ti, void 0), oe(this, it, void 0), oe(this, qt, null), oe(this, Kt, null), oe(this, Dt, null), oe(this, ei, null), pe(this, "local_pending_count", 0), oe(this, Pi, !1), oe(this, Li, []), pe(this, "effect_pending", null), pe(this, "effect_pending_subscriber", null), fe(Xt, this, e), fe(vn, this, t), fe(Ti, this, (r) => {
      var l = le;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = le.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), fe(it, this, fa(() => {
      if (re) {
        const r = Ts(g(vs, this));
        oa();
        const l = ge && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          R(Ve, this, hu).call(this, o);
        } else l ? R(Ve, this, gu).call(this) : R(Ve, this, fu).call(this);
      } else R(Ve, this, Yl).call(this);
      if (ge && t.pending) return () => {
        qn.delete(this);
      };
    }, vu)), re && fe(Xt, this, he);
  }
  defer_effect(e) {
    g(Li, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(qt, this));
  }
  reveal() {
    if (this.is_pending = !1, ge && qn.delete(this), g(Kt, this) && oi(g(Kt, this), () => {
      fe(Kt, this, null);
    }), g(ei, this)) {
      var e = De ? bn(g(it, this).r) : null;
      try {
        Jn(g(Xt, this), g(ei, this)), fe(ei, this, null);
      } finally {
        De && _n(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g(Li, this))
      rt(t, tn), e.push(t);
    g(Li, this).length = 0;
  }
  update_effect_pending(e) {
    ge && (this.local_pending_count += e, !(!this.effect_pending || g(Pi, this)) && (fe(Pi, this, !0), En(() => {
      fe(Pi, this, !1), this.effect_pending && Ui(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Mn || !Xl || !g(vn, this).onerror && !g(vn, this).failed) throw e;
    ge && (H != null && H.is_fork) ? (g(qt, this) && H.skip_effect(g(qt, this)), g(Kt, this) && H.skip_effect(g(Kt, this)), g(Dt, this) && H.skip_effect(g(Dt, this)), H.oncommit(() => {
      R(Ve, this, Kn).call(this) || R(Ve, this, yr).call(this, e);
    })) : R(Ve, this, yr).call(this, e);
  }
};
function fu() {
  var e = re;
  try {
    fe(qt, this, St(() => g(Ti, this).call(this, g(Xt, this))));
  } catch (t) {
    e && Pt(!0), this.error(t);
  }
}
function hu(e) {
  const t = g(vn, this).failed, { reset: n, invoke_onerror: i } = R(Ve, this, Ql).call(this, e);
  En(i), t && fe(Dt, this, St(() => {
    t(g(Xt, this), () => e, () => n);
  }));
}
function Ql(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!R(Ve, this, Kn).call(this)) {
      if (t) {
        Oo();
        return;
      }
      t = !0, n && Wo(), g(Dt, this) !== null && oi(g(Dt, this), () => {
        fe(Dt, this, null);
      }), R(Ve, this, Vs).call(this, () => {
        R(Ve, this, Yl).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!R(Ve, this, Kn).call(this))
        try {
          var s, r;
          n = !0, (s = (r = g(vn, this)).onerror) === null || s === void 0 || s.call(r, e, i), n = !1;
        } catch (l) {
          Qt(l, g(it, this) && g(it, this).parent);
        }
    }
  };
}
function Kn() {
  return (g(it, this).f & (Ur | Za)) !== 0;
}
function gu() {
  const e = g(vn, this).pending;
  !ge || !e || (this.is_pending = !0, fe(Kt, this, St(() => e(g(Xt, this)))), En(() => {
    if (!R(Ve, this, Kn).call(this)) {
      var t = De ? bn(g(it, this).r) : null, n = fe(ei, this, Hn()), i = Dn();
      jt(n, i);
      try {
        fe(qt, this, R(Ve, this, Vs).call(this, () => St(() => g(Ti, this).call(this, i))));
        var a = yn.ensure();
        !ge || this.is_ready(a) ? this.reveal() : qn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          Qt(r, g(it, this).parent);
        }
      } finally {
        De && _n(t);
      }
    }
  }));
}
function Yl() {
  try {
    this.local_pending_count = 0, fe(qt, this, St(() => {
      g(Ti, this).call(this, g(Xt, this));
    }));
    const n = ge ? g(vn, this).pending : void 0;
    var e = yn.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = fe(ei, this, Hn());
      qs(g(qt, this), t), fe(Kt, this, St(() => n(g(Xt, this)))), qn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Vs(e) {
  var t = le, n = ce, i = We;
  nn(g(it, this)), Lt(g(it, this)), ai(g(it, this).ctx);
  var a = De ? bn(g(it, this).r) : null;
  try {
    return yn.ensure(), e();
  } finally {
    nn(t), Lt(n), ai(i), De && _n(a);
  }
}
function yr(e) {
  if (!Xl) return;
  ge && this.is_pending && (this.is_pending = !1, qn.delete(this)), g(qt, this) && (vt(g(qt, this)), fe(qt, this, null)), g(Kt, this) && (vt(g(Kt, this)), fe(Kt, this, null)), g(Dt, this) && (vt(g(Dt, this)), fe(Dt, this, null)), re && (_t(g(vs, this)), Q(), _t(Hi()));
  let t = g(vn, this).failed;
  const n = (i) => {
    if (R(Ve, this, Kn).call(this)) return;
    const { reset: a, invoke_onerror: s } = R(Ve, this, Ql).call(this, i);
    s(), t && !R(Ve, this, Kn).call(this) && fe(Dt, this, R(Ve, this, Vs).call(this, () => {
      try {
        return St(() => {
          var r = le;
          r.b = this, r.f |= 128, t(g(Xt, this), () => i, () => a);
        });
      } catch (r) {
        return Qt(r, g(it, this).parent), null;
      }
    }));
  };
  En(() => {
    if (!R(Ve, this, Kn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        Qt(a, g(it, this) && g(it, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => Qt(a, g(it, this) && g(it, this).parent)) : n(i);
    }
  });
}
var wr = !0;
function me(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ni]) !== null && n !== void 0 ? n : e[Ni] = zn(e)) && (e[Ni] = i, Ac(e, `${i}`));
}
function Ke(e, t) {
  return Zl(e, t);
}
function mu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = re, s = he;
  try {
    for (var r = /* @__PURE__ */ hn(i); r && (sn(r) !== 8 || zn(r) !== "["); ) r = /* @__PURE__ */ an(r);
    if (!r) throw Mn;
    Pt(!0), _t(r);
    const l = Zl(e, {
      ...t,
      anchor: r
    });
    return ge && H !== null && H.commit_writes(), Pt(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== Mn && console.warn("Failed to hydrate: ", l), t.recover === !1 && Ho(), Ps(i), Pt(!1), Ke(e, t);
  } finally {
    Pt(a), _t(s);
  }
}
function Zl(e, t) {
  if (De && t.renderer) {
    var n = bn(t.renderer);
    try {
      return kr(e, t);
    } finally {
      _n(n);
    }
  }
  return kr(e, t);
}
function kr(e, { target: t, anchor: n, props: i = {}, events: a, context: s, intro: r = !0, transformError: l, renderer: o }) {
  var c = void 0, d = Hc(() => {
    var h = n != null ? n : jt(t, Dn());
    new pu(h, { pending: () => {
    } }, (_) => {
      gn({});
      var b = We;
      if (s && (b.c = s), a && (i.$$events = a), re && ti(_, null), wr = r, c = e(_, i) || Ms(), wr = !0, re && (le.nodes.end = he, he === null || sn(he) !== 8 || zn(he) !== "]"))
        throw la(), Mn;
      mn();
    }, l);
    var f = o ? null : cu(t);
    return () => {
      if (f == null || f(), h !== n) {
        var _ = xl(h);
        _ && Cc(_, h);
      }
    };
  });
  return ps.set(c, d), c;
}
var ps = /* @__PURE__ */ new WeakMap();
function bu(e, t) {
  const n = ps.get(e);
  return n ? (ps.delete(e), n(t)) : Promise.resolve();
}
var kn = /* @__PURE__ */ new WeakMap(), xn = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), Aa = /* @__PURE__ */ new WeakMap(), Pa = /* @__PURE__ */ new WeakMap(), La = /* @__PURE__ */ new WeakMap(), Ia = /* @__PURE__ */ new WeakMap(), _u = class {
  constructor(e, t = !0) {
    pe(this, "anchor", void 0), oe(this, kn, /* @__PURE__ */ new Map()), oe(this, xn, /* @__PURE__ */ new Map()), oe(this, on, /* @__PURE__ */ new Map()), oe(this, ui, /* @__PURE__ */ new Set()), oe(this, Aa, !0), oe(this, Pa, null), oe(this, La, (n) => {
      if (g(kn, this).has(n)) {
        var i = De ? bn(g(Pa, this)) : null;
        try {
          var a = g(kn, this).get(n), s = g(xn, this).get(a);
          if (s)
            Qi(s), g(ui, this).delete(a);
          else {
            var r = g(on, this).get(a);
            r && (Qi(r.effect), g(xn, this).set(a, r.effect), g(on, this).delete(a), Bs(kl(r.fragment)), Jn(this.anchor, r.fragment), s = r.effect, s.f &= ~Bn);
          }
          g(Ia, this).call(this, n);
          for (const [l, o] of g(xn, this)) {
            if (l === a || g(ui, this).has(l)) continue;
            const c = () => {
              if (Array.from(g(kn, this).values()).includes(l)) {
                var d = Hn();
                qs(o, d), jt(d, Dn()), g(on, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else vt(o);
              g(ui, this).delete(l), g(xn, this).delete(l);
            };
            g(Aa, this) || !s ? (g(ui, this).add(l), oi(o, c, !1)) : c();
          }
        } finally {
          De && _n(i);
        }
      }
    }), oe(this, Ia, (n) => {
      for (const a of g(kn, this).keys()) (a === n || !a.linked) && g(kn, this).delete(a);
      const i = Array.from(g(kn, this).values());
      for (const [a, s] of g(on, this)) i.includes(a) || (vt(s.effect), g(on, this).delete(a));
    }), this.anchor = e, fe(Aa, this, t), fe(Pa, this, C);
  }
  ensure(e, t) {
    var n = H, i = yl();
    if (t && !g(xn, this).has(e) && !g(on, this).has(e))
      if (i) {
        var a = Hn(), s = Dn();
        jt(a, s);
        var r = St(() => t(s));
        r.f |= Bn, n.unskip_new_effect(r), g(on, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(xn, this).set(e, St(() => t(this.anchor)));
    if (g(kn, this).set(n, e), i) {
      for (const [l, o] of g(xn, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(on, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g(La, this)), n.ondiscard(g(Ia, this));
    } else
      re && (this.anchor = he), g(La, this).call(this, n);
  }
};
function Xe(e, t, n = !1) {
  var i;
  re && (i = he, oa());
  var a = new _u(e), s = n ? ra : 0;
  function r(l, o) {
    if (re) {
      var c = Ts(i);
      if (l !== parseInt(c.substring(1))) {
        var d = Hi();
        _t(d), a.anchor = d, Pt(!1), a.ensure(l, o), Pt(!0);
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
var xr = [...` 	
\r\f \v\uFEFF`];
function yu(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var a of Object.keys(n)) if (n[a]) i = i ? i + " " + a : a;
    else if (i.length)
      for (var s = a.length, r = 0; (r = i.indexOf(a, r)) >= 0; ) {
        var l = r + s;
        (r === 0 || xr.includes(i[r - 1])) && (l === i.length || xr.includes(i[l])) ? i = (r === 0 ? "" : i.substring(0, r)) + i.substring(l + 1) : r = l;
      }
  }
  return i === "" ? null : i;
}
function eo(e, t) {
  return t;
}
function wu(e, t, n) {
  for (var i = [], a = t.length, s, r = 0; r < a; r++) {
    let h = t[r];
    oi(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var f = e.outrogroups;
          fs(e, aa(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else i.push(h);
    }, !1);
  }
  if (i.length === a) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = xl(o);
      Ps(c), jt(c, o), e.items.clear();
    }
    fs(e, t, !l);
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
function to(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function fs(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? to(e) : void 0, a = 0; a < t.length; a++) {
    var s = t[a];
    if (i != null && i.has(s)) {
      s.f |= Bn;
      const r = Hn();
      qs(s, r), s !== e.effect.last && (Rt(e, s.prev, s.next), Rt(e, e.effect.last, s), Rt(e, s, null));
    } else vt(t[a], n);
  }
}
function ku(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var Sr = /* @__PURE__ */ new WeakMap(), Tr = {};
function Mr() {
  var e = Sr.get(C != null ? C : Tr);
  if (e) return e;
  var t = Dn();
  if (C) {
    var n = Hn();
    jt(n, t);
  }
  return Sr.set(C != null ? C : Tr, t), t;
}
function Zt(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = C;
  if (o) {
    var d = e;
    r = re ? _t(/* @__PURE__ */ hn(d)) : jt(d, Dn());
  }
  re && oa();
  var h = null, f = /* @__PURE__ */ $s(() => {
    var $ = n();
    return Mi($) ? $ : $ == null ? [] : aa($);
  }), _ = /* @__PURE__ */ new Map(), b = !0;
  function x($) {
    if ((S.effect.f & 16384) === 0) {
      var M = De ? bn(c) : null;
      try {
        S.pending.delete($);
        var T = p(f);
        S.fallback = h, xu(S, T, r, t, i), h !== null && (T.length === 0 ? (h.f & 33554432) === 0 ? Qi(h) : (h.f ^= Bn, fi(h, null, r)) : oi(h, () => {
          h = null;
        }));
      } finally {
        De && _n(M);
      }
      w();
    }
  }
  function v($) {
    S.pending.delete($), (S.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var $, M = S.effect.last; M !== null; ) {
      var T = M.prev;
      if ((M.f & 32) !== 0 && M !== h) {
        var A;
        if ((M.f & 33554432) === 0) break;
        (A = $) !== null && A !== void 0 || ($ = to(S)), !$.has(M) && !ku(S, M) && vt(M);
      }
      M = T;
    }
  }
  var S = {
    effect: fa(() => {
      var $ = p(f), M = $.length;
      let T = !1;
      re && Ts(r) === "[!" != (M === 0) && (r = Hi(), _t(r), Pt(!1), T = !0);
      for (var A = /* @__PURE__ */ new Set(), N = H, O = yl(), ee = 0; ee < M; ee += 1) {
        re && sn(he) === 8 && zn(he) === "]" && (r = he, T = !0, Pt(!1));
        var be = $[ee], _e = i(be, ee);
        if (0)
          var Se;
        var ne = b ? null : l.get(_e);
        ne ? (ne.v && Ui(ne.v, be), ne.i && Ui(ne.i, ee), O && N.unskip_effect(ne.e)) : (ne = Su(l, b ? r : Mr(), be, _e, ee, a, t, n), b || (ne.e.f |= Bn, O && N.unskip_new_effect(ne.e)), l.set(_e, ne)), A.add(_e);
      }
      if (M === 0 && s && !h && (b ? h = St(() => s(r)) : (h = St(() => s(Mr())), h.f |= Bn, O && N.unskip_new_effect(h))), O && h !== null && (M === 0 ? N.unskip_effect(h) : N.skip_effect(h)), M > A.size && Ro("", "", ""), re && M > 0 && _t(Hi()), !b)
        if (_.set(N, A), O) {
          for (const [de, Ne] of l) A.has(de) || N.skip_effect(Ne.e);
          N.oncommit(x), N.ondiscard(v);
        } else x(N);
      T && Pt(!0), p(f);
    }),
    flags: t,
    items: l,
    pending: _,
    outrogroups: null,
    fallback: h
  };
  b = !1, re && (r = he);
}
function di(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function xu(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = di(e.effect.first), c, d = null, h, f = [], _ = [], b, x, v, w;
  if (s) {
    for (w = 0; w < r; w += 1)
      if (b = t[w], x = a(b, w), v = l.get(x).e, (v.f & 33554432) === 0) {
        var S, $;
        (S = v.nodes) === null || S === void 0 || (S = S.a) === null || S === void 0 || S.measure(), (($ = h) !== null && $ !== void 0 ? $ : h = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (w = 0; w < r; w += 1) {
    if (b = t[w], x = a(b, w), v = l.get(x).e, e.outrogroups !== null) for (const ye of e.outrogroups)
      ye.pending.delete(v), ye.done.delete(v);
    if ((v.f & 8192) !== 0 && (Qi(v), s)) {
      var M, T;
      (M = v.nodes) === null || M === void 0 || (M = M.a) === null || M === void 0 || M.unfix(), ((T = h) !== null && T !== void 0 ? T : h = /* @__PURE__ */ new Set()).delete(v);
    }
    if ((v.f & 33554432) !== 0)
      if (v.f ^= Bn, v === o) fi(v, null, n);
      else {
        var A = d ? d.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Rt(e, d, v), Rt(e, v, A), fi(v, A, n), d = v, f = [], _ = [], o = di(d.next);
        continue;
      }
    if (v !== o) {
      if (c !== void 0 && c.has(v)) {
        if (f.length < _.length) {
          var N = _[0], O;
          d = N.prev;
          var ee = f[0], be = f[f.length - 1];
          for (O = 0; O < f.length; O += 1) fi(f[O], N, n);
          for (O = 0; O < _.length; O += 1) c.delete(_[O]);
          Rt(e, ee.prev, be.next), Rt(e, d, ee), Rt(e, be, N), o = N, d = be, w -= 1, f = [], _ = [];
        } else
          c.delete(v), fi(v, o, n), Rt(e, v.prev, v.next), Rt(e, v, d === null ? e.effect.first : d.next), Rt(e, d, v), d = v;
        continue;
      }
      for (f = [], _ = []; o !== null && o !== v; ) {
        var _e;
        ((_e = c) !== null && _e !== void 0 ? _e : c = /* @__PURE__ */ new Set()).add(o), _.push(o), o = di(o.next);
      }
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && f.push(v), d = v, o = di(v.next);
  }
  if (e.outrogroups !== null) {
    for (const ye of e.outrogroups) if (ye.pending.size === 0) {
      var Se;
      fs(e, aa(ye.done)), (Se = e.outrogroups) === null || Se === void 0 || Se.delete(ye);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var ne = [];
    if (c !== void 0)
      for (v of c) (v.f & 8192) === 0 && ne.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && ne.push(o), o = di(o.next);
    var de = ne.length;
    if (de > 0) {
      var Ne = (i & 4) !== 0 && r === 0 ? n : null;
      if (s) {
        var Be, st;
        for (w = 0; w < de; w += 1) {
          var yt, Ge = (yt = ne[w].nodes) === null || yt === void 0 ? void 0 : yt.a;
          Ge == null || Ge.measure(), Ge == null || Ge.capture_size();
        }
        for (w = 0; w < de; w += 1) (Be = ne[w].nodes) === null || Be === void 0 || (Be = Be.a) === null || Be === void 0 || Be.set_position();
        for (w = 0; w < de; w += 1) (st = ne[w].nodes) === null || st === void 0 || (st = st.a) === null || st === void 0 || st.set_transform();
      }
      wu(e, ne, Ne);
    }
  }
  s && En(() => {
    if (h !== void 0)
      for (v of h) {
        var ye;
        (ye = v.nodes) === null || ye === void 0 || (ye = ye.a) === null || ye === void 0 || ye.apply();
      }
  });
}
function Su(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ As(n, !1, !1) : ki(n) : null, c = (r & 2) !== 0 ? ki(a) : null;
  return {
    v: o,
    i: c,
    e: St(() => (s(t, o != null ? o : n, c != null ? c : a, l), () => {
      e.delete(i);
    }))
  };
}
function fi(e, t, n) {
  if (e.nodes)
    for (var i = e.nodes.start, a = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; i !== null; ) {
      var r = /* @__PURE__ */ an(i);
      if (Jn(s, i), i === a) return;
      i = r;
    }
}
function Rt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Ct(e, t, n, i, a, s) {
  var r = e[ts];
  if (re || r !== n || r === void 0 || De && C !== null) {
    var l = yu(n, i, s);
    (!re || l !== va(e, "class")) && (l == null ? Rs(e, "class") : t ? e.className = l : Ls(e, "class", l)), e[ts] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && Oc(e, o, c);
  }
  return s;
}
function no(e, t) {
  if (C) {
    Os(C, e, "selected", t);
    return;
  }
  t ? os(e, "selected") || Ls(e, "selected", "") : Rs(e, "selected");
}
function Tu(e, t) {
  var n = e.__defaultValue, i = e.multiple, a = i ? n != null ? n : [] : null;
  if (!(i && !Mi(a))) {
    var s = e.selectedIndex, r = t && i ? new Set(e.selectedOptions) : null;
    for (var l of e.options) {
      var o = ni(l);
      no(l, i ? a.includes(o) : ml(o, n));
    }
    if (t)
      if (r !== null) for (l of e.options) {
        var c = r.has(l);
        l.selected !== c && (l.selected = c);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function io(e, t, n = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!Mi(t)) return Bo();
    for (var i of e.options) i.selected = t.includes(ni(i));
    return;
  }
  for (i of e.options) {
    var a = ni(i);
    if (ml(a, t)) {
      i.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function Mu(e) {
  var t = new MutationObserver((n) => {
    n.every($u) || ("__defaultValue" in e && Tu(e, !1), "__value" in e && io(e, e.__value));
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
function Eu(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet(), a = !0;
  Ll(e, "change", (s) => {
    var r = s ? "[selected]" : ":checked", l;
    if (e.multiple) l = [].map.call(e.querySelectorAll(r), ni);
    else {
      var o, c = (o = e.querySelector(r)) !== null && o !== void 0 ? o : e.querySelector("option:not([disabled])");
      l = c && ni(c);
    }
    n(l), e.__value = l, H !== null && i.add(H);
  }), Ml(() => {
    var s = t();
    if (!(e === document.activeElement && i.has(ke))) {
      if (io(e, s, a), a && s === void 0) {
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
function $u(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((n) => n.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var Cu = /* @__PURE__ */ Symbol("is custom element"), Au = /* @__PURE__ */ Symbol("is html"), Pu = Po ? "link" : "LINK";
function na(e) {
  if (re) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, os(e, "value")) {
          var i = e.value;
          Qe(e, "value", null), e.value = i;
        }
        if (os(e, "checked")) {
          var a = e.checked;
          Qe(e, "checked", null), e.checked = a;
        }
      }
    };
    e[hi] = n, En(n), Pl();
  }
}
function Na(e, t) {
  var n = Ws(e);
  n.value === (n.value = t != null ? t : void 0) || C == null && typeof t == "string" && e.value === t || Pc(e, t);
}
function Lu(e, t) {
  var n = Ws(e);
  n.checked !== (n.checked = t != null ? t : void 0) && Lc(e, t);
}
function Qe(e, t, n, i) {
  var a = Ws(e);
  if (re && (a[t] = va(e, t), t === "src" || t === "srcset" || t === "href" && Ns(e) === Pu)) {
    i || Bu(e, t, n != null ? n : "");
    return;
  }
  var s = a[t];
  s !== (a[t] = n) && (n == null ? Rs(e, t) : typeof n != "string" && Nu(e).has(t) ? e[t] = n : re && (typeof n == "number" || typeof n == "boolean") && s === String(n) || Ls(e, t, n));
}
function Ws(e) {
  var t;
  return (t = e[es]) !== null && t !== void 0 ? t : e[es] = {
    [Cu]: Ns(e).includes("-"),
    [Au]: C == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Er = /* @__PURE__ */ new Map(), Iu = /* @__PURE__ */ new Set();
function Nu(e) {
  if (C) return Iu;
  var t = va(e, "is"), n = t || Ns(e), i = Er.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && Er.set(n, i);
  for (var a, s = e, r = Element.prototype; r !== s; ) {
    a = ko(s);
    for (var l in a) a[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    s = ws(s);
  }
  return i;
}
function Bu(e, t, n) {
  var i;
}
function hs(e, t) {
  return e === t || C != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function $r(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Ou(e, t) {
  if (C != null) return !0;
  var n = $r(e.srcset), i = $r(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (hs(n[r][0], a) || hs(a, n[r][0])));
}
function ao(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Ll(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = Ba(e) ? Oa(s) : s, n(s), H !== null && i.add(H), await nu(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (re && e.defaultValue !== e.value || Ci(t) == null && e.value) && (n(Ba(e) ? Oa(e.value) : e.value), H !== null && i.add(H)), Ks(() => {
    var a = t();
    e === document.activeElement && i.has(ke) || Ba(e) && a === Oa(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a != null ? a : "");
  });
}
function Ba(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Oa(e) {
  return e === "" ? null : +e;
}
var so, Xn = /* @__PURE__ */ new WeakMap(), ia = /* @__PURE__ */ new WeakMap(), Ra = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakSet(), ro = class {
  constructor(e) {
    Es(this, Cr), oe(this, Xn, /* @__PURE__ */ new WeakMap()), oe(this, ia, void 0), oe(this, Ra, void 0), fe(Ra, this, e);
  }
  observe(e, t) {
    var n = g(Xn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(Xn, this).set(e, n), R(Cr, this, Ru).call(this).observe(e, g(Ra, this)), () => {
      var i = g(Xn, this).get(e);
      i.delete(t), i.size === 0 && (g(Xn, this).delete(e), g(ia, this).unobserve(e));
    };
  }
};
so = ro;
function Ru() {
  var e;
  return (e = g(ia, this)) !== null && e !== void 0 ? e : fe(ia, this, new ResizeObserver((t) => {
    for (var n of t) {
      so.entries.set(n.target, n);
      for (var i of g(Xn, this).get(n.target) || []) i(n);
    }
  }));
}
pe(ro, "entries", /* @__PURE__ */ new WeakMap());
function Ka(e, t) {
  return e === t || (e == null ? void 0 : e[On]) === t;
}
function ii(e = Ms(), t, n, i) {
  var a = We.r, s = le;
  return Ml(() => {
    var r, l;
    return Ks(() => {
      r = l, l = (i == null ? void 0 : i()) || [], Ci(() => {
        Ka(n(...l), e) || (t(e, ...l), r && Ka(n(...r), e) && t(null, ...r));
      });
    }), () => {
      let o = s;
      for (; o !== a && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && Ka(n(...l), e) && t(null, ...l);
      }, d = o.teardown;
      o.teardown = () => {
        c(), d == null || d();
      };
    };
  }), e;
}
function lo(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), Nn;
  const i = Ci(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Fn = [];
function Ku(e, t = Nn) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function a(l) {
    if (Zr(e, l) && (e = l, n)) {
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
  function r(l, o = Nn) {
    const c = [l, o];
    return i.add(c), i.size === 1 && (n = t(a, s) || Nn), l(e), () => {
      i.delete(c), i.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: a,
    update: s,
    subscribe: r
  };
}
function Gu(e) {
  let t;
  return lo(e, (n) => t = n)(), t;
}
var Ii = !1, gs = /* @__PURE__ */ Symbol("unmounted");
function qu(e, t, n) {
  var i;
  const a = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ As(void 0),
    unsubscribe: Nn
  };
  if (a.store !== e && !(gs in n))
    if (a.unsubscribe(), a.store = e != null ? e : null, e == null)
      a.source.v = void 0, a.unsubscribe = Nn;
    else {
      var s = !0;
      a.unsubscribe = lo(e, (r) => {
        s ? a.source.v = r : B(a.source, r);
      }), s = !1;
    }
  return e && gs in n ? Gu(e) : p(a.source);
}
function Du() {
  const e = {};
  function t() {
    pa(() => {
      for (var n in e) e[n].unsubscribe();
      sa(e, gs, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Hu(e) {
  var t = Ii;
  try {
    return Ii = !1, [e(), Ii];
  } finally {
    Ii = t;
  }
}
function ju(e, t, n, i) {
  var a = !ca || (n & 2) !== 0, s = (n & 8) !== 0, r = (n & 16) !== 0, l = i, o = !0, c = void 0, d = () => {
    if (r && a) {
      var A;
      return (A = c) !== null && A !== void 0 || (c = /* @__PURE__ */ bi(i)), p(c);
    }
    return o && (o = !1, l = r ? Ci(i) : i), l;
  };
  let h;
  if (s) {
    var f, _, b = On in e || Qr in e;
    h = (f = (_ = Tn(e, t)) === null || _ === void 0 ? void 0 : _.set) !== null && f !== void 0 ? f : b && t in e ? (A) => e[t] = A : void 0;
  }
  var x, v = !1;
  s ? [x, v] = Hu(() => e[t]) : x = e[t], x === void 0 && i !== void 0 && (x = d(), h && (a && jo(t), h(x)));
  var w;
  if (a ? w = () => {
    var A = e[t];
    return A === void 0 ? d() : (o = !0, A);
  } : w = () => {
    var A = e[t];
    return A !== void 0 && (l = void 0), A === void 0 ? l : A;
  }, a && (n & 4) === 0) return w;
  if (h) {
    var S = e.$$legacy;
    return (function(A, N) {
      return arguments.length > 0 ? ((!a || !N || S || v) && h(N ? w() : A), A) : w();
    });
  }
  var $ = !1, M = ((n & 1) !== 0 ? bi : $s)(() => ($ = !1, w()));
  s && p(M);
  var T = le;
  return (function(A, N) {
    if (arguments.length > 0) {
      const O = N ? p(M) : a && s ? At(A) : A;
      return B(M, O), $ = !0, l !== void 0 && (l = O), A;
    }
    return zt && $ || (T.f & 16384) !== 0 ? M.v : p(M);
  });
}
function Ju(e) {
  return new zu(e);
}
var An = /* @__PURE__ */ new WeakMap(), Wt = /* @__PURE__ */ new WeakMap(), zu = class {
  constructor(e) {
    var t, n;
    oe(this, An, void 0), oe(this, Wt, void 0);
    var i = /* @__PURE__ */ new Map(), a = (l, o) => {
      var c = /* @__PURE__ */ As(o, !1, !1);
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
        return o === Qr ? !0 : (p((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var d;
        return B((d = i.get(o)) !== null && d !== void 0 ? d : a(o, c), c), Reflect.set(l, o, c);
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
    fe(Wt, this, e.hydrate ? mu(e.component, r) : Ke(e.component, r)), !ge && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Cs(), fe(An, this, s.$$events);
    for (const l of Object.keys(g(Wt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || sa(this, l, {
        get() {
          return g(Wt, this)[l];
        },
        set(o) {
          g(Wt, this)[l] = o;
        },
        enumerable: !0
      });
    g(Wt, this).$set = (l) => {
      Object.assign(s, l);
    }, g(Wt, this).$destroy = () => {
      bu(g(Wt, this));
    };
  }
  $set(e) {
    g(Wt, this).$set(e);
  }
  $on(e, t) {
    g(An, this)[e] = g(An, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return g(An, this)[e].push(n), () => {
      g(An, this)[e] = g(An, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    g(Wt, this).$destroy();
  }
}, Vu;
typeof HTMLElement == "function" && (Vu = class extends HTMLElement {
  constructor(e, t, n) {
    super(), pe(this, "$$ctor", void 0), pe(this, "$$s", void 0), pe(this, "$$c", void 0), pe(this, "$$cn", !1), pe(this, "$$d", {}), pe(this, "$$r", !1), pe(this, "$$p_d", {}), pe(this, "$$l", {}), pe(this, "$$l_u", /* @__PURE__ */ new Map()), pe(this, "$$me", void 0), pe(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          const s = wl("slot");
          i !== "default" && (s.name = i), G(a, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = Wu(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const a = this.$$g_p(i.name);
        a in this.$$d || (this.$$d[a] = Ga(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = Ju({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Dc(() => {
        Ks(() => {
          this.$$r = !0;
          for (const a of tr(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[a]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[a] = this.$$c[a];
            const s = Ga(a, this.$$d[a], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ga(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return tr(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ga(e, t, n, i) {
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
function Wu(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Tc();
if (typeof window != "undefined") {
  var Ar, qa, Pr, Da;
  ((qa = (Ar = (Da = (Pr = globalThis).__svelte) !== null && Da !== void 0 ? Da : Pr.__svelte = {}).v) !== null && qa !== void 0 ? qa : Ar.v = /* @__PURE__ */ new Set()).add("5");
}
var Lr = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, Fu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, Ir = [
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
    run: () => Fu("#toggle-search")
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
    run: () => Lr("#btn-migrate-sqlite")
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
    run: () => Lr("#tts-open-btn")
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
function Uu(e) {
  const t = e.trim().toLowerCase();
  return t ? Ir.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : Ir;
}
var Xu = /* @__PURE__ */ z('<span class="cp-hint svelte-43etrz"> </span>'), Qu = /* @__PURE__ */ z('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Yu = /* @__PURE__ */ z('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Zu = /* @__PURE__ */ z('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function ed(e, t) {
  gn(t, !0);
  let n = /* @__PURE__ */ ie(!1), i = /* @__PURE__ */ ie(""), a = /* @__PURE__ */ ie(0), s = /* @__PURE__ */ ie(void 0);
  const r = /* @__PURE__ */ Ut(() => Uu(p(i)));
  function l() {
    B(n, !0), B(i, ""), B(a, 0), queueMicrotask(() => {
      var b;
      return (b = p(s)) === null || b === void 0 ? void 0 : b.focus();
    });
  }
  function o() {
    B(n, !1);
  }
  function c(b) {
    const x = p(r)[b];
    if (x) {
      o();
      try {
        x.run();
      } catch (v) {
        console.warn("[CommandPalette] command failed:", v);
      }
    }
  }
  function d(b) {
    if ((b.ctrlKey || b.metaKey) && (b.key === "k" || b.key === "K")) {
      b.preventDefault(), p(n) ? o() : l();
      return;
    }
    p(n) && (b.key === "Escape" ? (b.preventDefault(), o()) : b.key === "ArrowDown" ? (b.preventDefault(), B(a, (p(a) + 1) % Math.max(p(r).length, 1))) : b.key === "ArrowUp" ? (b.preventDefault(), B(a, (p(a) - 1 + Math.max(p(r).length, 1)) % Math.max(p(r).length, 1))) : b.key === "Enter" && (b.preventDefault(), c(p(a))));
  }
  Je(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var h = ba(), f = lt(h), _ = (b) => {
    var x = Zu(), v = y(x), w = u(v, 2), S = y(w);
    na(S), ii(S, (M) => B(s, M), () => p(s));
    var $ = u(S, 2);
    Zt($, 23, () => p(r), (M) => M.id, (M, T, A) => {
      var N = Qu(), O = y(N);
      let ee;
      var be = y(O), _e = Te(be, !0), Se = u(be, 2), ne = (de) => {
        var Ne = Xu(), Be = Te(Ne, !0);
        $e(() => me(Be, p(T).keywords)), G(de, Ne);
      };
      Xe(Se, (de) => {
        p(T).keywords && de(ne);
      }), m(O), m(N), $e(() => {
        ee = Ct(O, 1, "cp-item svelte-43etrz", null, ee, { active: p(A) === p(a) }), Qe(O, "aria-selected", p(A) === p(a)), me(_e, p(T).title);
      }), Ul("mouseenter", O, () => B(a, p(A), !0)), D("click", O, () => c(p(A))), G(M, N);
    }, (M) => {
      var T = Yu();
      G(M, T);
    }), m($), Q(2), m(w), m(x), D("click", v, o), D("input", S, () => B(a, 0)), ao(S, () => p(i), (M) => B(i, M)), G(b, x);
  };
  Xe(f, (b) => {
    p(n) && b(_);
  }), G(e, h), mn();
}
wn(["click", "input"]);
var Fs = Ku([]), td = 0;
function Nr(e, t, n) {
  return new Promise((i) => {
    Fs.update((a) => [...a, {
      id: ++td,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function nd(e) {
  Fs.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var id = /* @__PURE__ */ z('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), ad = /* @__PURE__ */ z('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), sd = /* @__PURE__ */ z('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function rd(e, t) {
  gn(t, !0);
  const n = () => qu(Fs, "$confirmQueue", i), [i, a] = Du();
  let s = /* @__PURE__ */ ie(""), r = /* @__PURE__ */ ie(void 0), l = /* @__PURE__ */ ie(void 0), o = /* @__PURE__ */ ie(void 0), c = null;
  const d = /* @__PURE__ */ Ut(() => {
    var T;
    return (T = n()[0]) !== null && T !== void 0 ? T : null;
  }), h = /* @__PURE__ */ Ut(() => {
    var T;
    return ((T = p(d)) === null || T === void 0 ? void 0 : T.type) === "prompt";
  });
  function f(T) {
    nd(T), B(s, "");
  }
  function _() {
    p(d) && f(p(h) ? p(s) : !0);
  }
  function b() {
    p(d) && f(p(h) ? null : !1);
  }
  Je(() => {
    const T = p(d), A = p(l);
    if (A) {
      if (!T) {
        if (c = null, A.open) {
          const O = window.__jarvisCloseModalDialog;
          typeof O == "function" ? O(A) : A.close();
        }
        return;
      }
      if (!A.open) {
        const O = window.__jarvisOpenModalDialog;
        typeof O == "function" ? O(A) : typeof A.showModal == "function" ? A.showModal() : A.setAttribute("open", "");
      }
      if (c !== T.id)
        if (c = T.id, T.type === "prompt") {
          var N;
          B(s, (N = T.defaultValue) !== null && N !== void 0 ? N : "", !0), queueMicrotask(() => {
            var O, ee;
            (O = p(r)) === null || O === void 0 || O.focus(), (ee = p(r)) === null || ee === void 0 || ee.select();
          });
        } else queueMicrotask(() => {
          var O;
          return (O = p(o)) === null || O === void 0 ? void 0 : O.focus();
        });
    }
  }), Je(() => {
    const T = p(l);
    if (!(!T || !p(d)))
      return T.__jarvisCloseHandler = b, () => {
        T.__jarvisCloseHandler === b && (T.__jarvisCloseHandler = null);
      };
  });
  function x(T) {
    T.preventDefault(), b();
  }
  function v(T) {
    T.target === p(l) && b();
  }
  function w(T) {
    T.key === "Enter" ? (T.preventDefault(), _()) : T.key === "Escape" && (T.preventDefault(), b());
  }
  var S = sd(), $ = y(S), M = (T) => {
    var A = ad(), N = y(A), O = Te(N, !0), ee = u(N, 2), be = (de) => {
      var Ne = id();
      na(Ne), ii(Ne, (Be) => B(r, Be), () => p(r)), ao(Ne, () => p(s), (Be) => B(s, Be)), G(de, Ne);
    };
    Xe(ee, (de) => {
      p(h) && de(be);
    });
    var _e = u(ee, 2), Se = y(_e), ne = u(Se, 2);
    ii(ne, (de) => B(o, de), () => p(o)), m(_e), m(A), $e(() => me(O, p(d).message)), D("click", Se, b), D("click", ne, _), G(T, A);
  };
  Xe($, (T) => {
    p(d) && T(M);
  }), m(S), ii(S, (T) => B(l, T), () => p(l)), $e(() => {
    var T;
    return Qe(S, "aria-label", ((T = p(d)) === null || T === void 0 ? void 0 : T.message) || "Xác nhận");
  }), Ul("cancel", S, x), D("click", S, v), D("keydown", S, w), G(e, S), mn(), a();
}
wn(["click", "keydown"]);
var ld = /* @__PURE__ */ z("<!> <!> <!>", 1);
function od(e) {
  var t = ld(), n = lt(t);
  var i = u(n, 2);
  ed(i, {});
  var a = u(i, 2);
  rd(a, {}), G(e, t);
}
var Us = "jarvis_agent_traces", Xs = [
  Us,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var cd = 2592e6, ud = /* @__PURE__ */ new Set([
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
]), dd = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Qn(e) {
  let t = String(e == null ? "" : e);
  for (const n of dd)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Qs() {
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
function vd(e) {
  return ud.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function ms(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Qn(e);
  if (Array.isArray(e)) return e.map((n) => ms(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, a] of Object.entries(e))
      vd(i) || (n[i] = ms(a, t + 1));
    return n;
  }
  return e;
}
function pd(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Qn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Qn(String(e.tool))), e.result != null && (t.result = Qn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = ms(e.args)), e.model != null && (t.model = Qn(String(e.model))), e.sessionId != null && (t.sessionId = Qn(String(e.sessionId))), t;
}
function fd(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function oo(e, t = Date.now()) {
  const n = t - cd, i = e.filter(fd).map(pd).filter(Boolean).filter((a) => !Number.isFinite(a.ts) || a.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function hd() {
  const e = Qs();
  if (!e) return [];
  for (const t of Xs) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const a = oo(i);
    try {
      e.setItem(Us, JSON.stringify(a));
    } catch (s) {
    }
    return a;
  } catch (n) {
    return [];
  }
  return [];
}
function gd(e) {
  const t = Qs(), n = oo(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(Us, i);
    for (const a of Xs) try {
      t.setItem(a, i);
    } catch (s) {
    }
  } catch (i) {
  }
  return n;
}
function md() {
  const e = Qs();
  if (e) for (const t of Xs) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var bs = 280, _s = 560, co = 360, Br = "jarvis_side_panel_width", Or = "jarvis_side_panel_open", ys = /* @__PURE__ */ new Set();
function bd(e, t, n, i) {
  try {
    const a = Number(localStorage.getItem(e));
    if (Number.isFinite(a) && a >= n && a <= i) return a;
  } catch (a) {
  }
  return t;
}
function _d(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function yd() {
  const e = At({
    rightPanelOpen: _d(Or, !1),
    rightPanelWidth: bd(Br, co, bs, _s),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: hd()
  }), t = () => {
    const i = { ...e };
    ys.forEach((a) => {
      try {
        a(i);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(Br, String(e.rightPanelWidth)), localStorage.setItem(Or, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(_s, Math.max(bs, Math.round(i))), n(), t();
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
        gd(e.agentTrace);
      } catch (a) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        md();
      } catch (i) {
      }
      t();
    }
  };
}
var Ce = yd();
function uo(e) {
  return ys.add(e), () => ys.delete(e);
}
function wd() {
  return { ...Ce.state };
}
var kd = {
  min: bs,
  max: _s,
  default: co
}, xd = /* @__PURE__ */ z("<span>Dừng</span> 🛑", 1), Sd = /* @__PURE__ */ z('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Td = /* @__PURE__ */ z('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Md(e, t) {
  gn(t, !0);
  let n = /* @__PURE__ */ ie(null), i = /* @__PURE__ */ Ut(() => Ce.state.composerSending);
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
      } catch ($) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }
  function r(v) {
    const w = p(n);
    if (w && v.key === "Enter") {
      var S, $;
      const A = w.value.trim();
      if (A.startsWith("/") && (!((S = ($ = window).executeChatSlashCommand) === null || S === void 0) && S.call($, A))) {
        var M, T;
        v.preventDefault(), w.value = "", w.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (N) {
        }
        (M = (T = window).updateTokenCount) === null || M === void 0 || M.call(T);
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
    var v, w;
    if (p(n)) {
      try {
        p(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (S) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }), Je(() => {
    const v = (w) => {
      const S = w.detail;
      typeof S != "string" || !p(n) || (p(n).value = S, p(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), Je(() => {
    const v = () => {
      var w, S;
      if (p(n)) {
        p(n).value = "", p(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch ($) {
        }
        (w = (S = window).updateTokenCount) === null || w === void 0 || w.call(S);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = Td(), d = y(c);
  ii(d, (v) => B(n, v), () => p(n));
  var h = u(d, 2);
  let f;
  var _ = y(h), b = (v) => {
    var w = xd();
    Q(), G(v, w);
  }, x = (v) => {
    var w = Sd();
    Q(2), G(v, w);
  };
  Xe(_, (v) => {
    p(i) ? v(b) : v(x, -1);
  }), m(h), m(c), $e(() => f = Ct(h, 1, "svelte-1wgvafh", null, f, { "send-danger": p(i) })), D("input", d, s), D("keydown", d, r), D("click", h, l), G(e, c), mn();
}
wn([
  "input",
  "keydown",
  "click"
]);
var Ed = /* @__PURE__ */ z('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), $d = /* @__PURE__ */ z('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Cd = /* @__PURE__ */ z('<div class="citation-source-meta"> </div>'), Ad = /* @__PURE__ */ z('<pre class="citation-source-passage"> </pre>'), Pd = /* @__PURE__ */ z('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), Ld = /* @__PURE__ */ z('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), Id = /* @__PURE__ */ z('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), Nd = /* @__PURE__ */ z('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), Bd = /* @__PURE__ */ z(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), Od = /* @__PURE__ */ z('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Rr = /* @__PURE__ */ z("<li><code> </code> </li>"), Rd = /* @__PURE__ */ z('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Kd = /* @__PURE__ */ z('<div class="agent-result"> </div>'), Gd = /* @__PURE__ */ z('<button class="link-btn">xoá</button>'), qd = /* @__PURE__ */ z('<li class="muted">Chưa có bước nào.</li>'), Dd = /* @__PURE__ */ z(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Hd = /* @__PURE__ */ z('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function jd(e, t) {
  gn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ ie(""), s = /* @__PURE__ */ ie(!1), r = /* @__PURE__ */ ie(null), l = /* @__PURE__ */ ie(At([])), o = /* @__PURE__ */ ie("(12*8+5)/2"), c = /* @__PURE__ */ ie(0), d = /* @__PURE__ */ ie(""), h = /* @__PURE__ */ ie(!1), f = /* @__PURE__ */ ie(""), _ = /* @__PURE__ */ ie(""), b = /* @__PURE__ */ ie(""), x = /* @__PURE__ */ ie(null);
  const v = /* @__PURE__ */ Ut(() => Ce.state.panelTab), w = /* @__PURE__ */ Ut(() => Ce.state.agentTrace), S = /* @__PURE__ */ Ut(() => $(p(_)));
  function $(L) {
    const j = String(L || "").trim();
    return j ? /^<!doctype\s+html/i.test(j) || /^<html[\s>]/i.test(j) ? j : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + j.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Je(() => {
    const L = () => {
      try {
        var j, J;
        B(h, !!(!((j = window.JarvisAgentChat) === null || j === void 0 || (J = j.isEnabled) === null || J === void 0) && J.call(j)));
      } catch (xe) {
        B(h, !1);
      }
    };
    return L(), window.addEventListener("jarvis:agent-mode", L), () => window.removeEventListener("jarvis:agent-mode", L);
  });
  function M(L) {
    var j, J, xe, Oe;
    const Le = L.currentTarget.checked;
    (j = window.JarvisAgentChat) === null || j === void 0 || (J = j.setEnabled) === null || J === void 0 || J.call(j, Le), B(h, !!(!((xe = window.JarvisAgentChat) === null || xe === void 0 || (Oe = xe.isEnabled) === null || Oe === void 0) && Oe.call(xe)));
  }
  Je(() => {
    try {
      B(a, localStorage.getItem(n) || "", !0);
    } catch (L) {
    }
  });
  const T = /* @__PURE__ */ Ut(() => p(a).trim() ? p(a).trim().split(/\s+/).length : 0);
  function A(L) {
    B(a, L.currentTarget.value, !0);
    try {
      localStorage.setItem(n, p(a));
    } catch (j) {
    }
  }
  function N() {
    const L = p(a).trim();
    L && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: L }));
  }
  function O() {
    B(a, "");
    try {
      localStorage.removeItem(n);
    } catch (L) {
    }
  }
  Je(() => {
    try {
      const L = localStorage.getItem(i) || "";
      L && (B(f, L, !0), B(_, L, !0));
    } catch (L) {
    }
  }), Je(() => {
    const L = (j) => {
      const J = j.detail, xe = typeof J == "string" ? J : J && typeof J == "object" && (J.html || J.code) || "";
      if (!(typeof xe != "string" || !xe.trim())) {
        B(x, null), B(f, xe, !0), B(_, xe, !0), B(b, typeof J == "object" && J && J.title ? String(J.title) : "", !0);
        try {
          localStorage.setItem(i, xe);
        } catch (Oe) {
        }
        Ce.setPanelTab("preview"), Ce.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", L), () => window.removeEventListener("jarvis:artifact-open", L);
  }), Je(() => {
    const L = (j) => {
      const J = j.detail;
      !J || typeof J != "object" || (B(x, {
        index: Number(J.index) || 1,
        kind: J.kind === "web" ? "web" : "rag",
        title: String(J.title || "Nguồn"),
        url: String(J.url || ""),
        passage: String(J.passage || ""),
        source: String(J.source || "")
      }, !0), Ce.setPanelTab("preview"), Ce.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", L), () => window.removeEventListener("jarvis:citation-open", L);
  });
  function ee() {
    B(x, null);
  }
  function be(L) {
    B(f, L.currentTarget.value, !0);
    try {
      p(f) ? localStorage.setItem(i, p(f)) : localStorage.removeItem(i);
    } catch (j) {
    }
  }
  function _e() {
    B(_, p(f).trim(), !0);
    try {
      p(_) ? localStorage.setItem(i, p(_)) : localStorage.removeItem(i);
    } catch (L) {
    }
  }
  function Se() {
    B(f, ""), B(_, ""), B(b, "");
    try {
      localStorage.removeItem(i);
    } catch (L) {
    }
  }
  function ne() {
    const L = window.JarvisAgent;
    if (!L) {
      B(l, [], !0), B(c, 0);
      return;
    }
    try {
      var j, J;
      B(l, ((j = L.listTools) === null || j === void 0 ? void 0 : j.call(L)) || [], !0), B(c, (((J = L.mcpServers) === null || J === void 0 ? void 0 : J.call(L)) || []).length, !0);
    } catch (xe) {
      B(l, [], !0), B(c, 0);
    }
  }
  Je(() => {
    p(v) === "agent" && ne();
  });
  async function de() {
    const L = window.JarvisAgent;
    if (!L) {
      B(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    B(d, "…");
    const j = await L.runTool("calculate", { expression: p(o) });
    B(d, j.ok ? `= ${j.result.value}` : `Lỗi: ${j.error}`, !0), Ce.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: p(o) },
      result: p(d),
      ok: !!j.ok
    });
  }
  function Ne() {
    Ce.clearAgentTrace();
  }
  function Be(L) {
    L.preventDefault(), B(s, !0), L.currentTarget.setPointerCapture(L.pointerId);
  }
  function st(L) {
    if (!p(s) || !p(r)) return;
    const j = p(r).parentElement;
    j && Ce.setRightPanelWidth(j.getBoundingClientRect().right - L.clientX);
  }
  function yt(L) {
    var j, J;
    B(s, !1), (j = (J = L.currentTarget).releasePointerCapture) === null || j === void 0 || j.call(J, L.pointerId);
  }
  var Ge = Hd();
  Ct(Ge, 1, "side-panel", null, {}, { open });
  var ye = y(Ge);
  let ot;
  var wt = u(ye, 2), I = y(wt), P = y(I);
  let ae;
  var K = u(P, 2);
  let V;
  var F = u(K, 2);
  let Pe;
  m(I);
  var qe = u(I, 2);
  m(wt);
  var Fe = u(wt, 2), pt = (L) => {
    var j = Ed(), J = lt(j);
    hr(J);
    var xe = u(J, 2), Oe = y(xe), Le = Te(Oe), U = u(Oe, 2), we = y(U), Me = u(we, 2);
    m(U), m(xe), $e(() => {
      var Ae;
      Na(J, p(a)), me(Le, `${(Ae = p(T)) !== null && Ae !== void 0 ? Ae : ""} từ`);
    }), D("input", J, A), D("click", we, N), D("click", Me, O), G(L, j);
  }, It = (L) => {
    var j = ba(), J = lt(j), xe = (Le) => {
      var U = Id(), we = y(U), Me = y(we), Ae = Te(Me), et = u(Me, 2), ze = y(et), ft = (q) => {
        var X = $d();
        $e(() => Qe(X, "href", p(x).url)), G(q, X);
      };
      Xe(ze, (q) => {
        p(x).url && q(ft);
      });
      var ht = u(ze, 2);
      m(et), m(we);
      var tt = u(we, 2), Re = y(tt), ct = Te(Re, !0), gt = u(Re, 2), Vt = (q) => {
        var X = Cd(), Ie = Te(X, !0);
        $e(() => me(Ie, p(x).source)), G(q, X);
      };
      Xe(gt, (q) => {
        p(x).source && q(Vt);
      });
      var Bt = u(gt, 2), k = (q) => {
        var X = Ad(), Ie = Te(X, !0);
        $e(() => me(Ie, p(x).passage)), G(q, X);
      }, E = (q) => {
        var X = Pd();
        G(q, X);
      };
      Xe(Bt, (q) => {
        p(x).passage ? q(k) : p(x).url || q(E, 1);
      });
      var te = u(Bt, 2), Y = (q) => {
        var X = Ld(), Ie = Te(X, !0);
        $e(() => {
          Qe(X, "href", p(x).url), me(Ie, p(x).url);
        }), G(q, X);
      };
      Xe(te, (q) => {
        p(x).url && q(Y);
      }), m(tt), m(U), $e(() => {
        var q;
        me(Ae, `🔗 Nguồn [${(q = p(x).index) !== null && q !== void 0 ? q : ""}]`), me(ct, p(x).title);
      }), D("click", ht, ee), G(Le, U);
    }, Oe = (Le) => {
      var U = Od(), we = y(U), Me = u(y(we), 2), Ae = y(Me), et = u(Ae, 2);
      m(Me), m(we);
      var ze = u(we, 2);
      hr(ze);
      var ft = u(ze, 2), ht = (Re) => {
        var ct = Nd(), gt = Te(ct);
        $e(() => {
          Qe(gt, "title", p(b) || "Xem trước artifact"), Qe(gt, "srcdoc", p(S));
        }), G(Re, ct);
      }, tt = (Re) => {
        var ct = Bd();
        G(Re, ct);
      };
      Xe(ft, (Re) => {
        p(_) ? Re(ht) : Re(tt, -1);
      }), m(U), $e(() => Na(ze, p(f))), D("click", Ae, _e), D("click", et, Se), D("input", ze, be), D("keydown", ze, (Re) => {
        (Re.ctrlKey || Re.metaKey) && Re.key === "Enter" && (Re.preventDefault(), _e());
      }), G(Le, U);
    };
    Xe(J, (Le) => {
      p(x) ? Le(xe) : Le(Oe, -1);
    }), G(L, j);
  }, Nt = (L) => {
    var j = Dd(), J = y(j), xe = y(J), Oe = y(xe);
    na(Oe), Q(2), m(xe), Q(2), m(J);
    var Le = u(J, 2), U = y(Le), we = Te(U), Me = u(U, 2), Ae = y(Me);
    Zt(Ae, 17, () => p(l), (se) => se.name, (se, ve) => {
      var Ee = Rr(), ut = y(Ee), Ot = Te(ut, !0), ln = u(ut);
      m(Ee), $e(() => {
        var Tt;
        me(Ot, p(ve).name), me(ln, ` — ${(Tt = p(ve).description) !== null && Tt !== void 0 ? Tt : ""}`);
      }), G(se, Ee);
    });
    var et = u(Ae, 2), ze = (se) => {
      var ve = Rd();
      G(se, ve);
    };
    Xe(et, (se) => {
      p(l).length === 0 && se(ze);
    }), m(Me), m(Le);
    var ft = u(Le, 2), ht = u(y(ft), 2), tt = y(ht);
    na(tt);
    var Re = u(tt, 2);
    m(ht);
    var ct = u(ht, 2), gt = (se) => {
      var ve = Kd(), Ee = Te(ve, !0);
      $e(() => me(Ee, p(d))), G(se, ve);
    };
    Xe(ct, (se) => {
      p(d) && se(gt);
    }), m(ft);
    var Vt = u(ft, 2), Bt = y(Vt), k = y(Bt), E = u(k), te = (se) => {
      var ve = Gd();
      D("click", ve, Ne), G(se, ve);
    };
    Xe(E, (se) => {
      p(w).length && se(te);
    }), m(Bt);
    var Y = u(Bt, 2), q = y(Y);
    Zt(q, 17, () => p(w), eo, (se, ve) => {
      var Ee = Rr();
      let ut;
      var Ot = y(Ee), ln = Te(Ot, !0), Tt = u(Ot);
      m(Ee), $e((mt) => {
        ut = Ct(Ee, 1, "", null, ut, { err: p(ve).ok === !1 }), me(ln, p(ve).tool || p(ve).step), me(Tt, ` → ${mt != null ? mt : ""}`);
      }, [() => String(p(ve).result).slice(0, 120)]), G(se, Ee);
    });
    var X = u(q, 2), Ie = (se) => {
      var ve = qd();
      G(se, ve);
    };
    Xe(X, (se) => {
      p(w).length === 0 && se(Ie);
    }), m(Y), m(Vt), m(j), $e(() => {
      var se, ve, Ee;
      Lu(Oe, p(h)), me(we, `Tool đã đăng ký (${(se = p(l).length) !== null && se !== void 0 ? se : ""}) · MCP server: ${(ve = p(c)) !== null && ve !== void 0 ? ve : ""}`), Na(tt, p(o)), me(k, `Trace (${(Ee = p(w).length) !== null && Ee !== void 0 ? Ee : ""}) `);
    }), D("change", Oe, M), D("input", tt, (se) => B(o, se.currentTarget.value, !0)), D("keydown", tt, (se) => se.key === "Enter" && de()), D("click", Re, de), G(L, j);
  };
  Xe(Fe, (L) => {
    p(v) === "notes" ? L(pt) : p(v) === "preview" ? L(It, 1) : L(Nt, -1);
  }), m(Ge), ii(Ge, (L) => B(r, L), () => p(r)), $e(() => {
    var L;
    ot = Ct(ye, 1, "panel-resize-handle", null, ot, { dragging: p(s) }), Qe(ye, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(L = kd.min) !== null && L !== void 0 ? L : ""}px)`), ae = Ct(P, 1, "panel-tab", null, ae, { active: p(v) === "notes" }), Qe(P, "aria-selected", p(v) === "notes"), V = Ct(K, 1, "panel-tab", null, V, { active: p(v) === "agent" }), Qe(K, "aria-selected", p(v) === "agent"), Pe = Ct(F, 1, "panel-tab", null, Pe, { active: p(v) === "preview" }), Qe(F, "aria-selected", p(v) === "preview");
  }), D("pointerdown", ye, Be), D("pointermove", ye, st), D("pointerup", ye, yt), D("click", P, () => Ce.setPanelTab("notes")), D("click", K, () => Ce.setPanelTab("agent")), D("click", F, () => Ce.setPanelTab("preview")), D("click", qe, () => Ce.setRightPanelOpen(!1)), G(e, Ge), mn();
}
wn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var Jd = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function zd() {
  return At({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var nt = zd();
function Vd(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return Uo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Kr(e, t) {
  e === "sessions" ? nt.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? nt.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? nt.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? nt.activeId = t != null ? t : null : e === "sessionFilter" && (nt.sessionFilter = t == null ? "" : String(t));
}
function Wd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of Jd) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => nt[t],
        set: (n) => Kr(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: nt,
      snapshot: Vd,
      get: (t) => nt[t],
      set: (t, n) => Kr(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Fd = /* @__PURE__ */ z("<option>(Không có phiên khớp)</option>"), Ud = /* @__PURE__ */ z("<option> </option>"), Xd = /* @__PURE__ */ z('<button type="button"> </button>'), Qd = /* @__PURE__ */ z('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-new-row"><button id="btn-new-session" class="btn btn-circle-action new-session-round" type="button" title="Thêm phiên mới" aria-label="Thêm phiên mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button></div> <div class="sidebar-section sidebar-section-grow"><select id="session-select" class="modern-select" style="display: none"><!></select> <div id="session-list" class="session-list" role="list"></div> <div style="display: none"><select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div id="session-context-menu" class="session-context-menu" role="menu"><button id="btn-rename-session" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button> <button id="btn-move-up" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button> <button id="btn-bulk-edit" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button> <button id="btn-open-knowledge-sidebar" class="btn btn-circle-action btn-circle-knowledge" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio" aria-label="Kho tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg></button></div></div></aside>');
function Yd(e, t) {
  gn(t, !0);
  let n = /* @__PURE__ */ ie(null), i = /* @__PURE__ */ ie(!1), a = /* @__PURE__ */ ie(At([])), s = /* @__PURE__ */ ie("Đang tải…");
  function r(I) {
    const P = [], ae = window;
    let K = null;
    try {
      var V;
      K = ((V = ae.getModelMeta) === null || V === void 0 || (V = V.call(ae, I)) === null || V === void 0 ? void 0 : V.model) || null;
    } catch (Fe) {
      K = null;
    }
    const F = String(I || "").toLowerCase();
    ((Array.isArray(K == null ? void 0 : K.inputModalities) ? K.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(F)) && P.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Pe = !!K && (Array.isArray(K.thinkingLevels) || !!K.reasoning || !!K.reasoningBudgets || Array.isArray(K.levels) && K.noReasoning !== !0 || !!K.nvThinking), qe = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(F);
    return (Pe || qe) && P.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(F) && P.push({
      text: "Fast",
      cls: "b-fast"
    }), P.slice(0, 3);
  }
  function l() {
    const I = p(n);
    if (!I) return;
    const P = I.options[I.selectedIndex];
    B(s, P ? P.textContent.trim() : "Chọn model", !0);
  }
  function o() {
    const I = p(n);
    if (!I) return;
    const P = [], ae = (K, V) => ({
      value: K.value,
      label: K.textContent.trim(),
      provider: V,
      badges: r(K.value)
    });
    Array.from(I.children).forEach((K) => {
      if (K.tagName === "OPTGROUP") {
        const V = K, F = Array.from(V.querySelectorAll("option")).map((Pe) => ae(Pe, Pe.dataset.provider || ""));
        P.push({
          label: V.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || V.label,
          count: F.length,
          items: F
        });
      } else if (K.tagName === "OPTION") {
        const V = K;
        let F = P.find((Pe) => Pe.label === "Khác");
        F || (F = {
          label: "Khác",
          count: 0,
          items: []
        }, P.push(F)), F.items.push(ae(V, V.dataset.provider || "")), F.count = F.items.length;
      }
    }), B(a, P, !0), l();
  }
  function c(I, P) {
    return I ? String(I.name || "").toLowerCase().includes(P) ? !0 : (I.his || []).some((ae) => String(ae.model || "").toLowerCase().includes(P) ? !0 : String(ae.text || "").toLowerCase().includes(P)) : !1;
  }
  const d = /* @__PURE__ */ Ut(() => {
    const I = (nt.sessionFilter || "").trim().toLowerCase(), P = nt.sessions || [];
    let ae = P;
    if (I) {
      const K = P.filter((F) => c(F, I)), V = P.find((F) => F.id === nt.activeId);
      ae = V && !K.includes(V) ? [V, ...K] : K;
    }
    return ae.map((K) => {
      var V, F;
      const Pe = K.pinned ? "📌 " : K.color ? "● " : "";
      return {
        id: String((V = K.id) !== null && V !== void 0 ? V : ""),
        label: `${Pe}${(F = K.name) !== null && F !== void 0 ? F : ""}`
      };
    });
  }), h = /* @__PURE__ */ Ut(() => {
    const I = nt.sessions.find((K) => K.id === nt.activeId), P = window.apiKeys, ae = (I == null ? void 0 : I.engine) === "interactions" && (I != null && I.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(P) ? P.indexOf(I.assignedApiKey) : -1) + 1}` : "";
    return `${nt.chatHistory.length} tin nhắn${ae}`;
  });
  Je(() => {
    const I = nt.activeId, P = document.getElementById("session-select");
    P && I && P.value !== I && (P.value = I);
  }), Je(() => (window.__jarvisRefreshModelPicker = l, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function f() {
    B(i, !1);
  }
  Je(() => {
    let I = null, P = 0, ae = !1;
    const K = () => {
      if (ae) return;
      const V = document.getElementById("model-select");
      if (!V) {
        P++ < 50 && setTimeout(K, 100);
        return;
      }
      B(n, V, !0), o(), I = new MutationObserver(() => o()), I.observe(V, {
        childList: !0,
        subtree: !0
      }), V.addEventListener("change", l);
    };
    return K(), () => {
      ae = !0, I && I.disconnect();
      const V = document.getElementById("model-select");
      V && V.removeEventListener("change", l);
    };
  }), Je(() => {
    if (!p(i)) return;
    const I = (P) => {
      const ae = document.getElementById("model-picker");
      ae && !ae.contains(P.target) && f();
    };
    return document.addEventListener("click", I, !0), () => document.removeEventListener("click", I, !0);
  }), Je(() => {
    const I = document.getElementById("session-list"), P = document.getElementById("session-context-menu");
    if (!I || !P) return;
    const ae = 450;
    let K = null, V = null, F = !1, Pe = 0, qe = !1;
    const Fe = () => {
      K && clearTimeout(K), K = null, V = null;
    }, pt = () => {
      P.classList.remove("open"), qe = !1;
    }, It = (U) => {
      const we = U.getBoundingClientRect(), Me = P.offsetWidth || 180, Ae = P.offsetHeight || 200;
      let et = we.left;
      et + Me > window.innerWidth - 8 && (et = Math.max(8, window.innerWidth - Me - 8));
      let ze = we.bottom + 4;
      ze + Ae > window.innerHeight - 8 && (ze = Math.max(8, window.innerHeight - Ae - 8)), P.style.left = et + "px", P.style.top = ze + "px", P.classList.add("open"), qe = !0;
      try {
        navigator.vibrate && navigator.vibrate(10);
      } catch (ft) {
      }
    };
    P.dataset.wired || (P.dataset.wired = "1", P.addEventListener("click", () => {
      setTimeout(pt, 0);
    }));
    const Nt = (U) => {
      var we, Me;
      qe && !P.contains(U.target) && pt();
      const Ae = (we = (Me = U.target).closest) === null || we === void 0 ? void 0 : we.call(Me, ".session-list-item");
      Ae && (U.pointerType === "mouse" && U.button !== 0 || (V = {
        x: U.clientX,
        y: U.clientY
      }, K = setTimeout(() => {
        F = !0, Pe = Date.now(), It(Ae), Fe();
      }, ae)));
    }, L = (U) => {
      !K || !V || Math.hypot(U.clientX - V.x, U.clientY - V.y) > 12 && Fe();
    }, j = () => Fe(), J = () => Fe(), xe = (U) => {
      var we, Me;
      if (qe && P.contains(U.target)) {
        U.preventDefault();
        return;
      }
      const Ae = (we = (Me = U.target).closest) === null || we === void 0 ? void 0 : we.call(Me, ".session-list-item");
      if (!Ae) {
        qe && !P.contains(U.target) && pt();
        return;
      }
      U.preventDefault(), !(Date.now() - Pe < 1e3) && It(Ae);
    }, Oe = (U) => {
      if (F) {
        F = !1, U.preventDefault(), U.stopPropagation();
        return;
      }
      qe && !P.contains(U.target) && pt();
    }, Le = (U) => {
      U.key === "Escape" && qe && pt();
    };
    return document.addEventListener("pointerdown", Nt), document.addEventListener("pointermove", L), document.addEventListener("pointerup", j), document.addEventListener("pointercancel", J), document.addEventListener("contextmenu", xe), document.addEventListener("click", Oe, !0), document.addEventListener("keydown", Le), () => {
      document.removeEventListener("pointerdown", Nt), document.removeEventListener("pointermove", L), document.removeEventListener("pointerup", j), document.removeEventListener("pointercancel", J), document.removeEventListener("contextmenu", xe), document.removeEventListener("click", Oe, !0), document.removeEventListener("keydown", Le), K && clearTimeout(K);
    };
  });
  var _ = Qd(), b = u(y(_), 2), x = u(y(b), 4), v = y(x), w = y(v), S = (I) => {
    var P = Fd();
    P.value = P.__value = "", G(I, P);
  }, $ = (I) => {
    var P = ba(), ae = lt(P);
    Zt(ae, 17, () => p(d), (K) => K.id, (K, V) => {
      var F = Ud(), Pe = Te(F, !0), qe = {};
      $e(() => {
        if (no(F, p(V).id === nt.activeId), me(Pe, p(V).label), qe !== (qe = p(V).id)) {
          var Fe;
          F.value = (Fe = F.__value = qe) !== null && Fe !== void 0 ? Fe : "";
        }
      }), G(K, F);
    }), G(I, P);
  };
  Xe(w, (I) => {
    p(d).length === 0 ? I(S) : I($, -1);
  }), m(v);
  var M = u(v, 2);
  Zt(M, 21, () => p(d), (I) => I.id, (I, P) => {
    var ae = Xd();
    let K;
    var V = Te(ae, !0);
    $e(() => {
      K = Ct(ae, 1, "session-list-item", null, K, { active: p(P).id === nt.activeId }), me(V, p(P).label);
    }), D("click", ae, () => {
      var F, Pe;
      return (F = (Pe = window).switchSess) === null || F === void 0 ? void 0 : F.call(Pe, p(P).id);
    }), G(I, ae);
  }), m(M);
  var T = u(M, 2), A = u(y(T), 2), N = y(A);
  N.value = N.__value = "stream";
  var O = u(N);
  O.value = O.__value = "interactions", m(A);
  var ee = u(A, 2), be = y(ee);
  be.value = be.__value = "minimal";
  var _e = u(be);
  _e.value = _e.__value = "low";
  var Se = u(_e);
  Se.value = Se.__value = "medium";
  var ne = u(Se);
  ne.value = ne.__value = "high", m(ee);
  var de = u(ee, 2), Ne = y(de);
  Ne.value = Ne.__value = "auto", m(de), Q(2), m(T), Q(2), m(x), m(b);
  var Be = u(b, 2), st = y(Be), yt = Te(st, !0), Ge = u(st, 2), ye = y(Ge), ot = u(ye, 2), wt = u(ot, 4);
  m(Ge), m(Be), m(_), $e(() => me(yt, p(h))), D("click", ye, () => {
    var I, P;
    return (I = (P = window).openCloudSyncModal) === null || I === void 0 ? void 0 : I.call(P);
  }), D("click", ot, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), D("click", wt, () => {
    var I, P;
    return (I = (P = window).openKnowledgeModal) === null || I === void 0 ? void 0 : I.call(P);
  }), G(e, _), mn();
}
wn(["click"]);
var Zd = /* @__PURE__ */ z("<span> </span>"), ev = /* @__PURE__ */ z('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), tv = /* @__PURE__ */ z('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), nv = /* @__PURE__ */ z('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button></div> <div class="header-center"><div class="model-picker header-model-picker" id="header-model-picker"><button type="button" id="header-model-trigger" class="model-picker-trigger header-model-trigger" aria-haspopup="listbox" aria-controls="header-model-popover"><span class="model-picker-label"> </span> <span id="header-thinking-badge" class="header-thinking-badge" aria-label="Mức suy luận hiện tại"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="header-model-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="header-model-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div> <div class="header-thinking-row"><label for="header-thinking-level" class="field-label">Mức suy luận:</label> <select id="header-thinking-level" class="modern-select"><option>Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div></div></div></div> <div class="header-right"><button id="btn-new-chat" class="icon-btn" type="button" title="Phiên chat mới" aria-label="Phiên chat mới"><svg class="icon" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button>  <button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="hmp-switches" role="group" aria-label="Tính năng chat"><label class="hmp-switch-row" title="Dùng ngữ cảnh toàn cục cho mọi phiên"><input type="checkbox" id="toggle-global-context" checked=""/> <span class="hmp-switch-text">Ngữ cảnh toàn cục</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Tìm kiếm web trước khi trả lời"><input type="checkbox" id="toggle-search"/> <span class="hmp-switch-text">Tìm kiếm web</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <div id="search-engine-box" class="hmp-sub" style="display: none"><span class="hmp-sub-label">Công cụ tìm kiếm:</span> <select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="hmp-switch-row" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <span class="hmp-switch-text">Tự bóc tách link trong chat</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <span class="hmp-switch-text">Kiểm chứng thông tin</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Gửi kèm các tin nhắn gần nhất làm ngữ cảnh"><input type="checkbox" id="toggle-memory" checked=""/> <span class="hmp-switch-text">Bộ nhớ ngữ cảnh</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <div id="context-count-row" class="hmp-sub"><span class="hmp-sub-label">Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="hmp-switch-row" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <span class="hmp-switch-text">Nén trí nhớ dài hạn</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <span class="hmp-switch-text">Trí nhớ vector RAG</span> <span class="switch-track"><span class="switch-knob"></span></span></label></div> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container" style="display: none"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-open-image-gen" class="tool-chip chip-secondary tool-chip-image" title="Tạo ảnh bằng SenseNova U1.6 Lite">🎨 Tạo ảnh</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-image" class="tool-chip" role="menuitem">🎨 Tạo ảnh</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function iv(e, t) {
  gn(t, !0);
  let n = /* @__PURE__ */ ie("…");
  Je(() => {
    const k = document.querySelector('meta[name="jarvis-app-version"]');
    k && B(n, k.getAttribute("content") || "…", !0);
  });
  let i = /* @__PURE__ */ ie(null), a = /* @__PURE__ */ ie(!1), s = /* @__PURE__ */ ie(At([])), r = /* @__PURE__ */ ie("Đang tải…"), l = /* @__PURE__ */ ie("minimal");
  const o = {
    minimal: "Min",
    low: "Low",
    medium: "Med",
    high: "High",
    xhigh: "XHigh"
  };
  function c(k) {
    return o[k] || k;
  }
  function d(k) {
    const E = [], te = window;
    let Y = null;
    try {
      var q;
      Y = ((q = te.getModelMeta) === null || q === void 0 || (q = q.call(te, k)) === null || q === void 0 ? void 0 : q.model) || null;
    } catch (ve) {
      Y = null;
    }
    const X = String(k || "").toLowerCase();
    ((Array.isArray(Y == null ? void 0 : Y.inputModalities) ? Y.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(X)) && E.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ie = !!Y && (Array.isArray(Y.thinkingLevels) || !!Y.reasoning || !!Y.reasoningBudgets || Array.isArray(Y.levels) && Y.noReasoning !== !0 || !!Y.nvThinking), se = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(X);
    return (Ie || se) && E.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(X) && E.push({
      text: "Fast",
      cls: "b-fast"
    }), E.slice(0, 3);
  }
  function h() {
    const k = p(i);
    if (!k) return;
    const E = k.options[k.selectedIndex];
    B(r, E ? E.textContent.trim() : "Chọn model", !0), w();
  }
  function f() {
    const k = p(i);
    if (!k) return;
    const E = [], te = (Y, q) => ({
      value: Y.value,
      label: Y.textContent.trim(),
      provider: q,
      badges: d(Y.value)
    });
    Array.from(k.children).forEach((Y) => {
      if (Y.tagName === "OPTGROUP") {
        const q = Y, X = Array.from(q.querySelectorAll("option")).map((Ie) => te(Ie, Ie.dataset.provider || ""));
        E.push({
          label: q.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || q.label,
          count: X.length,
          items: X
        });
      } else if (Y.tagName === "OPTION") {
        const q = Y;
        let X = E.find((Ie) => Ie.label === "Khác");
        X || (X = {
          label: "Khác",
          count: 0,
          items: []
        }, E.push(X)), X.items.push(te(q, q.dataset.provider || "")), X.count = X.items.length;
      }
    }), B(s, E, !0), h();
  }
  function _(k, E) {
    const te = p(i);
    if (!te) return;
    const Y = Array.from(te.options), q = Y.find((Ie) => Ie.value === k && (!E || Ie.dataset.provider === E)) || Y.find((Ie) => Ie.value === k);
    if (!q) return;
    te.selectedIndex = Y.indexOf(q), te.dispatchEvent(new Event("change", { bubbles: !0 })), h(), x();
    const X = window;
    typeof X.renderKeyPoolMenu == "function" && X.renderKeyPoolMenu();
  }
  function b() {
    B(a, !0), f(), w();
  }
  function x() {
    B(a, !1);
  }
  function v() {
    p(a) ? x() : b();
  }
  function w() {
    const k = document.getElementById("thinking-level");
    k && B(l, k.value || p(l), !0);
  }
  function S(k) {
    const E = k.target.value;
    B(l, E, !0);
    const te = document.getElementById("thinking-level");
    te && te.value !== E && (te.value = E, te.dispatchEvent(new Event("change", { bubbles: !0 })));
  }
  Je(() => {
    let k = null, E = 0, te = !1;
    const Y = () => {
      if (te) return;
      const q = document.getElementById("model-select");
      if (!q) {
        E++ < 50 && setTimeout(Y, 100);
        return;
      }
      B(i, q, !0), f(), k = new MutationObserver(() => f()), k.observe(q, {
        childList: !0,
        subtree: !0
      }), q.addEventListener("change", h);
      const X = document.getElementById("thinking-level");
      X && (w(), X.addEventListener("change", w));
    };
    return Y(), window.__jarvisRefreshHeaderModelPicker = h, window.__jarvisRefreshHeaderThinking = () => {
      w();
    }, () => {
      te = !0, k && k.disconnect();
      const q = document.getElementById("model-select");
      q && q.removeEventListener("change", h);
      const X = document.getElementById("thinking-level");
      X && X.removeEventListener("change", w), delete window.__jarvisRefreshHeaderModelPicker, delete window.__jarvisRefreshHeaderThinking;
    };
  }), Je(() => {
    if (!p(a)) return;
    const k = (E) => {
      const te = document.getElementById("header-model-picker");
      te && !te.contains(E.target) && x();
    };
    return document.addEventListener("click", k, !0), () => document.removeEventListener("click", k, !0);
  });
  var $ = nv(), M = lt($), T = u(y(M), 2), A = y(T), N = y(A), O = y(N), ee = Te(O, !0), be = u(O, 2), _e = Te(be, !0);
  Q(2), m(N);
  var Se = u(N, 2);
  let ne;
  var de = y(Se), Ne = y(de), Be = Te(Ne), st = u(Ne, 2), yt = Te(st);
  m(de);
  var Ge = u(de, 2);
  Zt(Ge, 21, () => p(s), (k) => k.label, (k, E) => {
    var te = tv(), Y = lt(te), q = y(Y), X = u(q), Ie = Te(X);
    m(Y);
    var se = u(Y, 2);
    Zt(se, 17, () => p(E).items, (ve) => ve.provider + "::" + ve.value, (ve, Ee) => {
      var ut = ev(), Ot = y(ut), ln = Te(Ot, !0), Tt = u(Ot, 2);
      Zt(Tt, 21, () => p(Ee).badges, (mt) => mt.text, (mt, er) => {
        var _a = Zd(), yo = Te(_a, !0);
        $e(() => {
          var ya;
          Ct(_a, 1, `mbadge ${(ya = p(er).cls) !== null && ya !== void 0 ? ya : ""}`), me(yo, p(er).text);
        }), G(mt, _a);
      }), m(Tt), m(ut), $e(() => {
        var mt;
        Qe(ut, "aria-selected", p(Ee).value === ((mt = p(i)) === null || mt === void 0 ? void 0 : mt.value)), me(ln, p(Ee).label);
      }), D("click", ut, () => _(p(Ee).value, p(Ee).provider)), G(ve, ut);
    }), $e(() => {
      var ve, Ee;
      me(q, `${(ve = p(E).label) !== null && ve !== void 0 ? ve : ""} `), me(Ie, `(${(Ee = p(E).items.length) !== null && Ee !== void 0 ? Ee : ""})`);
    }), G(k, te);
  }), m(Ge);
  var ye = u(Ge, 2), ot = u(y(ye), 2), wt = y(ot);
  wt.value = wt.__value = "minimal";
  var I = u(wt);
  I.value = I.__value = "low";
  var P = u(I);
  P.value = P.__value = "medium";
  var ae = u(P);
  ae.value = ae.__value = "high", m(ot), Mu(ot), m(ye), m(Se), m(A), m(T);
  var K = u(T, 2), V = y(K), F = u(V, 2), Pe = u(F, 2), qe = u(Pe, 2), Fe = u(qe, 2), pt = y(Fe), It = u(pt, 2), Nt = u(y(It), 4), L = u(Nt, 2), j = u(L, 2), J = u(j, 6), xe = u(y(J), 4), Oe = u(y(xe), 2), Le = y(Oe);
  Le.value = Le.__value = "tavily";
  var U = u(Le);
  U.value = U.__value = "serper", m(Oe), m(xe), Q(12), m(J), Q(2), m(It), m(Fe), m(K), m(M);
  var we = u(M, 10), Me = u(y(we), 2), Ae = u(y(Me), 10), et = u(Ae, 2), ze = u(et, 2), ft = u(ze, 2);
  m(Me);
  var ht = u(Me, 2), tt = y(ht), Re = u(tt, 2), ct = u(Re, 2), gt = u(ct, 2), Vt = u(gt, 2), Bt = u(Vt, 2);
  m(ht), Q(6), m(we), $e((k, E, te) => {
    Qe(N, "aria-expanded", p(a)), me(ee, p(r)), me(_e, k), ne = Ct(Se, 1, "model-picker-popover header-model-popover", null, ne, { open: p(a) }), me(Be, `Google: ${E != null ? E : ""} key`), me(yt, `${te != null ? te : ""} model`);
  }, [
    () => c(p(l)),
    () => (() => {
      try {
        let E = 0;
        for (let te = 1; te <= 10; te++) {
          var k;
          (((k = window.localStorage) === null || k === void 0 ? void 0 : k.getItem(`jarvis_api_${te}`)) || "").trim() && E++;
        }
        return E;
      } catch (E) {
        return 0;
      }
    })(),
    () => p(s).reduce((k, E) => k + E.items.length, 0)
  ]), D("click", N, v), D("keydown", Se, (k) => {
    k.key === "Escape" && (k.preventDefault(), x());
  }), D("change", ot, S), Eu(ot, () => p(l), (k) => B(l, k)), D("click", V, () => {
    var k, E;
    return (k = (E = window).newSess) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", F, () => {
    var k, E;
    return (k = (E = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", Pe, () => {
    var k, E;
    return (k = (E = window).startLiveVoiceCall) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", qe, () => {
    var k, E;
    return (k = (E = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", pt, () => {
    var k, E;
    return (k = (E = window).toggleHeaderMore) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", Nt, () => {
    var k, E;
    return (k = (E = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", L, () => {
    var k, E;
    return (k = (E = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", j, () => {
    var k, E;
    return (k = (E = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", Ae, () => {
    var k, E;
    return (k = (E = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", et, () => {
    var k, E;
    return (k = (E = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", ze, () => {
    var k, E;
    return (k = (E = window).openImageGen) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", ft, () => {
    var k, E;
    return (k = (E = window).toggleComposerMore) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", tt, () => {
    var k, E;
    return (k = (E = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", Re, () => {
    var k, E;
    return (k = (E = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", ct, () => {
    var k, E;
    return (k = (E = window).openImageGen) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", gt, () => {
    var k, E;
    return (k = (E = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", Vt, () => {
    var k, E;
    return (k = (E = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(E);
  }), D("click", Bt, () => {
    var k, E;
    return (k = (E = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(E);
  }), G(e, $), mn();
}
wn([
  "click",
  "keydown",
  "change"
]);
var av = /* @__PURE__ */ z('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), sv = /* @__PURE__ */ z('<div class="settings-nav-root" style="display: contents"></div>');
function vo(e, t) {
  gn(t, !0);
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
  var a = sv();
  Zt(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = av(), o = y(l), c = Te(o, !0), d = u(o, 2), h = y(d), f = Te(h, !0), _ = u(h, 2), b = Te(_, !0);
    m(d), Q(2), m(l), $e(() => {
      Qe(l, "data-category", p(r).id), Qe(l, "aria-label", p(r).ariaLabel), me(c, p(r).icon), me(f, p(r).name), me(b, p(r).subtitle);
    }), D("click", l, () => i(p(r).id)), G(s, l);
  }), m(a), G(e, a), mn();
}
wn(["click"]);
var rv = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function lv(e) {
  function t() {
    var _;
    const b = window;
    (_ = b.openMcpServersModal) === null || _ === void 0 || _.call(b);
  }
  var n = rv(), i = u(lt(n), 2), a = y(i), s = u(y(a), 2), r = y(s), l = u(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = u(o);
  c.value = c.__value = "serper", m(l), m(r), Q(8), m(s), m(a);
  var d = u(a, 2), h = u(y(d), 2), f = y(h);
  Q(4), m(h), m(d), m(i), D("click", f, t), G(e, n);
}
wn(["click"]);
var ov = /* @__PURE__ */ z('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function cv(e) {
  var t = ov();
  Q(2), G(e, t);
}
var uv = /* @__PURE__ */ z('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function dv(e) {
  var t = uv();
  Q(2), G(e, t);
}
var vv = /* @__PURE__ */ z('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function pv(e) {
  var t = vv();
  Q(2), G(e, t);
}
var fv = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function hv(e) {
  var t = fv(), n = u(lt(t), 2), i = u(y(n), 4), a = u(y(i), 2), s = u(y(a), 2), r = u(y(s), 4), l = u(y(r)), o = y(l);
  o.value = o.__value = "light";
  var c = u(o);
  c.value = c.__value = "minimal";
  var d = u(c);
  d.value = d.__value = "none", m(l), m(r);
  var h = u(r, 2), f = u(y(h)), _ = y(f);
  _.value = _.__value = "gentle";
  var b = u(_);
  b.value = b.__value = "bright";
  var x = u(b);
  x.value = x.__value = "silent", m(f), m(h);
  var v = u(h, 2), w = u(y(v)), S = y(w);
  S.value = S.__value = "off";
  var $ = u(S);
  $.value = $.__value = "light";
  var M = u($);
  M.value = M.__value = "strong", m(w), m(v), Q(2), m(s);
  var T = u(s, 2), A = u(y(T), 2), N = u(y(A)), O = y(N);
  O.value = O.__value = "full";
  var ee = u(O);
  ee.value = ee.__value = "subtle";
  var be = u(ee);
  be.value = be.__value = "off", m(N), m(A), Q(2), m(T), m(a), m(i), m(n), G(e, t);
}
var gv = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function mv(e) {
  var t = gv(), n = u(lt(t), 2), i = y(n), a = u(y(i), 4), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = u(r);
  l.value = l.__value = "compact", m(s), Q(2), m(a), Q(2), m(i), Q(8), m(n), G(e, t);
}
var bv = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">Lưu cấu hình</button> <button id="btn-check-keys" class="btn">Kiểm tra keys</button> <button id="btn-check-duplicates" class="btn">Kiểm tra trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span> <span class="key-autosave-status" data-autosave-status="google" role="status" aria-live="polite"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
                đồng bộ qua Gist/backup. Google và Experiential Labs là built-in, không được xoá.</div></div> <span id="dp-toggle-icon" class="dp-toggle-icon u-75e42141">▼</span></div> <div id="dp-collapsible-content" class="dp-collapsible-content u-9d4c7be6"><div id="dp-status-msg" class="dp-status" role="status" aria-live="polite"></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">Thêm / Sửa Provider</span></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-id">ID provider <span class="dp-hint">(ví dụ: openrouter)</span></label> <input type="text" id="dp-provider-id" class="modern-input" placeholder="openrouter"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-label">Nhãn hiển thị</label> <input type="text" id="dp-provider-label" class="modern-input" placeholder="OpenRouter"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-baseurl">Base URL</label> <input type="text" id="dp-provider-baseurl" class="modern-input" placeholder="https://openrouter.ai/api/v1"/></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label" for="dp-provider-keycount">Số API Key (1-20)</label> <input type="number" id="dp-provider-keycount" class="modern-input" value="5" min="1" max="20"/></div> <div class="dp-form-half"><label class="dp-label" for="dp-provider-keyprefix">Key prefix</label> <input type="text" id="dp-provider-keyprefix" class="modern-input" placeholder="jarvis_provider_openrouter_api"/></div></div> <div class="dp-form-group"><span class="dp-label" id="dp-provider-keys-label">Danh sách Key</span> <div id="dp-provider-keys" class="dp-key-inputs" role="group" aria-labelledby="dp-provider-keys-label"></div> <div id="dp-provider-msg" class="dp-msg"></div></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-provider" class="btn dp-btn-primary">Lưu provider</button> <button id="dp-clear-provider" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">Thêm / Sửa Model</span></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-id">ID model</label> <input type="text" id="dp-model-id" class="modern-input" placeholder="nvidia/nemotron-3.5-lightning"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-label">Nhãn model</label> <input type="text" id="dp-model-label" class="modern-input" placeholder="Nemotron Lightning"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-provider">Provider</label> <select id="dp-model-provider" class="modern-select"></select></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label" for="dp-model-maxin">Max input (context)</label> <input type="number" id="dp-model-maxin" class="modern-input" placeholder="ví dụ: 128000"/></div> <div class="dp-form-half"><label class="dp-label" for="dp-model-maxout">Max output</label> <input type="number" id="dp-model-maxout" class="modern-input" placeholder="ví dụ: 8192"/></div></div> <div id="dp-model-msg" class="dp-msg"></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-model" class="btn dp-btn-primary">Lưu model</button> <button id="dp-clear-model" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">Danh sách provider</span></div> <div class="dp-list-scroll" id="dp-provider-list-wrapper"><div id="dp-provider-list" class="dp-list"></div></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">Danh sách model</span></div> <div class="dp-list-scroll" id="dp-model-list-wrapper"><div id="dp-model-list" class="dp-list"></div></div> <div class="dp-list-footer"><button id="dp-rebuild-select" class="btn dp-btn-outline">Cập nhật dropdown model trong chat</button></div></div> <div class="dp-block dp-shared-keys-block"><div class="dp-block-header"><span class="dp-block-title">API Keys: OpenRouter, Experiential Labs, NVIDIA, Cohere, SenseNova</span></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">OpenRouter API Key (xoay tua):</span> <select id="openrouter-key-select-settings" class="modern-select"><option>Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="openrouter-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-openrouter-keys" class="btn">Kiểm tra OpenRouter</button> <button id="btn-check-openrouter-duplicates" class="btn">Kiểm tra trùng</button> <span id="openrouter-key-status-msg" class="u-6ca1df54"></span> <span class="key-autosave-status" data-autosave-status="openrouter" role="status" aria-live="polite"></span></div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">Experiential Labs Key (xoay tua):</span> <select id="explabs-key-select-settings" class="modern-select"><option>Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="explabs-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-explabs-duplicates" class="btn">Kiểm tra trùng</button> <span id="explabs-key-status-msg" class="u-6ca1df54"></span> <span class="key-autosave-status" data-autosave-status="explabs" role="status" aria-live="polite"></span></div> <div class="u-390a1d8a">Dùng chung cho gpt-6-luna, gpt-6.2-astra:free, deepseek-v4.1-flash, qwen4-max:free và clef. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">NVIDIA API Key (xoay tua):</span> <select id="nvidia-key-select-settings" class="modern-select"><option>Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="nvidia-keys-container"></div> <div class="u-3fe10881"><span class="field-label">NVIDIA Proxy URL (bắt buộc khi chạy trên trình duyệt):</span> <input type="text" id="nvidia-proxy-url" class="modern-input" placeholder="Để trống = dùng proxy mặc định" title="Để trống sẽ dùng proxy mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1; nhập URL khác để ghi đè"/></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-nvidia-duplicates" class="btn">Kiểm tra trùng</button> <button id="btn-test-nvidia" class="btn">Kiểm tra kết nối</button> <span id="nvidia-key-status-msg" class="u-6ca1df54"></span> <span class="key-autosave-status" data-autosave-status="nvidia" role="status" aria-live="polite"></span></div> <div class="u-390a1d8a">Base URL: https://integrate.api.nvidia.com/v1, dùng cho nvidia/nemotron-3.5-lightning-30b-a3b,
                  nvidia/nemotron-3.5-bolt-e4b, nvidia/nemotron-3.5-super-vl-120b-a12b,
                  nvidia/nemotron-3-ultra-550b-a55b và nvidia/nemotron-3-nano-omni-30b-a3b-reasoning. NVIDIA không trả
                  header CORS cho trình duyệt nên app đi qua proxy chuyển tiếp; để trống ô Proxy URL sẽ tự dùng proxy
                  mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1, nhập URL khác để ghi đè. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">Cohere API Key (xoay tua):</span> <select id="cohere-key-select-settings" class="modern-select"><option>Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="cohere-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-cohere-duplicates" class="btn">Kiểm tra trùng</button> <span id="cohere-key-status-msg" class="u-6ca1df54"></span> <span class="key-autosave-status" data-autosave-status="cohere" role="status" aria-live="polite"></span></div> <div class="u-390a1d8a">Base URL: https://api.cohere.ai/compatibility/v1, dùng cho command-a-plus-05-2026 và
                  command-a-reasoning-08-2025. Model Cohere native API. Mỗi request tự chuyển sang key kế tiếp và ghi bộ
                  đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">SenseNova API Key (Tạo ảnh):</span> <select id="sensenova-key-select-settings" class="modern-select"><option>Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="sensenova-keys-container"></div> <div style="display: flex" class="u-67306efe"><span id="sensenova-key-status-msg" class="u-6ca1df54"></span> <span class="key-autosave-status" data-autosave-status="sensenova" role="status" aria-live="polite"></span></div> <div class="u-390a1d8a">Base URL: https://concac.cc.cd/sensenova/v1 (proxy Altare), model sensenova-u1.6-lite, dùng cho lệnh /image và nút Tạo ảnh trong chat.
                  Ảnh PNG được lưu vào lịch sử phiên. Key được mã hoá JVENC_ khi đồng bộ Gist và sao lưu.</div></div></div></div></div> <fieldset class="settings-group collapsible-section"><legend>Mã hoá Key At-Rest (tuỳ chọn)</legend> <div style="display: flex" class="u-7ecd4568"><input type="password" id="keystore-passphrase-input" placeholder="Passphrase (để trống = không mã hoá)" class="modern-input u-9d7f4ef7"/> <button id="btn-set-passphrase" class="btn primary">Đặt Passphrase</button> <button id="btn-migrate-encrypted" class="btn">Migrate Plain sang Encrypted</button> <button id="btn-clear-passphrase" class="btn danger">Tắt Mã Hoá</button> <span id="keystore-status-msg" class="u-6ca1df54"></span></div> <p class="u-85baa836">Khi đặt passphrase, key sẽ được mã hoá AES-GCM (JVKS_) trong localStorage. Cần cùng passphrase trên mọi
            thiết bị để giải mã. Mất passphrase = mất key.</p></fieldset></div>`, 1);
function _v(e) {
  var t = bv(), n = u(lt(t), 2), i = u(y(n), 2), a = u(y(i), 2), s = u(y(a), 10), r = u(y(s), 2), l = y(r), o = u(y(l), 2), c = y(o);
  c.value = c.__value = "auto", m(o), m(l), Q(4), m(r);
  var d = u(r, 2), h = y(d), f = u(y(h), 2), _ = y(f);
  _.value = _.__value = "auto", m(f), m(h), Q(6), m(d);
  var b = u(d, 2), x = y(b), v = u(y(x), 2), w = y(v);
  w.value = w.__value = "auto", m(v), m(x), Q(8), m(b);
  var S = u(b, 2), $ = y(S), M = u(y($), 2), T = y(M);
  T.value = T.__value = "auto", m(M), m($), Q(6), m(S);
  var A = u(S, 2), N = y(A), O = u(y(N), 2), ee = y(O);
  ee.value = ee.__value = "auto", m(O), m(N), Q(6), m(A), m(s), m(a), m(i), Q(2), m(n), G(e, t);
}
var yv = /* @__PURE__ */ z('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function wv(e) {
  var t = yv(), n = u(lt(t), 2), i = u(y(n), 2), a = y(i);
  vo(a, {}), m(i), Q(2), m(n), G(e, t);
}
var kv = /* @__PURE__ */ z('<button type="button"> </button>'), xv = /* @__PURE__ */ z('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function Sv(e, t) {
  gn(t, !0);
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
  let i = /* @__PURE__ */ ie("memory");
  function a(o) {
    var c, d;
    B(i, o, !0), (c = window.JarvisRAGKnowledgeModal) === null || c === void 0 || (d = c.switchRagTab) === null || d === void 0 || d.call(c, o);
  }
  function s(o) {
    var c;
    const d = (c = o.detail) === null || c === void 0 ? void 0 : c.tab;
    d && n.some((h) => h.id === d) && B(i, d, !0);
  }
  Je(() => (window.addEventListener("jarvis-rag-tab-changed", s), () => window.removeEventListener("jarvis-rag-tab-changed", s)));
  var r = xv(), l = u(lt(r), 2);
  Zt(l, 21, () => n, eo, (o, c) => {
    var d = kv();
    let h;
    var f = Te(d, !0);
    $e(() => {
      h = Ct(d, 1, "rag-tab-btn", null, h, { active: p(i) === p(c).id }), Qe(d, "data-tab", p(c).id), Qe(d, "id", `rag-tab-${p(c).id}`), me(f, p(c).label);
    }), D("click", d, () => a(p(c).id)), G(o, d);
  }), m(l), Q(2), G(e, r), mn();
}
wn(["click"]);
var Tv = /* @__PURE__ */ z(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function Mv(e) {
  var t = Tv(), n = u(lt(t), 4), i = y(n), a = y(i), s = u(y(a), 4), r = u(y(s), 2), l = y(r);
  l.value = l.__value = "gemini-3.8-flash-lite-tts";
  var o = u(l);
  o.value = o.__value = "gemini-3.8-flash-tts", m(r), m(s);
  var c = u(s, 2), d = u(y(c), 2), h = y(d);
  h.value = h.__value = "auto";
  var f = u(h);
  f.value = f.__value = "1";
  var _ = u(f);
  _.value = _.__value = "2";
  var b = u(_);
  b.value = b.__value = "3";
  var x = u(b);
  x.value = x.__value = "4";
  var v = u(x);
  v.value = v.__value = "5";
  var w = u(v);
  w.value = w.__value = "6";
  var S = u(w);
  S.value = S.__value = "7";
  var $ = u(S);
  $.value = $.__value = "8";
  var M = u($);
  M.value = M.__value = "9";
  var T = u(M);
  T.value = T.__value = "10", m(d), Q(2), m(c), m(a);
  var A = u(a, 2), N = u(y(A), 2), O = u(y(N), 2), ee = y(O);
  ee.value = ee.__value = "vi";
  var be = u(ee);
  be.value = be.__value = "en-US";
  var _e = u(be);
  _e.value = _e.__value = "en-GB";
  var Se = u(_e);
  Se.value = Se.__value = "en-AU";
  var ne = u(Se);
  ne.value = ne.__value = "ja-JP";
  var de = u(ne);
  de.value = de.__value = "ko-KR";
  var Ne = u(de);
  Ne.value = Ne.__value = "fr-FR";
  var Be = u(Ne);
  Be.value = Be.__value = "de-DE";
  var st = u(Be);
  st.value = st.__value = "zh-CN", m(O), m(N);
  var yt = u(N, 2), Ge = u(y(yt), 2), ye = y(Ge);
  ye.value = ye.__value = "Nam chuẩn Sài Gòn";
  var ot = u(ye);
  ot.value = ot.__value = "Bắc chuẩn Hà Nội";
  var wt = u(ot);
  wt.value = wt.__value = "Trung Huế - Đà Nẵng";
  var I = u(wt);
  I.value = I.__value = "Phát thanh toàn quốc", m(Ge), m(yt);
  var P = u(yt, 2), ae = u(y(P), 2), K = y(ae);
  K.value = K.__value = "Charon", m(ae), m(P);
  var V = u(P, 2), F = y(V), Pe = u(y(F), 2), qe = y(Pe);
  qe.value = qe.__value = "Charon";
  var Fe = u(qe);
  Fe.value = Fe.__value = "Puck";
  var pt = u(Fe);
  pt.value = pt.__value = "Fenrir";
  var It = u(pt);
  It.value = It.__value = "Enceladus";
  var Nt = u(It);
  Nt.value = Nt.__value = "Aoede";
  var L = u(Nt);
  L.value = L.__value = "Kore";
  var j = u(L);
  j.value = j.__value = "Leda", m(Pe), m(F);
  var J = u(F, 2), xe = u(y(J), 2), Oe = y(xe);
  Oe.value = Oe.__value = "Aoede";
  var Le = u(Oe);
  Le.value = Le.__value = "Kore";
  var U = u(Le);
  U.value = U.__value = "Leda";
  var we = u(U);
  we.value = we.__value = "Zephyr";
  var Me = u(we);
  Me.value = Me.__value = "Charon";
  var Ae = u(Me);
  Ae.value = Ae.__value = "Puck", m(xe), m(J), m(V);
  var et = u(V, 2), ze = u(y(et), 2), ft = y(ze);
  ft.value = ft.__value = "Tự nhiên, gần gũi";
  var ht = u(ft);
  ht.value = ht.__value = "Truyền hình, thời sự chuyên nghiệp";
  var tt = u(ht);
  tt.value = tt.__value = "Kể chuyện, audiobook truyền cảm";
  var Re = u(tt);
  Re.value = Re.__value = "Podcast chill, tâm sự đêm muộn";
  var ct = u(Re);
  ct.value = ct.__value = "Hào hứng, quảng cáo cuốn hút";
  var gt = u(ct);
  gt.value = gt.__value = "Thì thầm thư giãn, ASMR";
  var Vt = u(gt);
  Vt.value = Vt.__value = "Nghiêm túc, trang trọng, học thuật", m(ze), m(et);
  var Bt = u(et, 2), k = u(y(Bt), 2), E = y(k);
  E.value = E.__value = "chậm rãi, khoan thai";
  var te = u(E);
  te.value = te.__value = "vừa phải, tự nhiên";
  var Y = u(te);
  Y.value = Y.__value = "nhanh nhẹn, linh hoạt";
  var q = u(Y);
  q.value = q.__value = "nhanh, dứt khoát";
  var X = u(q);
  X.value = X.__value = "rất nhanh, tổng kết ngắn", m(k), m(Bt), m(A), m(i);
  var Ie = u(i, 2), se = u(y(Ie), 2), ve = u(y(se), 4), Ee = u(y(ve), 2), ut = y(Ee);
  ut.value = ut.__value = "0.75";
  var Ot = u(ut);
  Ot.value = Ot.__value = "1";
  var ln = u(Ot);
  ln.value = ln.__value = "1.25";
  var Tt = u(ln);
  Tt.value = Tt.__value = "1.5";
  var mt = u(Tt);
  mt.value = mt.__value = "2", m(Ee), m(ve), Q(2), m(se), m(Ie), Q(2), m(n), G(e, t);
}
var Ev = /* @__PURE__ */ z('<div class="max-form-box"><div class="max-form-header"><h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3> <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button></div> <div class="max-form-body"><div class="max-field"><label for="max-input-name">Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label> <input type="text" id="max-input-name" class="modern-input" placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."/> <div class="max-quick-chips" id="max-name-chips"><span class="max-chip" data-name="Panadol Extra">Panadol</span> <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span> <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span> <span class="max-chip" data-name="Canxi D3">Canxi</span> <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span> <span class="max-chip" data-name="Glucosamine">Khớp</span> <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-type-label">Dạng thuốc</span> <div class="max-type-grid" id="max-type-selector" role="group" aria-labelledby="max-type-label"><div class="max-type-opt active" data-type="pill" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nén</span></div> <div class="max-type-opt" data-type="capsule" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nang</span></div> <div class="max-type-opt" data-type="liquid" data-icon="🧴"><span class="type-icon">🧴</span> <span class="type-name">Siro / Nước</span></div> <div class="max-type-opt" data-type="injection" data-icon="💉"><span class="type-icon">💉</span> <span class="type-name">Tiêm</span></div> <div class="max-type-opt" data-type="drop" data-icon="💧"><span class="type-icon">💧</span> <span class="type-name">Nhỏ mắt</span></div> <div class="max-type-opt" data-type="powder" data-icon="🧂"><span class="type-icon">🧂</span> <span class="type-name">Gói bột</span></div></div></div> <div class="max-field"><label for="max-input-dosage">Liều lượng mỗi lần</label> <input type="text" id="max-input-dosage" class="modern-input" placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..." value="1 viên"/> <div class="max-quick-chips" id="max-dosage-chips"><span class="max-chip" data-dose="1 viên">1 viên</span> <span class="max-chip" data-dose="2 viên">2 viên</span> <span class="max-chip" data-dose="1/2 viên">1/2 viên</span> <span class="max-chip" data-dose="5ml">5ml</span> <span class="max-chip" data-dose="10ml">10ml</span> <span class="max-chip" data-dose="1 gói">1 gói</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-time-label">Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</span> <div class="max-time-quick-grid" role="group" aria-labelledby="max-time-label"><button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button> <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button> <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button> <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button></div> <div class="max-selected-times-wrap"><span class="u-99d030e8">Các giờ đã chọn:</span> <div id="max-selected-times-list" class="max-selected-times-list"></div></div> <div style="display: flex" class="u-8c7572aa"><input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b"/> <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button></div></div> <div class="max-field"><label for="max-select-recurrence">Chu kỳ nhắc thuốc</label> <select id="max-select-recurrence" class="modern-select"><option selected="">Hằng ngày</option><option>Mỗi N ngày</option><option>Theo thứ trong tuần</option><option>Một lần duy nhất</option></select> <div id="max-recurrence-once" class="max-recurrence-panel" style="display: none"><label for="max-input-once-date">Ngày uống (một lần)</label> <input type="date" id="max-input-once-date" class="modern-input"/></div> <div id="max-recurrence-interval" class="max-recurrence-panel" style="display: none"><div class="max-recurrence-row"><div><label for="max-input-interval-days">Mỗi bao nhiêu ngày?</label> <input type="number" id="max-input-interval-days" class="modern-input" min="1" step="1" value="2"/></div> <div><label for="max-input-interval-start">Bắt đầu từ ngày</label> <input type="date" id="max-input-interval-start" class="modern-input"/></div></div></div> <div id="max-recurrence-weekdays" class="max-recurrence-panel" style="display: none"><span class="max-field-label svelte-1fkw1fn" id="max-weekdays-label">Chọn các thứ trong tuần</span> <div class="max-weekday-row" role="group" aria-labelledby="max-weekdays-label"><button type="button" class="max-weekday-chip" data-weekday="1">T2</button> <button type="button" class="max-weekday-chip" data-weekday="2">T3</button> <button type="button" class="max-weekday-chip" data-weekday="3">T4</button> <button type="button" class="max-weekday-chip" data-weekday="4">T5</button> <button type="button" class="max-weekday-chip" data-weekday="5">T6</button> <button type="button" class="max-weekday-chip" data-weekday="6">T7</button> <button type="button" class="max-weekday-chip" data-weekday="7">CN</button></div></div></div> <div class="max-field"><label for="max-select-meal">Thời điểm uống</label> <select id="max-select-meal" class="modern-select"><option selected="">🍽️ Sau bữa ăn (30 phút)</option><option>⏰ Trước bữa ăn (30 phút)</option><option>🥗 Trong bữa ăn</option><option>⚡ Khi bụng đói</option><option>🌙 Trước khi đi ngủ</option><option>✨ Bất kỳ lúc nào</option></select></div> <div class="max-field"><label for="max-input-notes">Ghi chú thêm</label> <input type="text" id="max-input-notes" class="modern-input" placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."/></div></div> <div class="max-form-footer"><button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button> <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button></div></div>'), $v = /* @__PURE__ */ z('<div class="max-med-container"><div class="max-med-header"><div class="max-med-brand"><div class="max-mascot-avatar">🐶</div> <div><div class="max-med-title">Max Care • Nhắc Uống Thuốc</div> <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div></div></div> <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button></div> <div class="max-progress-card"><div class="max-progress-info"><span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span> <span class="max-progress-percent" id="max-progress-percent">0%</span></div> <div class="max-progress-bar-bg"><div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div></div></div> <div class="max-nav-tabs"><button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button> <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button> <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button></div> <div id="max-tab-view-today" class="max-tab-content active"><div id="max-today-list" class="max-timeline-wrap"></div></div> <div id="max-tab-view-cabinet" class="max-tab-content"><div class="max-cabinet-actions"><button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button> <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">🔔 Thử chuông Max (3s)</button></div> <div id="max-cabinet-list" class="max-cabinet-grid"></div></div> <div id="max-tab-view-history" class="max-tab-content"><div class="max-history-header"><div class="max-history-stat-box"><div class="max-stat-val" id="max-history-total-taken">0</div> <div class="max-stat-lbl">Lần đã uống</div></div> <div class="max-history-stat-box"><div class="max-stat-val" id="max-history-streak">0 ngày</div> <div class="max-stat-lbl">Chuỗi duy trì</div></div> <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button></div> <div id="max-history-list" class="max-history-timeline"></div></div></div>');
function Gr(e, t) {
  let n = ju(t, "part", 3, "main");
  var i = ba(), a = lt(i), s = (l) => {
    var o = Ev(), c = u(y(o), 2), d = u(y(c), 8), h = u(y(d), 2), f = y(h);
    f.value = f.__value = "daily";
    var _ = u(f);
    _.value = _.__value = "interval";
    var b = u(_);
    b.value = b.__value = "weekdays";
    var x = u(b);
    x.value = x.__value = "once", m(h), Q(6), m(d);
    var v = u(d, 2), w = u(y(v), 2), S = y(w);
    S.value = S.__value = "Sau bữa ăn (30 phút) 🍽️";
    var $ = u(S);
    $.value = $.__value = "Trước bữa ăn (30 phút) ⏰";
    var M = u($);
    M.value = M.__value = "Trong bữa ăn 🥗";
    var T = u(M);
    T.value = T.__value = "Khi bụng đói ⚡";
    var A = u(T);
    A.value = A.__value = "Trước khi đi ngủ 🌙";
    var N = u(A);
    N.value = N.__value = "Bất kỳ lúc nào ✨", m(w), m(v), Q(2), m(c), Q(2), m(o), G(l, o);
  }, r = (l) => {
    var o = $v();
    G(l, o);
  };
  Xe(a, (l) => {
    n() === "form" ? l(s) : l(r, -1);
  }), G(e, i);
}
var Cv = /* @__PURE__ */ z(`<div class="modal-header"><h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="modal-scroll-body"><div class="u-9e75a73f">Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.</div> <div class="settings-group"><legend>🔑 Thông tin xác thực GitHub</legend> <label class="field-label" for="gist-pat-input">GitHub Personal Access Token (PAT):</label> <div style="display: flex" class="u-1c1a2431"><input type="password" id="gist-pat-input" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" class="modern-input u-40160d1b"/> <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button></div> <small style="display: block" class="u-a88c0e40">Token chỉ cần cấp quyền duy nhất: <code>gist</code>. <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync" target="_blank" rel="noopener" class="u-b6f5a40c">Bấm vào đây để tạo nhanh trên GitHub ↗</a></small> <label class="field-label u-77b5a338" for="gist-id-input">Gist ID (Để trống nếu lần đầu đẩy lên):</label> <div style="display: flex" class="u-1c1a2431"><input type="text" id="gist-id-input" placeholder="Tự sinh sau lần sao lưu đầu tiên..." class="modern-input u-40160d1b"/> <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button></div></div> <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a"><div><div class="u-ca49777d">Trạng thái đồng bộ:</div> <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong></div> <span id="gist-last-time" class="u-ca49777d">--:--</span></div> <div style="display: flex" class="u-a52d6ddc"><div><label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0">⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label> <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span></div> <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882"/></div> <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)</button> <div style="display: grid" class="u-12fb0b60"><button id="btn-gist-push" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại">☁️ Ghi đè Cloud (Backup)</button> <button id="btn-gist-pull" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud">📥 Ghi đè Máy (Restore)</button></div> <details class="u-7cc1852c"><summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary> <ol class="u-bd0163d7"><li><strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm <strong>Generate token</strong> rồi dán vào ô PAT.</li> <li><strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br/>• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br/>• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.</li> <li><strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!</li></ol></details></div>`, 1);
function Av(e) {
  var t = Cv();
  Q(2), G(e, t);
}
var Pv = /* @__PURE__ */ z('<div id="translate-guest-half" class="translate-half translate-guest-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🗣️</span> <select id="translate-guest-lang-select" class="translate-lang-select"><option selected="">🇺🇸 English (US)</option></select></div> <button id="btn-toggle-flip-guest" class="translate-tool-btn" title="Xoay ngược / Thuận chiều hiển thị" aria-label="Xoay ngược hoặc thuận chiều hiển thị">🔄</button></div> <div class="translate-display"><div id="translate-guest-main-text" class="translate-text-main">Tap the button and start speaking...</div> <div id="translate-guest-trans-text" class="translate-text-sub"></div> <div id="translate-guest-status" class="translate-status-pill">🟢 Ready for conversation</div></div> <div class="translate-mic-zone"><button id="btn-translate-guest-mic" class="translate-mic-btn" title="Guest: Tap to Speak / Dành cho Khách" aria-label="Micro dành cho khách">🎙️</button> <div id="translate-guest-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div> <div class="translate-divider"><div style="display: flex" class="u-09fe1948"><select id="translate-model-select" class="translate-model-select" title="Chọn mô hình dịch"><option selected="">🚀 Gemini 4 Live (Khuyên dùng - Mới nhất)</option><option>⚡ Gemini 3.8 Live (Cực mượt)</option><option>🎧 Gemini Live 1</option><option>🧪 Gemini 3.5 Live (Bản thử nghiệm)</option></select> <span id="translate-active-model-tag" class="translate-model-tag">⚡ Chuẩn bị...</span></div> <button id="btn-close-live-translate" class="translate-close-btn">✕ Đóng</button></div> <div id="translate-user-half" class="translate-half translate-user-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🇻🇳</span> <span class="u-f13ee910">Tiếng Việt</span></div></div> <div class="translate-display"><div id="translate-user-main-text" class="translate-text-main">Bấm nút micro để nói tiếng Việt...</div> <div id="translate-user-trans-text" class="translate-text-sub"></div> <div id="translate-user-status" class="translate-status-pill">🟢 Đang chờ bạn nói</div></div> <div class="translate-mic-zone"><button id="btn-translate-user-mic" class="translate-mic-btn" title="Bấm để nói tiếng Việt" aria-label="Micro nói tiếng Việt">🎙️</button> <div id="translate-user-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div>', 1);
function Lv(e) {
  var t = Pv(), n = lt(t), i = y(n), a = y(i), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "en", m(s), m(a), Q(2), m(i), Q(4), m(n);
  var l = u(n, 2), o = y(l), c = y(o), d = y(c);
  d.value = d.__value = "models/gemini-4-live";
  var h = u(d);
  h.value = h.__value = "models/gemini-3.8-live";
  var f = u(h);
  f.value = f.__value = "models/gemini-live-1";
  var _ = u(f);
  _.value = _.__value = "models/gemini-3.5-live-translate-preview", m(c), Q(2), m(o), Q(2), m(l), Q(2), G(e, t);
}
var Iv = /* @__PURE__ */ z('<div class="modal-header u-93ff08a3" style="display: flex"><div style="display: flex" class="u-39e4ebae"><span class="u-39ad7956">🌅</span> <div><h3 class="u-1e69f978">Bản Tin Ngày Mới · Jarvis AI</h3> <div id="briefing-date-label" class="u-42442642">Đang tải...</div></div></div> <button id="btn-close-briefing" class="close-btn icon-btn u-22dae221" title="Đóng" aria-label="Đóng">×</button></div> <div class="modal-scroll-body u-40d2ff18" style="display: flex"><div style="display: flex" class="u-81bdf818"><div style="display: flex" class="u-ca43976a"><button id="btn-speak-briefing" class="btn primary u-af9e794a"><span>🔊 Nghe bản tin (Jarvis TTS)</span></button> <button id="btn-refresh-briefing" class="btn u-5a768e8e" title="Cập nhật lại tin tức mới nhất hôm nay"><span>🔄 Làm mới</span></button></div> <div style="display: flex" class="u-1c1a2431"><button id="btn-copy-briefing" class="btn u-696eacb0" title="Sao chép toàn bộ bản tin"><span>📋 Copy</span></button> <button id="btn-discuss-briefing" class="btn u-b723f370" title="Đưa vào ô chat để trao đổi sâu hơn"><span>💬 Thảo luận tiếp</span></button></div></div> <div style="display: flex" class="u-2497737e"><div style="display: flex" class="u-5ef8c3f3"><span>📍</span> <span class="u-e8cecc4d">Vị trí dự báo:</span> <strong id="briefing-location-label" class="u-ed5e0dc2">Đang xác định...</strong></div> <div style="display: flex" class="u-5ef8c3f3"><button type="button" id="btn-change-location" class="btn u-c165d0e2" title="Nhập thành phố của bạn">✏️ Đổi thành phố</button> <button type="button" id="btn-gps-location" class="btn u-f97d794d" title="Tự động lấy toạ độ GPS chính xác">🎯 Định vị GPS</button></div></div> <div id="briefing-loading-state" style="display: none" class="u-3005680c"><div class="pulse-dot u-86cbeaf9"></div> <div class="u-b5122d09">Jarvis đang tổng hợp dữ liệu ngày mới...</div> <div id="briefing-loading-status" class="u-9dde02f0">Đang đối chiếu thời tiết &amp; tin tức công nghệ...</div></div> <div id="briefing-content-body" class="briefing-content markdown-body u-a775ff8d"></div></div>', 1);
function Nv(e) {
  var t = Iv();
  Q(2), G(e, t);
}
var po = class {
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
function Bv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function fo(e) {
  const t = Bv(String(e));
  let n = 0;
  const i = () => t[n], a = () => t[n++];
  function s() {
    const h = i();
    if (h === "(") {
      a();
      const _ = c();
      if (a() !== ")") throw new Error("Thiếu đóng ngoặc");
      return _;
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
      const f = a(), _ = r();
      f === "*" ? h *= _ : f === "/" ? h /= _ : h %= _;
    }
    return h;
  }
  function c() {
    let h = o();
    for (; i() === "+" || i() === "-"; ) {
      const f = a(), _ = o();
      h = f === "+" ? h + _ : h - _;
    }
    return h;
  }
  const d = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return d;
}
function ho(e = {}) {
  const t = new po();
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
      value: fo(n)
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
  ToolRegistry: po,
  createDefaultRegistry: ho,
  safeCalc: fo
});
function Ys(e = []) {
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
function go(e) {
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
async function mo(e = {}) {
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
  const o = typeof i.list == "function" ? i.list() : [], c = r || Ys(o), d = [];
  let h = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), f = 0;
  for (let b = 1; b <= Math.max(1, a); b++) {
    const x = `${c}

${h}`;
    let v;
    try {
      v = await n(x);
    } catch (T) {
      return d.push({
        step: b,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(T == null ? void 0 : T.message) || T}`
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: d
      };
    }
    const w = go(v);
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
      var _;
      const T = (_ = w.answer) !== null && _ !== void 0 ? _ : "";
      return d.push({
        step: b,
        tool: null,
        ok: !0,
        result: T,
        final: !0
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !0,
        answer: T,
        steps: d
      };
    }
    const S = w.name;
    if (!S) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
    };
    const $ = await i.execute(S, w.arguments || {});
    f = $.ok ? 0 : f + 1;
    const M = {
      step: b,
      tool: S,
      args: w.arguments || {},
      ok: !!$.ok,
      result: $.ok ? $.result : $.error
    };
    if (d.push(M), s == null || s(M, { goal: t }), h += `
Kết quả công cụ [${S}]: ${JSON.stringify($).slice(0, 4e3)}`, f >= 3) return {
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
  buildSystemPrompt: Ys,
  extractJsonAction: go,
  runAgent: mo,
  ...window.JarvisAgent || {}
});
var bo = "jarvis_mcp_servers";
function Zs() {
  try {
    const e = localStorage.getItem(bo), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function _o(e) {
  try {
    return localStorage.setItem(bo, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Ov(e = {}) {
  const { getClient: t } = e, n = Zs();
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
  loadMcpServers: Zs,
  saveMcpServers: _o,
  createMcpHandlers: Ov
});
function qr(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Ke(od, { target: t }) : null;
}
function Dr(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Ke(Md, { target: t }) : null;
}
function Hr(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Ke(Yd, { target: t }) : null;
}
function jr(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Ke(iv, { target: t }) : null;
}
function Rv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ke(vo, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function Ha(e) {
  const t = e != null ? e : document.getElementById("settings-shell-root");
  if (!t || t.dataset.svelteSettingsShell === "1") return null;
  const n = t.innerHTML;
  try {
    const i = document.querySelector("#settings-modal > .modal-scroll-body"), a = i ? Array.from(i.children) : [];
    t.replaceChildren();
    const s = Ke(wv, { target: t });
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
function ja(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ke(lv, { target: t });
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
function Kv(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ke(cv, { target: t });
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
function Ja(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ke(dv, { target: t });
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
function za(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ke(pv, { target: t });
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
function Jr(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Ke(hv, { target: t });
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
function Va(e) {
  const t = e != null ? e : document.getElementById("settings-category-giao-dien");
  if (!t || t.dataset.svelteSettingsAppearance === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ke(mv, { target: t });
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
function zr(e) {
  const t = e != null ? e : document.getElementById("settings-category-model-api-key");
  if (!t || t.dataset.svelteSettingsModelApiKey === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Ke(_v, { target: t });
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
function Wa(e) {
  const t = e != null ? e : document.getElementById("knowledge-modal-svelte-root");
  if (!t || t.dataset.svelteRagKnowledgeModal === "1") return null;
  const n = t.closest("#knowledge-modal"), i = n == null ? void 0 : n.querySelector(":scope > .rag-modal-body");
  if (!n || !i) return null;
  const a = t.innerHTML;
  try {
    var s, r;
    const l = Array.from(i.children);
    t.replaceChildren(), (s = n.querySelector(":scope > .modal-header")) === null || s === void 0 || s.remove(), (r = n.querySelector(":scope > .rag-tabs-header")) === null || r === void 0 || r.remove(), i.remove();
    const o = Ke(Sv, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((d) => c.append(d)), t.dataset.svelteRagKnowledgeModal = "1", o;
  } catch (l) {
    return t.innerHTML = a, console.error("[SvelteIsland] RagKnowledgeModal mount failed:", l), null;
  }
}
function Fa(e) {
  const t = e != null ? e : document.getElementById("tts-studio-svelte-root");
  if (!t || t.dataset.svelteTtsStudioModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ke(Mv, { target: t });
    return t.dataset.svelteTtsStudioModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TtsStudioModal mount failed:", i), null;
  }
}
function Ua(e) {
  const t = e != null ? e : document.getElementById("medication-svelte-root");
  let n = null;
  if (t && t.dataset.svelteMedicationModal !== "1") {
    const a = t.innerHTML;
    try {
      t.replaceChildren(), n = Ke(Gr, {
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
      i.replaceChildren(), Ke(Gr, {
        target: i,
        props: { part: "form" }
      }), i.dataset.svelteMedicationForm = "1";
    } catch (s) {
      i.innerHTML = a, console.error("[SvelteIsland] MedicationModal form mount failed:", s);
    }
  }
  return n;
}
function Xa(e) {
  const t = e != null ? e : document.getElementById("sync-modal-svelte-root");
  if (!t || t.dataset.svelteSyncModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ke(Av, { target: t });
    return t.dataset.svelteSyncModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SyncModal mount failed:", i), null;
  }
}
function Qa(e) {
  const t = e != null ? e : document.getElementById("translate-svelte-root");
  if (!t || t.dataset.svelteTranslateModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ke(Lv, { target: t });
    return t.dataset.svelteTranslateModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TranslateModal mount failed:", i), null;
  }
}
function Ya(e) {
  const t = e != null ? e : document.getElementById("briefing-modal-svelte-root");
  if (!t || t.dataset.svelteBriefingModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ke(Nv, { target: t });
    return t.dataset.svelteBriefingModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] BriefingModal mount failed:", i), null;
  }
}
function Vr(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Ke(jd, { target: t });
  let i = Ce.state.rightPanelOpen;
  const a = (s = !1) => {
    const r = Ce.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", Ce.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", r), t.setAttribute("aria-hidden", r ? "false" : "true");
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
  return a(!1), uo(() => a(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const a = () => {
      const s = Ce.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => Ce.toggleRightPanel()), uo(a), a();
  };
  Wd(), window.__jarvisIslandReady = !1, window.JarvisUI = {
    toggleRightPanel: () => Ce.toggleRightPanel(),
    setRightPanelOpen: (i) => Ce.setRightPanelOpen(i),
    setRightPanelWidth: (i) => Ce.setRightPanelWidth(i),
    setPanelTab: (i) => Ce.setPanelTab(i),
    setComposerSending: (i) => Ce.setComposerSending(i),
    pushAgentTrace: (i) => Ce.pushAgentTrace(i),
    clearAgentTrace: () => Ce.clearAgentTrace(),
    getSnapshot: () => wd()
  }, window.mountJarvisIsland = qr, window.mountJarvisComposer = Dr, window.mountJarvisSidePanel = Vr, window.mountJarvisSidebar = Hr, window.mountJarvisChatView = jr, window.mountJarvisSettingsNav = Rv, window.mountJarvisSettingsShell = Ha, window.mountJarvisSettingsTools = ja, window.mountJarvisSettingsChatLive = Kv, window.mountJarvisSettingsMemoryData = Ja, window.mountJarvisSettingsSystem = za, window.mountJarvisSettingsPersonaVoice = Jr, window.mountJarvisSettingsAppearance = Va, window.mountJarvisSettingsModelApiKey = zr, window.mountJarvisRagKnowledgeModal = Wa, window.mountJarvisTtsStudioModal = Fa, window.mountJarvisMedicationModal = Ua, window.mountJarvisSyncModal = Xa, window.mountJarvisTranslateModal = Qa, window.mountJarvisBriefingModal = Ya;
  const e = ho({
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
    runAgent: (i) => mo({
      registry: e,
      ...i
    }),
    systemPrompt: () => Ys(e.list()),
    mcpServers: () => Zs(),
    setMcpServers: (i) => _o(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && qr();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Hr();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && jr();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Dr();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Vr();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        Ha();
      }],
      ["SettingsToolsPage", () => {
        ja();
      }],
      ["SettingsMemoryDataPage", () => {
        Ja();
      }],
      ["SettingsSystemPage", () => {
        za();
      }],
      ["SettingsPersonaVoicePage", () => {
        Jr();
      }],
      ["SettingsAppearancePage", () => {
        Va();
      }],
      ["RagKnowledgeModal", () => {
        Wa();
      }],
      ["TtsStudioModal", () => {
        Fa();
      }],
      ["MedicationModal", () => {
        Ua();
      }],
      ["SyncModal", () => {
        Xa();
      }],
      ["TranslateModal", () => {
        Qa();
      }],
      ["BriefingModal", () => {
        Ya();
      }]
    ];
    for (const [a, s] of i) try {
      s();
    } catch (r) {
      console.error("[SvelteIsland] mount failed:", a, r);
    }
    try {
      window.__jarvisIslandReady = !0, window.appConfirm = (a) => Nr("confirm", String(a != null ? a : "")).then((s) => s === !0), window.appPrompt = (a, s) => Nr("prompt", String(a != null ? a : ""), s).then((r) => typeof r == "string" ? r : null), window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (a) {
    }
  };
  document.addEventListener("jarvis:partial-injected", (i) => {
    var a;
    const s = i == null || (a = i.detail) === null || a === void 0 ? void 0 : a.name;
    if (s === "rag") {
      try {
        Wa();
      } catch (r) {
        console.error("[SvelteIsland] RAG lazy mount failed:", r);
      }
      return;
    }
    if (s === "tts") {
      try {
        Fa();
      } catch (r) {
        console.error("[SvelteIsland] TTS lazy mount failed:", r);
      }
      return;
    }
    if (s === "medication") {
      try {
        Ua();
      } catch (r) {
        console.error("[SvelteIsland] Medication lazy mount failed:", r);
      }
      return;
    }
    if (s === "sync") {
      try {
        Xa();
      } catch (r) {
        console.error("[SvelteIsland] Sync lazy mount failed:", r);
      }
      return;
    }
    if (s === "translate") {
      try {
        Qa();
      } catch (r) {
        console.error("[SvelteIsland] Translate lazy mount failed:", r);
      }
      return;
    }
    if (s === "briefing") {
      try {
        Ya();
      } catch (r) {
        console.error("[SvelteIsland] Briefing lazy mount failed:", r);
      }
      return;
    }
    if (s === "settings")
      try {
        Ha(), ja(), Ja(), za(), Va(), zr();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Ya as mountJarvisBriefingModal,
  jr as mountJarvisChatView,
  Dr as mountJarvisComposer,
  qr as mountJarvisIsland,
  Ua as mountJarvisMedicationModal,
  Wa as mountJarvisRagKnowledgeModal,
  Va as mountJarvisSettingsAppearance,
  Kv as mountJarvisSettingsChatLive,
  Ja as mountJarvisSettingsMemoryData,
  zr as mountJarvisSettingsModelApiKey,
  Rv as mountJarvisSettingsNav,
  Jr as mountJarvisSettingsPersonaVoice,
  Ha as mountJarvisSettingsShell,
  za as mountJarvisSettingsSystem,
  ja as mountJarvisSettingsTools,
  Vr as mountJarvisSidePanel,
  Hr as mountJarvisSidebar,
  Xa as mountJarvisSyncModal,
  Qa as mountJarvisTranslateModal,
  Fa as mountJarvisTtsStudioModal
};
