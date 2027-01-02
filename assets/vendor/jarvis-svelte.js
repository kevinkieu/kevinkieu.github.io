var Bi = Array.isArray, No = Array.prototype.indexOf, fi = Array.prototype.includes, pa = Array.from, pr = Object.keys, fa = Object.defineProperty, Ln = Object.getOwnPropertyDescriptor, Bo = Object.getOwnPropertyDescriptors, sl = Object.prototype, Oo = Array.prototype, Ps = Object.getPrototypeOf, fr = Object.isExtensible, Dn = () => {
};
function Ro(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function rl() {
  var e, t;
  return {
    promise: new Promise((n, i) => {
      e = n, t = i;
    }),
    resolve: e,
    reject: t
  };
}
function Mi(e) {
  "@babel/helpers - typeof";
  return Mi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Mi(e);
}
function Ko(e, t) {
  if (Mi(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (Mi(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Go(e) {
  var t = Ko(e, "string");
  return Mi(t) == "symbol" ? t : t + "";
}
function ue(e, t, n) {
  return (t = Go(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var Pa, ep = 1 << 24, sn = 1024, rn = 2048, ft = 4096, Ls = 8192, ll = 16384, Is = 32768, cs = 1 << 25, ha = 65536, tp = 1 << 17, np = 1 << 18, hi = 1 << 19, qo = 1 << 20, jn = 1 << 25, hr = 1 << 21, Ns = 1 << 22, Wn = 1 << 23, Ho = 1 << 27, Qn = 1 << 26, Jn = /* @__PURE__ */ Symbol("$state"), ol = /* @__PURE__ */ Symbol("component"), cl = /* @__PURE__ */ Symbol("legacy props"), Do = /* @__PURE__ */ Symbol("proxy path"), us = /* @__PURE__ */ Symbol("attributes"), ds = /* @__PURE__ */ Symbol("class"), jo = /* @__PURE__ */ Symbol("style"), ji = /* @__PURE__ */ Symbol("text"), Si = /* @__PURE__ */ Symbol("form reset");
var vs = new class extends Error {
  constructor(...t) {
    super(...t), ue(this, "name", "StaleReactionError"), ue(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Jo = !!(!((Pa = globalThis.document) === null || Pa === void 0) && Pa.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var zo = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, In = {}, Ze = /* @__PURE__ */ Symbol("uninitialized");
function Vo() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Wo(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function ga(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Fo() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Uo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var ie = !1;
function Nt(e) {
  ie = e;
}
var pe;
function _t(e) {
  if (e === null)
    throw ga(), In;
  return pe = e;
}
function ma() {
  return _t(/* @__PURE__ */ on(pe));
}
function m(e) {
  if (ie) {
    if (/* @__PURE__ */ on(pe) !== null)
      throw ga(), In;
    pe = e;
  }
}
function W(e = 1) {
  if (ie) {
    for (var t = e, n = pe; t--; ) n = /* @__PURE__ */ on(n);
    pe = n;
  }
}
function Qi(e = !0) {
  for (var t = 0, n = pe; ; ) {
    if (cn(n) === 8) {
      var i, a = (i = Zn(n)) !== null && i !== void 0 ? i : "";
      if (a === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (a === "[" || a === "[!" || a.startsWith("[?") || a[0] === "[" && !isNaN(Number(a.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ on(n);
    e && zs(n), n = s;
  }
}
function Bs(e) {
  var t;
  if (!e || cn(e) !== 8)
    throw ga(), In;
  return (t = Zn(e)) !== null && t !== void 0 ? t : "";
}
function ul(e) {
  return e === this.v;
}
function dl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function vl(e) {
  return !dl(e, this.v);
}
function pl(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Xo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Qo(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Yo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Zo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ec() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function tc() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function fl() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function nc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ic() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ac() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function sc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function rc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var me = !1, ba = !1;
var He = !1;
var lc = [];
function oc(e, t = !1, n = !1) {
  return Ji(e, /* @__PURE__ */ new Map(), "", lc, null, n);
}
function Ji(e, t, n, i, a = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var r = t.get(e);
    if (r !== void 0) return r;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (Bi(e)) {
      var l = Array(e.length);
      t.set(e, l), a !== null && t.set(a, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Ji(c, t, n, i, null, s));
      }
      return l;
    }
    if (Ps(e) === sl) {
      l = {}, t.set(e, l), a !== null && t.set(a, l);
      for (var d of Object.keys(e)) l[d] = Ji(e[d], t, n, i, null, s);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Ji(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (h) {
    return e;
  }
}
var qn = [];
function hl() {
  var e = qn;
  qn = [], Ro(e);
}
function Nn(e) {
  if (qn.length === 0 && !Ti) {
    var t = qn;
    queueMicrotask(() => {
      t === qn && hl();
    });
  }
  qn.push(e);
}
function cc() {
  for (; qn.length > 0; ) hl();
}
var uc = ~(rn | ft | sn);
function ot(e, t) {
  e.f = e.f & uc | t;
}
function Oi(e) {
  (e.f & 512) !== 0 || e.edges === null ? ot(e, sn) : ot(e, ft);
}
var Ue = null;
function vi(e) {
  Ue = e;
}
function xn(e, t = !1, n) {
  Ue = {
    p: Ue,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: ae,
    l: ba && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function Sn(e) {
  var t = Ue, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) Rl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ue = t.p, 0)
    var a;
  return Os(e);
}
function Os(e = {}) {
  return fa(e, ol, { value: !0 }), e;
}
function Ri() {
  return !ba || Ue !== null && Ue.l === null;
}
var A = null;
function gl(e) {
  A = e;
}
var Yi = 0, zi = [];
function Tn(e) {
  var t = A;
  return A = e, Yi += 1, ie && e !== null && (Nt(!1), zi.push(Yi)), t;
}
function Mn(e) {
  zi[zi.length - 1] === Yi && (zi.pop(), Nt(!0)), Yi -= 1, A = e;
}
function ml(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Rs(e, t) {
  ml(e, t), t.add(e);
}
function le(e, t, n) {
  ml(e, t), t.set(e, n);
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
function dc(e, t, n, i) {
  var a = ae, s = t.map(Ri() ? Ei : Ks);
  if (!me) {
    i(s);
    return;
  }
  var r = e.filter((d) => !d.settled);
  if (r.length > 0) {
    var l = vc(), o = bl();
    (r.length === 1 ? r[0].promise : Promise.all(r.map((d) => d.promise))).then(() => {
      if ((a.f & 16384) === 0) {
        l(r[0].run.get_batch());
        try {
          c();
        } catch (d) {
          nn(d, a);
        }
        ps();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((f) => f.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var d = n.map((f) => /* @__PURE__ */ hc(f)), h = null;
      xa(() => {
        for (var f of d) if (gc(f)) {
          p(f);
          return;
        }
        h !== null ? H.revalidate_branch(h) : h = St(() => {
          try {
            i([...s, ...d]);
          } catch (_) {
            nn(_, a);
          }
        });
      }, ha);
    }
  }
}
function vc() {
  var e = ae, t = oe, n = Ue, i = H, a = He ? A : null;
  if (0) var s;
  return function(l = i) {
    ln(e), Bt(t), vi(n), He && gl(a), l !== null && (e.f & 16384) === 0 && Pt(l).activate();
  };
}
var pc = !1;
function ps(e = !0) {
  pc = !1, ln(null), Bt(null), vi(null), He && gl(null), e && (H == null || H.deactivate());
}
var fc = null;
function bl() {
  var e = ae, t = e.b, n = Pt(H);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), Pt(n).decrement(e);
  };
}
function Pt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Ei(e) {
  var t = 2 | rn;
  return ae !== null && (ae.f |= hi), {
    ctx: Ue,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: ul,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ze,
    wv: 0,
    parent: ae,
    ac: null
  };
}
var Zt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function hc(e, t, n, i) {
  var a = Pi(Ze);
  a.f |= Ns;
  var s = /* @__PURE__ */ new Set(), r = fc, l = r && H, o = r && [];
  function c(d = !1) {
    var h = o;
    if (h !== null) {
      o = d ? null : [], d && (l = null);
      for (const f of h) f();
    }
  }
  return nu(() => {
    var d, h = ae, f = rl();
    try {
      var _ = e();
      if (_ === Ze) return;
      var b = Promise.resolve(_), x = tt == null ? void 0 : tt.signal;
      b.then(($) => {
        ps(), x != null && x.aborted || f.resolve($);
      }, ($) => {
        ps(), !(x != null && x.aborted || $ === vs && r === null) && f.reject($ === vs ? Zt : $);
      });
    } catch ($) {
      f.reject($);
    }
    var v = H, k = bl();
    (d = v.async_deriveds.get(h)) === null || d === void 0 || d.reject(Zt), s.add(f), v.async_deriveds.set(h, f);
    const S = ($, M = void 0) => {
      if (o !== null && M !== Zt) {
        var E;
        if ((E = l) !== null && E !== void 0 || (l = v), Pt(v) !== Pt(l)) {
          o.push(() => {
            var R = (h.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(h) !== f : !Pt(v).linked);
            S($, R ? Zt : M);
          });
          return;
        }
      }
      if (k(), s.delete(f), M) {
        if (o !== null && l !== null && (s.size > 0 || M === Zt) && Pt(l) === Pt(v) && Pt(v).async_deriveds.get(h) === f) {
          l = null, c();
          return;
        } else if (M === Zt) return;
      }
      var C = a.equals($) && !M && (a.f & 8388608) === 0;
      Pt(v).capture(a, M != null ? M : $, C, !!M), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i(M), i = void 0;
    };
    f.promise.then(S, ($) => S(null, $ || "unknown"));
  }), ka(() => {
    i == null || i(Zt), i = void 0;
    for (const d of s) d.reject(Zt);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function gc(e) {
  var t;
  return ((t = V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v === Ze;
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  const t = /* @__PURE__ */ Ei(e);
  return me || Vl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ks(e) {
  const t = /* @__PURE__ */ Ei(e);
  return t.equals = vl, t;
}
function mc(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) ht(t[n]);
  }
}
function _a(e) {
  var t = ae, n = e.parent;
  if (!Ft && n !== null && e.v !== Ze && (n.f & 24576) !== 0)
    return Vo(), Oi(e), e.v;
  ln(n);
  var i = Ai;
  try {
    return mc(e), Ql(e);
  } finally {
    ln(t);
  }
}
function $i(e) {
  var t = e;
  if (Ma(t)) {
    var n = ke == null ? void 0 : ke.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && oa(i.deps, i.dv) ? (n.delete(t), eo(t, i)) : _a(t);
  }
}
function Zi(e) {
  var t = Je, n = t.get(e);
  if (n !== void 0 || et !== null && (e.f & 512) === 0 && (n = lu(e), n !== void 0))
    return n;
  var i = Ii, a = ke, s = V.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & Qn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !Ys((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && oa(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && oa(e.deps, e.dv)) n = e;
  else {
    var c, d;
    _a(e), n = (c = (d = a.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : et !== null && ou(e, n, i), n;
}
function bc(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), er(n), n.fn !== null && (n.teardown = Dn), tr(n), Us(n);
    }
  }
}
function _l(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && pi(t);
}
var yl, rt = null, Gn = null, H = null, Vi = null, ce = null;
function fs(e) {
  ce = e;
}
function ya(e) {
  var t = ce = {
    reverted_values: new Map(ce == null ? void 0 : ce.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: ce
  };
  for (const [n, i] of e != null ? e : []) t.reverted_values.set(n, i);
  return t;
}
function wl(e) {
  for (var t = ce; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var V = null, Je = null, ke = null, hs = null, Wi = /* @__PURE__ */ new Set(), Fn = /* @__PURE__ */ new Set(), Ti = !1, Ci = null, ea = null, kl = 0;
var Rn = null, La = 0, _c = 1, ta = null, gs = /* @__PURE__ */ new WeakMap(), Ia = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), bn = /* @__PURE__ */ new WeakMap(), wi = /* @__PURE__ */ new WeakMap(), yn = /* @__PURE__ */ new WeakMap(), gn = /* @__PURE__ */ new WeakMap(), ri = /* @__PURE__ */ new WeakMap(), ii = /* @__PURE__ */ new WeakMap(), Na = /* @__PURE__ */ new WeakMap(), bi = /* @__PURE__ */ new WeakMap(), Q = /* @__PURE__ */ new WeakSet(), En = class xl {
  constructor() {
    Rs(this, Q), ue(this, "id", _c++), ue(this, "started", !1), ue(this, "linked", !0), ue(this, "prev", null), ue(this, "next", null), ue(this, "async_deriveds", /* @__PURE__ */ new Map()), ue(this, "current", /* @__PURE__ */ new Map()), ue(this, "previous", /* @__PURE__ */ new Map()), ue(this, "records", null), ue(this, "folded", []), le(this, gs, /* @__PURE__ */ new Map()), le(this, Ia, /* @__PURE__ */ new Map()), le(this, bt, /* @__PURE__ */ new Map()), le(this, bn, []), le(this, wi, null), le(this, yn, /* @__PURE__ */ new Map()), le(this, gn, []), le(this, ri, /* @__PURE__ */ new Set()), le(this, ii, /* @__PURE__ */ new Set()), ue(this, "is_fork", !1), ue(this, "merged", null), ue(this, "merge_requests", /* @__PURE__ */ new Set()), le(this, Na, !1), le(this, bi, !1), Gn === null ? rt = Gn = this : (Gn.next = this, this.prev = Gn), Gn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (K(Q, this, ki).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!me) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (K(Q, this, ki).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!me) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || K(Q, this, ki).call(this, n)) return !1;
    for (var i = rt; i !== null; i = i.next)
      if (!(i !== this && !g(Na, i))) {
        for (const a of g(bt, i).keys()) if (this.is_blocked_by(a, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    g(ri, this).add(t), g(ii, this).delete(t);
  }
  unskip_effect(t) {
    (g(ri, this).delete(t) || !g(ii, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => g(ri, n).has(t)))) && this.revalidate_branch(t), g(ii, this).add(t);
  }
  unskip_new_effect(t) {
    g(ii, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var i = n.f;
      (i & 24576) === 0 && !K(Q, this, ki).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, ft), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = $c(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== Ze || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Wn) !== 0,
      assigned: (t.f & Qn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), Ft ? wl(t) : r !== void 0 && (ce == null || ce.reverted_values.set(t, r), ce == null || ce.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Qs(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Ns) !== 0
    };
    if (this.current.set(t, o), Fi) {
      var c;
      ((c = mn) !== null && c !== void 0 ? c : mn = /* @__PURE__ */ new Set()).add(t);
    }
    V == null || V.set(t, o), i && Ta(), Je == null || Je.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && Cc(t, o), i || (Rn = null, La = 0, this.mark(t, rn, s), Rn = null, Mr && Ai.size > 0 && Lc === 0 && Ic());
  }
  deactivate() {
    H = Vi = V = Je = ke = null;
  }
  flush() {
    var t = ya(this.previous);
    try {
      if (K(Q, this, mr).call(this), Wi.size > 0) for (const n of Wi)
        Wi.delete(n), n.linked && !g(bi, n) && K(Q, n, mr).call(n);
    } finally {
      kl = 0, hs = null, Ci = null, ea = null, ce = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    K(Q, this, Ml).call(this, g(Ia, this));
    for (const n of this.async_deriveds.values()) n.reject(Zt);
    K(Q, this, ia).call(this), (t = g(wi, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    me && (ve(Na, this, !0), K(Q, this, Sc).call(this), this.linked && this.prev !== null && K(Q, this, Tc).call(this));
  }
  increment(t) {
    var n;
    if (me) {
      var i = (n = g(bt, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(bt, this).set(t, i + 1);
    }
  }
  decrement(t) {
    me && (g(bn, this).push(t), !g(bi, this) && (ve(bi, this, !0), Nn(() => {
      ve(bi, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(gs, this).set(t, At != null && At.size ? At : null);
  }
  ondiscard(t) {
    g(Ia, this).set(t, At != null && At.size ? At : null);
  }
  settled() {
    var t;
    return ((t = g(wi, this)) !== null && t !== void 0 ? t : ve(wi, this, rl())).promise;
  }
  static ensure() {
    if (H === null) {
      const t = H = new xl();
      Vi === null && !Ti && Nn(() => {
        t.started || t.flush();
      });
    }
    return H;
  }
  activate() {
    if (H = this, ke = this, ta !== this.id && (ta = null), !me) {
      V = Je = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      V = Je = null;
      return;
    }
    V = new Map(this.current), Je = /* @__PURE__ */ new Map();
    for (let t = rt; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && K(Q, t, Tl).call(t, this)) this.folded.push(t);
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
      var s = Ri(), r = a.length;
      if (La += r, La > 1e5 && Rn === null && (Rn = /* @__PURE__ */ new Set()), Rn !== null) {
        if (Rn.has(t)) return;
        Rn.add(t);
      }
      for (var l = 0; l < r; l++) {
        var o = a[l], c = o.f;
        if (!(!s && o === ae)) {
          var d = (c & rn) === 0;
          if (Mr && (c & 131072) !== 0)
            this.is_fork || (d && ot(o, n), Ai.add(o));
          else if ((c & 2) !== 0) {
            d && ot(o, n);
            var h = o;
            Je == null || Je.delete(h), this.mark(h, ft, i);
          } else if (d) {
            var f = o;
            (c & 16) !== 0 && kt !== null && (ot(f, n), kt.add(f)), i !== null ? (ot(f, n), i.push(f)) : this.schedule(f, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (hs = t, ke !== null && ke !== this && t !== oe) {
      K(Q, this, na).call(this, t, (t.f & 2097152) !== 0 ? n : ft);
      return;
    }
    if (Vi !== this && oe === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        K(Q, this, na).call(this, t, ft);
        return;
      }
      n = ft;
    }
    K(Q, this, El).call(this, t, n);
  }
};
yl = En;
function gr() {
  if (!me) return !1;
  if (this.is_fork) return !0;
  for (const e of g(bt, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function ki(e) {
  return g(ri, this).has(e) || (e.f & 33554432) !== 0 && !g(ii, this).has(e);
}
function yc() {
  var e = [];
  for (const a of g(gn, this))
    if (!((a.f & 16384) !== 0 || (a.f & 6144) === 0)) {
      for (var t = a, n = !1; t.parent !== null; ) {
        t = t.parent;
        var i = t.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= sn;
        }
      }
      n || e.push(t);
    }
  return ve(gn, this, []), e;
}
function mr() {
  for (var e = this; e !== null; ) e = K(Q, e, wc).call(e);
}
function wc() {
  var e;
  if (H = Vi = this, g(bn, this).length > 0) {
    for (const v of g(bn, this)) {
      var t, n = (t = g(bt, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(bt, this).delete(v) : g(bt, this).set(v, n - 1);
    }
    g(bn, this).length = 0;
  }
  if (ce == null || ce.derived_cache.clear(), me && this.started && ta !== this.id && K(Q, this, Sl).call(this, this.current.keys()), this.started = !0, ta = this.id, g(yn, this).size > 0) {
    for (const [v, k] of g(yn, this)) K(Q, this, El).call(this, v, k);
    g(yn, this).clear();
  }
  this.activate();
  for (var i = Ci = [], a = [], s = ea = []; g(gn, this).length > 0; ) {
    kl++ > 1e3 && (K(Q, this, ia).call(this), Mc());
    for (const v of K(Q, this, yc).call(this)) try {
      K(Q, this, kc).call(this, v, i, a);
    } catch (k) {
      throw ms(v, !0), K(Q, this, gr).call(this) || this.discard(), k;
    }
    if (g(gn, this).length > 0) {
      for (const v of a) g(gn, this).push(v);
      for (const v of i) g(gn, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (H = null, s.length > 0) {
    var r = yl.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, ft);
  }
  if (Ci = null, ea = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, Pt).filter((k) => k !== this && k.linked && !k.is_fork).sort((k, S) => k.id - S.id);
    if (this.merge_requests.clear(), v.length > 0) {
      K(Q, this, ei).call(this, a), K(Q, this, ei).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (K(Q, c, br).call(c, l), l = c);
      }
      return l;
    }
  }
  if (K(Q, this, gr).call(this)) {
    K(Q, this, ei).call(this, a), K(Q, this, ei).call(this, i);
    for (const v of g(ri, this)) ms(v);
    return s.length > 0 ? H : null;
  }
  const d = K(Q, this, xc).call(this);
  if (d)
    return K(Q, this, ei).call(this, a), K(Q, this, ei).call(this, i), K(Q, d, br).call(d, this), d;
  if (me && Fn.size > 0)
    for (const v of Fn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  K(Q, this, $l).call(this, !0), K(Q, this, Ml).call(this, g(gs, this));
  var h = Fi, f = mn;
  try {
    Fi = !0;
    var _ = yr(a);
    He && _r !== null && _r(), yr(i, _);
  } finally {
    Fi = h, mn = f;
  }
  (e = g(wi, this)) === null || e === void 0 || e.resolve();
  var b = H;
  if (g(bt, this).size === 0 && (g(gn, this).length === 0 || b !== null) && K(Q, this, ia).call(this), me && this.commit_writes(), b !== null && ce !== null)
    for (const [v, k] of ce.reverted_values) {
      var x;
      ((x = b.previous.get(v)) === null || x === void 0 ? void 0 : x.wv) !== k.wv && ce.reverted_values.delete(v);
    }
  return b;
}
function Sl(e) {
  if (me) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const r of t) {
      var i = r.reactions;
      if (i !== null)
        for (const l of i) {
          var a = l.f;
          if ((a & 2) !== 0) {
            (a & 1024) !== 0 && ot(l, ft), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (a & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ft));
        }
    }
  }
}
function kc(e, t, n) {
  e.f ^= sn;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || K(Q, this, ki).call(this, i)) && i.fn !== null) {
      s ? i.f ^= sn : (a & 4) !== 0 ? t.push(i) : me && (a & 16777224) !== 0 ? n.push(i) : Ma(i) && pi(i);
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
function xc() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && K(Q, this, Tl).call(this, e)) return e;
  return null;
}
function Tl(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function br(e) {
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
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (a = e.records) === null || a === void 0 || a.delete(o), ca(o, s);
  }
  if (e.async_deriveds.clear(), g(bt, e).size > 0) {
    for (const [o, c] of g(bt, e)) {
      var r;
      g(bt, this).set(o, ((r = g(bt, this).get(o)) !== null && r !== void 0 ? r : 0) + c);
    }
    g(bt, e).clear();
  }
  if (g(bn, e).length > 0) {
    for (const o of g(bn, e)) g(bn, this).push(o);
    g(bn, e).length = 0;
  }
  if (g(yn, e).size > 0) {
    for (const [o, c] of g(yn, e)) K(Q, this, na).call(this, o, c);
    g(yn, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, K(Q, e, ia).call(e);
}
function na(e, t) {
  (t === 2048 || g(yn, this).get(e) !== 2048) && g(yn, this).set(e, t);
}
function ei(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (rn | ft);
    i !== 0 && (K(Q, this, na).call(this, n, n.dv === null ? ft : i), ot(n, sn));
  }
}
function Sc() {
  if (me) {
    for (let a = rt; a !== null; a = a.next)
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
          i && e ? a.discard() : t.length > 0 && (K(Q, a, Sl).call(a, t), Wi.add(a));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Ml(e) {
  Ki(() => {
    for (const [n, i] of e) {
      if (i === null) {
        n(this);
        continue;
      }
      var t = ya();
      for (const [a, s] of i) t.reverted_values.has(a) && t.reverted_values.set(a, s);
      try {
        n(this);
      } finally {
        ce = t.parent;
      }
    }
  }), e.clear();
}
function El(e, t) {
  (e.f & 2048) === 0 && ot(e, t), g(gn, this).push(e);
}
function $l(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && _s(r) && !_s(s);
        if (e && !n && (eo(s, r), (s.f & 4194304) !== 0))
          for (let l = rt; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(Zt);
            }
          }
        fu(s);
      }
      ca(s, r);
    }
  }
}
function Tc() {
  if (me) {
    var e = this.prev, t = rt;
    e.next = this.next, this.next === null ? Gn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = rt = this, this.id = t.id - 1;
  }
}
function ia() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? rt = t : e.next = t, t === null ? Gn = e : t.prev = e, this.linked = !1, K(Q, this, $l).call(this);
  }
}
var _r = null;
function Gs(e) {
  var t = Ti, n = ke !== H ? ke : null;
  Ti = !0;
  try {
    var i;
    for (e && (Gs(), i = e()); ; ) {
      if (cc(), H === null) return i;
      H.flush();
    }
  } finally {
    Ti = t, ke = n;
  }
}
function Mc() {
  if (0) {
    var e;
    for (const i of H.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    ec();
  } catch (i) {
    nn(i, hs);
  }
}
var Fi = !1, mn = null, kt = null, At = null;
function Ec(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function yr(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var a = e[i++];
    if ((a.f & 24576) === 0 && !(H != null && H.is_skipped(a)) && !Ec(a) && Ma(a)) {
      kt = /* @__PURE__ */ new Set();
      var s = Li;
      if (pi(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ql(a), (kt == null ? void 0 : kt.size) > 0) {
        var r = ce;
        t !== null && ya(t);
        var l = At;
        At = new Map(t);
        try {
          for (const d of kt) {
            if ((d.f & 24576) !== 0 || H != null && H.is_skipped(d)) continue;
            const h = [d];
            let f = d.parent;
            for (; f !== null; )
              kt.has(f) && (kt.delete(f), h.push(f)), f = f.parent;
            for (let _ = h.length - 1; _ >= 0; _--) {
              const b = h[_];
              (b.f & 24576) !== 0 || H != null && H.is_skipped(b) || pi(b);
            }
          }
        } finally {
          At = l, kt == null || kt.clear(), ce = r;
        }
      }
      if (Li !== s && H !== null && mn !== null) for (const d of mn) {
        var o = H.current.get(d);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(d, o);
        }
      }
    }
    mn == null || mn.clear();
  }
  return kt = null, t;
}
function $c(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Cc(e, t) {
  Ta(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Wn : e.f & ~Wn, (e.f & 2) !== 0 && (e.f |= Qn, Oi(e));
}
function Ac(e) {
  var t = V, n = Je, i = ke;
  V = Je = ke = null;
  try {
    e();
  } finally {
    V = t, Je = n, ke = i;
  }
}
function ms(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    ot(e, sn);
    for (var n = e.first; n !== null; )
      ms(n, t), n = n.next;
  }
}
function wr(e, t) {
  return e.label = t, Pc(e.v, t), e;
}
function Pc(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Do];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var Ai = /* @__PURE__ */ new Set();
var Lc = 0;
function Pi(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: ul,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function Y(e, t) {
  const n = Pi(e, t);
  return Vl(n), n;
}
// @__NO_SIDE_EFFECTS__
function qs(e, t = !1, n = !0) {
  const i = Pi(e);
  if (t || (i.equals = vl), ba && n && Ue !== null && Ue.l !== null) {
    var a, s;
    ((s = (a = Ue.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function Ui(e) {
  oe !== null && (!Ht || (oe.f & 131072) !== 0) && Ri() && (oe.f & 4325394) !== 0 && (zt === null || !zt.has(e)) && sc();
}
function I(e, t, n = !1) {
  return Ui(e), Pn(e, t, n);
}
function Pn(e, t, n = !1) {
  let i = n ? It(t) : t;
  return aa(e, i, ea);
}
function aa(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = V == null ? void 0 : V.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = En.ensure();
    if ((e.f & 67110914) === 2050 && _a(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ae !== null))
      var r, l, o;
    Ri() && ae !== null && (ae.f & 1024) !== 0 && (ae.f & 96) === 0 && (Ct === null ? su([e]) : Ct.push(e));
  } else Ft && wl(e);
  return t;
}
function Ic() {
  Ac(Nc);
}
function Nc() {
  for (const e of Ai) {
    (e.f & 1024) !== 0 && ot(e, ft);
    let t;
    try {
      t = Ma(e);
    } catch (n) {
      t = !0;
    }
    t && pi(e);
  }
  Ai.clear();
}
function kr(e) {
  Pn(e, e.v + 1);
}
var Bc = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Ba(e) {
  var t;
  return ((t = V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v;
}
function xr(e) {
  var t, n = Ft && e.wv <= Sa ? ce == null ? void 0 : ce.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v;
}
function It(e) {
  if (typeof e != "object" || e === null || Jn in e || ol in e) return e;
  const t = Ps(e);
  if (t !== sl && t !== Oo) return e;
  var n = /* @__PURE__ */ new Map(), i = Bi(e), a = /* @__PURE__ */ Y(0), s = null, r = zn, l = (f) => {
    if (zn === r) return f();
    var _ = oe, b = zn;
    Bt(null), Ar(r);
    var x = f();
    return Bt(_), Ar(b), x;
  };
  i && n.set("length", /* @__PURE__ */ Y(e.length, s));
  var o = "";
  let c = !1;
  function d(f) {
    if (!c) {
      c = !0, o = f, wr(a, `${o} version`);
      for (const [_, b] of n) wr(b, Oc(o, _));
      c = !1;
    }
  }
  var h = (f, _) => l(() => {
    var b = _ != null && _.writable ? _.value : Ze, x = /* @__PURE__ */ Y(b, s);
    try {
      x.v = It(b);
    } catch (v) {
    }
    return x;
  });
  return new Proxy(e, {
    defineProperty(f, _, b) {
      (!("value" in b) || b.configurable === !1 || b.enumerable === !1 || b.writable === !1) && ic(), Ui(a);
      var x = n.get(_);
      return x === void 0 ? l(() => {
        var v = /* @__PURE__ */ Y(b.value, s);
        return n.set(_, v), v;
      }) : Pn(x, b.value, !0), !0;
    },
    deleteProperty(f, _) {
      Ui(a);
      var b = n.get(_);
      return b === void 0 && _ in f && (b = h(_, Ln(f, _)), n.set(_, b)), b !== void 0 && (Pn(b, Ze), kr(a)), !0;
    },
    get(f, _, b) {
      var x;
      if (_ === Jn) return e;
      var v = n.get(_), k = _ in f;
      if (v === void 0 && (!k || !((x = Ln(f, _)) === null || x === void 0) && x.writable) && (v = l(() => {
        var $ = It(k ? f[_] : Ze), M = /* @__PURE__ */ Y($, s);
        return M;
      }), n.set(_, v)), v !== void 0) {
        var S = p(v);
        return S === Ze ? void 0 : S;
      }
      return Reflect.get(f, _, b);
    },
    getOwnPropertyDescriptor(f, _) {
      var b;
      (b = this.has) === null || b === void 0 || b.call(this, f, _);
      var x = Reflect.getOwnPropertyDescriptor(f, _), v = n.get(_);
      if (v !== void 0) {
        var k = p(v);
        if (k === Ze) return;
        if (x && "value" in x) x.value = k;
        else return {
          enumerable: !0,
          configurable: !0,
          value: k,
          writable: !0
        };
      }
      return x;
    },
    has(f, _) {
      var b;
      if (_ === Jn) return !0;
      var x = n.get(_), v = x === void 0 && Reflect.has(f, _);
      return x !== void 0 || (ae !== null || oe !== null) && (!v || !((b = Ln(f, _)) === null || b === void 0) && b.writable) ? (x === void 0 && (x = l(() => {
        var k = v ? It(f[_]) : Ze, S = /* @__PURE__ */ Y(k, s);
        return S;
      }), n.set(_, x)), p(x) !== Ze) : v;
    },
    set(f, _, b, x) {
      Ui(a);
      var v = n.get(_), k = _ in f;
      if (i && _ === "length") for (var S = b; S < Ba(v); S += 1) {
        var $ = n.get(S + "");
        $ === void 0 && S in f && ($ = h(S + "", Ln(f, S)), n.set(S + "", $)), $ !== void 0 && Pn($, Ze);
      }
      var M = Ln(f, _);
      if (v === void 0)
        (!k || M != null && M.writable) && (v = h(_, M), Pn(v, It(b)), n.set(_, v));
      else {
        k = Ba(v) !== Ze;
        var E = l(() => It(b));
        Pn(v, E);
      }
      if (M != null && M.set && M.set.call(x, b), !k) {
        if (i && typeof _ == "string") {
          var C = n.get("length"), R = Number(_);
          Number.isInteger(R) && R >= Ba(C) && Pn(C, R + 1);
        }
        kr(a);
      }
      return !0;
    },
    ownKeys(f) {
      p(a);
      var _ = Reflect.ownKeys(f).filter((v) => {
        var k = n.get(v);
        return k === void 0 || xr(k) !== Ze;
      });
      for (var [b, x] of n) xr(x) !== Ze && !(b in f) && _.push(b);
      return _;
    },
    setPrototypeOf() {
      ac();
    }
  });
}
function Oc(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Bc.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
function Sr(e) {
  try {
    if (e !== null && typeof e == "object" && Jn in e) return e[Jn];
  } catch (t) {
  }
  return e;
}
function Cl(e, t) {
  return Object.is(Sr(e), Sr(t));
}
var Tr, Rc;
var Al = fl, Pl = fl;
function Kc() {
  if (Tr === void 0) {
    Tr = window, Rc = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Al = Ln(t, "firstChild").get, Pl = Ln(t, "nextSibling").get, fr(e) && (e[ds] = void 0, e[us] = null, e[jo] = void 0, e.__e = void 0), fr(n) && (n[ji] = void 0);
  }
}
function sa() {
  return A ? A.createText("") : document.createTextNode("");
}
function Un() {
  return A ? A.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function kn(e) {
  return A ? A.getFirstChild(e) : Al.call(e);
}
// @__NO_SIDE_EFFECTS__
function on(e) {
  return A ? A.getNextSibling(e) : Pl.call(e);
}
function y(e, t) {
  if (!ie) return /* @__PURE__ */ kn(e);
  var n = /* @__PURE__ */ kn(pe);
  if (n === null) n = Vt(pe, sa());
  else if (t && cn(n) !== 3) {
    var i = sa();
    return Yn(n, i), _t(i), i;
  }
  return t && js(n), _t(n), n;
}
function ct(e, t = !1) {
  if (!ie) {
    var n = /* @__PURE__ */ kn(e);
    return qc(n) && Zn(n) === "" ? /* @__PURE__ */ on(n) : n;
  }
  if (t) {
    if (cn(pe) !== 3) {
      var i = sa();
      return pe && Yn(pe, i), _t(i), i;
    }
    js(pe);
  }
  return pe;
}
function _e(e, t = !1) {
  if (!ie) return /* @__PURE__ */ kn(e);
  var n = y(e, t);
  return m(e), n;
}
function u(e, t = 1, n = !1) {
  let i = ie ? pe : e;
  for (var a; t--; )
    a = i, i = /* @__PURE__ */ on(i);
  if (!ie) return i;
  if (n) {
    if (cn(i) !== 3) {
      var s = sa();
      return i === null ? a && Hc(a, s) : Yn(i, s), _t(s), s;
    }
    js(i);
  }
  return _t(i), i;
}
function Hs(e) {
  if (A) {
    for (var t = A.getFirstChild(e); t !== null; ) {
      var n = A.getNextSibling(t);
      A.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function Ll() {
  return !me && At === null ? !1 : (ae.f & Is) !== 0;
}
function Il(e, t, n) {
  return A ? A.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Xn() {
  return A ? A.createFragment() : document.createDocumentFragment();
}
function Gc(e = "") {
  return A ? A.createComment(e) : document.createComment(e);
}
function Ds(e, t, n = "") {
  if (A) {
    A.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function js(e) {
  if (A || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && cn(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function qc(e) {
  return A ? !!e && cn(e) === 8 : e instanceof Comment;
}
function cn(e) {
  if (e != null) {
    if (A) {
      const t = A.getNodeType(e);
      return zo[t];
    }
    return e.nodeType;
  }
}
function Js(e) {
  return A ? "" : e.nodeName;
}
function Nl(e) {
  return A ? A.getLastChild(e) : e.lastChild;
}
function Bl(e) {
  return A ? A.getParent(e) : e.parentNode;
}
function Vt(e, t) {
  return A ? (A.insert(e, t, null), t) : e.appendChild(t);
}
function Yn(e, t) {
  if (A) {
    var n = A.getParent(e);
    A.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Hc(e, t) {
  if (A) {
    var n = A.getParent(e), i = A.getNextSibling(e);
    A.insert(n, t, i);
    return;
  }
  e.after(t);
}
function zs(e) {
  if (A) {
    A.remove(e);
    return;
  }
  e.remove();
}
function Dc(e, t) {
  return A ? (A.remove(t), t) : e.removeChild(t);
}
function jc(e, t) {
  if (A) {
    A.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Zn(e) {
  return A ? A.getText(e) : e.nodeValue;
}
function Vs(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function Jc(e, t) {
  if (A) {
    Vs(A, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function zc(e, t) {
  if (A) {
    Vs(A, e, "checked", t);
    return;
  }
  e.checked = t;
}
function wa(e, t) {
  return A ? A.getAttribute(e, t) : e.getAttribute(t);
}
function Ws(e, t) {
  if (A) {
    A.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function bs(e, t) {
  return A ? A.hasAttribute(e, t) : e.hasAttribute(t);
}
function Vc(e, t) {
  A && pl("innerHTML"), e.innerHTML = t;
}
function Wc(e, t) {
  return A && pl("importNode"), document.importNode(e, t);
}
function Ol(e, t, n, i) {
  if (A) {
    A.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function Fc(e, t, n, i) {
  if (A) {
    A.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function Uc(e, t, n) {
  e.classList.toggle(t, n);
}
function Xc(e) {
  var t = ae;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  nn(e, t);
}
function nn(e, t) {
  if (e === In) throw e;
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
function Qc(e) {
  ae === null && (oe === null && Zo(e), Yo()), Ft && Qo(e);
}
function Yc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function un(e, t) {
  var n = ae;
  n !== null && (n.f & 8192) !== 0 && (e |= Ls);
  var i = {
    ctx: Ue,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | rn | 512,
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
    r: A
  }, a = i;
  if ((e & 4) !== 0)
    Ci !== null ? Ci.push(i) : En.ensure().schedule(i, rn);
  else if (t !== null) {
    try {
      pi(i);
    } catch (l) {
      throw ht(i), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && (a.f & 524288) === 0 && (a = a.first, (e & 16) !== 0 && (e & 65536) !== 0 && a !== null && (a.f |= ha));
  }
  if (a !== null && (a.parent = n, n !== null && Yc(a, n), oe !== null && (oe.f & 2) !== 0 && (e & 64) === 0)) {
    var s, r = oe;
    ((s = r.effects) !== null && s !== void 0 ? s : r.effects = []).push(a);
  }
  return i;
}
function Zc() {
  return oe !== null && !Ht;
}
function ka(e) {
  const t = un(8, null);
  return ot(t, sn), t.teardown = e, t;
}
function qe(e) {
  Qc("$effect");
  var t = ae.f;
  if (!oe && (t & 32) !== 0 && Ue !== null && !Ue.i) {
    var n, i = Ue;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return Rl(e);
}
function Rl(e) {
  return un(4 | qo, e);
}
var Mr = !1;
function eu(e) {
  En.ensure();
  const t = un(64 | hi, e);
  return () => {
    ht(t);
  };
}
function tu(e) {
  En.ensure();
  const t = un(64 | hi, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? gi(t, () => {
      ht(t), i(void 0);
    }) : (ht(t), i(void 0));
  });
}
function Kl(e) {
  return un(4, e);
}
function nu(e) {
  return un(Ns | hi, e);
}
function Fs(e, t = 0) {
  return un(8 | t, e);
}
function Te(e, t = [], n = [], i = []) {
  dc(i, t, n, (a) => {
    un(8, () => {
      e(...a.map(p));
    });
  });
}
function xa(e, t = 0) {
  var n = un(16 | t, e);
  return n;
}
function St(e) {
  return un(32 | hi, e);
}
function Gl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Ft, i = Sa, a = ce, s = oe;
    Cr(!0), Bt(null);
    try {
      t.call(null);
    } catch (r) {
      nn(r, e.parent);
    } finally {
      Cr(n, i), fs(a), Bt(s);
    }
  }
}
function Us(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    er(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : ht(n, t), n = i;
  }
}
function iu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && ht(t), t = n;
  }
}
function ht(e, t = !0) {
  var n = !1, i = He ? Tn(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (au(e.nodes.start, e.nodes.end), n = !0), e.f |= cs, Us(e, t && !n), tr(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    Gl(e);
  } finally {
    He && Mn(i);
  }
  e.f ^= cs, e.f |= ll;
  var s = e.parent;
  s !== null && s.first !== null && ql(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function au(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ on(e);
    zs(e), e = n;
  }
}
function ql(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function gi(e, t, n = !0) {
  var i = [];
  e.f |= 256, Hl(e, i, !0);
  var a = () => {
    n && ht(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var r = ce, l = () => {
      if (!--s) {
        var c = ce;
        try {
          r && (r.derived_cache.clear(), fs(r)), a();
        } finally {
          r && fs(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else a();
}
function Hl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= Ls;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var a = e.first; a !== null; ) {
      var s = a.next;
      if ((a.f & 64) === 0) {
        var r = (a.f & 65536) !== 0 || (a.f & 32) !== 0 && (e.f & 16) !== 0;
        Hl(a, t, r ? n : !1);
      }
      a = s;
    }
  }
}
function ra(e) {
  e.f &= -257, Dl(e, !0);
}
function Dl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= Ls;
    var i = me && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && En.ensure().schedule(e, ft);
    for (var a = e.first; a !== null; ) {
      var s = a.next, r = (a.f & 65536) !== 0 || (a.f & 32) !== 0;
      Dl(a, r ? t : !1), a = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Xs(e, t) {
  if (e.nodes) {
    var n = He ? Tn(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ on(i);
        Vt(t, i), i = s;
      }
    } finally {
      He && Mn(n);
    }
  }
}
var Oa = null;
function Er(e) {
  ie && /* @__PURE__ */ kn(e) !== null && Hs(e);
}
var $r = !1;
function jl() {
  $r || ($r = !0, Ol(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[Si]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function la(e) {
  var t = oe, n = ae;
  Bt(null), ln(null);
  try {
    return e();
  } finally {
    Bt(t), ln(n);
  }
}
function Jl(e, t, n, i = n) {
  e.addEventListener(t, () => la(n));
  const a = e[Si];
  a ? e[Si] = () => {
    a(), i(!0);
  } : e[Si] = () => i(!0), jl();
}
var Ft = !1, Sa = 0;
function Cr(e, t = Li) {
  Ft = e, Sa = t;
}
var zl = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, oe = null, Ht = !1;
function Bt(e) {
  oe = e;
}
var ae = null;
function ln(e) {
  ae = e;
}
var zt = null;
function Vl(e) {
  if (oe !== null && (!me && (oe.f & 2097152) !== 0 || (oe.f & 2) !== 0)) {
    var t;
    ((t = zt) !== null && t !== void 0 ? t : zt = /* @__PURE__ */ new Set()).add(e);
  }
}
var ze = null, xt = 0, wn = null, Ct = null;
function su(e) {
  Ct = e;
}
var Li = 1, Hn = 0, zn = Hn;
function Ar(e) {
  zn = e;
}
var an = 0, et = null, Ii = 0;
function Ta() {
  an !== 0 && (et == null || et.clear(), Ii++);
}
function ru() {
  an = 0, et = null;
}
function lu(e) {
  if (et !== null) {
    var t = et.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function ou(e, t, n) {
  et !== null && n === Ii && et.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Qs(e = !1) {
  return e || Ta(), ++Li;
}
function Wl(e) {
  var t;
  return V === null ? ($i(e), e.wv) : (e.f & 2) !== 0 ? Zi(e).wv : ((t = V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function oa(e, t) {
  if (e !== null) {
    if (an !== 0 && V !== null) {
      var n;
      an += t.length, an > 1e5 && ((n = et) !== null && n !== void 0 || (et = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (Wl(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Ys(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var a = e[i];
    if ((a.f & 2) === 0) {
      if (Wl(a) > t) return !0;
      continue;
    }
    var s = a;
    if (V === null ? $i(a) : s = Zi(a), s.wv > t) {
      if (s === a ? (a.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Ys(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function Fl(e) {
  return (e.f & 4194320) !== 0 && (ke == null ? void 0 : ke.get_record(e)) || e;
}
function Ma(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ys(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = Fl(e), i = n.deps, a = n.dv;
    if (a === null) return !0;
    if (V === null) {
      var s = an !== 0, r = Ii;
      if (s && (an += a.length, an > 1e5)) {
        var l;
        if ((l = et) !== null && l !== void 0 || (et = /* @__PURE__ */ new Map()), (t & 512) === 0 && et.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var d = i[o];
        if ($i(d), d.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === Ii && (et == null || et.set(e, null));
    } else if (!oa(i, a)) return !0;
  }
  return (t & 512) !== 0 && ot(e, sn), !1;
}
function Ul(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!me && zt !== null && zt.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), Ul(l, t, n);
      } else t === s && H.schedule(t, n === void 0 ? rn : ft);
    }
}
var tt = null, Wt = !1;
function Bn(e) {
  Wt && e && la(() => e.abort(vs));
}
function ca(e, t, n = !1) {
  if (!(!Wt || !(t != null && t.ac))) {
    for (var i = rt; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === ke || Zs(H, i)))) return;
    }
    Bn(t.ac), t.ac = null;
  }
}
function cu(e, t) {
  var n, i = H, a = (t & 2) !== 0;
  if (!(a && Ft)) {
    var s = i === null || !i.is_fork;
    ca(e, ke == null || (n = ke.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? V === null || s && _s(e) : s) && Bn(e.ac);
    for (var r = rt; r !== null; r = r.next) {
      var l;
      Zs(i, r) && ca(e, (l = r.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function Xl(e) {
  Bn(e.ac), e.ac = tt;
}
function _s({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function Zs(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (V === null || t.previous.size === 0 || e.folded.includes(t));
}
function er(e) {
  if (!Wt || (e.f & 134217728) === 0) return !1;
  e.f ^= Ho, Bn(e.ac), e.ac = null;
  for (var t = rt; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (Bn(i.ac), i.ac = null);
  }
  return !0;
}
function uu(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ke !== null && ke === H;
}
function Ql(e) {
  const t = H;
  var n = ze, i = xt, a = wn, s = Ct, r = oe, l = zt, o = Ue, c = Ht, d = zn, h = e.f;
  ze = null, xt = 0, wn = null, Ct = null, oe = (h & 96) === 0 ? e : null, zt = null, vi(e.ctx), Ht = !1, zn = ++Hn;
  var f = tt;
  tt = null, Wt && (h & 134217728) !== 0 && cu(e, h);
  try {
    e.f |= hr;
    var _ = e.fn, b = _();
    if (e.f |= Is, Pr(e, h, b, !1), Ri() && Ct !== null && !Ht && (ze !== null || xt > 0) && (e.f & 6146) === 0) for (var x = 0; x < Ct.length; x++) Ul(Ct[x], e);
    if (r !== null && r !== e) {
      if (Hn++, r.deps !== null) for (let S = 0; S < i; S += 1) r.deps[S].rv = Hn;
      if (n !== null) for (const S of n) S.rv = Hn;
      Ct !== null && (s === null ? s = Ct : s.push(...Ct));
    }
    return b;
  } catch (S) {
    var v = S;
    try {
      v = Xc(S);
    } finally {
      Pr(e, h, v, v === S);
    }
    return v;
  } finally {
    var k = tt == null ? void 0 : tt.signal;
    Wt && t !== null && k !== void 0 && k.addEventListener("abort", () => {
      if (H !== null) {
        const S = Pt(t);
        S !== H && S.linked && !S.is_fork && H.merge_requests.add(S);
      }
    }), e.f ^= hr, ze = n, xt = i, wn = a, Ct = s, oe = r, zt = l, vi(o), Ht = c, zn = d, tt = f;
  }
}
function Pr(e, t, n, i) {
  var a = e.deps, s = xt + (ze === null ? 0 : ze.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    Bn(tt);
    return;
  }
  if (Wt && tt !== null && (e.f & 134217728) === 0 && (Bn(tt), tt = null), (t & 2) !== 0 && Ft) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < xt ? a[o] : ze[o - xt];
      l = Math.max(l, so(c));
    }
    zl = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & Qn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && V === null && rt !== null && rt.next !== null && Zl(e, t), ze === null && V === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) r[d] = a[d].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && Yl(e, n, i), Wt && (e.ac || tt) && Xl(e);
    return;
  }
  du(e, t, s, n, i);
}
function Yl(e, t, n) {
  var i = e.f & ~Qn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Qs(!0), i = n ? i | Wn : i & ~Wn), e.f = i, Oi(e);
}
function du(e, t, n, i, a) {
  var s = uu(t);
  if (V !== null && (t & 2) !== 0) {
    var r = V.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (ze !== null || xt !== (l == null ? void 0 : l.length)) {
    var c;
    o = xt === 0 ? ze : l.slice(0, xt).concat((c = ze) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && V === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var f = o[h];
    d[h] = vu(f), V !== null && (t & 2) !== 0 && (d[h] !== f.wv || (f.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && V !== null && (t & 2) !== 0 && Zl(e, t);
  var _ = s || to(e), b = Zc() && (e.f & 512) !== 0, x = e.edges;
  if (s && x !== null) {
    if (ze !== null) {
      e.edges = x = x.slice();
      for (f of ze) if (!fi.call(x, f)) {
        var v, k;
        x.push(f), b && ((k = (v = f).reactions) !== null && k !== void 0 ? k : v.reactions = []).push(e);
      }
    }
  } else if (!_ && x === l) {
    if (x !== null) for (h = xt; h < x.length; h++) ua(e, x[h]);
    if (b && ze !== null) {
      var S, $;
      for (f of ze) (($ = (S = f).reactions) !== null && $ !== void 0 ? $ : S.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var M, E = new Set(o);
    if (_) for (var C = rt; C !== null; C = C.next) {
      var R, O;
      for (f of (R = (O = C.records) === null || O === void 0 || (O = O.get(e)) === null || O === void 0 ? void 0 : O.deps) !== null && R !== void 0 ? R : []) E.add(f);
    }
    var X = _ ? Array.from(E) : o;
    for (f of (M = x) !== null && M !== void 0 ? M : []) E.delete(f) || ua(e, f);
    if (b) {
      var fe, be;
      for (f of E) ((be = (fe = f).reactions) !== null && be !== void 0 ? be : fe.reactions = []).push(e);
    }
    e.edges = X;
  }
  if (s) {
    var xe, Z = ke;
    ((xe = Z.records) !== null && xe !== void 0 ? xe : Z.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: a,
      wv: pu(e, Z, i, a),
      ac: tt
    } : {
      deps: o,
      dv: d,
      ac: tt
    });
  } else if (e.deps = o, e.dv = d, Wt && (e.ac || tt) && Xl(e), (t & 2) !== 0) {
    var he;
    Yl(e, i, a), ke == null || (he = ke.records) === null || he === void 0 || he.delete(e);
  }
}
function Zl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = Wt ? e.ac : null, s = a !== null && H !== null && H.is_fork && !a.signal.aborted, r = rt; r !== null; r = r.next) {
      var l;
      if (r !== ke && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || Zs(H, r))) {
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
function vu(e) {
  var t;
  if (V === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Je.get(e);
    return i !== void 0 ? i.wv : (n = wn == null ? void 0 : wn.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function pu(e, t, n, i) {
  if (!i) {
    var a = t.get_record(e);
    if (a !== void 0 && !a.e && e.equals.call(a, n)) return a.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Qs(!0);
}
function eo(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | Wn : i.f & ~Wn) & ~Qn, Oi(i);
  }
  Wt && Bn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function to(e) {
  for (var t = rt; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function fu(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || to(e))) {
    for (var i of t) (n === null || !fi.call(n, i)) && ua(e, i);
    e.edges = n;
  }
}
function no(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  fi.call(i, t) || i.push(t);
}
function ua(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = No.call(n, e);
    if (i !== -1) {
      var a = n.length - 1;
      a === 0 ? n = t.reactions = null : (n[i] = n[a], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (ze === null || !fi.call(ze, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Je == null || Je.delete(s)), s.v !== Ze && Oi(s), Wt && er(s)) {
      var r;
      Ta(), ot(s, rn), s.dv = null;
      for (var l = rt; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
      Je == null || Je.delete(s);
    }
    bc(s), tr(s);
  }
}
function tr(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) ua(e, t[n]);
}
function pi(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    ot(e, sn);
    var n = ae;
    ae = e;
    var i = He ? Tn(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? iu(e) : Us(e), Gl(e);
      var l = Ql(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = Li, 0)
        for (var o of e.edges) ;
    } finally {
      ae = n, He && Mn(i);
    }
  }
}
async function hu() {
  if (me) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Gs();
}
function p(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  Oa == null || Oa.add(e);
  var a = null;
  if (oe !== null && !Ht && !(ae !== null && (ae.f & 16384) !== 0) && (zt === null || !zt.has(e))) {
    i = n && (e.f & 512) === 0 && (oe.f & 512) !== 0;
    var s = oe.deps;
    if ((oe.f & 2097152) !== 0)
      e.rv < Hn && (e.rv = Hn, ze === null && s !== null && s[xt] === e ? xt++ : ze === null ? ze = [e] : ze.push(e));
    else {
      a = oe;
      var r = oe.edges;
      (r === null || !fi.call(r, e)) && (oe.edges = r === null ? [e] : [...r, e]), no(e, oe);
    }
  }
  if (0) {
    if (!Ht && ke === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Ht && tracing_expressions !== null && oe !== null && tracing_expressions.reaction === oe && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Ft) {
    var d = ao(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (n) {
    var f = e, _ = (f.f & Is) === 0;
    if (i && (f.f |= 512), (t & 512) === 0 && !_ && an === 0) {
      an = 1;
      try {
        V === null ? $i(f) : h = Zi(f);
      } finally {
        ru();
      }
    } else V === null ? $i(f) : h = Zi(f);
    if (h !== void 0 && (f.f & 512) === 0 && oe !== null && !Ht && (oe.f & 2097152) !== 0) {
      var b, x = ((b = wn) !== null && b !== void 0 ? b : wn = /* @__PURE__ */ new Map()).get(f);
      wn.set(f, x === void 0 || x === h.wv ? h.wv : -1);
    }
    i && !_ && (_l(f), io(f));
  } else V !== null && (h = V.get(e));
  if (a !== null && gu(a, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function gu(e, t, n) {
  var i = Fl(e), a = i.deps;
  i.dv !== null && (a === null || !fi.call(a, t)) && (i.deps = a === null ? [t] : [...a, t], i.dv.push(n));
}
function io(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      no(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (_l(t), io(t));
}
function ao(e) {
  var t, n, i, a = e.wv > Sa || ce == null ? void 0 : ce.reverted_values.get(e);
  if ((e.f & 2) === 0) return a;
  var s = e, r = (ce != null ? ce : ya()).derived_cache, l = r.get(s);
  if (l !== void 0) return l;
  var o = a != null ? a : V == null ? void 0 : V.get(s), c = o === void 0 ? (s.f & Qn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, h = (t = s.deps) !== null && t !== void 0 ? t : [], f = c || d !== null, _ = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : h.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var b = 0; f && b < _; b++) {
    var x = so(h[b]);
    f = d === null ? x <= o.wv : x === d[b];
  }
  return f ? l = o : (_a(s), l = zl, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function so(e) {
  var t, n;
  return ((t = (n = ao(e)) !== null && n !== void 0 ? n : V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ki(e) {
  var t = Ht;
  try {
    return Ht = !0, e();
  } finally {
    Ht = t;
  }
}
var mu = [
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
], ap = [
  ...mu,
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
], bu = ["touchstart", "touchmove"];
function _u(e) {
  return bu.includes(e);
}
var yu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], sp = [
  ...yu,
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
], li = /* @__PURE__ */ Symbol("events"), Xi = /* @__PURE__ */ Symbol("propagation stopped at"), ro = /* @__PURE__ */ new Set(), ys = /* @__PURE__ */ new Set();
function wu(e, t, n, i = {}) {
  var a = A != null;
  function s(...r) {
    if (a) return la(() => n == null ? void 0 : n.apply(this, r));
    var l = r[0];
    if (i.capture || ws.call(t, l), i.capture || l[Xi] !== t) return la(() => n == null ? void 0 : n.call(this, l));
  }
  return Ol(t, e, s, i), s;
}
function lo(e, t, n, i, a) {
  var s = {
    capture: i,
    passive: a
  }, r = wu(e, t, n, s);
  A == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ka(() => {
    Fc(t, e, r, s);
  });
}
function q(e, t, n) {
  var i;
  ((i = t[li]) !== null && i !== void 0 ? i : t[li] = {})[e] = n;
}
function $n(e) {
  for (var t = 0; t < e.length; t++) ro.add(e[t]);
  for (var n of ys) n(e);
}
var Gi = /* @__PURE__ */ new Map();
function ku(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if (!t.has(s)) {
        t.add(s);
        var r = _u(s);
        for (const c of [e, document]) {
          var l = Gi.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Gi.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, ws, { passive: r }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(pa(ro)), ys.add(n), () => {
    for (var i of t) for (const r of [e, document]) {
      var a = Gi.get(r), s = a.get(i);
      --s == 0 ? (r.removeEventListener(i, ws), a.delete(i), a.size === 0 && Gi.delete(r)) : a.set(i, s);
    }
    ys.delete(n);
  };
}
var Ra = null, Ka = !1;
function ws(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Xi] === n)) {
    i || delete e[Xi];
    var a = n.ownerDocument, s = e.type, r = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = r[0] || e.target;
    Ra = e, Ka || (Ka = !0, setTimeout(() => {
      Ka = !1, Ra = null;
    }));
    var o = 0, c = Ra === e && e[li];
    if (c) {
      var d = r.indexOf(c);
      if (d !== -1 && (n === document || n === window)) {
        e[li] = n;
        return;
      }
      var h = r.indexOf(n);
      if (h === -1) return;
      d <= h && (o = d);
    }
    if (l = r[o] || e.target, l !== n) {
      fa(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || a;
        }
      });
      var f = oe, _ = ae;
      Bt(null), ln(null);
      try {
        for (var b, x = []; l !== null && l !== n; ) {
          try {
            var v, k = (v = l[li]) === null || v === void 0 ? void 0 : v[s];
            k != null && (!l.disabled || e.target === l) && k.call(l, e);
          } catch (S) {
            b ? x.push(S) : b = S;
          }
          if (e.cancelBubble) {
            i || (e[Xi] = n);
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
        l = null, e[li] = n, delete e.currentTarget, Bt(f), ln(_);
      }
    }
  }
}
var ti, Ga = ((ti = globalThis) === null || ti === void 0 || (ti = ti.window) === null || ti === void 0 ? void 0 : ti.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function xu(e) {
  var t;
  return (t = Ga == null ? void 0 : Ga.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Su(e) {
  var t = Il("template");
  return Vc(t, xu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function ci(e, t) {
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
      return ci(pe, null), pe;
    i === void 0 && (i = Su(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ kn(i)));
    var s = Wc(i, !0);
    return n ? ci(/* @__PURE__ */ kn(s), Nl(s)) : ci(s, s), s;
  };
}
function Ea() {
  if (ie)
    return ci(pe, null), pe;
  var e = Xn(), t = Gc(""), n = Un();
  return Vt(e, t), Vt(e, n), ci(t, n), e;
}
function G(e, t) {
  if (ie) {
    var n = ae;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = pe), ma();
    return;
  }
  e !== null && Yn(e, t);
}
var Tu = ha | hi, oo = !1, tn = /* @__PURE__ */ new WeakMap(), ks = /* @__PURE__ */ new WeakMap(), _n = /* @__PURE__ */ new WeakMap(), Ni = /* @__PURE__ */ new WeakMap(), st = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), qi = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakSet(), Mu = class {
  constructor(e, t, n, i) {
    var a, s;
    Rs(this, We), ue(this, "parent", void 0), ue(this, "is_pending", !1), ue(this, "transform_error", void 0), le(this, tn, void 0), le(this, ks, ie ? pe : null), le(this, _n, void 0), le(this, Ni, void 0), le(this, st, void 0), le(this, Dt, null), le(this, qt, null), le(this, jt, null), le(this, oi, null), ue(this, "local_pending_count", 0), le(this, qi, !1), le(this, Hi, []), ue(this, "effect_pending", null), ue(this, "effect_pending_subscriber", null), ve(tn, this, e), ve(_n, this, t), ve(Ni, this, (r) => {
      var l = ae;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = ae.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), ve(st, this, xa(() => {
      if (ie) {
        const r = Bs(g(ks, this));
        ma();
        const l = me && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          K(We, this, $u).call(this, o);
        } else l ? K(We, this, Cu).call(this) : K(We, this, Eu).call(this);
      } else K(We, this, uo).call(this);
      if (me && t.pending) return () => {
        Fn.delete(this);
      };
    }, Tu)), ie && ve(tn, this, pe);
  }
  defer_effect(e) {
    g(Hi, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(Dt, this));
  }
  reveal() {
    if (this.is_pending = !1, me && Fn.delete(this), g(qt, this) && gi(g(qt, this), () => {
      ve(qt, this, null);
    }), g(oi, this)) {
      var e = He ? Tn(g(st, this).r) : null;
      try {
        Yn(g(tn, this), g(oi, this)), ve(oi, this, null);
      } finally {
        He && Mn(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g(Hi, this))
      ot(t, rn), e.push(t);
    g(Hi, this).length = 0;
  }
  update_effect_pending(e) {
    me && (this.local_pending_count += e, !(!this.effect_pending || g(qi, this)) && (ve(qi, this, !0), Nn(() => {
      ve(qi, this, !1), this.effect_pending && aa(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === In || !oo || !g(_n, this).onerror && !g(_n, this).failed) throw e;
    me && (H != null && H.is_fork) ? (g(Dt, this) && H.skip_effect(g(Dt, this)), g(qt, this) && H.skip_effect(g(qt, this)), g(jt, this) && H.skip_effect(g(jt, this)), H.oncommit(() => {
      K(We, this, Vn).call(this) || K(We, this, Lr).call(this, e);
    })) : K(We, this, Lr).call(this, e);
  }
};
function Eu() {
  var e = ie;
  try {
    ve(Dt, this, St(() => g(Ni, this).call(this, g(tn, this))));
  } catch (t) {
    e && Nt(!0), this.error(t);
  }
}
function $u(e) {
  const t = g(_n, this).failed, { reset: n, invoke_onerror: i } = K(We, this, co).call(this, e);
  Nn(i), t && ve(jt, this, St(() => {
    t(g(tn, this), () => e, () => n);
  }));
}
function co(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!K(We, this, Vn).call(this)) {
      if (t) {
        Uo();
        return;
      }
      t = !0, n && rc(), g(jt, this) !== null && gi(g(jt, this), () => {
        ve(jt, this, null);
      }), K(We, this, nr).call(this, () => {
        K(We, this, uo).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!K(We, this, Vn).call(this))
        try {
          var s, r;
          n = !0, (s = (r = g(_n, this)).onerror) === null || s === void 0 || s.call(r, e, i), n = !1;
        } catch (l) {
          nn(l, g(st, this) && g(st, this).parent);
        }
    }
  };
}
function Vn() {
  return (g(st, this).f & (ll | cs)) !== 0;
}
function Cu() {
  const e = g(_n, this).pending;
  !me || !e || (this.is_pending = !0, ve(qt, this, St(() => e(g(tn, this)))), Nn(() => {
    if (!K(We, this, Vn).call(this)) {
      var t = He ? Tn(g(st, this).r) : null, n = ve(oi, this, Xn()), i = Un();
      Vt(n, i);
      try {
        ve(Dt, this, K(We, this, nr).call(this, () => St(() => g(Ni, this).call(this, i))));
        var a = En.ensure();
        !me || this.is_ready(a) ? this.reveal() : Fn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          nn(r, g(st, this).parent);
        }
      } finally {
        He && Mn(t);
      }
    }
  }));
}
function uo() {
  try {
    this.local_pending_count = 0, ve(Dt, this, St(() => {
      g(Ni, this).call(this, g(tn, this));
    }));
    const n = me ? g(_n, this).pending : void 0;
    var e = En.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ve(oi, this, Xn());
      Xs(g(Dt, this), t), ve(qt, this, St(() => n(g(tn, this)))), Fn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function nr(e) {
  var t = ae, n = oe, i = Ue;
  ln(g(st, this)), Bt(g(st, this)), vi(g(st, this).ctx);
  var a = He ? Tn(g(st, this).r) : null;
  try {
    return En.ensure(), e();
  } finally {
    ln(t), Bt(n), vi(i), He && Mn(a);
  }
}
function Lr(e) {
  if (!oo) return;
  me && this.is_pending && (this.is_pending = !1, Fn.delete(this)), g(Dt, this) && (ht(g(Dt, this)), ve(Dt, this, null)), g(qt, this) && (ht(g(qt, this)), ve(qt, this, null)), g(jt, this) && (ht(g(jt, this)), ve(jt, this, null)), ie && (_t(g(ks, this)), W(), _t(Qi()));
  let t = g(_n, this).failed;
  const n = (i) => {
    if (K(We, this, Vn).call(this)) return;
    const { reset: a, invoke_onerror: s } = K(We, this, co).call(this, i);
    s(), t && !K(We, this, Vn).call(this) && ve(jt, this, K(We, this, nr).call(this, () => {
      try {
        return St(() => {
          var r = ae;
          r.b = this, r.f |= 128, t(g(tn, this), () => i, () => a);
        });
      } catch (r) {
        return nn(r, g(st, this).parent), null;
      }
    }));
  };
  Nn(() => {
    if (!K(We, this, Vn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        nn(a, g(st, this) && g(st, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => nn(a, g(st, this) && g(st, this).parent)) : n(i);
    }
  });
}
var Ir = !0;
function de(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[ji]) !== null && n !== void 0 ? n : e[ji] = Zn(e)) && (e[ji] = i, jc(e, `${i}`));
}
function Oe(e, t) {
  return vo(e, t);
}
function Au(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = ie, s = pe;
  try {
    for (var r = /* @__PURE__ */ kn(i); r && (cn(r) !== 8 || Zn(r) !== "["); ) r = /* @__PURE__ */ on(r);
    if (!r) throw In;
    Nt(!0), _t(r);
    const l = vo(e, {
      ...t,
      anchor: r
    });
    return me && H !== null && H.commit_writes(), Nt(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== In && console.warn("Failed to hydrate: ", l), t.recover === !1 && tc(), Hs(i), Nt(!1), Oe(e, t);
  } finally {
    Nt(a), _t(s);
  }
}
function vo(e, t) {
  if (He && t.renderer) {
    var n = Tn(t.renderer);
    try {
      return Nr(e, t);
    } finally {
      Mn(n);
    }
  }
  return Nr(e, t);
}
function Nr(e, { target: t, anchor: n, props: i = {}, events: a, context: s, intro: r = !0, transformError: l, renderer: o }) {
  var c = void 0, d = tu(() => {
    var h = n != null ? n : Vt(t, Un());
    new Mu(h, { pending: () => {
    } }, (_) => {
      xn({});
      var b = Ue;
      if (s && (b.c = s), a && (i.$$events = a), ie && ci(_, null), Ir = r, c = e(_, i) || Os(), Ir = !0, ie && (ae.nodes.end = pe, pe === null || cn(pe) !== 8 || Zn(pe) !== "]"))
        throw ga(), In;
      Sn();
    }, l);
    var f = o ? null : ku(t);
    return () => {
      if (f == null || f(), h !== n) {
        var _ = Bl(h);
        _ && Dc(_, h);
      }
    };
  });
  return xs.set(c, d), c;
}
var xs = /* @__PURE__ */ new WeakMap();
function Pu(e, t) {
  const n = xs.get(e);
  return n ? (xs.delete(e), n(t)) : Promise.resolve();
}
var Cn = /* @__PURE__ */ new WeakMap(), An = /* @__PURE__ */ new WeakMap(), hn = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap(), qa = /* @__PURE__ */ new WeakMap(), Ha = /* @__PURE__ */ new WeakMap(), Da = /* @__PURE__ */ new WeakMap(), ja = /* @__PURE__ */ new WeakMap(), Lu = class {
  constructor(e, t = !0) {
    ue(this, "anchor", void 0), le(this, Cn, /* @__PURE__ */ new Map()), le(this, An, /* @__PURE__ */ new Map()), le(this, hn, /* @__PURE__ */ new Map()), le(this, _i, /* @__PURE__ */ new Set()), le(this, qa, !0), le(this, Ha, null), le(this, Da, (n) => {
      if (g(Cn, this).has(n)) {
        var i = He ? Tn(g(Ha, this)) : null;
        try {
          var a = g(Cn, this).get(n), s = g(An, this).get(a);
          if (s)
            ra(s), g(_i, this).delete(a);
          else {
            var r = g(hn, this).get(a);
            r && (ra(r.effect), g(An, this).set(a, r.effect), g(hn, this).delete(a), zs(Nl(r.fragment)), Yn(this.anchor, r.fragment), s = r.effect, s.f &= ~jn);
          }
          g(ja, this).call(this, n);
          for (const [l, o] of g(An, this)) {
            if (l === a || g(_i, this).has(l)) continue;
            const c = () => {
              if (Array.from(g(Cn, this).values()).includes(l)) {
                var d = Xn();
                Xs(o, d), Vt(d, Un()), g(hn, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else ht(o);
              g(_i, this).delete(l), g(An, this).delete(l);
            };
            g(qa, this) || !s ? (g(_i, this).add(l), gi(o, c, !1)) : c();
          }
        } finally {
          He && Mn(i);
        }
      }
    }), le(this, ja, (n) => {
      for (const a of g(Cn, this).keys()) (a === n || !a.linked) && g(Cn, this).delete(a);
      const i = Array.from(g(Cn, this).values());
      for (const [a, s] of g(hn, this)) i.includes(a) || (ht(s.effect), g(hn, this).delete(a));
    }), this.anchor = e, ve(qa, this, t), ve(Ha, this, A);
  }
  ensure(e, t) {
    var n = H, i = Ll();
    if (t && !g(An, this).has(e) && !g(hn, this).has(e))
      if (i) {
        var a = Xn(), s = Un();
        Vt(a, s);
        var r = St(() => t(s));
        r.f |= jn, n.unskip_new_effect(r), g(hn, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(An, this).set(e, St(() => t(this.anchor)));
    if (g(Cn, this).set(n, e), i) {
      for (const [l, o] of g(An, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(hn, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g(Da, this)), n.ondiscard(g(ja, this));
    } else
      ie && (this.anchor = pe), g(Da, this).call(this, n);
  }
};
function Qe(e, t, n = !1) {
  var i;
  ie && (i = pe, ma());
  var a = new Lu(e), s = n ? ha : 0;
  function r(l, o) {
    if (ie) {
      var c = Bs(i);
      if (l !== parseInt(c.substring(1))) {
        var d = Qi();
        _t(d), a.anchor = d, Nt(!1), a.ensure(l, o), Nt(!0);
        return;
      }
    }
    a.ensure(l, o);
  }
  xa(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, r(c, o);
    }), l || r(-1, null);
  }, s);
}
var Br = [...` 	
\r\f \v\uFEFF`];
function Iu(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var a of Object.keys(n)) if (n[a]) i = i ? i + " " + a : a;
    else if (i.length)
      for (var s = a.length, r = 0; (r = i.indexOf(a, r)) >= 0; ) {
        var l = r + s;
        (r === 0 || Br.includes(i[r - 1])) && (l === i.length || Br.includes(i[l])) ? i = (r === 0 ? "" : i.substring(0, r)) + i.substring(l + 1) : r = l;
      }
  }
  return i === "" ? null : i;
}
function po(e, t) {
  return t;
}
function Nu(e, t, n) {
  for (var i = [], a = t.length, s, r = 0; r < a; r++) {
    let h = t[r];
    gi(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var f = e.outrogroups;
          Ss(e, pa(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else i.push(h);
    }, !1);
  }
  if (i.length === a) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = Bl(o);
      Hs(c), Vt(c, o), e.items.clear();
    }
    Ss(e, t, !l);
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
function fo(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function Ss(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? fo(e) : void 0, a = 0; a < t.length; a++) {
    var s = t[a];
    if (i != null && i.has(s)) {
      s.f |= jn;
      const r = Xn();
      Xs(s, r), s !== e.effect.last && (Gt(e, s.prev, s.next), Gt(e, e.effect.last, s), Gt(e, s, null));
    } else ht(t[a], n);
  }
}
function Bu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var Or = /* @__PURE__ */ new WeakMap(), Rr = {};
function Kr() {
  var e = Or.get(A != null ? A : Rr);
  if (e) return e;
  var t = Un();
  if (A) {
    var n = Xn();
    Vt(n, t);
  }
  return Or.set(A != null ? A : Rr, t), t;
}
function Jt(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = A;
  if (o) {
    var d = e;
    r = ie ? _t(/* @__PURE__ */ kn(d)) : Vt(d, Un());
  }
  ie && ma();
  var h = null, f = /* @__PURE__ */ Ks(() => {
    var $ = n();
    return Bi($) ? $ : $ == null ? [] : pa($);
  }), _ = /* @__PURE__ */ new Map(), b = !0;
  function x($) {
    if ((S.effect.f & 16384) === 0) {
      var M = He ? Tn(c) : null;
      try {
        S.pending.delete($);
        var E = p(f);
        S.fallback = h, Ou(S, E, r, t, i), h !== null && (E.length === 0 ? (h.f & 33554432) === 0 ? ra(h) : (h.f ^= jn, xi(h, null, r)) : gi(h, () => {
          h = null;
        }));
      } finally {
        He && Mn(M);
      }
      k();
    }
  }
  function v($) {
    S.pending.delete($), (S.effect.f & 16384) === 0 && k();
  }
  function k() {
    for (var $, M = S.effect.last; M !== null; ) {
      var E = M.prev;
      if ((M.f & 32) !== 0 && M !== h) {
        var C;
        if ((M.f & 33554432) === 0) break;
        (C = $) !== null && C !== void 0 || ($ = fo(S)), !$.has(M) && !Bu(S, M) && ht(M);
      }
      M = E;
    }
  }
  var S = {
    effect: xa(() => {
      var $ = p(f), M = $.length;
      let E = !1;
      ie && Bs(r) === "[!" != (M === 0) && (r = Qi(), _t(r), Nt(!1), E = !0);
      for (var C = /* @__PURE__ */ new Set(), R = H, O = Ll(), X = 0; X < M; X += 1) {
        ie && cn(pe) === 8 && Zn(pe) === "]" && (r = pe, E = !0, Nt(!1));
        var fe = $[X], be = i(fe, X);
        if (0)
          var xe;
        var Z = b ? null : l.get(be);
        Z ? (Z.v && aa(Z.v, fe), Z.i && aa(Z.i, X), O && R.unskip_effect(Z.e)) : (Z = Ru(l, b ? r : Kr(), fe, be, X, a, t, n), b || (Z.e.f |= jn, O && R.unskip_new_effect(Z.e)), l.set(be, Z)), C.add(be);
      }
      if (M === 0 && s && !h && (b ? h = St(() => s(r)) : (h = St(() => s(Kr())), h.f |= jn, O && R.unskip_new_effect(h))), O && h !== null && (M === 0 ? R.unskip_effect(h) : R.skip_effect(h)), M > C.size && Xo("", "", ""), ie && M > 0 && _t(Qi()), !b)
        if (_.set(R, C), O) {
          for (const [he, Re] of l) C.has(he) || R.skip_effect(Re.e);
          R.oncommit(x), R.ondiscard(v);
        } else x(R);
      E && Nt(!0), p(f);
    }),
    flags: t,
    items: l,
    pending: _,
    outrogroups: null,
    fallback: h
  };
  b = !1, ie && (r = pe);
}
function yi(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Ou(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = yi(e.effect.first), c, d = null, h, f = [], _ = [], b, x, v, k;
  if (s) {
    for (k = 0; k < r; k += 1)
      if (b = t[k], x = a(b, k), v = l.get(x).e, (v.f & 33554432) === 0) {
        var S, $;
        (S = v.nodes) === null || S === void 0 || (S = S.a) === null || S === void 0 || S.measure(), (($ = h) !== null && $ !== void 0 ? $ : h = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (k = 0; k < r; k += 1) {
    if (b = t[k], x = a(b, k), v = l.get(x).e, e.outrogroups !== null) for (const ye of e.outrogroups)
      ye.pending.delete(v), ye.done.delete(v);
    if ((v.f & 8192) !== 0 && (ra(v), s)) {
      var M, E;
      (M = v.nodes) === null || M === void 0 || (M = M.a) === null || M === void 0 || M.unfix(), ((E = h) !== null && E !== void 0 ? E : h = /* @__PURE__ */ new Set()).delete(v);
    }
    if ((v.f & 33554432) !== 0)
      if (v.f ^= jn, v === o) xi(v, null, n);
      else {
        var C = d ? d.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Gt(e, d, v), Gt(e, v, C), xi(v, C, n), d = v, f = [], _ = [], o = yi(d.next);
        continue;
      }
    if (v !== o) {
      if (c !== void 0 && c.has(v)) {
        if (f.length < _.length) {
          var R = _[0], O;
          d = R.prev;
          var X = f[0], fe = f[f.length - 1];
          for (O = 0; O < f.length; O += 1) xi(f[O], R, n);
          for (O = 0; O < _.length; O += 1) c.delete(_[O]);
          Gt(e, X.prev, fe.next), Gt(e, d, X), Gt(e, fe, R), o = R, d = fe, k -= 1, f = [], _ = [];
        } else
          c.delete(v), xi(v, o, n), Gt(e, v.prev, v.next), Gt(e, v, d === null ? e.effect.first : d.next), Gt(e, d, v), d = v;
        continue;
      }
      for (f = [], _ = []; o !== null && o !== v; ) {
        var be;
        ((be = c) !== null && be !== void 0 ? be : c = /* @__PURE__ */ new Set()).add(o), _.push(o), o = yi(o.next);
      }
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && f.push(v), d = v, o = yi(v.next);
  }
  if (e.outrogroups !== null) {
    for (const ye of e.outrogroups) if (ye.pending.size === 0) {
      var xe;
      Ss(e, pa(ye.done)), (xe = e.outrogroups) === null || xe === void 0 || xe.delete(ye);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var Z = [];
    if (c !== void 0)
      for (v of c) (v.f & 8192) === 0 && Z.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && Z.push(o), o = yi(o.next);
    var he = Z.length;
    if (he > 0) {
      var Re = (i & 4) !== 0 && r === 0 ? n : null;
      if (s) {
        var Le, Ye;
        for (k = 0; k < he; k += 1) {
          var ut, Ke = (ut = Z[k].nodes) === null || ut === void 0 ? void 0 : ut.a;
          Ke == null || Ke.measure(), Ke == null || Ke.capture_size();
        }
        for (k = 0; k < he; k += 1) (Le = Z[k].nodes) === null || Le === void 0 || (Le = Le.a) === null || Le === void 0 || Le.set_position();
        for (k = 0; k < he; k += 1) (Ye = Z[k].nodes) === null || Ye === void 0 || (Ye = Ye.a) === null || Ye === void 0 || Ye.set_transform();
      }
      Nu(e, Z, Re);
    }
  }
  s && Nn(() => {
    if (h !== void 0)
      for (v of h) {
        var ye;
        (ye = v.nodes) === null || ye === void 0 || (ye = ye.a) === null || ye === void 0 || ye.apply();
      }
  });
}
function Ru(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ qs(n, !1, !1) : Pi(n) : null, c = (r & 2) !== 0 ? Pi(a) : null;
  return {
    v: o,
    i: c,
    e: St(() => (s(t, o != null ? o : n, c != null ? c : a, l), () => {
      e.delete(i);
    }))
  };
}
function xi(e, t, n) {
  if (e.nodes)
    for (var i = e.nodes.start, a = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; i !== null; ) {
      var r = /* @__PURE__ */ on(i);
      if (Yn(s, i), i === a) return;
      i = r;
    }
}
function Gt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Lt(e, t, n, i, a, s) {
  var r = e[ds];
  if (ie || r !== n || r === void 0 || He && A !== null) {
    var l = Iu(n, i, s);
    (!ie || l !== wa(e, "class")) && (l == null ? Ws(e, "class") : t ? e.className = l : Ds(e, "class", l)), e[ds] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && Uc(e, o, c);
  }
  return s;
}
function ho(e, t) {
  if (A) {
    Vs(A, e, "selected", t);
    return;
  }
  t ? bs(e, "selected") || Ds(e, "selected", "") : Ws(e, "selected");
}
function Ku(e, t) {
  var n = e.__defaultValue, i = e.multiple, a = i ? n != null ? n : [] : null;
  if (!(i && !Bi(a))) {
    var s = e.selectedIndex, r = t && i ? new Set(e.selectedOptions) : null;
    for (var l of e.options) {
      var o = ui(l);
      ho(l, i ? a.includes(o) : Cl(o, n));
    }
    if (t)
      if (r !== null) for (l of e.options) {
        var c = r.has(l);
        l.selected !== c && (l.selected = c);
      }
      else e.selectedIndex !== s && (e.selectedIndex = s);
  }
}
function go(e, t, n = !1) {
  if (e.multiple) {
    if (t == null) return;
    if (!Bi(t)) return Fo();
    for (var i of e.options) i.selected = t.includes(ui(i));
    return;
  }
  for (i of e.options) {
    var a = ui(i);
    if (Cl(a, t)) {
      i.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function Gu(e) {
  var t = new MutationObserver((n) => {
    n.every(Hu) || ("__defaultValue" in e && Ku(e, !1), "__value" in e && go(e, e.__value));
  });
  t.observe(e, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"]
  }), ka(() => {
    t.disconnect();
  });
}
function qu(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet(), a = !0;
  Jl(e, "change", (s) => {
    var r = s ? "[selected]" : ":checked", l;
    if (e.multiple) l = [].map.call(e.querySelectorAll(r), ui);
    else {
      var o, c = (o = e.querySelector(r)) !== null && o !== void 0 ? o : e.querySelector("option:not([disabled])");
      l = c && ui(c);
    }
    n(l), e.__value = l, H !== null && i.add(H);
  }), Kl(() => {
    var s = t();
    if (!(e === document.activeElement && i.has(ke))) {
      if (go(e, s, a), a && s === void 0) {
        var r = e.querySelector(":checked");
        r !== null && (s = ui(r), n(s));
      }
      e.__value = s, a = !1;
    }
  });
}
function ui(e) {
  return "__value" in e ? e.__value : e.value;
}
function Hu(e) {
  if (e.target.closest("selectedcontent") !== null) return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((n) => n.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
var Du = /* @__PURE__ */ Symbol("is custom element"), ju = /* @__PURE__ */ Symbol("is html"), Ju = Jo ? "link" : "LINK";
function da(e) {
  if (ie) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, bs(e, "value")) {
          var i = e.value;
          Fe(e, "value", null), e.value = i;
        }
        if (bs(e, "checked")) {
          var a = e.checked;
          Fe(e, "checked", null), e.checked = a;
        }
      }
    };
    e[Si] = n, Nn(n), jl();
  }
}
function Ja(e, t) {
  var n = ir(e);
  n.value === (n.value = t != null ? t : void 0) || A == null && typeof t == "string" && e.value === t || Jc(e, t);
}
function zu(e, t) {
  var n = ir(e);
  n.checked !== (n.checked = t != null ? t : void 0) && zc(e, t);
}
function Fe(e, t, n, i) {
  var a = ir(e);
  if (ie && (a[t] = wa(e, t), t === "src" || t === "srcset" || t === "href" && Js(e) === Ju)) {
    i || Fu(e, t, n != null ? n : "");
    return;
  }
  var s = a[t];
  s !== (a[t] = n) && (n == null ? Ws(e, t) : typeof n != "string" && Wu(e).has(t) ? e[t] = n : ie && (typeof n == "number" || typeof n == "boolean") && s === String(n) || Ds(e, t, n));
}
function ir(e) {
  var t;
  return (t = e[us]) !== null && t !== void 0 ? t : e[us] = {
    [Du]: Js(e).includes("-"),
    [ju]: A == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var Gr = /* @__PURE__ */ new Map(), Vu = /* @__PURE__ */ new Set();
function Wu(e) {
  if (A) return Vu;
  var t = wa(e, "is"), n = t || Js(e), i = Gr.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && Gr.set(n, i);
  for (var a, s = e, r = Element.prototype; r !== s; ) {
    a = Bo(s);
    for (var l in a) a[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    s = Ps(s);
  }
  return i;
}
function Fu(e, t, n) {
  var i;
}
function Ts(e, t) {
  return e === t || A != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function qr(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Uu(e, t) {
  if (A != null) return !0;
  var n = qr(e.srcset), i = qr(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (Ts(n[r][0], a) || Ts(a, n[r][0])));
}
function mo(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Jl(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = za(e) ? Va(s) : s, n(s), H !== null && i.add(H), await hu(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (ie && e.defaultValue !== e.value || Ki(t) == null && e.value) && (n(za(e) ? Va(e.value) : e.value), H !== null && i.add(H)), Fs(() => {
    var a = t();
    e === document.activeElement && i.has(ke) || za(e) && a === Va(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a != null ? a : "");
  });
}
function za(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Va(e) {
  return e === "" ? null : +e;
}
var bo, ai = /* @__PURE__ */ new WeakMap(), va = /* @__PURE__ */ new WeakMap(), Wa = /* @__PURE__ */ new WeakMap(), Hr = /* @__PURE__ */ new WeakSet(), _o = class {
  constructor(e) {
    Rs(this, Hr), le(this, ai, /* @__PURE__ */ new WeakMap()), le(this, va, void 0), le(this, Wa, void 0), ve(Wa, this, e);
  }
  observe(e, t) {
    var n = g(ai, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(ai, this).set(e, n), K(Hr, this, Xu).call(this).observe(e, g(Wa, this)), () => {
      var i = g(ai, this).get(e);
      i.delete(t), i.size === 0 && (g(ai, this).delete(e), g(va, this).unobserve(e));
    };
  }
};
bo = _o;
function Xu() {
  var e;
  return (e = g(va, this)) !== null && e !== void 0 ? e : ve(va, this, new ResizeObserver((t) => {
    for (var n of t) {
      bo.entries.set(n.target, n);
      for (var i of g(ai, this).get(n.target) || []) i(n);
    }
  }));
}
ue(_o, "entries", /* @__PURE__ */ new WeakMap());
function Fa(e, t) {
  return e === t || (e == null ? void 0 : e[Jn]) === t;
}
function di(e = Os(), t, n, i) {
  var a = Ue.r, s = ae;
  return Kl(() => {
    var r, l;
    return Fs(() => {
      r = l, l = (i == null ? void 0 : i()) || [], Ki(() => {
        Fa(n(...l), e) || (t(e, ...l), r && Fa(n(...r), e) && t(null, ...r));
      });
    }), () => {
      let o = s;
      for (; o !== a && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && Fa(n(...l), e) && t(null, ...l);
      }, d = o.teardown;
      o.teardown = () => {
        c(), d == null || d();
      };
    };
  }), e;
}
function yo(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), Dn;
  const i = Ki(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var ni = [];
function Qu(e, t = Dn) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function a(l) {
    if (dl(e, l) && (e = l, n)) {
      const o = !ni.length;
      for (const c of i)
        c[1](), ni.push(c, e);
      if (o) {
        for (let c = 0; c < ni.length; c += 2) ni[c][0](ni[c + 1]);
        ni.length = 0;
      }
    }
  }
  function s(l) {
    a(l(e));
  }
  function r(l, o = Dn) {
    const c = [l, o];
    return i.add(c), i.size === 1 && (n = t(a, s) || Dn), l(e), () => {
      i.delete(c), i.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: a,
    update: s,
    subscribe: r
  };
}
function Yu(e) {
  let t;
  return yo(e, (n) => t = n)(), t;
}
var Di = !1, Ms = /* @__PURE__ */ Symbol("unmounted");
function Zu(e, t, n) {
  var i;
  const a = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ qs(void 0),
    unsubscribe: Dn
  };
  if (a.store !== e && !(Ms in n))
    if (a.unsubscribe(), a.store = e != null ? e : null, e == null)
      a.source.v = void 0, a.unsubscribe = Dn;
    else {
      var s = !0;
      a.unsubscribe = yo(e, (r) => {
        s ? a.source.v = r : I(a.source, r);
      }), s = !1;
    }
  return e && Ms in n ? Yu(e) : p(a.source);
}
function ed() {
  const e = {};
  function t() {
    ka(() => {
      for (var n in e) e[n].unsubscribe();
      fa(e, Ms, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function td(e) {
  var t = Di;
  try {
    return Di = !1, [e(), Di];
  } finally {
    Di = t;
  }
}
function nd(e, t, n, i) {
  var a = !ba || (n & 2) !== 0, s = (n & 8) !== 0, r = (n & 16) !== 0, l = i, o = !0, c = void 0, d = () => {
    if (r && a) {
      var C;
      return (C = c) !== null && C !== void 0 || (c = /* @__PURE__ */ Ei(i)), p(c);
    }
    return o && (o = !1, l = r ? Ki(i) : i), l;
  };
  let h;
  if (s) {
    var f, _, b = Jn in e || cl in e;
    h = (f = (_ = Ln(e, t)) === null || _ === void 0 ? void 0 : _.set) !== null && f !== void 0 ? f : b && t in e ? (C) => e[t] = C : void 0;
  }
  var x, v = !1;
  s ? [x, v] = td(() => e[t]) : x = e[t], x === void 0 && i !== void 0 && (x = d(), h && (a && nc(t), h(x)));
  var k;
  if (a ? k = () => {
    var C = e[t];
    return C === void 0 ? d() : (o = !0, C);
  } : k = () => {
    var C = e[t];
    return C !== void 0 && (l = void 0), C === void 0 ? l : C;
  }, a && (n & 4) === 0) return k;
  if (h) {
    var S = e.$$legacy;
    return (function(C, R) {
      return arguments.length > 0 ? ((!a || !R || S || v) && h(R ? k() : C), C) : k();
    });
  }
  var $ = !1, M = ((n & 1) !== 0 ? Ei : Ks)(() => ($ = !1, k()));
  s && p(M);
  var E = ae;
  return (function(C, R) {
    if (arguments.length > 0) {
      const O = R ? p(M) : a && s ? It(C) : C;
      return I(M, O), $ = !0, l !== void 0 && (l = O), C;
    }
    return Ft && $ || (E.f & 16384) !== 0 ? M.v : p(M);
  });
}
function id(e) {
  return new ad(e);
}
var Kn = /* @__PURE__ */ new WeakMap(), Yt = /* @__PURE__ */ new WeakMap(), ad = class {
  constructor(e) {
    var t, n;
    le(this, Kn, void 0), le(this, Yt, void 0);
    var i = /* @__PURE__ */ new Map(), a = (l, o) => {
      var c = /* @__PURE__ */ qs(o, !1, !1);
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
        return o === cl ? !0 : (p((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var d;
        return I((d = i.get(o)) !== null && d !== void 0 ? d : a(o, c), c), Reflect.set(l, o, c);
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
    ve(Yt, this, e.hydrate ? Au(e.component, r) : Oe(e.component, r)), !me && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Gs(), ve(Kn, this, s.$$events);
    for (const l of Object.keys(g(Yt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || fa(this, l, {
        get() {
          return g(Yt, this)[l];
        },
        set(o) {
          g(Yt, this)[l] = o;
        },
        enumerable: !0
      });
    g(Yt, this).$set = (l) => {
      Object.assign(s, l);
    }, g(Yt, this).$destroy = () => {
      Pu(g(Yt, this));
    };
  }
  $set(e) {
    g(Yt, this).$set(e);
  }
  $on(e, t) {
    g(Kn, this)[e] = g(Kn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return g(Kn, this)[e].push(n), () => {
      g(Kn, this)[e] = g(Kn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    g(Yt, this).$destroy();
  }
}, sd;
typeof HTMLElement == "function" && (sd = class extends HTMLElement {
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
          const s = Il("slot");
          i !== "default" && (s.name = i), G(a, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = rd(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const a = this.$$g_p(i.name);
        a in this.$$d || (this.$$d[a] = Ua(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = id({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = eu(() => {
        Fs(() => {
          this.$$r = !0;
          for (const a of pr(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[a]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[a] = this.$$c[a];
            const s = Ua(a, this.$$d[a], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ua(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return pr(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ua(e, t, n, i) {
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
function rd(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Kc();
if (typeof window != "undefined") {
  var Dr, Xa, jr, Qa;
  ((Xa = (Dr = (Qa = (jr = globalThis).__svelte) !== null && Qa !== void 0 ? Qa : jr.__svelte = {}).v) !== null && Xa !== void 0 ? Xa : Dr.v = /* @__PURE__ */ new Set()).add("5");
}
var Jr = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, ld = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, zr = [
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
    run: () => ld("#toggle-search")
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
    run: () => Jr("#btn-migrate-sqlite")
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
    run: () => Jr("#tts-open-btn")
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
function od(e) {
  const t = e.trim().toLowerCase();
  return t ? zr.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : zr;
}
var cd = /* @__PURE__ */ j('<span class="cp-hint svelte-43etrz"> </span>'), ud = /* @__PURE__ */ j('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), dd = /* @__PURE__ */ j('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), vd = /* @__PURE__ */ j('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function pd(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ Y(!1), i = /* @__PURE__ */ Y(""), a = /* @__PURE__ */ Y(0), s = /* @__PURE__ */ Y(void 0);
  const r = /* @__PURE__ */ en(() => od(p(i)));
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
    p(n) && (b.key === "Escape" ? (b.preventDefault(), o()) : b.key === "ArrowDown" ? (b.preventDefault(), I(a, (p(a) + 1) % Math.max(p(r).length, 1))) : b.key === "ArrowUp" ? (b.preventDefault(), I(a, (p(a) - 1 + Math.max(p(r).length, 1)) % Math.max(p(r).length, 1))) : b.key === "Enter" && (b.preventDefault(), c(p(a))));
  }
  qe(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var h = Ea(), f = ct(h), _ = (b) => {
    var x = vd(), v = y(x), k = u(v, 2), S = y(k);
    da(S), di(S, (M) => I(s, M), () => p(s));
    var $ = u(S, 2);
    Jt($, 23, () => p(r), (M) => M.id, (M, E, C) => {
      var R = ud(), O = y(R);
      let X;
      var fe = y(O), be = _e(fe, !0), xe = u(fe, 2), Z = (he) => {
        var Re = cd(), Le = _e(Re, !0);
        Te(() => de(Le, p(E).keywords)), G(he, Re);
      };
      Qe(xe, (he) => {
        p(E).keywords && he(Z);
      }), m(O), m(R), Te(() => {
        X = Lt(O, 1, "cp-item svelte-43etrz", null, X, { active: p(C) === p(a) }), Fe(O, "aria-selected", p(C) === p(a)), de(be, p(E).title);
      }), lo("mouseenter", O, () => I(a, p(C), !0)), q("click", O, () => c(p(C))), G(M, R);
    }, (M) => {
      var E = dd();
      G(M, E);
    }), m($), W(2), m(k), m(x), q("click", v, o), q("input", S, () => I(a, 0)), mo(S, () => p(i), (M) => I(i, M)), G(b, x);
  };
  Qe(f, (b) => {
    p(n) && b(_);
  }), G(e, h), Sn();
}
$n(["click", "input"]);
var ar = Qu([]), fd = 0;
function Vr(e, t, n) {
  return new Promise((i) => {
    ar.update((a) => [...a, {
      id: ++fd,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function hd(e) {
  ar.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var gd = /* @__PURE__ */ j('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), md = /* @__PURE__ */ j('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), bd = /* @__PURE__ */ j('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function _d(e, t) {
  xn(t, !0);
  const n = () => Zu(ar, "$confirmQueue", i), [i, a] = ed();
  let s = /* @__PURE__ */ Y(""), r = /* @__PURE__ */ Y(void 0), l = /* @__PURE__ */ Y(void 0), o = /* @__PURE__ */ Y(void 0), c = null;
  const d = /* @__PURE__ */ en(() => {
    var E;
    return (E = n()[0]) !== null && E !== void 0 ? E : null;
  }), h = /* @__PURE__ */ en(() => {
    var E;
    return ((E = p(d)) === null || E === void 0 ? void 0 : E.type) === "prompt";
  });
  function f(E) {
    hd(E), I(s, "");
  }
  function _() {
    p(d) && f(p(h) ? p(s) : !0);
  }
  function b() {
    p(d) && f(p(h) ? null : !1);
  }
  qe(() => {
    const E = p(d), C = p(l);
    if (C) {
      if (!E) {
        if (c = null, C.open) {
          const O = window.__jarvisCloseModalDialog;
          typeof O == "function" ? O(C) : C.close();
        }
        return;
      }
      if (!C.open) {
        const O = window.__jarvisOpenModalDialog;
        typeof O == "function" ? O(C) : typeof C.showModal == "function" ? C.showModal() : C.setAttribute("open", "");
      }
      if (c !== E.id)
        if (c = E.id, E.type === "prompt") {
          var R;
          I(s, (R = E.defaultValue) !== null && R !== void 0 ? R : "", !0), queueMicrotask(() => {
            var O, X;
            (O = p(r)) === null || O === void 0 || O.focus(), (X = p(r)) === null || X === void 0 || X.select();
          });
        } else queueMicrotask(() => {
          var O;
          return (O = p(o)) === null || O === void 0 ? void 0 : O.focus();
        });
    }
  }), qe(() => {
    const E = p(l);
    if (!(!E || !p(d)))
      return E.__jarvisCloseHandler = b, () => {
        E.__jarvisCloseHandler === b && (E.__jarvisCloseHandler = null);
      };
  });
  function x(E) {
    E.preventDefault(), b();
  }
  function v(E) {
    E.target === p(l) && b();
  }
  function k(E) {
    E.key === "Enter" ? (E.preventDefault(), _()) : E.key === "Escape" && (E.preventDefault(), b());
  }
  var S = bd(), $ = y(S), M = (E) => {
    var C = md(), R = y(C), O = _e(R, !0), X = u(R, 2), fe = (he) => {
      var Re = gd();
      da(Re), di(Re, (Le) => I(r, Le), () => p(r)), mo(Re, () => p(s), (Le) => I(s, Le)), G(he, Re);
    };
    Qe(X, (he) => {
      p(h) && he(fe);
    });
    var be = u(X, 2), xe = y(be), Z = u(xe, 2);
    di(Z, (he) => I(o, he), () => p(o)), m(be), m(C), Te(() => de(O, p(d).message)), q("click", xe, b), q("click", Z, _), G(E, C);
  };
  Qe($, (E) => {
    p(d) && E(M);
  }), m(S), di(S, (E) => I(l, E), () => p(l)), Te(() => {
    var E;
    return Fe(S, "aria-label", ((E = p(d)) === null || E === void 0 ? void 0 : E.message) || "Xác nhận");
  }), lo("cancel", S, x), q("click", S, v), q("keydown", S, k), G(e, S), Sn(), a();
}
$n(["click", "keydown"]);
var yd = /* @__PURE__ */ j("<!> <!> <!>", 1);
function wd(e) {
  var t = yd(), n = ct(t);
  var i = u(n, 2);
  pd(i, {});
  var a = u(i, 2);
  _d(a, {}), G(e, t);
}
var sr = "jarvis_agent_traces", rr = [
  sr,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var kd = 2592e6, xd = /* @__PURE__ */ new Set([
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
]), Sd = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function si(e) {
  let t = String(e == null ? "" : e);
  for (const n of Sd)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function lr() {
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
function Td(e) {
  return xd.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Es(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return si(e);
  if (Array.isArray(e)) return e.map((n) => Es(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, a] of Object.entries(e))
      Td(i) || (n[i] = Es(a, t + 1));
    return n;
  }
  return e;
}
function Md(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: si(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = si(String(e.tool))), e.result != null && (t.result = si(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Es(e.args)), e.model != null && (t.model = si(String(e.model))), e.sessionId != null && (t.sessionId = si(String(e.sessionId))), t;
}
function Ed(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function wo(e, t = Date.now()) {
  const n = t - kd, i = e.filter(Ed).map(Md).filter(Boolean).filter((a) => !Number.isFinite(a.ts) || a.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function $d() {
  const e = lr();
  if (!e) return [];
  for (const t of rr) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const a = wo(i);
    try {
      e.setItem(sr, JSON.stringify(a));
    } catch (s) {
    }
    return a;
  } catch (n) {
    return [];
  }
  return [];
}
function Cd(e) {
  const t = lr(), n = wo(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(sr, i);
    for (const a of rr) try {
      t.setItem(a, i);
    } catch (s) {
    }
  } catch (i) {
  }
  return n;
}
function Ad() {
  const e = lr();
  if (e) for (const t of rr) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var $s = 280, Cs = 560, ko = 360, Wr = "jarvis_side_panel_width", Fr = "jarvis_side_panel_open", As = /* @__PURE__ */ new Set();
function Pd(e, t, n, i) {
  try {
    const a = Number(localStorage.getItem(e));
    if (Number.isFinite(a) && a >= n && a <= i) return a;
  } catch (a) {
  }
  return t;
}
function Ld(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Id() {
  const e = It({
    rightPanelOpen: Ld(Fr, !1),
    rightPanelWidth: Pd(Wr, ko, $s, Cs),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: $d()
  }), t = () => {
    const i = { ...e };
    As.forEach((a) => {
      try {
        a(i);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(Wr, String(e.rightPanelWidth)), localStorage.setItem(Fr, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(Cs, Math.max($s, Math.round(i))), n(), t();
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
        Cd(e.agentTrace);
      } catch (a) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Ad();
      } catch (i) {
      }
      t();
    }
  };
}
var Ee = Id();
function xo(e) {
  return As.add(e), () => As.delete(e);
}
function Nd() {
  return { ...Ee.state };
}
var Bd = {
  min: $s,
  max: Cs,
  default: ko
}, Od = /* @__PURE__ */ j('<span>Dừng</span> <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"></use></svg>', 1), Rd = /* @__PURE__ */ j('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Kd = /* @__PURE__ */ j('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Gd(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ Y(null), i = /* @__PURE__ */ en(() => Ee.state.composerSending);
  function a() {
    const v = p(n);
    v && (v.style.height = "auto", v.style.height = Math.min(v.scrollHeight, 150) + "px");
  }
  function s() {
    var v, k;
    const S = p(n);
    if (S) {
      try {
        localStorage.setItem("jarvis_draft", S.value);
      } catch ($) {
      }
      a(), (v = (k = window).updateTokenCount) === null || v === void 0 || v.call(k);
    }
  }
  function r(v) {
    const k = p(n);
    if (k && v.key === "Enter") {
      var S, $;
      const C = k.value.trim();
      if (C.startsWith("/") && (!((S = ($ = window).executeChatSlashCommand) === null || S === void 0) && S.call($, C))) {
        var M, E;
        v.preventDefault(), k.value = "", k.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (R) {
        }
        (M = (E = window).updateTokenCount) === null || M === void 0 || M.call(E);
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
  qe(() => {
    var v, k;
    if (p(n)) {
      try {
        p(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (S) {
      }
      a(), (v = (k = window).updateTokenCount) === null || v === void 0 || v.call(k);
    }
  }), qe(() => {
    const v = (k) => {
      const S = k.detail;
      typeof S != "string" || !p(n) || (p(n).value = S, p(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), qe(() => {
    const v = () => {
      var k, S;
      if (p(n)) {
        p(n).value = "", p(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch ($) {
        }
        (k = (S = window).updateTokenCount) === null || k === void 0 || k.call(S);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = Kd(), d = y(c);
  di(d, (v) => I(n, v), () => p(n));
  var h = u(d, 2);
  let f;
  var _ = y(h), b = (v) => {
    var k = Od();
    W(2), G(v, k);
  }, x = (v) => {
    var k = Rd();
    W(2), G(v, k);
  };
  Qe(_, (v) => {
    p(i) ? v(b) : v(x, -1);
  }), m(h), m(c), Te(() => f = Lt(h, 1, "svelte-1wgvafh", null, f, { "send-danger": p(i) })), q("input", d, s), q("keydown", d, r), q("click", h, l), G(e, c), Sn();
}
$n([
  "input",
  "keydown",
  "click"
]);
var qd = /* @__PURE__ */ j('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Hd = /* @__PURE__ */ j('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Dd = /* @__PURE__ */ j('<div class="citation-source-meta"> </div>'), jd = /* @__PURE__ */ j('<pre class="citation-source-passage"> </pre>'), Jd = /* @__PURE__ */ j('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), zd = /* @__PURE__ */ j('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), Vd = /* @__PURE__ */ j('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), Wd = /* @__PURE__ */ j('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), Fd = /* @__PURE__ */ j(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), Ud = /* @__PURE__ */ j('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Ur = /* @__PURE__ */ j("<li><code> </code> </li>"), Xd = /* @__PURE__ */ j('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Qd = /* @__PURE__ */ j('<div class="agent-result"> </div>'), Yd = /* @__PURE__ */ j('<button class="link-btn">xoá</button>'), Zd = /* @__PURE__ */ j('<li class="muted">Chưa có bước nào.</li>'), ev = /* @__PURE__ */ j(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), tv = /* @__PURE__ */ j('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function nv(e, t) {
  xn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ Y(""), s = /* @__PURE__ */ Y(!1), r = /* @__PURE__ */ Y(null), l = /* @__PURE__ */ Y(It([])), o = /* @__PURE__ */ Y("(12*8+5)/2"), c = /* @__PURE__ */ Y(0), d = /* @__PURE__ */ Y(""), h = /* @__PURE__ */ Y(!1), f = /* @__PURE__ */ Y(""), _ = /* @__PURE__ */ Y(""), b = /* @__PURE__ */ Y(""), x = /* @__PURE__ */ Y(null);
  const v = /* @__PURE__ */ en(() => Ee.state.panelTab), k = /* @__PURE__ */ en(() => Ee.state.agentTrace), S = /* @__PURE__ */ en(() => $(p(_)));
  function $(L) {
    const D = String(L || "").trim();
    return D ? /^<!doctype\s+html/i.test(D) || /^<html[\s>]/i.test(D) ? D : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + D.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  qe(() => {
    const L = () => {
      try {
        var D, J;
        I(h, !!(!((D = window.JarvisAgentChat) === null || D === void 0 || (J = D.isEnabled) === null || J === void 0) && J.call(D)));
      } catch (Se) {
        I(h, !1);
      }
    };
    return L(), window.addEventListener("jarvis:agent-mode", L), () => window.removeEventListener("jarvis:agent-mode", L);
  });
  function M(L) {
    var D, J, Se, Pe;
    const Ne = L.currentTarget.checked;
    (D = window.JarvisAgentChat) === null || D === void 0 || (J = D.setEnabled) === null || J === void 0 || J.call(D, Ne), I(h, !!(!((Se = window.JarvisAgentChat) === null || Se === void 0 || (Pe = Se.isEnabled) === null || Pe === void 0) && Pe.call(Se)));
  }
  qe(() => {
    try {
      I(a, localStorage.getItem(n) || "", !0);
    } catch (L) {
    }
  });
  const E = /* @__PURE__ */ en(() => p(a).trim() ? p(a).trim().split(/\s+/).length : 0);
  function C(L) {
    I(a, L.currentTarget.value, !0);
    try {
      localStorage.setItem(n, p(a));
    } catch (D) {
    }
  }
  function R() {
    const L = p(a).trim();
    L && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: L }));
  }
  function O() {
    I(a, "");
    try {
      localStorage.removeItem(n);
    } catch (L) {
    }
  }
  qe(() => {
    try {
      const L = localStorage.getItem(i) || "";
      L && (I(f, L, !0), I(_, L, !0));
    } catch (L) {
    }
  }), qe(() => {
    const L = (D) => {
      const J = D.detail, Se = typeof J == "string" ? J : J && typeof J == "object" && (J.html || J.code) || "";
      if (!(typeof Se != "string" || !Se.trim())) {
        I(x, null), I(f, Se, !0), I(_, Se, !0), I(b, typeof J == "object" && J && J.title ? String(J.title) : "", !0);
        try {
          localStorage.setItem(i, Se);
        } catch (Pe) {
        }
        Ee.setPanelTab("preview"), Ee.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", L), () => window.removeEventListener("jarvis:artifact-open", L);
  }), qe(() => {
    const L = (D) => {
      const J = D.detail;
      !J || typeof J != "object" || (I(x, {
        index: Number(J.index) || 1,
        kind: J.kind === "web" ? "web" : "rag",
        title: String(J.title || "Nguồn"),
        url: String(J.url || ""),
        passage: String(J.passage || ""),
        source: String(J.source || "")
      }, !0), Ee.setPanelTab("preview"), Ee.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", L), () => window.removeEventListener("jarvis:citation-open", L);
  });
  function X() {
    I(x, null);
  }
  function fe(L) {
    I(f, L.currentTarget.value, !0);
    try {
      p(f) ? localStorage.setItem(i, p(f)) : localStorage.removeItem(i);
    } catch (D) {
    }
  }
  function be() {
    I(_, p(f).trim(), !0);
    try {
      p(_) ? localStorage.setItem(i, p(_)) : localStorage.removeItem(i);
    } catch (L) {
    }
  }
  function xe() {
    I(f, ""), I(_, ""), I(b, "");
    try {
      localStorage.removeItem(i);
    } catch (L) {
    }
  }
  function Z() {
    const L = window.JarvisAgent;
    if (!L) {
      I(l, [], !0), I(c, 0);
      return;
    }
    try {
      var D, J;
      I(l, ((D = L.listTools) === null || D === void 0 ? void 0 : D.call(L)) || [], !0), I(c, (((J = L.mcpServers) === null || J === void 0 ? void 0 : J.call(L)) || []).length, !0);
    } catch (Se) {
      I(l, [], !0), I(c, 0);
    }
  }
  qe(() => {
    p(v) === "agent" && Z();
  });
  async function he() {
    const L = window.JarvisAgent;
    if (!L) {
      I(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    I(d, "…");
    const D = await L.runTool("calculate", { expression: p(o) });
    I(d, D.ok ? `= ${D.result.value}` : `Lỗi: ${D.error}`, !0), Ee.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: p(o) },
      result: p(d),
      ok: !!D.ok
    });
  }
  function Re() {
    Ee.clearAgentTrace();
  }
  function Le(L) {
    L.preventDefault(), I(s, !0), L.currentTarget.setPointerCapture(L.pointerId);
  }
  function Ye(L) {
    if (!p(s) || !p(r)) return;
    const D = p(r).parentElement;
    D && Ee.setRightPanelWidth(D.getBoundingClientRect().right - L.clientX);
  }
  function ut(L) {
    var D, J;
    I(s, !1), (D = (J = L.currentTarget).releasePointerCapture) === null || D === void 0 || D.call(J, L.pointerId);
  }
  var Ke = tv();
  Lt(Ke, 1, "side-panel", null, {}, { open });
  var ye = y(Ke);
  let Ot;
  var Rt = u(ye, 2), N = y(Rt), P = y(N);
  let te;
  var B = u(P, 2);
  let z;
  var F = u(B, 2);
  let Ie;
  m(N);
  var De = u(N, 2);
  m(Rt);
  var je = u(Rt, 2), dt = (L) => {
    var D = qd(), J = ct(D);
    Er(J);
    var Se = u(J, 2), Pe = y(Se), Ne = _e(Pe), U = u(Pe, 2), we = y(U), $e = u(we, 2);
    m(U), m(Se), Te(() => {
      var Ce;
      Ja(J, p(a)), de(Ne, `${(Ce = p(E)) !== null && Ce !== void 0 ? Ce : ""} từ`);
    }), q("input", J, C), q("click", we, R), q("click", $e, O), G(L, D);
  }, Tt = (L) => {
    var D = Ea(), J = ct(D), Se = (Ne) => {
      var U = Vd(), we = y(U), $e = y(we), Ce = _e($e), nt = u($e, 2), Ve = y(nt), vt = (ge) => {
        var Ge = Hd();
        Te(() => Fe(Ge, "href", p(x).url)), G(ge, Ge);
      };
      Qe(Ve, (ge) => {
        p(x).url && ge(vt);
      });
      var gt = u(Ve, 2);
      m(nt), m(we);
      var it = u(we, 2), Be = y(it), lt = _e(Be, !0), mt = u(Be, 2), Ut = (ge) => {
        var Ge = Dd(), wt = _e(Ge, !0);
        Te(() => de(wt, p(x).source)), G(ge, Ge);
      };
      Qe(mt, (ge) => {
        p(x).source && ge(Ut);
      });
      var yt = u(mt, 2), Xt = (ge) => {
        var Ge = jd(), wt = _e(Ge, !0);
        Te(() => de(wt, p(x).passage)), G(ge, Ge);
      }, Qt = (ge) => {
        var Ge = Jd();
        G(ge, Ge);
      };
      Qe(yt, (ge) => {
        p(x).passage ? ge(Xt) : p(x).url || ge(Qt, 1);
      });
      var dn = u(yt, 2), Et = (ge) => {
        var Ge = zd(), wt = _e(Ge, !0);
        Te(() => {
          Fe(Ge, "href", p(x).url), de(wt, p(x).url);
        }), G(ge, Ge);
      };
      Qe(dn, (ge) => {
        p(x).url && ge(Et);
      }), m(it), m(U), Te(() => {
        var ge;
        de(Ce, `🔗 Nguồn [${(ge = p(x).index) !== null && ge !== void 0 ? ge : ""}]`), de(lt, p(x).title);
      }), q("click", gt, X), G(Ne, U);
    }, Pe = (Ne) => {
      var U = Ud(), we = y(U), $e = u(y(we), 2), Ce = y($e), nt = u(Ce, 2);
      m($e), m(we);
      var Ve = u(we, 2);
      Er(Ve);
      var vt = u(Ve, 2), gt = (Be) => {
        var lt = Wd(), mt = _e(lt);
        Te(() => {
          Fe(mt, "title", p(b) || "Xem trước artifact"), Fe(mt, "srcdoc", p(S));
        }), G(Be, lt);
      }, it = (Be) => {
        var lt = Fd();
        G(Be, lt);
      };
      Qe(vt, (Be) => {
        p(_) ? Be(gt) : Be(it, -1);
      }), m(U), Te(() => Ja(Ve, p(f))), q("click", Ce, be), q("click", nt, xe), q("input", Ve, fe), q("keydown", Ve, (Be) => {
        (Be.ctrlKey || Be.metaKey) && Be.key === "Enter" && (Be.preventDefault(), be());
      }), G(Ne, U);
    };
    Qe(J, (Ne) => {
      p(x) ? Ne(Se) : Ne(Pe, -1);
    }), G(L, D);
  }, Mt = (L) => {
    var D = ev(), J = y(D), Se = y(J), Pe = y(Se);
    da(Pe), W(2), m(Se), W(2), m(J);
    var Ne = u(J, 2), U = y(Ne), we = _e(U), $e = u(U, 2), Ce = y($e);
    Jt(Ce, 17, () => p(l), (se) => se.name, (se, Me) => {
      var Xe = Ur(), $t = y(Xe), Kt = _e($t, !0), vn = u($t);
      m(Xe), Te(() => {
        var w;
        de(Kt, p(Me).name), de(vn, ` — ${(w = p(Me).description) !== null && w !== void 0 ? w : ""}`);
      }), G(se, Xe);
    });
    var nt = u(Ce, 2), Ve = (se) => {
      var Me = Xd();
      G(se, Me);
    };
    Qe(nt, (se) => {
      p(l).length === 0 && se(Ve);
    }), m($e), m(Ne);
    var vt = u(Ne, 2), gt = u(y(vt), 2), it = y(gt);
    da(it);
    var Be = u(it, 2);
    m(gt);
    var lt = u(gt, 2), mt = (se) => {
      var Me = Qd(), Xe = _e(Me, !0);
      Te(() => de(Xe, p(d))), G(se, Me);
    };
    Qe(lt, (se) => {
      p(d) && se(mt);
    }), m(vt);
    var Ut = u(vt, 2), yt = y(Ut), Xt = y(yt), Qt = u(Xt), dn = (se) => {
      var Me = Yd();
      q("click", Me, Re), G(se, Me);
    };
    Qe(Qt, (se) => {
      p(k).length && se(dn);
    }), m(yt);
    var Et = u(yt, 2), ge = y(Et);
    Jt(ge, 17, () => p(k), po, (se, Me) => {
      var Xe = Ur();
      let $t;
      var Kt = y(Xe), vn = _e(Kt, !0), w = u(Kt);
      m(Xe), Te((T) => {
        $t = Lt(Xe, 1, "", null, $t, { err: p(Me).ok === !1 }), de(vn, p(Me).tool || p(Me).step), de(w, ` → ${T != null ? T : ""}`);
      }, [() => String(p(Me).result).slice(0, 120)]), G(se, Xe);
    });
    var Ge = u(ge, 2), wt = (se) => {
      var Me = Zd();
      G(se, Me);
    };
    Qe(Ge, (se) => {
      p(k).length === 0 && se(wt);
    }), m(Et), m(Ut), m(D), Te(() => {
      var se, Me, Xe;
      zu(Pe, p(h)), de(we, `Tool đã đăng ký (${(se = p(l).length) !== null && se !== void 0 ? se : ""}) · MCP server: ${(Me = p(c)) !== null && Me !== void 0 ? Me : ""}`), Ja(it, p(o)), de(Xt, `Trace (${(Xe = p(k).length) !== null && Xe !== void 0 ? Xe : ""}) `);
    }), q("change", Pe, M), q("input", it, (se) => I(o, se.currentTarget.value, !0)), q("keydown", it, (se) => se.key === "Enter" && he()), q("click", Be, he), G(L, D);
  };
  Qe(je, (L) => {
    p(v) === "notes" ? L(dt) : p(v) === "preview" ? L(Tt, 1) : L(Mt, -1);
  }), m(Ke), di(Ke, (L) => I(r, L), () => p(r)), Te(() => {
    var L;
    Ot = Lt(ye, 1, "panel-resize-handle", null, Ot, { dragging: p(s) }), Fe(ye, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(L = Bd.min) !== null && L !== void 0 ? L : ""}px)`), te = Lt(P, 1, "panel-tab", null, te, { active: p(v) === "notes" }), Fe(P, "aria-selected", p(v) === "notes"), z = Lt(B, 1, "panel-tab", null, z, { active: p(v) === "agent" }), Fe(B, "aria-selected", p(v) === "agent"), Ie = Lt(F, 1, "panel-tab", null, Ie, { active: p(v) === "preview" }), Fe(F, "aria-selected", p(v) === "preview");
  }), q("pointerdown", ye, Le), q("pointermove", ye, Ye), q("pointerup", ye, ut), q("click", P, () => Ee.setPanelTab("notes")), q("click", B, () => Ee.setPanelTab("agent")), q("click", F, () => Ee.setPanelTab("preview")), q("click", De, () => Ee.setRightPanelOpen(!1)), G(e, Ke), Sn();
}
$n([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var iv = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function av() {
  return It({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var at = av();
function sv(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return oc(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Xr(e, t) {
  e === "sessions" ? at.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? at.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? at.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? at.activeId = t != null ? t : null : e === "sessionFilter" && (at.sessionFilter = t == null ? "" : String(t));
}
function rv() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of iv) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => at[t],
        set: (n) => Xr(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: at,
      snapshot: sv,
      get: (t) => at[t],
      set: (t, n) => Xr(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var lv = /* @__PURE__ */ j("<option>(Không có phiên khớp)</option>"), ov = /* @__PURE__ */ j("<option> </option>"), cv = /* @__PURE__ */ j('<button type="button"> </button>'), uv = /* @__PURE__ */ j('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div>  <div class="sidebar-section sidebar-section-grow"><select id="session-select" class="modern-select session-select-hidden" style="position: absolute; left: -9999px; opacity: 0.01; width: 1px; height: 1px"><!></select> <div id="session-list" class="session-list" role="list"></div> <div class="compat-wrap"><select id="model-select" class="modern-select model-select-native compat-offscreen" aria-label="Model chat chính" tabindex="-1"></select> <select id="engine-select" class="modern-select compat-offscreen"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select> <select id="thinking-level" class="modern-select compat-offscreen"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select> <select id="key-pool-select" class="modern-select compat-offscreen"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint compat-offscreen">Chưa có key</div></div> <div id="session-context-menu" class="session-context-menu" role="menu"><button id="btn-rename-session" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button> <button id="btn-move-up" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button> <button id="btn-bulk-edit" class="btn scm-item" type="button"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div></div> <div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-footer"><div class="sidebar-action-row"><button id="btn-open-settings" class="btn btn-circle-action btn-circle-settings" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button> <button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-knowledge-sidebar" class="btn btn-circle-action btn-circle-knowledge" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio" aria-label="Kho tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg></button> <button id="btn-new-session" class="btn new-session-round new-session-fab" type="button" title="Thêm phiên mới" aria-label="Thêm phiên mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button></div></div></aside>');
function dv(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ Y(null), i = /* @__PURE__ */ Y(!1), a = /* @__PURE__ */ Y(It([])), s = /* @__PURE__ */ Y("Đang tải…");
  function r(N) {
    const P = [], te = window;
    let B = null;
    try {
      var z;
      B = ((z = te.getModelMeta) === null || z === void 0 || (z = z.call(te, N)) === null || z === void 0 ? void 0 : z.model) || null;
    } catch (je) {
      B = null;
    }
    const F = String(N || "").toLowerCase();
    ((Array.isArray(B == null ? void 0 : B.inputModalities) ? B.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(F)) && P.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ie = !!B && (Array.isArray(B.thinkingLevels) || !!B.reasoning || !!B.reasoningBudgets || Array.isArray(B.levels) && B.noReasoning !== !0 || !!B.nvThinking), De = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(F);
    return (Ie || De) && P.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(F) && P.push({
      text: "Fast",
      cls: "b-fast"
    }), P.slice(0, 3);
  }
  function l() {
    const N = p(n);
    if (!N) return;
    const P = N.options[N.selectedIndex];
    I(s, P ? P.textContent.trim() : "Chọn model", !0);
  }
  function o() {
    const N = p(n);
    if (!N) return;
    const P = [], te = (B, z) => ({
      value: B.value,
      label: B.textContent.trim(),
      provider: z,
      badges: r(B.value)
    });
    Array.from(N.children).forEach((B) => {
      if (B.tagName === "OPTGROUP") {
        const z = B, F = Array.from(z.querySelectorAll("option")).map((Ie) => te(Ie, Ie.dataset.provider || ""));
        P.push({
          label: z.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || z.label,
          count: F.length,
          items: F
        });
      } else if (B.tagName === "OPTION") {
        const z = B;
        let F = P.find((Ie) => Ie.label === "Khác");
        F || (F = {
          label: "Khác",
          count: 0,
          items: []
        }, P.push(F)), F.items.push(te(z, z.dataset.provider || "")), F.count = F.items.length;
      }
    }), I(a, P, !0), l();
  }
  function c(N, P) {
    return N ? String(N.name || "").toLowerCase().includes(P) ? !0 : (N.his || []).some((te) => String(te.model || "").toLowerCase().includes(P) ? !0 : String(te.text || "").toLowerCase().includes(P)) : !1;
  }
  const d = /* @__PURE__ */ en(() => {
    const N = (at.sessionFilter || "").trim().toLowerCase(), P = at.sessions || [];
    let te = P;
    if (N) {
      const B = P.filter((F) => c(F, N)), z = P.find((F) => F.id === at.activeId);
      te = z && !B.includes(z) ? [z, ...B] : B;
    }
    return te.map((B) => {
      var z, F;
      return {
        id: String((z = B.id) !== null && z !== void 0 ? z : ""),
        label: (B.pinned ? "📌 " : "") + ((F = B.name) !== null && F !== void 0 ? F : ""),
        pinned: !!B.pinned,
        color: typeof B.color == "string" ? B.color : ""
      };
    });
  }), h = /* @__PURE__ */ en(() => {
    const N = at.sessions.find((B) => B.id === at.activeId), P = window.apiKeys, te = (N == null ? void 0 : N.engine) === "interactions" && (N != null && N.assignedApiKey) ? { slot: (Array.isArray(P) ? P.indexOf(N.assignedApiKey) : -1) + 1 } : null;
    return {
      count: `${at.chatHistory.length} tin nhắn`,
      kInfo: te
    };
  });
  qe(() => {
    const N = at.activeId, P = document.getElementById("session-select");
    P && N && P.value !== N && (P.value = N);
  }), qe(() => (window.__jarvisRefreshModelPicker = l, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function f() {
    I(i, !1);
  }
  qe(() => {
    let N = null, P = 0, te = !1;
    const B = () => {
      if (te) return;
      const z = document.getElementById("model-select");
      if (!z) {
        P++ < 50 && setTimeout(B, 100);
        return;
      }
      I(n, z, !0), o(), N = new MutationObserver(() => o()), N.observe(z, {
        childList: !0,
        subtree: !0
      }), z.addEventListener("change", l);
    };
    return B(), () => {
      te = !0, N && N.disconnect();
      const z = document.getElementById("model-select");
      z && z.removeEventListener("change", l);
    };
  }), qe(() => {
    if (!p(i)) return;
    const N = (P) => {
      const te = document.getElementById("model-picker");
      te && !te.contains(P.target) && f();
    };
    return document.addEventListener("click", N, !0), () => document.removeEventListener("click", N, !0);
  }), qe(() => {
    const N = document.getElementById("session-list"), P = document.getElementById("session-context-menu");
    if (!N || !P) return;
    const te = 450;
    let B = null, z = null, F = !1, Ie = 0, De = !1;
    const je = () => {
      B && clearTimeout(B), B = null, z = null;
    }, dt = () => {
      P.classList.remove("open"), De = !1;
    }, Tt = (U) => {
      const we = U.getBoundingClientRect(), $e = P.offsetWidth || 180, Ce = P.offsetHeight || 200;
      let nt = we.left;
      nt + $e > window.innerWidth - 8 && (nt = Math.max(8, window.innerWidth - $e - 8));
      let Ve = we.bottom + 4;
      Ve + Ce > window.innerHeight - 8 && (Ve = Math.max(8, window.innerHeight - Ce - 8)), P.style.left = nt + "px", P.style.top = Ve + "px", P.classList.add("open"), De = !0;
      try {
        navigator.vibrate && navigator.vibrate(10);
      } catch (vt) {
      }
    };
    P.dataset.wired || (P.dataset.wired = "1", P.addEventListener("click", () => {
      setTimeout(dt, 0);
    }));
    const Mt = (U) => {
      var we, $e;
      De && !P.contains(U.target) && dt();
      const Ce = (we = ($e = U.target).closest) === null || we === void 0 ? void 0 : we.call($e, ".session-list-item");
      Ce && (U.pointerType === "mouse" && U.button !== 0 || (z = {
        x: U.clientX,
        y: U.clientY
      }, B = setTimeout(() => {
        F = !0, Ie = Date.now(), Tt(Ce), je();
      }, te)));
    }, L = (U) => {
      !B || !z || Math.hypot(U.clientX - z.x, U.clientY - z.y) > 12 && je();
    }, D = () => je(), J = () => je(), Se = (U) => {
      var we, $e;
      if (De && P.contains(U.target)) {
        U.preventDefault();
        return;
      }
      const Ce = (we = ($e = U.target).closest) === null || we === void 0 ? void 0 : we.call($e, ".session-list-item");
      if (!Ce) {
        De && !P.contains(U.target) && dt();
        return;
      }
      U.preventDefault(), !(Date.now() - Ie < 1e3) && Tt(Ce);
    }, Pe = (U) => {
      if (F) {
        F = !1, U.preventDefault(), U.stopPropagation();
        return;
      }
      De && !P.contains(U.target) && dt();
    }, Ne = (U) => {
      U.key === "Escape" && De && dt();
    };
    return document.addEventListener("pointerdown", Mt), document.addEventListener("pointermove", L), document.addEventListener("pointerup", D), document.addEventListener("pointercancel", J), document.addEventListener("contextmenu", Se), document.addEventListener("click", Pe, !0), document.addEventListener("keydown", Ne), () => {
      document.removeEventListener("pointerdown", Mt), document.removeEventListener("pointermove", L), document.removeEventListener("pointerup", D), document.removeEventListener("pointercancel", J), document.removeEventListener("contextmenu", Se), document.removeEventListener("click", Pe, !0), document.removeEventListener("keydown", Ne), B && clearTimeout(B);
    };
  });
  var _ = uv(), b = u(y(_), 2), x = u(y(b), 2), v = y(x), k = y(v), S = (N) => {
    var P = lv();
    P.value = P.__value = "", G(N, P);
  }, $ = (N) => {
    var P = Ea(), te = ct(P);
    Jt(te, 17, () => p(d), (B) => B.id, (B, z) => {
      var F = ov(), Ie = _e(F, !0), De = {};
      Te(() => {
        if (ho(F, p(z).id === at.activeId), de(Ie, p(z).label), De !== (De = p(z).id)) {
          var je;
          F.value = (je = F.__value = De) !== null && je !== void 0 ? je : "";
        }
      }), G(B, F);
    }), G(N, P);
  };
  Qe(k, (N) => {
    p(d).length === 0 ? N(S) : N($, -1);
  }), m(v);
  var M = u(v, 2);
  Jt(M, 21, () => p(d), (N) => N.id, (N, P) => {
    var te = cv();
    let B;
    var z = _e(te, !0);
    Te(() => {
      B = Lt(te, 1, "session-list-item", null, B, { active: p(P).id === at.activeId }), de(z, p(P).label);
    }), q("click", te, () => {
      var F, Ie;
      return (F = (Ie = window).switchSess) === null || F === void 0 ? void 0 : F.call(Ie, p(P).id);
    }), G(N, te);
  }), m(M);
  var E = u(M, 2), C = u(y(E), 2), R = y(C);
  R.value = R.__value = "stream";
  var O = u(R);
  O.value = O.__value = "interactions", m(C);
  var X = u(C, 2), fe = y(X);
  fe.value = fe.__value = "minimal";
  var be = u(fe);
  be.value = be.__value = "low";
  var xe = u(be);
  xe.value = xe.__value = "medium";
  var Z = u(xe);
  Z.value = Z.__value = "high", m(X);
  var he = u(X, 2), Re = y(he);
  Re.value = Re.__value = "auto", m(he), W(2), m(E), W(2), m(x), m(b);
  var Le = u(b, 2), Ye = _e(Le, !0), ut = u(Le, 2), Ke = y(ut), ye = u(y(Ke), 2), Ot = u(ye, 2), Rt = u(Ot, 2);
  W(2), m(Ke), m(ut), m(_), Te(() => de(Ye, p(h).count)), q("click", ye, () => {
    var N, P;
    return (N = (P = window).openCloudSyncModal) === null || N === void 0 ? void 0 : N.call(P);
  }), q("click", Ot, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), q("click", Rt, () => {
    var N, P;
    return (N = (P = window).openKnowledgeModal) === null || N === void 0 ? void 0 : N.call(P);
  }), G(e, _), Sn();
}
$n(["click"]);
var vv = /* @__PURE__ */ j("<span> </span>"), pv = /* @__PURE__ */ j('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span> <svg class="mp-check" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"></use></svg></button>'), fv = /* @__PURE__ */ j('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), hv = /* @__PURE__ */ j('<button type="button" role="option" class="thinking-inline-opt"><span class="ti-label"> </span> <svg class="mp-check" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"></use></svg></button>'), gv = /* @__PURE__ */ j('<div id="thinking-inline-list" class="thinking-inline-list" role="listbox" aria-labelledby="header-thinking-label"></div>'), mv = /* @__PURE__ */ j('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button></div> <div class="header-center"><div class="model-picker header-model-picker" id="header-model-picker"><button type="button" id="header-model-trigger" class="model-picker-trigger header-model-trigger" aria-haspopup="listbox" aria-controls="header-model-popover"><span class="model-picker-label"> </span> <span id="header-thinking-badge" class="header-thinking-badge" aria-label="Mức suy luận hiện tại"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="header-model-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="header-model-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div> <div class="header-thinking-row"><span class="field-label" id="header-thinking-label">Mức suy luận</span> <button type="button" class="thinking-inline-trigger" aria-haspopup="listbox" aria-controls="thinking-inline-list"><span class="thinking-current"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-down"></use></svg></button></div> <!> <select id="header-thinking-level" class="modern-select thinking-native" aria-hidden="true" tabindex="-1"><option>Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div></div></div> <div class="header-right"><button id="btn-new-chat" class="icon-btn" type="button" title="Phiên chat mới" aria-label="Phiên chat mới"><svg class="icon" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button>  <div class="header-more-wrap"><button id="btn-header-more" class="btn avatar-btn" title="Thêm thao tác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><span id="header-more-avatar-letter" class="avatar-letter"> </span></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-cloud-sync-header" class="btn header-pill" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="hmp-switches" role="group" aria-label="Tính năng chat"><label class="hmp-switch-row" title="Dùng ngữ cảnh toàn cục cho mọi phiên"><input type="checkbox" id="toggle-global-context" checked=""/> <span class="hmp-switch-text">Ngữ cảnh toàn cục</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Tìm kiếm web trước khi trả lời"><input type="checkbox" id="toggle-search"/> <span class="hmp-switch-text">Tìm kiếm web</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <div id="search-engine-box" class="hmp-sub" style="display: none"><span class="hmp-sub-label">Công cụ tìm kiếm:</span> <select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="hmp-switch-row" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <span class="hmp-switch-text">Tự bóc tách link trong chat</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <span class="hmp-switch-text">Kiểm chứng thông tin</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Gửi kèm các tin nhắn gần nhất làm ngữ cảnh"><input type="checkbox" id="toggle-memory" checked=""/> <span class="hmp-switch-text">Bộ nhớ ngữ cảnh</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <div id="context-count-row" class="hmp-sub"><span class="hmp-sub-label">Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="hmp-switch-row" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <span class="hmp-switch-text">Nén trí nhớ dài hạn</span> <span class="switch-track"><span class="switch-knob"></span></span></label> <label class="hmp-switch-row" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <span class="hmp-switch-text">Trí nhớ vector RAG</span> <span class="switch-track"><span class="switch-knob"></span></span></label></div> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container" style="display: none"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-open-image-gen" class="tool-chip chip-secondary tool-chip-image" title="Tạo ảnh bằng SenseNova U1.6 Lite"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-image"></use></svg> Tạo ảnh</button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-image" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-image"></use></svg> Tạo ảnh</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><button id="btn-composer-more" class="icon-btn composer-plus-btn" type="button" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg></button> <div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button> <button id="btn-live-call-open" class="icon-btn voice-btn" type="button" title="Gọi thoại Live 2 chiều" aria-label="Gọi thoại Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-phone"></use></svg></button></div></div>', 1);
function bv(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ Y("…"), i = /* @__PURE__ */ Y("J");
  qe(() => {
    const w = document.querySelector('meta[name="jarvis-app-version"]');
    w && I(n, w.getAttribute("content") || "…", !0);
  }), qe(() => {
    const w = document.documentElement.getAttribute("data-active-persona-name") || "Jarvis AI";
    I(i, (w.trim().charAt(0) || "J").toUpperCase(), !0);
  });
  let a = /* @__PURE__ */ Y(null), s = /* @__PURE__ */ Y(!1), r = /* @__PURE__ */ Y(!1), l = /* @__PURE__ */ Y(It([])), o = /* @__PURE__ */ Y("Đang tải…"), c = /* @__PURE__ */ Y("minimal");
  const d = [
    {
      value: "minimal",
      label: "Min (Tối thiểu)"
    },
    {
      value: "low",
      label: "Low (Thấp)"
    },
    {
      value: "medium",
      label: "Med (Chuẩn)"
    },
    {
      value: "high",
      label: "High (Sâu)"
    }
  ];
  function h(w) {
    var T;
    return ((T = d.find((ne) => ne.value === w)) === null || T === void 0 ? void 0 : T.label) || w;
  }
  function f(w) {
    I(c, w, !0);
    const T = document.getElementById("header-thinking-level");
    T && T.value !== w && (T.value = w, T.dispatchEvent(new Event("change", { bubbles: !0 }))), I(r, !1);
  }
  const _ = {
    minimal: "Min",
    low: "Low",
    medium: "Med",
    high: "High",
    xhigh: "XHigh"
  };
  function b(w) {
    return _[w] || w;
  }
  function x(w) {
    const T = [], ne = window;
    let ee = null;
    try {
      var re;
      ee = ((re = ne.getModelMeta) === null || re === void 0 || (re = re.call(ne, w)) === null || re === void 0 ? void 0 : re.model) || null;
    } catch (pn) {
      ee = null;
    }
    const Ae = String(w || "").toLowerCase();
    ((Array.isArray(ee == null ? void 0 : ee.inputModalities) ? ee.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(Ae)) && T.push({
      text: "Vision",
      cls: "b-vision"
    });
    const pt = !!ee && (Array.isArray(ee.thinkingLevels) || !!ee.reasoning || !!ee.reasoningBudgets || Array.isArray(ee.levels) && ee.noReasoning !== !0 || !!ee.nvThinking), $a = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(Ae);
    return (pt || $a) && T.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(Ae) && T.push({
      text: "Fast",
      cls: "b-fast"
    }), T.slice(0, 3);
  }
  function v() {
    const w = p(a);
    if (!w) return;
    const T = w.options[w.selectedIndex];
    I(o, T ? T.textContent.trim() : "Chọn model", !0), C();
  }
  function k() {
    const w = p(a);
    if (!w) return;
    const T = [], ne = (ee, re) => ({
      value: ee.value,
      label: ee.textContent.trim(),
      provider: re,
      badges: x(ee.value)
    });
    Array.from(w.children).forEach((ee) => {
      if (ee.tagName === "OPTGROUP") {
        const re = ee, Ae = Array.from(re.querySelectorAll("option")).map((pt) => ne(pt, pt.dataset.provider || ""));
        T.push({
          label: re.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || re.label,
          count: Ae.length,
          items: Ae
        });
      } else if (ee.tagName === "OPTION") {
        const re = ee;
        let Ae = T.find((pt) => pt.label === "Khác");
        Ae || (Ae = {
          label: "Khác",
          count: 0,
          items: []
        }, T.push(Ae)), Ae.items.push(ne(re, re.dataset.provider || "")), Ae.count = Ae.items.length;
      }
    }), I(l, T, !0), v();
  }
  function S(w, T) {
    const ne = p(a);
    if (!ne) return;
    const ee = Array.from(ne.options), re = ee.find((pt) => pt.value === w && (!T || pt.dataset.provider === T)) || ee.find((pt) => pt.value === w);
    if (!re) return;
    ne.selectedIndex = ee.indexOf(re), ne.dispatchEvent(new Event("change", { bubbles: !0 })), v(), M();
    const Ae = window;
    typeof Ae.renderKeyPoolMenu == "function" && Ae.renderKeyPoolMenu();
  }
  function $() {
    I(s, !0), k(), C();
  }
  function M() {
    I(s, !1), I(r, !1);
  }
  function E() {
    p(s) ? M() : $();
  }
  function C() {
    const w = document.getElementById("thinking-level");
    w && I(c, w.value || p(c), !0);
  }
  function R(w) {
    const T = w.target.value;
    I(c, T, !0);
    const ne = document.getElementById("thinking-level");
    ne && ne.value !== T && (ne.value = T, ne.dispatchEvent(new Event("change", { bubbles: !0 })));
  }
  qe(() => {
    let w = null, T = 0, ne = !1;
    const ee = () => {
      if (ne) return;
      const re = document.getElementById("model-select");
      if (!re) {
        T++ < 50 && setTimeout(ee, 100);
        return;
      }
      I(a, re, !0), k(), w = new MutationObserver(() => k()), w.observe(re, {
        childList: !0,
        subtree: !0
      }), re.addEventListener("change", v);
      const Ae = document.getElementById("thinking-level");
      Ae && (C(), Ae.addEventListener("change", C));
    };
    return ee(), window.__jarvisRefreshHeaderModelPicker = v, window.__jarvisRefreshHeaderThinking = () => {
      C();
    }, () => {
      ne = !0, w && w.disconnect();
      const re = document.getElementById("model-select");
      re && re.removeEventListener("change", v);
      const Ae = document.getElementById("thinking-level");
      Ae && Ae.removeEventListener("change", C), delete window.__jarvisRefreshHeaderModelPicker, delete window.__jarvisRefreshHeaderThinking;
    };
  }), qe(() => {
    if (!p(s)) return;
    const w = (T) => {
      const ne = document.getElementById("header-model-picker");
      ne && !ne.contains(T.target) && M();
    };
    return document.addEventListener("click", w, !0), () => document.removeEventListener("click", w, !0);
  });
  var O = mv(), X = ct(O), fe = u(y(X), 2), be = y(fe), xe = y(be), Z = y(xe), he = _e(Z, !0), Re = u(Z, 2), Le = _e(Re, !0);
  W(2), m(xe);
  var Ye = u(xe, 2);
  let ut;
  var Ke = y(Ye), ye = y(Ke), Ot = _e(ye), Rt = u(ye, 2), N = _e(Rt);
  m(Ke);
  var P = u(Ke, 2);
  Jt(P, 21, () => p(l), (w) => w.label, (w, T) => {
    var ne = fv(), ee = ct(ne), re = y(ee), Ae = u(re), pt = _e(Ae);
    m(ee);
    var $a = u(ee, 2);
    Jt($a, 17, () => p(T).items, (pn) => pn.provider + "::" + pn.value, (pn, fn) => {
      var mi = pv(), ur = y(mi), Lo = _e(ur, !0), dr = u(ur, 2);
      Jt(dr, 21, () => p(fn).badges, (On) => On.text, (On, vr) => {
        var Ca = vv(), Io = _e(Ca, !0);
        Te(() => {
          var Aa;
          Lt(Ca, 1, `mbadge ${(Aa = p(vr).cls) !== null && Aa !== void 0 ? Aa : ""}`), de(Io, p(vr).text);
        }), G(On, Ca);
      }), m(dr), W(2), m(mi), Te(() => {
        var On;
        Fe(mi, "aria-selected", p(fn).value === ((On = p(a)) === null || On === void 0 ? void 0 : On.value)), de(Lo, p(fn).label);
      }), q("click", mi, () => S(p(fn).value, p(fn).provider)), G(pn, mi);
    }), Te(() => {
      var pn, fn;
      de(re, `${(pn = p(T).label) !== null && pn !== void 0 ? pn : ""} `), de(pt, `(${(fn = p(T).items.length) !== null && fn !== void 0 ? fn : ""})`);
    }), G(w, ne);
  }), m(P);
  var te = u(P, 2), B = u(y(te), 2), z = y(B), F = _e(z, !0);
  W(2), m(B), m(te);
  var Ie = u(te, 2), De = (w) => {
    var T = gv();
    Jt(T, 21, () => d, (ne) => ne.value, (ne, ee) => {
      var re = hv(), Ae = y(re), pt = _e(Ae, !0);
      W(2), m(re), Te(() => {
        Fe(re, "aria-selected", p(c) === p(ee).value), de(pt, p(ee).label);
      }), q("click", re, () => f(p(ee).value)), G(ne, re);
    }), m(T), G(w, T);
  };
  Qe(Ie, (w) => {
    p(r) && w(De);
  });
  var je = u(Ie, 2), dt = y(je);
  dt.value = dt.__value = "minimal";
  var Tt = u(dt);
  Tt.value = Tt.__value = "low";
  var Mt = u(Tt);
  Mt.value = Mt.__value = "medium";
  var L = u(Mt);
  L.value = L.__value = "high", m(je), Gu(je), m(Ye), m(be), m(fe);
  var D = u(fe, 2), J = y(D), Se = u(J, 2), Pe = y(Se), Ne = y(Pe), U = _e(Ne, !0);
  m(Pe);
  var we = u(Pe, 2), $e = y(we), Ce = u($e, 2), nt = u(Ce, 6), Ve = u(nt, 2), vt = u(Ve, 2), gt = u(vt, 6), it = u(y(gt), 4), Be = u(y(it), 2), lt = y(Be);
  lt.value = lt.__value = "tavily";
  var mt = u(lt);
  mt.value = mt.__value = "serper", m(Be), m(it), W(12), m(gt), W(2), m(we), m(Se), m(D), m(X);
  var Ut = u(X, 10), yt = u(y(Ut), 2), Xt = u(y(yt), 10), Qt = u(Xt, 2), dn = u(Qt, 2);
  m(yt);
  var Et = u(yt, 2), ge = y(Et), Ge = u(ge, 2), wt = u(Ge, 2), se = u(wt, 2), Me = u(se, 2), Xe = u(Me, 2);
  m(Et);
  var $t = u(Et, 6), Kt = y($t), vn = u(Kt, 6);
  m($t), m(Ut), Te((w, T, ne, ee) => {
    Fe(xe, "aria-expanded", p(s)), de(he, p(o)), de(Le, w), ut = Lt(Ye, 1, "model-picker-popover header-model-popover", null, ut, { open: p(s) }), de(Ot, `Google: ${T != null ? T : ""} key`), de(N, `${ne != null ? ne : ""} model`), Fe(B, "aria-expanded", p(r)), de(F, ee), de(U, p(i));
  }, [
    () => b(p(c)),
    () => (() => {
      try {
        let T = 0;
        for (let ne = 1; ne <= 10; ne++) {
          var w;
          (((w = window.localStorage) === null || w === void 0 ? void 0 : w.getItem(`jarvis_api_${ne}`)) || "").trim() && T++;
        }
        return T;
      } catch (T) {
        return 0;
      }
    })(),
    () => p(l).reduce((w, T) => w + T.items.length, 0),
    () => h(p(c))
  ]), q("click", xe, E), q("keydown", Ye, (w) => {
    w.key === "Escape" && (w.preventDefault(), p(r) ? I(r, !1) : M());
  }), q("click", B, () => {
    I(r, !p(r));
  }), q("change", je, R), qu(je, () => p(c), (w) => I(c, w)), q("click", J, () => {
    var w, T;
    return (w = (T = window).newSess) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Pe, () => {
    var w, T;
    return (w = (T = window).toggleHeaderMore) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", $e, () => {
    var w, T;
    return (w = (T = window).openCloudSyncModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Ce, () => {
    var w, T;
    return (w = (T = window).openKnowledgeModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", nt, () => {
    var w, T;
    return (w = (T = window).openLiveTranslateModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Ve, () => {
    var w, T;
    return (w = (T = window).openDailyBriefing) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", vt, () => {
    var w, T;
    return (w = (T = window).openTTSStudioModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Xt, () => {
    var w, T;
    return (w = (T = window).openKnowledgeModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Qt, () => {
    var w, T;
    return (w = (T = window).openTTSStudioModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", dn, () => {
    var w, T;
    return (w = (T = window).openImageGen) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", ge, () => {
    var w, T;
    return (w = (T = window).openKnowledgeModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Ge, () => {
    var w, T;
    return (w = (T = window).openTTSStudioModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", wt, () => {
    var w, T;
    return (w = (T = window).openImageGen) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", se, () => {
    var w, T;
    return (w = (T = window).openDailyBriefing) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Me, () => {
    var w, T;
    return (w = (T = window).openLiveTranslateModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Xe, () => {
    var w, T;
    return (w = (T = window).openCloudSyncModal) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", Kt, () => {
    var w, T;
    return (w = (T = window).toggleComposerMore) === null || w === void 0 ? void 0 : w.call(T);
  }), q("click", vn, () => {
    var w, T;
    return (w = (T = window).startLiveVoiceCall) === null || w === void 0 ? void 0 : w.call(T);
  }), G(e, O), Sn();
}
$n([
  "click",
  "keydown",
  "change"
]);
var _v = /* @__PURE__ */ j('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), yv = /* @__PURE__ */ j('<div class="settings-nav-root" style="display: contents"></div>');
function So(e, t) {
  xn(t, !0);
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
  var a = yv();
  Jt(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = _v(), o = y(l), c = _e(o, !0), d = u(o, 2), h = y(d), f = _e(h, !0), _ = u(h, 2), b = _e(_, !0);
    m(d), W(2), m(l), Te(() => {
      Fe(l, "data-category", p(r).id), Fe(l, "aria-label", p(r).ariaLabel), de(c, p(r).icon), de(f, p(r).name), de(b, p(r).subtitle);
    }), q("click", l, () => i(p(r).id)), G(s, l);
  }), m(a), G(e, a), Sn();
}
$n(["click"]);
var wv = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function kv(e) {
  function t() {
    var _;
    const b = window;
    (_ = b.openMcpServersModal) === null || _ === void 0 || _.call(b);
  }
  var n = wv(), i = u(ct(n), 2), a = y(i), s = u(y(a), 2), r = y(s), l = u(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = u(o);
  c.value = c.__value = "serper", m(l), m(r), W(8), m(s), m(a);
  var d = u(a, 2), h = u(y(d), 2), f = y(h);
  W(4), m(h), m(d), m(i), q("click", f, t), G(e, n);
}
$n(["click"]);
var xv = /* @__PURE__ */ j('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Sv(e) {
  var t = xv();
  W(2), G(e, t);
}
var Tv = /* @__PURE__ */ j('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function Mv(e) {
  var t = Tv();
  W(2), G(e, t);
}
var Ev = /* @__PURE__ */ j('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function $v(e) {
  var t = Ev();
  W(2), G(e, t);
}
var Cv = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function Av(e) {
  var t = Cv(), n = u(ct(t), 2), i = u(y(n), 4), a = u(y(i), 2), s = u(y(a), 2), r = u(y(s), 4), l = u(y(r)), o = y(l);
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
  var v = u(h, 2), k = u(y(v)), S = y(k);
  S.value = S.__value = "off";
  var $ = u(S);
  $.value = $.__value = "light";
  var M = u($);
  M.value = M.__value = "strong", m(k), m(v), W(2), m(s);
  var E = u(s, 2), C = u(y(E), 2), R = u(y(C)), O = y(R);
  O.value = O.__value = "full";
  var X = u(O);
  X.value = X.__value = "subtle";
  var fe = u(X);
  fe.value = fe.__value = "off", m(R), m(C), W(2), m(E), m(a), m(i), m(n), G(e, t);
}
var Pv = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function Lv(e) {
  var t = Pv(), n = u(ct(t), 2), i = y(n), a = u(y(i), 4), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = u(r);
  l.value = l.__value = "compact", m(s), W(2), m(a), W(2), m(i), W(8), m(n), G(e, t);
}
var Iv = /* @__PURE__ */ j(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">Lưu cấu hình</button> <button id="btn-check-keys" class="btn">Kiểm tra keys</button> <button id="btn-check-duplicates" class="btn">Kiểm tra trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span> <span class="key-autosave-status" data-autosave-status="google" role="status" aria-live="polite"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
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
function Nv(e) {
  var t = Iv(), n = u(ct(t), 2), i = u(y(n), 2), a = u(y(i), 2), s = u(y(a), 10), r = u(y(s), 2), l = y(r), o = u(y(l), 2), c = y(o);
  c.value = c.__value = "auto", m(o), m(l), W(4), m(r);
  var d = u(r, 2), h = y(d), f = u(y(h), 2), _ = y(f);
  _.value = _.__value = "auto", m(f), m(h), W(6), m(d);
  var b = u(d, 2), x = y(b), v = u(y(x), 2), k = y(v);
  k.value = k.__value = "auto", m(v), m(x), W(8), m(b);
  var S = u(b, 2), $ = y(S), M = u(y($), 2), E = y(M);
  E.value = E.__value = "auto", m(M), m($), W(6), m(S);
  var C = u(S, 2), R = y(C), O = u(y(R), 2), X = y(O);
  X.value = X.__value = "auto", m(O), m(R), W(6), m(C), m(s), m(a), m(i), W(2), m(n), G(e, t);
}
var Bv = /* @__PURE__ */ j('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function Ov(e) {
  var t = Bv(), n = u(ct(t), 2), i = u(y(n), 2), a = y(i);
  So(a, {}), m(i), W(2), m(n), G(e, t);
}
var Rv = /* @__PURE__ */ j('<button type="button"> </button>'), Kv = /* @__PURE__ */ j('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function Gv(e, t) {
  xn(t, !0);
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
  let i = /* @__PURE__ */ Y("memory");
  function a(o) {
    var c, d;
    I(i, o, !0), (c = window.JarvisRAGKnowledgeModal) === null || c === void 0 || (d = c.switchRagTab) === null || d === void 0 || d.call(c, o);
  }
  function s(o) {
    var c;
    const d = (c = o.detail) === null || c === void 0 ? void 0 : c.tab;
    d && n.some((h) => h.id === d) && I(i, d, !0);
  }
  qe(() => (window.addEventListener("jarvis-rag-tab-changed", s), () => window.removeEventListener("jarvis-rag-tab-changed", s)));
  var r = Kv(), l = u(ct(r), 2);
  Jt(l, 21, () => n, po, (o, c) => {
    var d = Rv();
    let h;
    var f = _e(d, !0);
    Te(() => {
      h = Lt(d, 1, "rag-tab-btn", null, h, { active: p(i) === p(c).id }), Fe(d, "data-tab", p(c).id), Fe(d, "id", `rag-tab-${p(c).id}`), de(f, p(c).label);
    }), q("click", d, () => a(p(c).id)), G(o, d);
  }), m(l), W(2), G(e, r), Sn();
}
$n(["click"]);
var qv = /* @__PURE__ */ j(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function Hv(e) {
  var t = qv(), n = u(ct(t), 4), i = y(n), a = y(i), s = u(y(a), 4), r = u(y(s), 2), l = y(r);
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
  var k = u(v);
  k.value = k.__value = "6";
  var S = u(k);
  S.value = S.__value = "7";
  var $ = u(S);
  $.value = $.__value = "8";
  var M = u($);
  M.value = M.__value = "9";
  var E = u(M);
  E.value = E.__value = "10", m(d), W(2), m(c), m(a);
  var C = u(a, 2), R = u(y(C), 2), O = u(y(R), 2), X = y(O);
  X.value = X.__value = "vi";
  var fe = u(X);
  fe.value = fe.__value = "en-US";
  var be = u(fe);
  be.value = be.__value = "en-GB";
  var xe = u(be);
  xe.value = xe.__value = "en-AU";
  var Z = u(xe);
  Z.value = Z.__value = "ja-JP";
  var he = u(Z);
  he.value = he.__value = "ko-KR";
  var Re = u(he);
  Re.value = Re.__value = "fr-FR";
  var Le = u(Re);
  Le.value = Le.__value = "de-DE";
  var Ye = u(Le);
  Ye.value = Ye.__value = "zh-CN", m(O), m(R);
  var ut = u(R, 2), Ke = u(y(ut), 2), ye = y(Ke);
  ye.value = ye.__value = "Nam chuẩn Sài Gòn";
  var Ot = u(ye);
  Ot.value = Ot.__value = "Bắc chuẩn Hà Nội";
  var Rt = u(Ot);
  Rt.value = Rt.__value = "Trung Huế - Đà Nẵng";
  var N = u(Rt);
  N.value = N.__value = "Phát thanh toàn quốc", m(Ke), m(ut);
  var P = u(ut, 2), te = u(y(P), 2), B = y(te);
  B.value = B.__value = "Charon", m(te), m(P);
  var z = u(P, 2), F = y(z), Ie = u(y(F), 2), De = y(Ie);
  De.value = De.__value = "Charon";
  var je = u(De);
  je.value = je.__value = "Puck";
  var dt = u(je);
  dt.value = dt.__value = "Fenrir";
  var Tt = u(dt);
  Tt.value = Tt.__value = "Enceladus";
  var Mt = u(Tt);
  Mt.value = Mt.__value = "Aoede";
  var L = u(Mt);
  L.value = L.__value = "Kore";
  var D = u(L);
  D.value = D.__value = "Leda", m(Ie), m(F);
  var J = u(F, 2), Se = u(y(J), 2), Pe = y(Se);
  Pe.value = Pe.__value = "Aoede";
  var Ne = u(Pe);
  Ne.value = Ne.__value = "Kore";
  var U = u(Ne);
  U.value = U.__value = "Leda";
  var we = u(U);
  we.value = we.__value = "Zephyr";
  var $e = u(we);
  $e.value = $e.__value = "Charon";
  var Ce = u($e);
  Ce.value = Ce.__value = "Puck", m(Se), m(J), m(z);
  var nt = u(z, 2), Ve = u(y(nt), 2), vt = y(Ve);
  vt.value = vt.__value = "Tự nhiên, gần gũi";
  var gt = u(vt);
  gt.value = gt.__value = "Truyền hình, thời sự chuyên nghiệp";
  var it = u(gt);
  it.value = it.__value = "Kể chuyện, audiobook truyền cảm";
  var Be = u(it);
  Be.value = Be.__value = "Podcast chill, tâm sự đêm muộn";
  var lt = u(Be);
  lt.value = lt.__value = "Hào hứng, quảng cáo cuốn hút";
  var mt = u(lt);
  mt.value = mt.__value = "Thì thầm thư giãn, ASMR";
  var Ut = u(mt);
  Ut.value = Ut.__value = "Nghiêm túc, trang trọng, học thuật", m(Ve), m(nt);
  var yt = u(nt, 2), Xt = u(y(yt), 2), Qt = y(Xt);
  Qt.value = Qt.__value = "chậm rãi, khoan thai";
  var dn = u(Qt);
  dn.value = dn.__value = "vừa phải, tự nhiên";
  var Et = u(dn);
  Et.value = Et.__value = "nhanh nhẹn, linh hoạt";
  var ge = u(Et);
  ge.value = ge.__value = "nhanh, dứt khoát";
  var Ge = u(ge);
  Ge.value = Ge.__value = "rất nhanh, tổng kết ngắn", m(Xt), m(yt), m(C), m(i);
  var wt = u(i, 2), se = u(y(wt), 2), Me = u(y(se), 4), Xe = u(y(Me), 2), $t = y(Xe);
  $t.value = $t.__value = "0.75";
  var Kt = u($t);
  Kt.value = Kt.__value = "1";
  var vn = u(Kt);
  vn.value = vn.__value = "1.25";
  var w = u(vn);
  w.value = w.__value = "1.5";
  var T = u(w);
  T.value = T.__value = "2", m(Xe), m(Me), W(2), m(se), m(wt), W(2), m(n), G(e, t);
}
var Dv = /* @__PURE__ */ j('<div class="max-form-box"><div class="max-form-header"><h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3> <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button></div> <div class="max-form-body"><div class="max-field"><label for="max-input-name">Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label> <input type="text" id="max-input-name" class="modern-input" placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."/> <div class="max-quick-chips" id="max-name-chips"><span class="max-chip" data-name="Panadol Extra">Panadol</span> <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span> <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span> <span class="max-chip" data-name="Canxi D3">Canxi</span> <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span> <span class="max-chip" data-name="Glucosamine">Khớp</span> <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-type-label">Dạng thuốc</span> <div class="max-type-grid" id="max-type-selector" role="group" aria-labelledby="max-type-label"><div class="max-type-opt active" data-type="pill" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nén</span></div> <div class="max-type-opt" data-type="capsule" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nang</span></div> <div class="max-type-opt" data-type="liquid" data-icon="🧴"><span class="type-icon">🧴</span> <span class="type-name">Siro / Nước</span></div> <div class="max-type-opt" data-type="injection" data-icon="💉"><span class="type-icon">💉</span> <span class="type-name">Tiêm</span></div> <div class="max-type-opt" data-type="drop" data-icon="💧"><span class="type-icon">💧</span> <span class="type-name">Nhỏ mắt</span></div> <div class="max-type-opt" data-type="powder" data-icon="🧂"><span class="type-icon">🧂</span> <span class="type-name">Gói bột</span></div></div></div> <div class="max-field"><label for="max-input-dosage">Liều lượng mỗi lần</label> <input type="text" id="max-input-dosage" class="modern-input" placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..." value="1 viên"/> <div class="max-quick-chips" id="max-dosage-chips"><span class="max-chip" data-dose="1 viên">1 viên</span> <span class="max-chip" data-dose="2 viên">2 viên</span> <span class="max-chip" data-dose="1/2 viên">1/2 viên</span> <span class="max-chip" data-dose="5ml">5ml</span> <span class="max-chip" data-dose="10ml">10ml</span> <span class="max-chip" data-dose="1 gói">1 gói</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-time-label">Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</span> <div class="max-time-quick-grid" role="group" aria-labelledby="max-time-label"><button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button> <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button> <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button> <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button></div> <div class="max-selected-times-wrap"><span class="u-99d030e8">Các giờ đã chọn:</span> <div id="max-selected-times-list" class="max-selected-times-list"></div></div> <div style="display: flex" class="u-8c7572aa"><input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b"/> <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button></div></div> <div class="max-field"><label for="max-select-recurrence">Chu kỳ nhắc thuốc</label> <select id="max-select-recurrence" class="modern-select"><option selected="">Hằng ngày</option><option>Mỗi N ngày</option><option>Theo thứ trong tuần</option><option>Một lần duy nhất</option></select> <div id="max-recurrence-once" class="max-recurrence-panel" style="display: none"><label for="max-input-once-date">Ngày uống (một lần)</label> <input type="date" id="max-input-once-date" class="modern-input"/></div> <div id="max-recurrence-interval" class="max-recurrence-panel" style="display: none"><div class="max-recurrence-row"><div><label for="max-input-interval-days">Mỗi bao nhiêu ngày?</label> <input type="number" id="max-input-interval-days" class="modern-input" min="1" step="1" value="2"/></div> <div><label for="max-input-interval-start">Bắt đầu từ ngày</label> <input type="date" id="max-input-interval-start" class="modern-input"/></div></div></div> <div id="max-recurrence-weekdays" class="max-recurrence-panel" style="display: none"><span class="max-field-label svelte-1fkw1fn" id="max-weekdays-label">Chọn các thứ trong tuần</span> <div class="max-weekday-row" role="group" aria-labelledby="max-weekdays-label"><button type="button" class="max-weekday-chip" data-weekday="1">T2</button> <button type="button" class="max-weekday-chip" data-weekday="2">T3</button> <button type="button" class="max-weekday-chip" data-weekday="3">T4</button> <button type="button" class="max-weekday-chip" data-weekday="4">T5</button> <button type="button" class="max-weekday-chip" data-weekday="5">T6</button> <button type="button" class="max-weekday-chip" data-weekday="6">T7</button> <button type="button" class="max-weekday-chip" data-weekday="7">CN</button></div></div></div> <div class="max-field"><label for="max-select-meal">Thời điểm uống</label> <select id="max-select-meal" class="modern-select"><option selected="">🍽️ Sau bữa ăn (30 phút)</option><option>⏰ Trước bữa ăn (30 phút)</option><option>🥗 Trong bữa ăn</option><option>⚡ Khi bụng đói</option><option>🌙 Trước khi đi ngủ</option><option>✨ Bất kỳ lúc nào</option></select></div> <div class="max-field"><label for="max-input-notes">Ghi chú thêm</label> <input type="text" id="max-input-notes" class="modern-input" placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."/></div></div> <div class="max-form-footer"><button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button> <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button></div></div>'), jv = /* @__PURE__ */ j('<div class="max-med-container"><div class="max-med-header"><div class="max-med-brand"><div class="max-mascot-avatar">🐶</div> <div><div class="max-med-title">Max Care • Nhắc Uống Thuốc</div> <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div></div></div> <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button></div> <div class="max-progress-card"><div class="max-progress-info"><span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span> <span class="max-progress-percent" id="max-progress-percent">0%</span></div> <div class="max-progress-bar-bg"><div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div></div></div> <div class="max-nav-tabs"><button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button> <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button> <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button></div> <div id="max-tab-view-today" class="max-tab-content active"><div id="max-today-list" class="max-timeline-wrap"></div></div> <div id="max-tab-view-cabinet" class="max-tab-content"><div class="max-cabinet-actions"><button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button> <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">🔔 Thử chuông Max (3s)</button></div> <div id="max-cabinet-list" class="max-cabinet-grid"></div></div> <div id="max-tab-view-history" class="max-tab-content"><div class="max-history-header"><div class="max-history-stat-box"><div class="max-stat-val" id="max-history-total-taken">0</div> <div class="max-stat-lbl">Lần đã uống</div></div> <div class="max-history-stat-box"><div class="max-stat-val" id="max-history-streak">0 ngày</div> <div class="max-stat-lbl">Chuỗi duy trì</div></div> <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button></div> <div id="max-history-list" class="max-history-timeline"></div></div></div>');
function Qr(e, t) {
  let n = nd(t, "part", 3, "main");
  var i = Ea(), a = ct(i), s = (l) => {
    var o = Dv(), c = u(y(o), 2), d = u(y(c), 8), h = u(y(d), 2), f = y(h);
    f.value = f.__value = "daily";
    var _ = u(f);
    _.value = _.__value = "interval";
    var b = u(_);
    b.value = b.__value = "weekdays";
    var x = u(b);
    x.value = x.__value = "once", m(h), W(6), m(d);
    var v = u(d, 2), k = u(y(v), 2), S = y(k);
    S.value = S.__value = "Sau bữa ăn (30 phút) 🍽️";
    var $ = u(S);
    $.value = $.__value = "Trước bữa ăn (30 phút) ⏰";
    var M = u($);
    M.value = M.__value = "Trong bữa ăn 🥗";
    var E = u(M);
    E.value = E.__value = "Khi bụng đói ⚡";
    var C = u(E);
    C.value = C.__value = "Trước khi đi ngủ 🌙";
    var R = u(C);
    R.value = R.__value = "Bất kỳ lúc nào ✨", m(k), m(v), W(2), m(c), W(2), m(o), G(l, o);
  }, r = (l) => {
    var o = jv();
    G(l, o);
  };
  Qe(a, (l) => {
    n() === "form" ? l(s) : l(r, -1);
  }), G(e, i);
}
var Jv = /* @__PURE__ */ j(`<div class="modal-header"><h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="modal-scroll-body"><div class="u-9e75a73f">Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.</div> <div class="settings-group"><legend>🔑 Thông tin xác thực GitHub</legend> <label class="field-label" for="gist-pat-input">GitHub Personal Access Token (PAT):</label> <div style="display: flex" class="u-1c1a2431"><input type="password" id="gist-pat-input" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" class="modern-input u-40160d1b"/> <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button></div> <small style="display: block" class="u-a88c0e40">Token chỉ cần cấp quyền duy nhất: <code>gist</code>. <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync" target="_blank" rel="noopener" class="u-b6f5a40c">Bấm vào đây để tạo nhanh trên GitHub ↗</a></small> <label class="field-label u-77b5a338" for="gist-id-input">Gist ID (Để trống nếu lần đầu đẩy lên):</label> <div style="display: flex" class="u-1c1a2431"><input type="text" id="gist-id-input" placeholder="Tự sinh sau lần sao lưu đầu tiên..." class="modern-input u-40160d1b"/> <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button></div></div> <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a"><div><div class="u-ca49777d">Trạng thái đồng bộ:</div> <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong></div> <span id="gist-last-time" class="u-ca49777d">--:--</span></div> <div style="display: flex" class="u-a52d6ddc"><div><label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0">⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label> <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span></div> <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882"/></div> <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)</button> <div style="display: grid" class="u-12fb0b60"><button id="btn-gist-push" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại">☁️ Ghi đè Cloud (Backup)</button> <button id="btn-gist-pull" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud">📥 Ghi đè Máy (Restore)</button></div> <details class="u-7cc1852c"><summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary> <ol class="u-bd0163d7"><li><strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm <strong>Generate token</strong> rồi dán vào ô PAT.</li> <li><strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br/>• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br/>• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.</li> <li><strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!</li></ol></details></div>`, 1);
function zv(e) {
  var t = Jv();
  W(2), G(e, t);
}
var Vv = /* @__PURE__ */ j('<div id="translate-guest-half" class="translate-half translate-guest-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🗣️</span> <select id="translate-guest-lang-select" class="translate-lang-select"><option selected="">🇺🇸 English (US)</option></select></div> <button id="btn-toggle-flip-guest" class="translate-tool-btn" title="Xoay ngược / Thuận chiều hiển thị" aria-label="Xoay ngược hoặc thuận chiều hiển thị">🔄</button></div> <div class="translate-display"><div id="translate-guest-main-text" class="translate-text-main">Tap the button and start speaking...</div> <div id="translate-guest-trans-text" class="translate-text-sub"></div> <div id="translate-guest-status" class="translate-status-pill">🟢 Ready for conversation</div></div> <div class="translate-mic-zone"><button id="btn-translate-guest-mic" class="translate-mic-btn" title="Guest: Tap to Speak / Dành cho Khách" aria-label="Micro dành cho khách">🎙️</button> <div id="translate-guest-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div> <div class="translate-divider"><div style="display: flex" class="u-09fe1948"><select id="translate-model-select" class="translate-model-select" title="Chọn mô hình dịch"><option selected="">🚀 Gemini 4 Live (Khuyên dùng - Mới nhất)</option><option>⚡ Gemini 3.8 Live (Cực mượt)</option><option>🎧 Gemini Live 1</option><option>🧪 Gemini 3.5 Live (Bản thử nghiệm)</option></select> <span id="translate-active-model-tag" class="translate-model-tag">⚡ Chuẩn bị...</span></div> <button id="btn-close-live-translate" class="translate-close-btn">✕ Đóng</button></div> <div id="translate-user-half" class="translate-half translate-user-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🇻🇳</span> <span class="u-f13ee910">Tiếng Việt</span></div></div> <div class="translate-display"><div id="translate-user-main-text" class="translate-text-main">Bấm nút micro để nói tiếng Việt...</div> <div id="translate-user-trans-text" class="translate-text-sub"></div> <div id="translate-user-status" class="translate-status-pill">🟢 Đang chờ bạn nói</div></div> <div class="translate-mic-zone"><button id="btn-translate-user-mic" class="translate-mic-btn" title="Bấm để nói tiếng Việt" aria-label="Micro nói tiếng Việt">🎙️</button> <div id="translate-user-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div>', 1);
function Wv(e) {
  var t = Vv(), n = ct(t), i = y(n), a = y(i), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "en", m(s), m(a), W(2), m(i), W(4), m(n);
  var l = u(n, 2), o = y(l), c = y(o), d = y(c);
  d.value = d.__value = "models/gemini-4-live";
  var h = u(d);
  h.value = h.__value = "models/gemini-3.8-live";
  var f = u(h);
  f.value = f.__value = "models/gemini-live-1";
  var _ = u(f);
  _.value = _.__value = "models/gemini-3.5-live-translate-preview", m(c), W(2), m(o), W(2), m(l), W(2), G(e, t);
}
var Fv = /* @__PURE__ */ j('<div class="modal-header u-93ff08a3" style="display: flex"><div style="display: flex" class="u-39e4ebae"><span class="u-39ad7956">🌅</span> <div><h3 class="u-1e69f978">Bản Tin Ngày Mới · Jarvis AI</h3> <div id="briefing-date-label" class="u-42442642">Đang tải...</div></div></div> <button id="btn-close-briefing" class="close-btn icon-btn u-22dae221" title="Đóng" aria-label="Đóng">×</button></div> <div class="modal-scroll-body u-40d2ff18" style="display: flex"><div style="display: flex" class="u-81bdf818"><div style="display: flex" class="u-ca43976a"><button id="btn-speak-briefing" class="btn primary u-af9e794a"><span>🔊 Nghe bản tin (Jarvis TTS)</span></button> <button id="btn-refresh-briefing" class="btn u-5a768e8e" title="Cập nhật lại tin tức mới nhất hôm nay"><span>🔄 Làm mới</span></button></div> <div style="display: flex" class="u-1c1a2431"><button id="btn-copy-briefing" class="btn u-696eacb0" title="Sao chép toàn bộ bản tin"><span>📋 Copy</span></button> <button id="btn-discuss-briefing" class="btn u-b723f370" title="Đưa vào ô chat để trao đổi sâu hơn"><span>💬 Thảo luận tiếp</span></button></div></div> <div style="display: flex" class="u-2497737e"><div style="display: flex" class="u-5ef8c3f3"><span>📍</span> <span class="u-e8cecc4d">Vị trí dự báo:</span> <strong id="briefing-location-label" class="u-ed5e0dc2">Đang xác định...</strong></div> <div style="display: flex" class="u-5ef8c3f3"><button type="button" id="btn-change-location" class="btn u-c165d0e2" title="Nhập thành phố của bạn">✏️ Đổi thành phố</button> <button type="button" id="btn-gps-location" class="btn u-f97d794d" title="Tự động lấy toạ độ GPS chính xác">🎯 Định vị GPS</button></div></div> <div id="briefing-loading-state" style="display: none" class="u-3005680c"><div class="pulse-dot u-86cbeaf9"></div> <div class="u-b5122d09">Jarvis đang tổng hợp dữ liệu ngày mới...</div> <div id="briefing-loading-status" class="u-9dde02f0">Đang đối chiếu thời tiết &amp; tin tức công nghệ...</div></div> <div id="briefing-content-body" class="briefing-content markdown-body u-a775ff8d"></div></div>', 1);
function Uv(e) {
  var t = Fv();
  W(2), G(e, t);
}
var To = class {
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
function Xv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Mo(e) {
  const t = Xv(String(e));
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
function Eo(e = {}) {
  const t = new To();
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
      value: Mo(n)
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
  ToolRegistry: To,
  createDefaultRegistry: Eo,
  safeCalc: Mo
});
function or(e = []) {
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
function $o(e) {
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
async function Co(e = {}) {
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
  const o = typeof i.list == "function" ? i.list() : [], c = r || or(o), d = [];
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
    } catch (E) {
      return d.push({
        step: b,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(E == null ? void 0 : E.message) || E}`
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: d
      };
    }
    const k = $o(v);
    if (!k) {
      if (f++, h += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, f >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: d,
        rawReply: v
      };
      continue;
    }
    if (k.action === "final" || k.action !== "tool" && k.answer) {
      var _;
      const E = (_ = k.answer) !== null && _ !== void 0 ? _ : "";
      return d.push({
        step: b,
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
    const S = k.name;
    if (!S) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
    };
    const $ = await i.execute(S, k.arguments || {});
    f = $.ok ? 0 : f + 1;
    const M = {
      step: b,
      tool: S,
      args: k.arguments || {},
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
  buildSystemPrompt: or,
  extractJsonAction: $o,
  runAgent: Co,
  ...window.JarvisAgent || {}
});
var Ao = "jarvis_mcp_servers";
function cr() {
  try {
    const e = localStorage.getItem(Ao), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Po(e) {
  try {
    return localStorage.setItem(Ao, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Qv(e = {}) {
  const { getClient: t } = e, n = cr();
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
  loadMcpServers: cr,
  saveMcpServers: Po,
  createMcpHandlers: Qv
});
function Yr(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Oe(wd, { target: t }) : null;
}
function Zr(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Oe(Gd, { target: t }) : null;
}
function el(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Oe(dv, { target: t }) : null;
}
function tl(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Oe(bv, { target: t }) : null;
}
function Yv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Oe(So, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function Ya(e) {
  const t = e != null ? e : document.getElementById("settings-shell-root");
  if (!t || t.dataset.svelteSettingsShell === "1") return null;
  const n = t.innerHTML;
  try {
    const i = document.querySelector("#settings-modal > .modal-scroll-body"), a = i ? Array.from(i.children) : [];
    t.replaceChildren();
    const s = Oe(Ov, { target: t });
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
function Za(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Oe(kv, { target: t });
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
function Zv(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Oe(Sv, { target: t });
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
function es(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Oe(Mv, { target: t });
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
function ts(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Oe($v, { target: t });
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
function nl(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Oe(Av, { target: t });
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
function ns(e) {
  const t = e != null ? e : document.getElementById("settings-category-giao-dien");
  if (!t || t.dataset.svelteSettingsAppearance === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Oe(Lv, { target: t });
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
function il(e) {
  const t = e != null ? e : document.getElementById("settings-category-model-api-key");
  if (!t || t.dataset.svelteSettingsModelApiKey === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Oe(Nv, { target: t });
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
function is(e) {
  const t = e != null ? e : document.getElementById("knowledge-modal-svelte-root");
  if (!t || t.dataset.svelteRagKnowledgeModal === "1") return null;
  const n = t.closest("#knowledge-modal"), i = n == null ? void 0 : n.querySelector(":scope > .rag-modal-body");
  if (!n || !i) return null;
  const a = t.innerHTML;
  try {
    var s, r;
    const l = Array.from(i.children);
    t.replaceChildren(), (s = n.querySelector(":scope > .modal-header")) === null || s === void 0 || s.remove(), (r = n.querySelector(":scope > .rag-tabs-header")) === null || r === void 0 || r.remove(), i.remove();
    const o = Oe(Gv, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((d) => c.append(d)), t.dataset.svelteRagKnowledgeModal = "1", o;
  } catch (l) {
    return t.innerHTML = a, console.error("[SvelteIsland] RagKnowledgeModal mount failed:", l), null;
  }
}
function as(e) {
  const t = e != null ? e : document.getElementById("tts-studio-svelte-root");
  if (!t || t.dataset.svelteTtsStudioModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Oe(Hv, { target: t });
    return t.dataset.svelteTtsStudioModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TtsStudioModal mount failed:", i), null;
  }
}
function ss(e) {
  const t = e != null ? e : document.getElementById("medication-svelte-root");
  let n = null;
  if (t && t.dataset.svelteMedicationModal !== "1") {
    const a = t.innerHTML;
    try {
      t.replaceChildren(), n = Oe(Qr, {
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
      i.replaceChildren(), Oe(Qr, {
        target: i,
        props: { part: "form" }
      }), i.dataset.svelteMedicationForm = "1";
    } catch (s) {
      i.innerHTML = a, console.error("[SvelteIsland] MedicationModal form mount failed:", s);
    }
  }
  return n;
}
function rs(e) {
  const t = e != null ? e : document.getElementById("sync-modal-svelte-root");
  if (!t || t.dataset.svelteSyncModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Oe(zv, { target: t });
    return t.dataset.svelteSyncModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SyncModal mount failed:", i), null;
  }
}
function ls(e) {
  const t = e != null ? e : document.getElementById("translate-svelte-root");
  if (!t || t.dataset.svelteTranslateModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Oe(Wv, { target: t });
    return t.dataset.svelteTranslateModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TranslateModal mount failed:", i), null;
  }
}
function os(e) {
  const t = e != null ? e : document.getElementById("briefing-modal-svelte-root");
  if (!t || t.dataset.svelteBriefingModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Oe(Uv, { target: t });
    return t.dataset.svelteBriefingModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] BriefingModal mount failed:", i), null;
  }
}
function al(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Oe(nv, { target: t });
  let i = Ee.state.rightPanelOpen;
  const a = (s = !1) => {
    const r = Ee.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", Ee.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", r), t.setAttribute("aria-hidden", r ? "false" : "true");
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
  return a(!1), xo(() => a(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const a = () => {
      const s = Ee.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => Ee.toggleRightPanel()), xo(a), a();
  };
  rv(), window.__jarvisIslandReady = !1, window.JarvisUI = {
    toggleRightPanel: () => Ee.toggleRightPanel(),
    setRightPanelOpen: (i) => Ee.setRightPanelOpen(i),
    setRightPanelWidth: (i) => Ee.setRightPanelWidth(i),
    setPanelTab: (i) => Ee.setPanelTab(i),
    setComposerSending: (i) => Ee.setComposerSending(i),
    pushAgentTrace: (i) => Ee.pushAgentTrace(i),
    clearAgentTrace: () => Ee.clearAgentTrace(),
    getSnapshot: () => Nd()
  }, window.mountJarvisIsland = Yr, window.mountJarvisComposer = Zr, window.mountJarvisSidePanel = al, window.mountJarvisSidebar = el, window.mountJarvisChatView = tl, window.mountJarvisSettingsNav = Yv, window.mountJarvisSettingsShell = Ya, window.mountJarvisSettingsTools = Za, window.mountJarvisSettingsChatLive = Zv, window.mountJarvisSettingsMemoryData = es, window.mountJarvisSettingsSystem = ts, window.mountJarvisSettingsPersonaVoice = nl, window.mountJarvisSettingsAppearance = ns, window.mountJarvisSettingsModelApiKey = il, window.mountJarvisRagKnowledgeModal = is, window.mountJarvisTtsStudioModal = as, window.mountJarvisMedicationModal = ss, window.mountJarvisSyncModal = rs, window.mountJarvisTranslateModal = ls, window.mountJarvisBriefingModal = os;
  const e = Eo({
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
    runAgent: (i) => Co({
      registry: e,
      ...i
    }),
    systemPrompt: () => or(e.list()),
    mcpServers: () => cr(),
    setMcpServers: (i) => Po(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && Yr();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && el();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && tl();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Zr();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && al();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        Ya();
      }],
      ["SettingsToolsPage", () => {
        Za();
      }],
      ["SettingsMemoryDataPage", () => {
        es();
      }],
      ["SettingsSystemPage", () => {
        ts();
      }],
      ["SettingsPersonaVoicePage", () => {
        nl();
      }],
      ["SettingsAppearancePage", () => {
        ns();
      }],
      ["RagKnowledgeModal", () => {
        is();
      }],
      ["TtsStudioModal", () => {
        as();
      }],
      ["MedicationModal", () => {
        ss();
      }],
      ["SyncModal", () => {
        rs();
      }],
      ["TranslateModal", () => {
        ls();
      }],
      ["BriefingModal", () => {
        os();
      }]
    ];
    for (const [a, s] of i) try {
      s();
    } catch (r) {
      console.error("[SvelteIsland] mount failed:", a, r);
    }
    try {
      window.__jarvisIslandReady = !0, window.appConfirm = (a) => Vr("confirm", String(a != null ? a : "")).then((s) => s === !0), window.appPrompt = (a, s) => Vr("prompt", String(a != null ? a : ""), s).then((r) => typeof r == "string" ? r : null), window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (a) {
    }
  };
  document.addEventListener("jarvis:partial-injected", (i) => {
    var a;
    const s = i == null || (a = i.detail) === null || a === void 0 ? void 0 : a.name;
    if (s === "rag") {
      try {
        is();
      } catch (r) {
        console.error("[SvelteIsland] RAG lazy mount failed:", r);
      }
      return;
    }
    if (s === "tts") {
      try {
        as();
      } catch (r) {
        console.error("[SvelteIsland] TTS lazy mount failed:", r);
      }
      return;
    }
    if (s === "medication") {
      try {
        ss();
      } catch (r) {
        console.error("[SvelteIsland] Medication lazy mount failed:", r);
      }
      return;
    }
    if (s === "sync") {
      try {
        rs();
      } catch (r) {
        console.error("[SvelteIsland] Sync lazy mount failed:", r);
      }
      return;
    }
    if (s === "translate") {
      try {
        ls();
      } catch (r) {
        console.error("[SvelteIsland] Translate lazy mount failed:", r);
      }
      return;
    }
    if (s === "briefing") {
      try {
        os();
      } catch (r) {
        console.error("[SvelteIsland] Briefing lazy mount failed:", r);
      }
      return;
    }
    if (s === "settings")
      try {
        Ya(), Za(), es(), ts(), ns(), il();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  os as mountJarvisBriefingModal,
  tl as mountJarvisChatView,
  Zr as mountJarvisComposer,
  Yr as mountJarvisIsland,
  ss as mountJarvisMedicationModal,
  is as mountJarvisRagKnowledgeModal,
  ns as mountJarvisSettingsAppearance,
  Zv as mountJarvisSettingsChatLive,
  es as mountJarvisSettingsMemoryData,
  il as mountJarvisSettingsModelApiKey,
  Yv as mountJarvisSettingsNav,
  nl as mountJarvisSettingsPersonaVoice,
  Ya as mountJarvisSettingsShell,
  ts as mountJarvisSettingsSystem,
  Za as mountJarvisSettingsTools,
  al as mountJarvisSidePanel,
  el as mountJarvisSidebar,
  rs as mountJarvisSyncModal,
  ls as mountJarvisTranslateModal,
  as as mountJarvisTtsStudioModal
};
