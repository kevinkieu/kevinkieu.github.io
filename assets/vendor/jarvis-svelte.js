var ss = Array.isArray, Xl = Array.prototype.indexOf, zn = Array.prototype.includes, Qi = Array.from, Ks = Object.keys, Yi = Object.defineProperty, un = Object.getOwnPropertyDescriptor, Ql = Object.getOwnPropertyDescriptors, Pa = Object.prototype, Yl = Array.prototype, as = Object.getPrototypeOf, Js = Object.isExtensible, hn = () => {
};
function Zl(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ia() {
  var e, t;
  return {
    promise: new Promise((n, i) => {
      e = n, t = i;
    }),
    resolve: e,
    reject: t
  };
}
function ci(e) {
  "@babel/helpers - typeof";
  return ci = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ci(e);
}
function eo(e, t) {
  if (ci(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (ci(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function to(e) {
  var t = eo(e, "string");
  return ci(t) == "symbol" ? t : t + "";
}
function ie(e, t, n) {
  return (t = to(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var vr, zd = 1 << 24, Mt = 1024, Ct = 2048, ze = 4096, ls = 8192, La = 16384, os = 32768, Rr = 1 << 25, Zi = 65536, Fd = 1 << 17, Vd = 1 << 18, Fn = 1 << 19, no = 1 << 20, pn = 1 << 25, Hs = 1 << 21, cs = 1 << 22, mn = 1 << 23, io = 1 << 27, kn = 1 << 26, $i = /* @__PURE__ */ Symbol("$state"), Na = /* @__PURE__ */ Symbol("component"), ro = /* @__PURE__ */ Symbol("legacy props"), so = /* @__PURE__ */ Symbol("proxy path"), qr = /* @__PURE__ */ Symbol("attributes"), jr = /* @__PURE__ */ Symbol("class"), ao = /* @__PURE__ */ Symbol("style"), Ei = /* @__PURE__ */ Symbol("text"), li = /* @__PURE__ */ Symbol("form reset");
var Dr = new class extends Error {
  constructor(...t) {
    super(...t), ie(this, "name", "StaleReactionError"), ie(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), lo = !!(!((vr = globalThis.document) === null || vr === void 0) && vr.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var oo = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Zt = {}, Ie = /* @__PURE__ */ Symbol("uninitialized");
function co() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function uo(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function er(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function vo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var X = !1;
function ot(e) {
  X = e;
}
var ae;
function Ye(e) {
  if (e === null)
    throw er(), Zt;
  return ae = e;
}
function tr() {
  return Ye(/* @__PURE__ */ Pt(ae));
}
function x(e) {
  if (X) {
    if (/* @__PURE__ */ Pt(ae) !== null)
      throw er(), Zt;
    ae = e;
  }
}
function Te(e = 1) {
  if (X) {
    for (var t = e, n = ae; t--; ) n = /* @__PURE__ */ Pt(n);
    ae = n;
  }
}
function Bi(e = !0) {
  for (var t = 0, n = ae; ; ) {
    if (It(n) === 8) {
      var i, r = (i = xn(n)) !== null && i !== void 0 ? i : "";
      if (r === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Pt(n);
    e && ys(n), n = s;
  }
}
function us(e) {
  var t;
  if (!e || It(e) !== 8)
    throw er(), Zt;
  return (t = xn(e)) !== null && t !== void 0 ? t : "";
}
function Ba(e) {
  return e === this.v;
}
function Oa(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ra(e) {
  return !Oa(e, this.v);
}
function qa(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function fo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ho(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function po() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function go(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function _o() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function mo() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function ja() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function bo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function wo() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function yo() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ko() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var oe = !1, ds = !1;
var ke = !1;
var So = [];
function xo(e, t = !1, n = !1) {
  return Mi(e, /* @__PURE__ */ new Map(), "", So, null, n);
}
function Mi(e, t, n, i, r = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var a = t.get(e);
    if (a !== void 0) return a;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (ss(e)) {
      var l = Array(e.length);
      t.set(e, l), r !== null && t.set(r, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Mi(c, t, n, i, null, s));
      }
      return l;
    }
    if (as(e) === Pa) {
      l = {}, t.set(e, l), r !== null && t.set(r, l);
      for (var d of Object.keys(e)) l[d] = Mi(e[d], t, n, i, null, s);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Mi(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (p) {
    return e;
  }
}
var vn = [];
function Da() {
  var e = vn;
  vn = [], Zl(e);
}
function en(e) {
  if (vn.length === 0 && !oi) {
    var t = vn;
    queueMicrotask(() => {
      t === vn && Da();
    });
  }
  vn.push(e);
}
function To() {
  for (; vn.length > 0; ) Da();
}
var $o = ~(Ct | ze | Mt);
function We(e, t) {
  e.f = e.f & $o | t;
}
function _i(e) {
  (e.f & 512) !== 0 || e.edges === null ? We(e, Mt) : We(e, ze);
}
var Ae = null;
function Hn(e) {
  Ae = e;
}
function nn(e, t = !1, n) {
  Ae = {
    p: Ae,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: ee,
    l: ds && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function rn(e) {
  var t = Ae, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) ol(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ae = t.p, 0)
    var r;
  return vs(e);
}
function vs(e = {}) {
  return Yi(e, Na, { value: !0 }), e;
}
function mi() {
  return !ds || Ae !== null && Ae.l === null;
}
var T = null;
function Ga(e) {
  T = e;
}
var Oi = 0, Ci = [];
function Wt(e) {
  var t = T;
  return T = e, Oi += 1, X && e !== null && (ot(!1), Ci.push(Oi)), t;
}
function zt(e) {
  Ci[Ci.length - 1] === Oi && (Ci.pop(), ot(!0)), Oi -= 1, T = e;
}
function Ka(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function fs(e, t) {
  Ka(e, t), t.add(e);
}
function Q(e, t, n) {
  Ka(e, t), t.set(e, n);
}
function I(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function se(e, t, n) {
  return e.set(I(e, t), n), n;
}
function f(e, t) {
  return e.get(I(e, t));
}
function Eo(e, t, n, i) {
  var r = ee, s = t.map(mi() ? hs : Ha);
  if (!oe) {
    i(s);
    return;
  }
  var a = e.filter((d) => !d.settled);
  if (a.length > 0) {
    var l = Mo(), o = Ja();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((d) => d.promise))).then(() => {
      if ((r.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          c();
        } catch (d) {
          $t(d, r);
        }
        Gr();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var d = n.map((h) => /* @__PURE__ */ Po(h)), p = null;
      sr(() => {
        for (var h of d) if (Io(h)) {
          v(h);
          return;
        }
        p !== null ? R.revalidate_branch(p) : p = nt(() => {
          try {
            i([...s, ...d]);
          } catch (_) {
            $t(_, r);
          }
        });
      }, Zi);
    }
  }
}
function Mo() {
  var e = ee, t = Y, n = Ae, i = R, r = ke ? T : null;
  if (0) var s;
  return function(l = i) {
    At(e), ct(t), Hn(n), ke && Ga(r), l !== null && (e.f & 16384) === 0 && lt(l).activate();
  };
}
var Co = !1;
function Gr(e = !0) {
  Co = !1, At(null), ct(null), Hn(null), ke && Ga(null), e && (R == null || R.deactivate());
}
var Ao = null;
function Ja() {
  var e = ee, t = e.b, n = lt(R);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), lt(n).decrement(e);
  };
}
function lt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function hs(e) {
  var t = 2 | Ct;
  return ee !== null && (ee.f |= Fn), {
    ctx: Ae,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ba,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ie,
    wv: 0,
    parent: ee,
    ac: null
  };
}
var yt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Po(e, t, n, i) {
  var r = fi(Ie);
  r.f |= cs;
  var s = /* @__PURE__ */ new Set(), a = Ao, l = a && R, o = a && [];
  function c(d = !1) {
    var p = o;
    if (p !== null) {
      o = d ? null : [], d && (l = null);
      for (const h of p) h();
    }
  }
  return bc(() => {
    var d, p = ee, h = Ia();
    try {
      var _ = e();
      if (_ === Ie) return;
      var g = Promise.resolve(_), w = Ne == null ? void 0 : Ne.signal;
      g.then((C) => {
        Gr(), w != null && w.aborted || h.resolve(C);
      }, (C) => {
        Gr(), !(w != null && w.aborted || C === Dr && a === null) && h.reject(C === Dr ? yt : C);
      });
    } catch (C) {
      h.reject(C);
    }
    var u = R, b = Ja();
    (d = u.async_deriveds.get(p)) === null || d === void 0 || d.reject(yt), s.add(h), u.async_deriveds.set(p, h);
    const y = (C, E = void 0) => {
      if (o !== null && E !== yt) {
        var S;
        if ((S = l) !== null && S !== void 0 || (l = u), lt(u) !== lt(l)) {
          o.push(() => {
            var W = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== h : !lt(u).linked);
            y(C, W ? yt : E);
          });
          return;
        }
      }
      if (b(), s.delete(h), E) {
        if (o !== null && l !== null && (s.size > 0 || E === yt) && lt(l) === lt(u) && lt(u).async_deriveds.get(p) === h) {
          l = null, c();
          return;
        } else if (E === yt) return;
      }
      var D = r.equals(C) && !E && (r.f & 8388608) === 0;
      lt(u).capture(r, E != null ? E : C, D, !!E), a !== null && (a.switch(u), a.continued.push(() => c(!0)), a = null), i == null || i(E), i = void 0;
    };
    h.promise.then(y, (C) => y(null, C || "unknown"));
  }), xs(() => {
    i == null || i(yt), i = void 0;
    for (const d of s) d.reject(yt);
    o !== null && queueMicrotask(() => c(!0));
  }), r;
}
function Io(e) {
  var t;
  return ((t = G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v === Ie;
}
// @__NO_SIDE_EFFECTS__
function xt(e) {
  const t = /* @__PURE__ */ hs(e);
  return oe || pl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ha(e) {
  const t = /* @__PURE__ */ hs(e);
  return t.equals = Ra, t;
}
function Lo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Fe(t[n]);
  }
}
function nr(e) {
  var t = ee, n = e.parent;
  if (!Nt && n !== null && e.v !== Ie && (n.f & 24576) !== 0)
    return co(), _i(e), e.v;
  At(n);
  var i = vi;
  try {
    return Lo(e), wl(e);
  } finally {
    At(t);
  }
}
function ui(e) {
  var t = e;
  if (or(t)) {
    var n = ue == null ? void 0 : ue.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && zi(i.deps, i.dv) ? (n.delete(t), Sl(t, i)) : nr(t);
  }
}
function Ri(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Le !== null && (e.f & 512) === 0 && (n = Tc(e), n !== void 0))
    return n;
  var i = pi, r = ue, s = G.get(e), a = s != null ? s : e, l = s === void 0 ? (e.f & kn) !== 0 : s.assigned, o = r.get_record(e);
  if (l && !Cs((o != null ? o : e).deps, a.wv)) n = a;
  else if (o !== void 0 && zi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && zi(e.deps, e.dv)) n = e;
  else {
    var c, d;
    nr(e), n = (c = (d = r.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Le !== null && $c(e, n, i), n;
}
function No(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ps(n), n.fn !== null && (n.teardown = hn), Is(n), $s(n);
    }
  }
}
function Wa(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Wn(t);
}
var za, De = null, dn = null, R = null, Ai = null, Z = null;
function Kr(e) {
  Z = e;
}
function ir(e) {
  var t = Z = {
    reverted_values: new Map(Z == null ? void 0 : Z.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: Z
  };
  for (const [n, i] of e != null ? e : []) t.reverted_values.set(n, i);
  return t;
}
function Fa(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var G = null, Se = null, ue = null, Jr = null, Pi = /* @__PURE__ */ new Set(), bn = /* @__PURE__ */ new Set(), oi = !1, di = null, qi = null, Va = 0;
var on = null, fr = 0, Bo = 1, ji = null, Hr = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), ri = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), ti = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new WeakSet(), Ft = class Ua {
  constructor() {
    fs(this, F), ie(this, "id", Bo++), ie(this, "started", !1), ie(this, "linked", !0), ie(this, "prev", null), ie(this, "next", null), ie(this, "async_deriveds", /* @__PURE__ */ new Map()), ie(this, "current", /* @__PURE__ */ new Map()), ie(this, "previous", /* @__PURE__ */ new Map()), ie(this, "records", null), ie(this, "folded", []), Q(this, Hr, /* @__PURE__ */ new Map()), Q(this, hr, /* @__PURE__ */ new Map()), Q(this, Qe, /* @__PURE__ */ new Map()), Q(this, jt, []), Q(this, ri, null), Q(this, Gt, /* @__PURE__ */ new Map()), Q(this, Rt, []), Q(this, jn, /* @__PURE__ */ new Set()), Q(this, On, /* @__PURE__ */ new Set()), ie(this, "is_fork", !1), ie(this, "merged", null), ie(this, "merge_requests", /* @__PURE__ */ new Set()), Q(this, pr, !1), Q(this, ti, !1), dn === null ? De = dn = this : (dn.next = this, this.prev = dn), dn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (I(F, this, si).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!oe) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (I(F, this, si).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!oe) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || I(F, this, si).call(this, n)) return !1;
    for (var i = De; i !== null; i = i.next)
      if (!(i !== this && !f(pr, i))) {
        for (const r of f(Qe, i).keys()) if (this.is_blocked_by(r, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    f(jn, this).add(t), f(On, this).delete(t);
  }
  unskip_effect(t) {
    (f(jn, this).delete(t) || !f(On, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => f(jn, n).has(t)))) && this.revalidate_branch(t), f(On, this).add(t);
  }
  unskip_new_effect(t) {
    f(On, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var i = n.f;
      (i & 24576) === 0 && !I(F, this, si).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, ze), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, r = !1, s = null) {
    var a = this.previous.get(t), l = Ho(this, t);
    a === void 0 && (a = l == null ? void 0 : l.previous.get(t), a === void 0 && (t.v !== Ie || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & kn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Nt ? Fa(t) : a !== void 0 && (Z == null || Z.reverted_values.set(t, a), Z == null || Z.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Ms(),
      e: r,
      assigned: (t.f & 2) !== 0,
      async: (t.f & cs) !== 0
    };
    if (this.current.set(t, o), Ii) {
      var c;
      ((c = qt) !== null && c !== void 0 ? c : qt = /* @__PURE__ */ new Set()).add(t);
    }
    G == null || G.set(t, o), i && lr(), Se == null || Se.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && Wo(t, o), i || (on = null, fr = 0, this.mark(t, Ct, s), on = null, ea && vi.size > 0 && Vo === 0 && Uo());
  }
  deactivate() {
    R = Ai = G = Se = ue = null;
  }
  flush() {
    var t = ir(this.previous);
    try {
      if (I(F, this, zs).call(this), Pi.size > 0) for (const n of Pi)
        Pi.delete(n), n.linked && !f(ti, n) && I(F, n, zs).call(n);
    } finally {
      Va = 0, Jr = null, di = null, qi = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    I(F, this, Ya).call(this, f(hr, this));
    for (const n of this.async_deriveds.values()) n.reject(yt);
    I(F, this, Gi).call(this), (t = f(ri, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    oe && (se(pr, this, !0), I(F, this, Do).call(this), this.linked && this.prev !== null && I(F, this, Go).call(this));
  }
  increment(t) {
    var n;
    if (oe) {
      var i = (n = f(Qe, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Qe, this).set(t, i + 1);
    }
  }
  decrement(t) {
    oe && (f(jt, this).push(t), !f(ti, this) && (se(ti, this, !0), en(() => {
      se(ti, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Hr, this).set(t, at != null && at.size ? at : null);
  }
  ondiscard(t) {
    f(hr, this).set(t, at != null && at.size ? at : null);
  }
  settled() {
    var t;
    return ((t = f(ri, this)) !== null && t !== void 0 ? t : se(ri, this, Ia())).promise;
  }
  static ensure() {
    if (R === null) {
      const t = R = new Ua();
      Ai === null && !oi && en(() => {
        t.started || t.flush();
      });
    }
    return R;
  }
  activate() {
    if (R = this, ue = this, ji !== this.id && (ji = null), !oe) {
      G = Se = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      G = Se = null;
      return;
    }
    G = new Map(this.current), Se = /* @__PURE__ */ new Map();
    for (let t = De; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && I(F, t, Qa).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !G.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && G.set(n, i);
  }
  get_record(t) {
    for (var n, i = (n = this.records) === null || n === void 0 ? void 0 : n.get(t), r = this.folded.length; i === void 0 && r--; ) {
      var s;
      i = (s = this.folded[r].records) === null || s === void 0 ? void 0 : s.get(t);
    }
    return i;
  }
  mark(t, n, i = null) {
    var r = t.reactions;
    if (r !== null) {
      var s = mi(), a = r.length;
      if (fr += a, fr > 1e5 && on === null && (on = /* @__PURE__ */ new Set()), on !== null) {
        if (on.has(t)) return;
        on.add(t);
      }
      for (var l = 0; l < a; l++) {
        var o = r[l], c = o.f;
        if (!(!s && o === ee)) {
          var d = (c & Ct) === 0;
          if (ea && (c & 131072) !== 0)
            this.is_fork || (d && We(o, n), vi.add(o));
          else if ((c & 2) !== 0) {
            d && We(o, n);
            var p = o;
            Se == null || Se.delete(p), this.mark(p, ze, i);
          } else if (d) {
            var h = o;
            (c & 16) !== 0 && et !== null && (We(h, n), et.add(h)), i !== null ? (We(h, n), i.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Jr = t, ue !== null && ue !== this && t !== Y) {
      I(F, this, Di).call(this, t, (t.f & 2097152) !== 0 ? n : ze);
      return;
    }
    if (Ai !== this && Y === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        I(F, this, Di).call(this, t, ze);
        return;
      }
      n = ze;
    }
    I(F, this, Za).call(this, t, n);
  }
};
za = Ft;
function Ws() {
  if (!oe) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Qe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function si(e) {
  return f(jn, this).has(e) || (e.f & 33554432) !== 0 && !f(On, this).has(e);
}
function Oo() {
  var e = [];
  for (const r of f(Rt, this))
    if (!((r.f & 16384) !== 0 || (r.f & 6144) === 0)) {
      for (var t = r, n = !1; t.parent !== null; ) {
        t = t.parent;
        var i = t.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= Mt;
        }
      }
      n || e.push(t);
    }
  return se(Rt, this, []), e;
}
function zs() {
  for (var e = this; e !== null; ) e = I(F, e, Ro).call(e);
}
function Ro() {
  var e;
  if (R = Ai = this, f(jt, this).length > 0) {
    for (const u of f(jt, this)) {
      var t, n = (t = f(Qe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Qe, this).delete(u) : f(Qe, this).set(u, n - 1);
    }
    f(jt, this).length = 0;
  }
  if (Z == null || Z.derived_cache.clear(), oe && this.started && ji !== this.id && I(F, this, Xa).call(this, this.current.keys()), this.started = !0, ji = this.id, f(Gt, this).size > 0) {
    for (const [u, b] of f(Gt, this)) I(F, this, Za).call(this, u, b);
    f(Gt, this).clear();
  }
  this.activate();
  for (var i = di = [], r = [], s = qi = []; f(Rt, this).length > 0; ) {
    Va++ > 1e3 && (I(F, this, Gi).call(this), Ko());
    for (const u of I(F, this, Oo).call(this)) try {
      I(F, this, qo).call(this, u, i, r);
    } catch (b) {
      throw Wr(u, !0), I(F, this, Ws).call(this) || this.discard(), b;
    }
    if (f(Rt, this).length > 0) {
      for (const u of r) f(Rt, this).push(u);
      for (const u of i) f(Rt, this).push(u);
      r.length = 0, i.length = 0;
    }
  }
  if (R = null, s.length > 0) {
    var a = za.ensure();
    for (const u of s) (u.f & 1024) === 0 && a.schedule(u, ze);
  }
  if (di = null, qi = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, lt).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, y) => b.id - y.id);
    if (this.merge_requests.clear(), u.length > 0) {
      I(F, this, Ln).call(this, r), I(F, this, Ln).call(this, i);
      for (var l = this, o = u.length; o--; ) {
        var c = u[o];
        c !== l && (I(F, c, Fs).call(c, l), l = c);
      }
      return l;
    }
  }
  if (I(F, this, Ws).call(this)) {
    I(F, this, Ln).call(this, r), I(F, this, Ln).call(this, i);
    for (const u of f(jn, this)) Wr(u);
    return s.length > 0 ? R : null;
  }
  const d = I(F, this, jo).call(this);
  if (d)
    return I(F, this, Ln).call(this, r), I(F, this, Ln).call(this, i), I(F, d, Fs).call(d, this), d;
  if (oe && bn.size > 0)
    for (const u of bn) u.is_ready(this) && (u.reveal(), u.queue_effects(i));
  I(F, this, el).call(this, !0), I(F, this, Ya).call(this, f(Hr, this));
  var p = Ii, h = qt;
  try {
    Ii = !0;
    var _ = Us(r);
    ke && Vs !== null && Vs(), Us(i, _);
  } finally {
    Ii = p, qt = h;
  }
  (e = f(ri, this)) === null || e === void 0 || e.resolve();
  var g = R;
  if (f(Qe, this).size === 0 && (f(Rt, this).length === 0 || g !== null) && I(F, this, Gi).call(this), oe && this.commit_writes(), g !== null && Z !== null)
    for (const [u, b] of Z.reverted_values) {
      var w;
      ((w = g.previous.get(u)) === null || w === void 0 ? void 0 : w.wv) !== b.wv && Z.reverted_values.delete(u);
    }
  return g;
}
function Xa(e) {
  if (oe) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const a of t) {
      var i = a.reactions;
      if (i !== null)
        for (const l of i) {
          var r = l.f;
          if ((r & 2) !== 0) {
            (r & 1024) !== 0 && We(l, ze), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (r & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ze));
        }
    }
  }
}
function qo(e, t, n) {
  e.f ^= Mt;
  for (var i = e.first; i !== null; ) {
    var r = i.f, s = (r & 96) !== 0;
    if (!(s && (r & 1024) !== 0 || (r & 139264) !== 0 || I(F, this, si).call(this, i)) && i.fn !== null) {
      s ? i.f ^= Mt : (r & 4) !== 0 ? t.push(i) : oe && (r & 16777224) !== 0 ? n.push(i) : or(i) && Wn(i);
      var a = i.first;
      if (a !== null) {
        i = a;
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
function jo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && I(F, this, Qa).call(this, e)) return e;
  return null;
}
function Qa(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Fs(e) {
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
    var n, i, r, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (r = e.records) === null || r === void 0 || r.delete(o), Fi(o, s);
  }
  if (e.async_deriveds.clear(), f(Qe, e).size > 0) {
    for (const [o, c] of f(Qe, e)) {
      var a;
      f(Qe, this).set(o, ((a = f(Qe, this).get(o)) !== null && a !== void 0 ? a : 0) + c);
    }
    f(Qe, e).clear();
  }
  if (f(jt, e).length > 0) {
    for (const o of f(jt, e)) f(jt, this).push(o);
    f(jt, e).length = 0;
  }
  if (f(Gt, e).size > 0) {
    for (const [o, c] of f(Gt, e)) I(F, this, Di).call(this, o, c);
    f(Gt, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, I(F, e, Gi).call(e);
}
function Di(e, t) {
  (t === 2048 || f(Gt, this).get(e) !== 2048) && f(Gt, this).set(e, t);
}
function Ln(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (Ct | ze);
    i !== 0 && (I(F, this, Di).call(this, n, n.dv === null ? ze : i), We(n, Mt));
  }
}
function Do() {
  if (oe) {
    for (let r = De; r !== null; r = r.next)
      if (r !== this) {
        var e = r.id < this.id, t = [];
        for (const [s, a] of this.current) {
          var n = r.current.get(s);
          if (n !== void 0)
            if (e && a.v !== n.v && !n.async) r.current.set(s, a);
            else continue;
          t.push(s);
        }
        if (!(!r.started || r.current.size === 0)) {
          var i = !0;
          for (const s of r.current.keys()) if (!this.current.has(s)) {
            i = !1;
            break;
          }
          i && e ? r.discard() : t.length > 0 && (I(F, r, Xa).call(r, t), Pi.add(r));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Ya(e) {
  cr(() => {
    for (const [n, i] of e) {
      if (i === null) {
        n(this);
        continue;
      }
      var t = ir();
      for (const [r, s] of i) t.reverted_values.has(r) && t.reverted_values.set(r, s);
      try {
        n(this);
      } finally {
        Z = t.parent;
      }
    }
  }), e.clear();
}
function Za(e, t) {
  (e.f & 2048) === 0 && We(e, t), f(Rt, this).push(e);
}
function el(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, a] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && Fr(a) && !Fr(s);
        if (e && !n && (Sl(s, a), (s.f & 4194304) !== 0))
          for (let l = De; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var r;
              (r = l.async_deriveds.get(s)) === null || r === void 0 || r.reject(yt);
            }
          }
        Ic(s);
      }
      Fi(s, a);
    }
  }
}
function Go() {
  if (oe) {
    var e = this.prev, t = De;
    e.next = this.next, this.next === null ? dn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = De = this, this.id = t.id - 1;
  }
}
function Gi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? De = t : e.next = t, t === null ? dn = e : t.prev = e, this.linked = !1, I(F, this, el).call(this);
  }
}
var Vs = null;
function ps(e) {
  var t = oi, n = ue !== R ? ue : null;
  oi = !0;
  try {
    var i;
    for (e && (ps(), i = e()); ; ) {
      if (To(), R === null) return i;
      R.flush();
    }
  } finally {
    oi = t, ue = n;
  }
}
function Ko() {
  if (0) {
    var e;
    for (const i of R.current.keys()) {
      var t;
      for (const [r, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    _o();
  } catch (i) {
    $t(i, Jr);
  }
}
var Ii = !1, qt = null, et = null, at = null;
function Jo(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Us(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var r = e[i++];
    if ((r.f & 24576) === 0 && !(R != null && R.is_skipped(r)) && !Jo(r) && or(r)) {
      et = /* @__PURE__ */ new Set();
      var s = hi;
      if (Wn(r), r.edges === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && ul(r), (et == null ? void 0 : et.size) > 0) {
        var a = Z;
        t !== null && ir(t);
        var l = at;
        at = new Map(t);
        try {
          for (const d of et) {
            if ((d.f & 24576) !== 0 || R != null && R.is_skipped(d)) continue;
            const p = [d];
            let h = d.parent;
            for (; h !== null; )
              et.has(h) && (et.delete(h), p.push(h)), h = h.parent;
            for (let _ = p.length - 1; _ >= 0; _--) {
              const g = p[_];
              (g.f & 24576) !== 0 || R != null && R.is_skipped(g) || Wn(g);
            }
          }
        } finally {
          at = l, et == null || et.clear(), Z = a;
        }
      }
      if (hi !== s && R !== null && qt !== null) for (const d of qt) {
        var o = R.current.get(d);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(d, o);
        }
      }
    }
    qt == null || qt.clear();
  }
  return et = null, t;
}
function Ho(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Wo(e, t) {
  lr(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= kn, _i(e));
}
function zo(e) {
  var t = G, n = Se, i = ue;
  G = Se = ue = null;
  try {
    e();
  } finally {
    G = t, Se = n, ue = i;
  }
}
function Wr(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    We(e, Mt);
    for (var n = e.first; n !== null; )
      Wr(n, t), n = n.next;
  }
}
function Xs(e, t) {
  return e.label = t, Fo(e.v, t), e;
}
function Fo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[so];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var vi = /* @__PURE__ */ new Set();
var Vo = 0;
function fi(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ba,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const n = fi(e, t);
  return pl(n), n;
}
// @__NO_SIDE_EFFECTS__
function gs(e, t = !1, n = !0) {
  const i = fi(e);
  if (t || (i.equals = Ra), ds && n && Ae !== null && Ae.l !== null) {
    var r, s;
    ((s = (r = Ae.l).s) !== null && s !== void 0 ? s : r.s = []).push(i);
  }
  return i;
}
function Li(e) {
  Y !== null && (!vt || (Y.f & 131072) !== 0) && mi() && (Y.f & 4325394) !== 0 && (pt === null || !pt.has(e)) && yo();
}
function O(e, t, n = !1) {
  return Li(e), Qt(e, t, n);
}
function Qt(e, t, n = !1) {
  let i = n ? St(t) : t;
  return Ki(e, i, qi);
}
function Ki(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, r = G == null ? void 0 : G.get(e);
  if (!i || r !== void 0 && (r.e || !e.equals.call(r, t))) {
    var s = Ft.ensure();
    if ((e.f & 67110914) === 2050 && nr(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ee !== null))
      var a, l, o;
    mi() && ee !== null && (ee.f & 1024) !== 0 && (ee.f & 96) === 0 && (st === null ? Sc([e]) : st.push(e));
  } else Nt && Fa(e);
  return t;
}
function Uo() {
  zo(Xo);
}
function Xo() {
  for (const e of vi) {
    (e.f & 1024) !== 0 && We(e, ze);
    let t;
    try {
      t = or(e);
    } catch (n) {
      t = !0;
    }
    t && Wn(e);
  }
  vi.clear();
}
function Qs(e) {
  Qt(e, e.v + 1);
}
var Qo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function gr(e) {
  var t;
  return ((t = G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Ys(e) {
  var t, n = Nt && e.wv <= ar ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v;
}
function St(e) {
  if (typeof e != "object" || e === null || $i in e || Na in e) return e;
  const t = as(e);
  if (t !== Pa && t !== Yl) return e;
  var n = /* @__PURE__ */ new Map(), i = ss(e), r = /* @__PURE__ */ le(0), s = null, a = gn, l = (h) => {
    if (gn === a) return h();
    var _ = Y, g = gn;
    ct(null), ra(a);
    var w = h();
    return ct(_), ra(g), w;
  };
  i && n.set("length", /* @__PURE__ */ le(e.length, s));
  var o = "";
  let c = !1;
  function d(h) {
    if (!c) {
      c = !0, o = h, Xs(r, `${o} version`);
      for (const [_, g] of n) Xs(g, Yo(o, _));
      c = !1;
    }
  }
  var p = (h, _) => l(() => {
    var g = _ != null && _.writable ? _.value : Ie, w = /* @__PURE__ */ le(g, s);
    try {
      w.v = St(g);
    } catch (u) {
    }
    return w;
  });
  return new Proxy(e, {
    defineProperty(h, _, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && bo(), Li(r);
      var w = n.get(_);
      return w === void 0 ? l(() => {
        var u = /* @__PURE__ */ le(g.value, s);
        return n.set(_, u), u;
      }) : Qt(w, g.value, !0), !0;
    },
    deleteProperty(h, _) {
      Li(r);
      var g = n.get(_);
      return g === void 0 && _ in h && (g = p(_, un(h, _)), n.set(_, g)), g !== void 0 && (Qt(g, Ie), Qs(r)), !0;
    },
    get(h, _, g) {
      var w;
      if (_ === $i) return e;
      var u = n.get(_), b = _ in h;
      if (u === void 0 && (!b || !((w = un(h, _)) === null || w === void 0) && w.writable) && (u = l(() => {
        var C = St(b ? h[_] : Ie), E = /* @__PURE__ */ le(C, s);
        return E;
      }), n.set(_, u)), u !== void 0) {
        var y = v(u);
        return y === Ie ? void 0 : y;
      }
      return Reflect.get(h, _, g);
    },
    getOwnPropertyDescriptor(h, _) {
      var g;
      (g = this.has) === null || g === void 0 || g.call(this, h, _);
      var w = Reflect.getOwnPropertyDescriptor(h, _), u = n.get(_);
      if (u !== void 0) {
        var b = v(u);
        if (b === Ie) return;
        if (w && "value" in w) w.value = b;
        else return {
          enumerable: !0,
          configurable: !0,
          value: b,
          writable: !0
        };
      }
      return w;
    },
    has(h, _) {
      var g;
      if (_ === $i) return !0;
      var w = n.get(_), u = w === void 0 && Reflect.has(h, _);
      return w !== void 0 || (ee !== null || Y !== null) && (!u || !((g = un(h, _)) === null || g === void 0) && g.writable) ? (w === void 0 && (w = l(() => {
        var b = u ? St(h[_]) : Ie, y = /* @__PURE__ */ le(b, s);
        return y;
      }), n.set(_, w)), v(w) !== Ie) : u;
    },
    set(h, _, g, w) {
      Li(r);
      var u = n.get(_), b = _ in h;
      if (i && _ === "length") for (var y = g; y < gr(u); y += 1) {
        var C = n.get(y + "");
        C === void 0 && y in h && (C = p(y + "", un(h, y)), n.set(y + "", C)), C !== void 0 && Qt(C, Ie);
      }
      var E = un(h, _);
      if (u === void 0)
        (!b || E != null && E.writable) && (u = p(_, E), Qt(u, St(g)), n.set(_, u));
      else {
        b = gr(u) !== Ie;
        var S = l(() => St(g));
        Qt(u, S);
      }
      if (E != null && E.set && E.set.call(w, g), !b) {
        if (i && typeof _ == "string") {
          var D = n.get("length"), W = Number(_);
          Number.isInteger(W) && W >= gr(D) && Qt(D, W + 1);
        }
        Qs(r);
      }
      return !0;
    },
    ownKeys(h) {
      v(r);
      var _ = Reflect.ownKeys(h).filter((u) => {
        var b = n.get(u);
        return b === void 0 || Ys(b) !== Ie;
      });
      for (var [g, w] of n) Ys(w) !== Ie && !(g in h) && _.push(g);
      return _;
    },
    setPrototypeOf() {
      wo();
    }
  });
}
function Yo(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Qo.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Zs, Zo;
var tl = ja, nl = ja;
function ec() {
  if (Zs === void 0) {
    Zs = window, Zo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    tl = un(t, "firstChild").get, nl = un(t, "nextSibling").get, Js(e) && (e[jr] = void 0, e[qr] = null, e[ao] = void 0, e.__e = void 0), Js(n) && (n[Ei] = void 0);
  }
}
function Ji() {
  return T ? T.createText("") : document.createTextNode("");
}
function wn() {
  return T ? T.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
  return T ? T.getFirstChild(e) : tl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return T ? T.getNextSibling(e) : nl.call(e);
}
function $(e, t) {
  if (!X) return /* @__PURE__ */ Jt(e);
  var n = /* @__PURE__ */ Jt(ae);
  if (n === null) n = gt(ae, Ji());
  else if (t && It(n) !== 3) {
    var i = Ji();
    return Sn(n, i), Ye(i), i;
  }
  return t && bs(n), Ye(n), n;
}
function Ht(e, t = !1) {
  if (!X) {
    var n = /* @__PURE__ */ Jt(e);
    return nc(n) && xn(n) === "" ? /* @__PURE__ */ Pt(n) : n;
  }
  if (t) {
    if (It(ae) !== 3) {
      var i = Ji();
      return ae && Sn(ae, i), Ye(i), i;
    }
    bs(ae);
  }
  return ae;
}
function pe(e, t = !1) {
  if (!X) return /* @__PURE__ */ Jt(e);
  var n = $(e, t);
  return x(e), n;
}
function m(e, t = 1, n = !1) {
  let i = X ? ae : e;
  for (var r; t--; )
    r = i, i = /* @__PURE__ */ Pt(i);
  if (!X) return i;
  if (n) {
    if (It(i) !== 3) {
      var s = Ji();
      return i === null ? r && ic(r, s) : Sn(i, s), Ye(s), s;
    }
    bs(i);
  }
  return Ye(i), i;
}
function _s(e) {
  if (T) {
    for (var t = T.getFirstChild(e); t !== null; ) {
      var n = T.getNextSibling(t);
      T.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function il() {
  return !oe && at === null ? !1 : (ee.f & os) !== 0;
}
function rl(e, t, n) {
  return T ? T.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function yn() {
  return T ? T.createFragment() : document.createDocumentFragment();
}
function tc(e = "") {
  return T ? T.createComment(e) : document.createComment(e);
}
function ms(e, t, n = "") {
  if (T) {
    T.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function bs(e) {
  if (T || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && It(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function nc(e) {
  return T ? !!e && It(e) === 8 : e instanceof Comment;
}
function It(e) {
  if (e != null) {
    if (T) {
      const t = T.getNodeType(e);
      return oo[t];
    }
    return e.nodeType;
  }
}
function ws(e) {
  return T ? "" : e.nodeName;
}
function sl(e) {
  return T ? T.getLastChild(e) : e.lastChild;
}
function al(e) {
  return T ? T.getParent(e) : e.parentNode;
}
function gt(e, t) {
  return T ? (T.insert(e, t, null), t) : e.appendChild(t);
}
function Sn(e, t) {
  if (T) {
    var n = T.getParent(e);
    T.insert(n, t, e);
    return;
  }
  e.before(t);
}
function ic(e, t) {
  if (T) {
    var n = T.getParent(e), i = T.getNextSibling(e);
    T.insert(n, t, i);
    return;
  }
  e.after(t);
}
function ys(e) {
  if (T) {
    T.remove(e);
    return;
  }
  e.remove();
}
function rc(e, t) {
  return T ? (T.remove(t), t) : e.removeChild(t);
}
function sc(e, t) {
  if (T) {
    T.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function xn(e) {
  return T ? T.getText(e) : e.nodeValue;
}
function ks(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function ac(e, t) {
  if (T) {
    ks(T, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function lc(e, t) {
  if (T) {
    ks(T, e, "checked", t);
    return;
  }
  e.checked = t;
}
function rr(e, t) {
  return T ? T.getAttribute(e, t) : e.getAttribute(t);
}
function Ss(e, t) {
  if (T) {
    T.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function zr(e, t) {
  return T ? T.hasAttribute(e, t) : e.hasAttribute(t);
}
function oc(e, t) {
  T && qa("innerHTML"), e.innerHTML = t;
}
function cc(e, t) {
  return T && qa("importNode"), document.importNode(e, t);
}
function ll(e, t, n, i) {
  if (T) {
    T.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function uc(e, t, n, i) {
  if (T) {
    T.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function dc(e, t, n) {
  e.classList.toggle(t, n);
}
function vc(e) {
  var t = ee;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  $t(e, t);
}
function $t(e, t) {
  if (e === Zt) throw e;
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
function fc(e) {
  ee === null && (Y === null && go(e), po()), Nt && ho(e);
}
function hc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Lt(e, t) {
  var n = ee;
  n !== null && (n.f & 8192) !== 0 && (e |= ls);
  var i = {
    ctx: Ae,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Ct | 512,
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
    r: T
  }, r = i;
  if ((e & 4) !== 0)
    di !== null ? di.push(i) : Ft.ensure().schedule(i, Ct);
  else if (t !== null) {
    try {
      Wn(i);
    } catch (l) {
      throw Fe(i), l;
    }
    r.edges === null && r.teardown === null && r.nodes === null && r.first === r.last && (r.f & 524288) === 0 && (r = r.first, (e & 16) !== 0 && (e & 65536) !== 0 && r !== null && (r.f |= Zi));
  }
  if (r !== null && (r.parent = n, n !== null && hc(r, n), Y !== null && (Y.f & 2) !== 0 && (e & 64) === 0)) {
    var s, a = Y;
    ((s = a.effects) !== null && s !== void 0 ? s : a.effects = []).push(r);
  }
  return i;
}
function pc() {
  return Y !== null && !vt;
}
function xs(e) {
  const t = Lt(8, null);
  return We(t, Mt), t.teardown = e, t;
}
function qe(e) {
  fc("$effect");
  var t = ee.f;
  if (!Y && (t & 32) !== 0 && Ae !== null && !Ae.i) {
    var n, i = Ae;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return ol(e);
}
function ol(e) {
  return Lt(4 | no, e);
}
var ea = !1;
function gc(e) {
  Ft.ensure();
  const t = Lt(64 | Fn, e);
  return () => {
    Fe(t);
  };
}
function _c(e) {
  Ft.ensure();
  const t = Lt(64 | Fn, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? Vn(t, () => {
      Fe(t), i(void 0);
    }) : (Fe(t), i(void 0));
  });
}
function mc(e) {
  return Lt(4, e);
}
function bc(e) {
  return Lt(cs | Fn, e);
}
function Ts(e, t = 0) {
  return Lt(8 | t, e);
}
function ge(e, t = [], n = [], i = []) {
  Eo(i, t, n, (r) => {
    Lt(8, () => {
      e(...r.map(v));
    });
  });
}
function sr(e, t = 0) {
  var n = Lt(16 | t, e);
  return n;
}
function nt(e) {
  return Lt(32 | Fn, e);
}
function cl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Nt, i = ar, r = Z, s = Y;
    ia(!0), ct(null);
    try {
      t.call(null);
    } catch (a) {
      $t(a, e.parent);
    } finally {
      ia(n, i), Kr(r), ct(s);
    }
  }
}
function $s(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ps(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Fe(n, t), n = i;
  }
}
function wc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Fe(t), t = n;
  }
}
function Fe(e, t = !0) {
  var n = !1, i = ke ? Wt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (yc(e.nodes.start, e.nodes.end), n = !0), e.f |= Rr, $s(e, t && !n), Is(e);
    var r = e.nodes && e.nodes.t;
    if (r !== null) for (const a of r) a.stop();
    cl(e);
  } finally {
    ke && zt(i);
  }
  e.f ^= Rr, e.f |= La;
  var s = e.parent;
  s !== null && s.first !== null && ul(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function yc(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Pt(e);
    ys(e), e = n;
  }
}
function ul(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function Vn(e, t, n = !0) {
  var i = [];
  e.f |= 256, dl(e, i, !0);
  var r = () => {
    n && Fe(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var a = Z, l = () => {
      if (!--s) {
        var c = Z;
        try {
          a && (a.derived_cache.clear(), Kr(a)), r();
        } finally {
          a && Kr(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else r();
}
function dl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ls;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var r = e.first; r !== null; ) {
      var s = r.next;
      if ((r.f & 64) === 0) {
        var a = (r.f & 65536) !== 0 || (r.f & 32) !== 0 && (e.f & 16) !== 0;
        dl(r, t, a ? n : !1);
      }
      r = s;
    }
  }
}
function Hi(e) {
  e.f &= -257, vl(e, !0);
}
function vl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ls;
    var i = oe && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && Ft.ensure().schedule(e, ze);
    for (var r = e.first; r !== null; ) {
      var s = r.next, a = (r.f & 65536) !== 0 || (r.f & 32) !== 0;
      vl(r, a ? t : !1), r = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Es(e, t) {
  if (e.nodes) {
    var n = ke ? Wt(e.r) : null;
    try {
      for (var i = e.nodes.start, r = e.nodes.end; i !== null; ) {
        var s = i === r ? null : /* @__PURE__ */ Pt(i);
        gt(t, i), i = s;
      }
    } finally {
      ke && zt(n);
    }
  }
}
var _r = null;
function ta(e) {
  X && /* @__PURE__ */ Jt(e) !== null && _s(e);
}
var na = !1;
function fl() {
  na || (na = !0, ll(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[li]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Wi(e) {
  var t = Y, n = ee;
  ct(null), At(null);
  try {
    return e();
  } finally {
    ct(t), At(n);
  }
}
function kc(e, t, n, i = n) {
  e.addEventListener(t, () => Wi(n));
  const r = e[li];
  r ? e[li] = () => {
    r(), i(!0);
  } : e[li] = () => i(!0), fl();
}
var Nt = !1, ar = 0;
function ia(e, t = hi) {
  Nt = e, ar = t;
}
var hl = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Y = null, vt = !1;
function ct(e) {
  Y = e;
}
var ee = null;
function At(e) {
  ee = e;
}
var pt = null;
function pl(e) {
  if (Y !== null && (!oe && (Y.f & 2097152) !== 0 || (Y.f & 2) !== 0)) {
    var t;
    ((t = pt) !== null && t !== void 0 ? t : pt = /* @__PURE__ */ new Set()).add(e);
  }
}
var xe = null, tt = 0, Kt = null, st = null;
function Sc(e) {
  st = e;
}
var hi = 1, fn = 0, gn = fn;
function ra(e) {
  gn = e;
}
var Et = 0, Le = null, pi = 0;
function lr() {
  Et !== 0 && (Le == null || Le.clear(), pi++);
}
function xc() {
  Et = 0, Le = null;
}
function Tc(e) {
  if (Le !== null) {
    var t = Le.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function $c(e, t, n) {
  Le !== null && n === pi && Le.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Ms(e = !1) {
  return e || lr(), ++hi;
}
function gl(e) {
  var t;
  return G === null ? (ui(e), e.wv) : (e.f & 2) !== 0 ? Ri(e).wv : ((t = G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function zi(e, t) {
  if (e !== null) {
    if (Et !== 0 && G !== null) {
      var n;
      Et += t.length, Et > 1e5 && ((n = Le) !== null && n !== void 0 || (Le = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (gl(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Cs(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var r = e[i];
    if ((r.f & 2) === 0) {
      if (gl(r) > t) return !0;
      continue;
    }
    var s = r;
    if (G === null ? ui(r) : s = Ri(r), s.wv > t) {
      if (s === r ? (r.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Cs(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function _l(e) {
  return (e.f & 4194320) !== 0 && (ue == null ? void 0 : ue.get_record(e)) || e;
}
function or(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Cs(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = _l(e), i = n.deps, r = n.dv;
    if (r === null) return !0;
    if (G === null) {
      var s = Et !== 0, a = pi;
      if (s && (Et += r.length, Et > 1e5)) {
        var l;
        if ((l = Le) !== null && l !== void 0 || (Le = /* @__PURE__ */ new Map()), (t & 512) === 0 && Le.get(e) === null) return !1;
      }
      for (var o = 0, c = r.length; o < c; o++) {
        var d = i[o];
        if (ui(d), d.wv !== r[o]) return !0;
      }
      s && (t & 514) === 2 && a === pi && (Le == null || Le.set(e, null));
    } else if (!zi(i, r)) return !0;
  }
  return (t & 512) !== 0 && We(e, Mt), !1;
}
function ml(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!oe && pt !== null && pt.has(e)))
    for (var r = 0; r < i.length; r++) {
      var s = i[r];
      if ((s.f & 2) !== 0) {
        var a, l = s;
        if ((a = n) !== null && a !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), ml(l, t, n);
      } else t === s && R.schedule(t, n === void 0 ? Ct : ze);
    }
}
var Ne = null, _t = !1;
function tn(e) {
  _t && e && Wi(() => e.abort(Dr));
}
function Fi(e, t, n = !1) {
  if (!(!_t || !(t != null && t.ac))) {
    for (var i = De; i !== null; i = i.next) {
      var r;
      if (((r = i.records) === null || r === void 0 ? void 0 : r.get(e)) === t && !(n && (i === ue || As(R, i)))) return;
    }
    tn(t.ac), t.ac = null;
  }
}
function Ec(e, t) {
  var n, i = R, r = (t & 2) !== 0;
  if (!(r && Nt)) {
    var s = i === null || !i.is_fork;
    Fi(e, ue == null || (n = ue.records) === null || n === void 0 ? void 0 : n.get(e), !0), (r ? G === null || s && Fr(e) : s) && tn(e.ac);
    for (var a = De; a !== null; a = a.next) {
      var l;
      As(i, a) && Fi(e, (l = a.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function bl(e) {
  tn(e.ac), e.ac = Ne;
}
function Fr({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function As(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (G === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ps(e) {
  if (!_t || (e.f & 134217728) === 0) return !1;
  e.f ^= io, tn(e.ac), e.ac = null;
  for (var t = De; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (tn(i.ac), i.ac = null);
  }
  return !0;
}
function Mc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ue !== null && ue === R;
}
function wl(e) {
  const t = R;
  var n = xe, i = tt, r = Kt, s = st, a = Y, l = pt, o = Ae, c = vt, d = gn, p = e.f;
  xe = null, tt = 0, Kt = null, st = null, Y = (p & 96) === 0 ? e : null, pt = null, Hn(e.ctx), vt = !1, gn = ++fn;
  var h = Ne;
  Ne = null, _t && (p & 134217728) !== 0 && Ec(e, p);
  try {
    e.f |= Hs;
    var _ = e.fn, g = _();
    if (e.f |= os, sa(e, p, g, !1), mi() && st !== null && !vt && (xe !== null || tt > 0) && (e.f & 6146) === 0) for (var w = 0; w < st.length; w++) ml(st[w], e);
    if (a !== null && a !== e) {
      if (fn++, a.deps !== null) for (let y = 0; y < i; y += 1) a.deps[y].rv = fn;
      if (n !== null) for (const y of n) y.rv = fn;
      st !== null && (s === null ? s = st : s.push(...st));
    }
    return g;
  } catch (y) {
    var u = y;
    try {
      u = vc(y);
    } finally {
      sa(e, p, u, u === y);
    }
    return u;
  } finally {
    var b = Ne == null ? void 0 : Ne.signal;
    _t && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (R !== null) {
        const y = lt(t);
        y !== R && y.linked && !y.is_fork && R.merge_requests.add(y);
      }
    }), e.f ^= Hs, xe = n, tt = i, Kt = r, st = s, Y = a, pt = l, Hn(o), vt = c, gn = d, Ne = h;
  }
}
function sa(e, t, n, i) {
  var r = e.deps, s = tt + (xe === null ? 0 : xe.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    tn(Ne);
    return;
  }
  if (_t && Ne !== null && (e.f & 134217728) === 0 && (tn(Ne), Ne = null), (t & 2) !== 0 && Nt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < tt ? r[o] : xe[o - tt];
      l = Math.max(l, Ml(c));
    }
    hl = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & kn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && G === null && De !== null && De.next !== null && kl(e, t), xe === null && G === null && a !== null && s === (r == null ? void 0 : r.length) && e.edges === r && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) a[d] = r[d].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && yl(e, n, i), _t && (e.ac || Ne) && bl(e);
    return;
  }
  Cc(e, t, s, n, i);
}
function yl(e, t, n) {
  var i = e.f & ~kn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ms(!0), i = n ? i | mn : i & ~mn), e.f = i, _i(e);
}
function Cc(e, t, n, i, r) {
  var s = Mc(t);
  if (G !== null && (t & 2) !== 0) {
    var a = G.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (xe !== null || tt !== (l == null ? void 0 : l.length)) {
    var c;
    o = tt === 0 ? xe : l.slice(0, tt).concat((c = xe) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && G === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    d[p] = Ac(h), G !== null && (t & 2) !== 0 && (d[p] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && G !== null && (t & 2) !== 0 && kl(e, t);
  var _ = s || xl(e), g = pc() && (e.f & 512) !== 0, w = e.edges;
  if (s && w !== null) {
    if (xe !== null) {
      e.edges = w = w.slice();
      for (h of xe) if (!zn.call(w, h)) {
        var u, b;
        w.push(h), g && ((b = (u = h).reactions) !== null && b !== void 0 ? b : u.reactions = []).push(e);
      }
    }
  } else if (!_ && w === l) {
    if (w !== null) for (p = tt; p < w.length; p++) Vi(e, w[p]);
    if (g && xe !== null) {
      var y, C;
      for (h of xe) ((C = (y = h).reactions) !== null && C !== void 0 ? C : y.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var E, S = new Set(o);
    if (_) for (var D = De; D !== null; D = D.next) {
      var W, q;
      for (h of (W = (q = D.records) === null || q === void 0 || (q = q.get(e)) === null || q === void 0 ? void 0 : q.deps) !== null && W !== void 0 ? W : []) S.add(h);
    }
    var te = _ ? Array.from(S) : o;
    for (h of (E = w) !== null && E !== void 0 ? E : []) S.delete(h) || Vi(e, h);
    if (g) {
      var fe, he;
      for (h of S) ((he = (fe = h).reactions) !== null && he !== void 0 ? he : fe.reactions = []).push(e);
    }
    e.edges = te;
  }
  if (s) {
    var ye, ne = ue;
    ((ye = ne.records) !== null && ye !== void 0 ? ye : ne.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: r,
      wv: Pc(e, ne, i, r),
      ac: Ne
    } : {
      deps: o,
      dv: d,
      ac: Ne
    });
  } else if (e.deps = o, e.dv = d, _t && (e.ac || Ne) && bl(e), (t & 2) !== 0) {
    var k;
    yl(e, i, r), ue == null || (k = ue.records) === null || k === void 0 || k.delete(e);
  }
}
function kl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, r = _t ? e.ac : null, s = r !== null && R !== null && R.is_fork && !r.signal.aborted, a = De; a !== null; a = a.next) {
      var l;
      if (a !== ue && !(!((l = a.records) === null || l === void 0) && l.has(e)) && (r === null || s || As(R, a))) {
        var o, c, d;
        (o = i) !== null && o !== void 0 || (i = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((d = (c = a).records) !== null && d !== void 0 ? d : c.records = /* @__PURE__ */ new Map()).set(e, i);
      }
    }
    s && i !== void 0 && (i.ac = r, e.ac = null);
  }
}
function Ac(e) {
  var t;
  if (G === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Se.get(e);
    return i !== void 0 ? i.wv : (n = Kt == null ? void 0 : Kt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Pc(e, t, n, i) {
  if (!i) {
    var r = t.get_record(e);
    if (r !== void 0 && !r.e && e.equals.call(r, n)) return r.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Ms(!0);
}
function Sl(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | mn : i.f & ~mn) & ~kn, _i(i);
  }
  _t && tn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function xl(e) {
  for (var t = De; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Ic(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || xl(e))) {
    for (var i of t) (n === null || !zn.call(n, i)) && Vi(e, i);
    e.edges = n;
  }
}
function Tl(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  zn.call(i, t) || i.push(t);
}
function Vi(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = Xl.call(n, e);
    if (i !== -1) {
      var r = n.length - 1;
      r === 0 ? n = t.reactions = null : (n[i] = n[r], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (xe === null || !zn.call(xe, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Se == null || Se.delete(s)), s.v !== Ie && _i(s), _t && Ps(s)) {
      var a;
      lr(), We(s, Ct), s.dv = null;
      for (var l = De; l !== null; l = l.next) (a = l.records) === null || a === void 0 || a.delete(s);
      Se == null || Se.delete(s);
    }
    No(s), Is(s);
  }
}
function Is(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Vi(e, t[n]);
}
function Wn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    We(e, Mt);
    var n = ee;
    ee = e;
    var i = ke ? Wt(e.r) : null;
    if (0)
      var r, s, a;
    try {
      (t & 16777232) !== 0 ? wc(e) : $s(e), cl(e);
      var l = wl(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = hi, 0)
        for (var o of e.edges) ;
    } finally {
      ee = n, ke && zt(i);
    }
  }
}
async function Lc() {
  if (oe) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), ps();
}
function v(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  _r == null || _r.add(e);
  var r = null;
  if (Y !== null && !vt && !(ee !== null && (ee.f & 16384) !== 0) && (pt === null || !pt.has(e))) {
    i = n && (e.f & 512) === 0 && (Y.f & 512) !== 0;
    var s = Y.deps;
    if ((Y.f & 2097152) !== 0)
      e.rv < fn && (e.rv = fn, xe === null && s !== null && s[tt] === e ? tt++ : xe === null ? xe = [e] : xe.push(e));
    else {
      r = Y;
      var a = Y.edges;
      (a === null || !zn.call(a, e)) && (Y.edges = a === null ? [e] : [...a, e]), Tl(e, Y);
    }
  }
  if (0) {
    if (!vt && ue === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !vt && tracing_expressions !== null && Y !== null && tracing_expressions.reaction === Y && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Nt) {
    var d = El(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var p;
  if (n) {
    var h = e, _ = (h.f & os) === 0;
    if (i && (h.f |= 512), (t & 512) === 0 && !_ && Et === 0) {
      Et = 1;
      try {
        G === null ? ui(h) : p = Ri(h);
      } finally {
        xc();
      }
    } else G === null ? ui(h) : p = Ri(h);
    if (p !== void 0 && (h.f & 512) === 0 && Y !== null && !vt && (Y.f & 2097152) !== 0) {
      var g, w = ((g = Kt) !== null && g !== void 0 ? g : Kt = /* @__PURE__ */ new Map()).get(h);
      Kt.set(h, w === void 0 || w === p.wv ? p.wv : -1);
    }
    i && !_ && (Wa(h), $l(h));
  } else G !== null && (p = G.get(e));
  if (r !== null && Nc(r, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Nc(e, t, n) {
  var i = _l(e), r = i.deps;
  i.dv !== null && (r === null || !zn.call(r, t)) && (i.deps = r === null ? [t] : [...r, t], i.dv.push(n));
}
function $l(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Tl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Wa(t), $l(t));
}
function El(e) {
  var t, n, i, r = e.wv > ar || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & 2) === 0) return r;
  var s = e, a = (Z != null ? Z : ir()).derived_cache, l = a.get(s);
  if (l !== void 0) return l;
  var o = r != null ? r : G == null ? void 0 : G.get(s), c = o === void 0 ? (s.f & kn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, p = (t = s.deps) !== null && t !== void 0 ? t : [], h = c || d !== null, _ = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : p.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var g = 0; h && g < _; g++) {
    var w = Ml(p[g]);
    h = d === null ? w <= o.wv : w === d[g];
  }
  return h ? l = o : (nr(s), l = hl, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), a.set(s, l), l;
}
function Ml(e) {
  var t, n;
  return ((t = (n = El(e)) !== null && n !== void 0 ? n : G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function cr(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
  }
}
var Bc = [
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
], Xd = [
  ...Bc,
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
], Oc = ["touchstart", "touchmove"];
function Rc(e) {
  return Oc.includes(e);
}
var qc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Qd = [
  ...qc,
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
], Dn = /* @__PURE__ */ Symbol("events"), Ni = /* @__PURE__ */ Symbol("propagation stopped at"), Cl = /* @__PURE__ */ new Set(), Vr = /* @__PURE__ */ new Set();
function jc(e, t, n, i = {}) {
  var r = T != null;
  function s(...a) {
    if (r) return Wi(() => n == null ? void 0 : n.apply(this, a));
    var l = a[0];
    if (i.capture || Ur.call(t, l), i.capture || l[Ni] !== t) return Wi(() => n == null ? void 0 : n.call(this, l));
  }
  return ll(t, e, s, i), s;
}
function Al(e, t, n, i, r) {
  var s = {
    capture: i,
    passive: r
  }, a = jc(e, t, n, s);
  T == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && xs(() => {
    uc(t, e, a, s);
  });
}
function j(e, t, n) {
  var i;
  ((i = t[Dn]) !== null && i !== void 0 ? i : t[Dn] = {})[e] = n;
}
function sn(e) {
  for (var t = 0; t < e.length; t++) Cl.add(e[t]);
  for (var n of Vr) n(e);
}
var Si = /* @__PURE__ */ new Map();
function Dc(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var r = 0; r < i.length; r++) {
      var s = i[r];
      if (!t.has(s)) {
        t.add(s);
        var a = Rc(s);
        for (const c of [e, document]) {
          var l = Si.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Si.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, Ur, { passive: a }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(Qi(Cl)), Vr.add(n), () => {
    for (var i of t) for (const a of [e, document]) {
      var r = Si.get(a), s = r.get(i);
      --s == 0 ? (a.removeEventListener(i, Ur), r.delete(i), r.size === 0 && Si.delete(a)) : r.set(i, s);
    }
    Vr.delete(n);
  };
}
var mr = null, br = !1;
function Ur(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Ni] === n)) {
    i || delete e[Ni];
    var r = n.ownerDocument, s = e.type, a = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = a[0] || e.target;
    mr = e, br || (br = !0, setTimeout(() => {
      br = !1, mr = null;
    }));
    var o = 0, c = mr === e && e[Dn];
    if (c) {
      var d = a.indexOf(c);
      if (d !== -1 && (n === document || n === window)) {
        e[Dn] = n;
        return;
      }
      var p = a.indexOf(n);
      if (p === -1) return;
      d <= p && (o = d);
    }
    if (l = a[o] || e.target, l !== n) {
      Yi(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || r;
        }
      });
      var h = Y, _ = ee;
      ct(null), At(null);
      try {
        for (var g, w = []; l !== null && l !== n; ) {
          try {
            var u, b = (u = l[Dn]) === null || u === void 0 ? void 0 : u[s];
            b != null && (!l.disabled || e.target === l) && b.call(l, e);
          } catch (y) {
            g ? w.push(y) : g = y;
          }
          if (e.cancelBubble) {
            i || (e[Ni] = n);
            break;
          }
          o++, l = o < a.length ? a[o] : null;
        }
        if (g) {
          for (let y of w) queueMicrotask(() => {
            throw y;
          });
          throw g;
        }
      } finally {
        l = null, e[Dn] = n, delete e.currentTarget, ct(h), At(_);
      }
    }
  }
}
var Nn, wr = ((Nn = globalThis) === null || Nn === void 0 || (Nn = Nn.window) === null || Nn === void 0 ? void 0 : Nn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Gc(e) {
  var t;
  return (t = wr == null ? void 0 : wr.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Kc(e) {
  var t = rl("template");
  return oc(t, Gc(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Kn(e, t) {
  var n = ee;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function V(e, t) {
  var n = (t & 1) !== 0, i, r = !e.startsWith("<!>");
  return () => {
    if (X)
      return Kn(ae, null), ae;
    i === void 0 && (i = Kc(r ? e : "<!>" + e), n || (i = /* @__PURE__ */ Jt(i)));
    var s = cc(i, !0);
    return n ? Kn(/* @__PURE__ */ Jt(s), sl(s)) : Kn(s, s), s;
  };
}
function Ls() {
  if (X)
    return Kn(ae, null), ae;
  var e = yn(), t = tc(""), n = wn();
  return gt(e, t), gt(e, n), Kn(t, n), e;
}
function H(e, t) {
  if (X) {
    var n = ee;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = ae), tr();
    return;
  }
  e !== null && Sn(e, t);
}
var Jc = Zi | Fn, Pl = !1, Tt = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), Ce = /* @__PURE__ */ new WeakSet(), Hc = class {
  constructor(e, t, n, i) {
    var r, s;
    fs(this, Ce), ie(this, "parent", void 0), ie(this, "is_pending", !1), ie(this, "transform_error", void 0), Q(this, Tt, void 0), Q(this, Xr, X ? ae : null), Q(this, Dt, void 0), Q(this, gi, void 0), Q(this, je, void 0), Q(this, ft, null), Q(this, dt, null), Q(this, ht, null), Q(this, Gn, null), ie(this, "local_pending_count", 0), Q(this, xi, !1), Q(this, Ti, []), ie(this, "effect_pending", null), ie(this, "effect_pending_subscriber", null), se(Tt, this, e), se(Dt, this, t), se(gi, this, (a) => {
      var l = ee;
      l.b = this, l.f |= 128, n(a);
    }), this.parent = ee.b, this.transform_error = (r = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && r !== void 0 ? r : ((a) => a), se(je, this, sr(() => {
      if (X) {
        const a = us(f(Xr, this));
        tr();
        const l = oe && a === "[!";
        if (a.startsWith("[?")) {
          const o = JSON.parse(a.slice(2));
          I(Ce, this, zc).call(this, o);
        } else l ? I(Ce, this, Fc).call(this) : I(Ce, this, Wc).call(this);
      } else I(Ce, this, Ll).call(this);
      if (oe && t.pending) return () => {
        bn.delete(this);
      };
    }, Jc)), X && se(Tt, this, ae);
  }
  defer_effect(e) {
    f(Ti, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(ft, this));
  }
  reveal() {
    if (this.is_pending = !1, oe && bn.delete(this), f(dt, this) && Vn(f(dt, this), () => {
      se(dt, this, null);
    }), f(Gn, this)) {
      var e = ke ? Wt(f(je, this).r) : null;
      try {
        Sn(f(Tt, this), f(Gn, this)), se(Gn, this, null);
      } finally {
        ke && zt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f(Ti, this))
      We(t, Ct), e.push(t);
    f(Ti, this).length = 0;
  }
  update_effect_pending(e) {
    oe && (this.local_pending_count += e, !(!this.effect_pending || f(xi, this)) && (se(xi, this, !0), en(() => {
      se(xi, this, !1), this.effect_pending && Ki(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Zt || !Pl || !f(Dt, this).onerror && !f(Dt, this).failed) throw e;
    oe && (R != null && R.is_fork) ? (f(ft, this) && R.skip_effect(f(ft, this)), f(dt, this) && R.skip_effect(f(dt, this)), f(ht, this) && R.skip_effect(f(ht, this)), R.oncommit(() => {
      I(Ce, this, _n).call(this) || I(Ce, this, aa).call(this, e);
    })) : I(Ce, this, aa).call(this, e);
  }
};
function Wc() {
  var e = X;
  try {
    se(ft, this, nt(() => f(gi, this).call(this, f(Tt, this))));
  } catch (t) {
    e && ot(!0), this.error(t);
  }
}
function zc(e) {
  const t = f(Dt, this).failed, { reset: n, invoke_onerror: i } = I(Ce, this, Il).call(this, e);
  en(i), t && se(ht, this, nt(() => {
    t(f(Tt, this), () => e, () => n);
  }));
}
function Il(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!I(Ce, this, _n).call(this)) {
      if (t) {
        vo();
        return;
      }
      t = !0, n && ko(), f(ht, this) !== null && Vn(f(ht, this), () => {
        se(ht, this, null);
      }), I(Ce, this, Ns).call(this, () => {
        I(Ce, this, Ll).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!I(Ce, this, _n).call(this))
        try {
          var s, a;
          n = !0, (s = (a = f(Dt, this)).onerror) === null || s === void 0 || s.call(a, e, i), n = !1;
        } catch (l) {
          $t(l, f(je, this) && f(je, this).parent);
        }
    }
  };
}
function _n() {
  return (f(je, this).f & (La | Rr)) !== 0;
}
function Fc() {
  const e = f(Dt, this).pending;
  !oe || !e || (this.is_pending = !0, se(dt, this, nt(() => e(f(Tt, this)))), en(() => {
    if (!I(Ce, this, _n).call(this)) {
      var t = ke ? Wt(f(je, this).r) : null, n = se(Gn, this, yn()), i = wn();
      gt(n, i);
      try {
        se(ft, this, I(Ce, this, Ns).call(this, () => nt(() => f(gi, this).call(this, i))));
        var r = Ft.ensure();
        !oe || this.is_ready(r) ? this.reveal() : bn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          $t(a, f(je, this).parent);
        }
      } finally {
        ke && zt(t);
      }
    }
  }));
}
function Ll() {
  try {
    this.local_pending_count = 0, se(ft, this, nt(() => {
      f(gi, this).call(this, f(Tt, this));
    }));
    const n = oe ? f(Dt, this).pending : void 0;
    var e = Ft.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = se(Gn, this, yn());
      Es(f(ft, this), t), se(dt, this, nt(() => n(f(Tt, this)))), bn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Ns(e) {
  var t = ee, n = Y, i = Ae;
  At(f(je, this)), ct(f(je, this)), Hn(f(je, this).ctx);
  var r = ke ? Wt(f(je, this).r) : null;
  try {
    return Ft.ensure(), e();
  } finally {
    At(t), ct(n), Hn(i), ke && zt(r);
  }
}
function aa(e) {
  if (!Pl) return;
  oe && this.is_pending && (this.is_pending = !1, bn.delete(this)), f(ft, this) && (Fe(f(ft, this)), se(ft, this, null)), f(dt, this) && (Fe(f(dt, this)), se(dt, this, null)), f(ht, this) && (Fe(f(ht, this)), se(ht, this, null)), X && (Ye(f(Xr, this)), Te(), Ye(Bi()));
  let t = f(Dt, this).failed;
  const n = (i) => {
    if (I(Ce, this, _n).call(this)) return;
    const { reset: r, invoke_onerror: s } = I(Ce, this, Il).call(this, i);
    s(), t && !I(Ce, this, _n).call(this) && se(ht, this, I(Ce, this, Ns).call(this, () => {
      try {
        return nt(() => {
          var a = ee;
          a.b = this, a.f |= 128, t(f(Tt, this), () => i, () => r);
        });
      } catch (a) {
        return $t(a, f(je, this).parent), null;
      }
    }));
  };
  en(() => {
    if (!I(Ce, this, _n).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (r) {
        $t(r, f(je, this) && f(je, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (r) => $t(r, f(je, this) && f(je, this).parent)) : n(i);
    }
  });
}
var la = !0;
function ce(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ei]) !== null && n !== void 0 ? n : e[Ei] = xn(e)) && (e[Ei] = i, sc(e, `${i}`));
}
function it(e, t) {
  return Nl(e, t);
}
function Vc(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, r = X, s = ae;
  try {
    for (var a = /* @__PURE__ */ Jt(i); a && (It(a) !== 8 || xn(a) !== "["); ) a = /* @__PURE__ */ Pt(a);
    if (!a) throw Zt;
    ot(!0), Ye(a);
    const l = Nl(e, {
      ...t,
      anchor: a
    });
    return oe && R !== null && R.commit_writes(), ot(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== Zt && console.warn("Failed to hydrate: ", l), t.recover === !1 && mo(), _s(i), ot(!1), it(e, t);
  } finally {
    ot(r), Ye(s);
  }
}
function Nl(e, t) {
  if (ke && t.renderer) {
    var n = Wt(t.renderer);
    try {
      return oa(e, t);
    } finally {
      zt(n);
    }
  }
  return oa(e, t);
}
function oa(e, { target: t, anchor: n, props: i = {}, events: r, context: s, intro: a = !0, transformError: l, renderer: o }) {
  var c = void 0, d = _c(() => {
    var p = n != null ? n : gt(t, wn());
    new Hc(p, { pending: () => {
    } }, (_) => {
      nn({});
      var g = Ae;
      if (s && (g.c = s), r && (i.$$events = r), X && Kn(_, null), la = a, c = e(_, i) || vs(), la = !0, X && (ee.nodes.end = ae, ae === null || It(ae) !== 8 || xn(ae) !== "]"))
        throw er(), Zt;
      rn();
    }, l);
    var h = o ? null : Dc(t);
    return () => {
      if (h == null || h(), p !== n) {
        var _ = al(p);
        _ && rc(_, p);
      }
    };
  });
  return Qr.set(c, d), c;
}
var Qr = /* @__PURE__ */ new WeakMap();
function Uc(e, t) {
  const n = Qr.get(e);
  return n ? (Qr.delete(e), n(t)) : Promise.resolve();
}
var Ut = /* @__PURE__ */ new WeakMap(), Xt = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), ni = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Xc = class {
  constructor(e, t = !0) {
    ie(this, "anchor", void 0), Q(this, Ut, /* @__PURE__ */ new Map()), Q(this, Xt, /* @__PURE__ */ new Map()), Q(this, Ot, /* @__PURE__ */ new Map()), Q(this, ni, /* @__PURE__ */ new Set()), Q(this, yr, !0), Q(this, kr, null), Q(this, Sr, (n) => {
      if (f(Ut, this).has(n)) {
        var i = ke ? Wt(f(kr, this)) : null;
        try {
          var r = f(Ut, this).get(n), s = f(Xt, this).get(r);
          if (s)
            Hi(s), f(ni, this).delete(r);
          else {
            var a = f(Ot, this).get(r);
            a && (Hi(a.effect), f(Xt, this).set(r, a.effect), f(Ot, this).delete(r), ys(sl(a.fragment)), Sn(this.anchor, a.fragment), s = a.effect, s.f &= ~pn);
          }
          f(xr, this).call(this, n);
          for (const [l, o] of f(Xt, this)) {
            if (l === r || f(ni, this).has(l)) continue;
            const c = () => {
              if (Array.from(f(Ut, this).values()).includes(l)) {
                var d = yn();
                Es(o, d), gt(d, wn()), f(Ot, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else Fe(o);
              f(ni, this).delete(l), f(Xt, this).delete(l);
            };
            f(yr, this) || !s ? (f(ni, this).add(l), Vn(o, c, !1)) : c();
          }
        } finally {
          ke && zt(i);
        }
      }
    }), Q(this, xr, (n) => {
      for (const r of f(Ut, this).keys()) (r === n || !r.linked) && f(Ut, this).delete(r);
      const i = Array.from(f(Ut, this).values());
      for (const [r, s] of f(Ot, this)) i.includes(r) || (Fe(s.effect), f(Ot, this).delete(r));
    }), this.anchor = e, se(yr, this, t), se(kr, this, T);
  }
  ensure(e, t) {
    var n = R, i = il();
    if (t && !f(Xt, this).has(e) && !f(Ot, this).has(e))
      if (i) {
        var r = yn(), s = wn();
        gt(r, s);
        var a = nt(() => t(s));
        a.f |= pn, n.unskip_new_effect(a), f(Ot, this).set(e, {
          effect: a,
          fragment: r
        });
      } else f(Xt, this).set(e, nt(() => t(this.anchor)));
    if (f(Ut, this).set(n, e), i) {
      for (const [l, o] of f(Xt, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of f(Ot, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(Sr, this)), n.ondiscard(f(xr, this));
    } else
      X && (this.anchor = ae), f(Sr, this).call(this, n);
  }
};
function Re(e, t, n = !1) {
  var i;
  X && (i = ae, tr());
  var r = new Xc(e), s = n ? Zi : 0;
  function a(l, o) {
    if (X) {
      var c = us(i);
      if (l !== parseInt(c.substring(1))) {
        var d = Bi();
        Ye(d), r.anchor = d, ot(!1), r.ensure(l, o), ot(!0);
        return;
      }
    }
    r.ensure(l, o);
  }
  sr(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, a(c, o);
    }), l || a(-1, null);
  }, s);
}
var ca = [...` 	
\r\f \v\uFEFF`];
function Qc(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var r of Object.keys(n)) if (n[r]) i = i ? i + " " + r : r;
    else if (i.length)
      for (var s = r.length, a = 0; (a = i.indexOf(r, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || ca.includes(i[a - 1])) && (l === i.length || ca.includes(i[l])) ? i = (a === 0 ? "" : i.substring(0, a)) + i.substring(l + 1) : a = l;
      }
  }
  return i === "" ? null : i;
}
function Yc(e, t) {
  return t;
}
function Zc(e, t, n) {
  for (var i = [], r = t.length, s, a = 0; a < r; a++) {
    let p = t[a];
    Vn(p, () => {
      if (s) {
        if (s.pending.delete(p), s.done.add(p), s.pending.size === 0) {
          var h = e.outrogroups;
          Yr(e, Qi(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else i.push(p);
    }, !1);
  }
  if (i.length === r) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = al(o);
      _s(c), gt(c, o), e.items.clear();
    }
    Yr(e, t, !l);
  } else {
    var d;
    s = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const p of i) s.pending.delete(p);
    ((d = e.outrogroups) !== null && d !== void 0 ? d : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
  }
}
function Bl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function Yr(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? Bl(e) : void 0, r = 0; r < t.length; r++) {
    var s = t[r];
    if (i != null && i.has(s)) {
      s.f |= pn;
      const a = yn();
      Es(s, a), s !== e.effect.last && (ut(e, s.prev, s.next), ut(e, e.effect.last, s), ut(e, s, null));
    } else Fe(t[r], n);
  }
}
function eu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ua = /* @__PURE__ */ new WeakMap(), da = {};
function va() {
  var e = ua.get(T != null ? T : da);
  if (e) return e;
  var t = wn();
  if (T) {
    var n = yn();
    gt(n, t);
  }
  return ua.set(T != null ? T : da, t), t;
}
function Yt(e, t, n, i, r, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = T;
  if (o) {
    var d = e;
    a = X ? Ye(/* @__PURE__ */ Jt(d)) : gt(d, wn());
  }
  X && tr();
  var p = null, h = /* @__PURE__ */ Ha(() => {
    var C = n();
    return ss(C) ? C : C == null ? [] : Qi(C);
  }), _ = /* @__PURE__ */ new Map(), g = !0;
  function w(C) {
    if ((y.effect.f & 16384) === 0) {
      var E = ke ? Wt(c) : null;
      try {
        y.pending.delete(C);
        var S = v(h);
        y.fallback = p, tu(y, S, a, t, i), p !== null && (S.length === 0 ? (p.f & 33554432) === 0 ? Hi(p) : (p.f ^= pn, ai(p, null, a)) : Vn(p, () => {
          p = null;
        }));
      } finally {
        ke && zt(E);
      }
      b();
    }
  }
  function u(C) {
    y.pending.delete(C), (y.effect.f & 16384) === 0 && b();
  }
  function b() {
    for (var C, E = y.effect.last; E !== null; ) {
      var S = E.prev;
      if ((E.f & 32) !== 0 && E !== p) {
        var D;
        if ((E.f & 33554432) === 0) break;
        (D = C) !== null && D !== void 0 || (C = Bl(y)), !C.has(E) && !eu(y, E) && Fe(E);
      }
      E = S;
    }
  }
  var y = {
    effect: sr(() => {
      var C = v(h), E = C.length;
      let S = !1;
      X && us(a) === "[!" != (E === 0) && (a = Bi(), Ye(a), ot(!1), S = !0);
      for (var D = /* @__PURE__ */ new Set(), W = R, q = il(), te = 0; te < E; te += 1) {
        X && It(ae) === 8 && xn(ae) === "]" && (a = ae, S = !0, ot(!1));
        var fe = C[te], he = i(fe, te);
        if (0)
          var ye;
        var ne = g ? null : l.get(he);
        ne ? (ne.v && Ki(ne.v, fe), ne.i && Ki(ne.i, te), q && W.unskip_effect(ne.e)) : (ne = nu(l, g ? a : va(), fe, he, te, r, t, n), g || (ne.e.f |= pn, q && W.unskip_new_effect(ne.e)), l.set(he, ne)), D.add(he);
      }
      if (E === 0 && s && !p && (g ? p = nt(() => s(a)) : (p = nt(() => s(va())), p.f |= pn, q && W.unskip_new_effect(p))), q && p !== null && (E === 0 ? W.unskip_effect(p) : W.skip_effect(p)), E > D.size && fo("", "", ""), X && E > 0 && Ye(Bi()), !g)
        if (_.set(W, D), q) {
          for (const [k, L] of l) D.has(k) || W.skip_effect(L.e);
          W.oncommit(w), W.ondiscard(u);
        } else w(W);
      S && ot(!0), v(h);
    }),
    flags: t,
    items: l,
    pending: _,
    outrogroups: null,
    fallback: p
  };
  g = !1, X && (a = ae);
}
function ii(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function tu(e, t, n, i, r) {
  var s = (i & 8) !== 0, a = t.length, l = e.items, o = ii(e.effect.first), c, d = null, p, h = [], _ = [], g, w, u, b;
  if (s) {
    for (b = 0; b < a; b += 1)
      if (g = t[b], w = r(g, b), u = l.get(w).e, (u.f & 33554432) === 0) {
        var y, C;
        (y = u.nodes) === null || y === void 0 || (y = y.a) === null || y === void 0 || y.measure(), ((C = p) !== null && C !== void 0 ? C : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (b = 0; b < a; b += 1) {
    if (g = t[b], w = r(g, b), u = l.get(w).e, e.outrogroups !== null) for (const me of e.outrogroups)
      me.pending.delete(u), me.done.delete(u);
    if ((u.f & 8192) !== 0 && (Hi(u), s)) {
      var E, S;
      (E = u.nodes) === null || E === void 0 || (E = E.a) === null || E === void 0 || E.unfix(), ((S = p) !== null && S !== void 0 ? S : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= pn, u === o) ai(u, null, n);
      else {
        var D = d ? d.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ut(e, d, u), ut(e, u, D), ai(u, D, n), d = u, h = [], _ = [], o = ii(d.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (h.length < _.length) {
          var W = _[0], q;
          d = W.prev;
          var te = h[0], fe = h[h.length - 1];
          for (q = 0; q < h.length; q += 1) ai(h[q], W, n);
          for (q = 0; q < _.length; q += 1) c.delete(_[q]);
          ut(e, te.prev, fe.next), ut(e, d, te), ut(e, fe, W), o = W, d = fe, b -= 1, h = [], _ = [];
        } else
          c.delete(u), ai(u, o, n), ut(e, u.prev, u.next), ut(e, u, d === null ? e.effect.first : d.next), ut(e, d, u), d = u;
        continue;
      }
      for (h = [], _ = []; o !== null && o !== u; ) {
        var he;
        ((he = c) !== null && he !== void 0 ? he : c = /* @__PURE__ */ new Set()).add(o), _.push(o), o = ii(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && h.push(u), d = u, o = ii(u.next);
  }
  if (e.outrogroups !== null) {
    for (const me of e.outrogroups) if (me.pending.size === 0) {
      var ye;
      Yr(e, Qi(me.done)), (ye = e.outrogroups) === null || ye === void 0 || ye.delete(me);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var ne = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && ne.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && ne.push(o), o = ii(o.next);
    var k = ne.length;
    if (k > 0) {
      var L = (i & 4) !== 0 && a === 0 ? n : null;
      if (s) {
        var $e, mt;
        for (b = 0; b < k; b += 1) {
          var an, Be = (an = ne[b].nodes) === null || an === void 0 ? void 0 : an.a;
          Be == null || Be.measure(), Be == null || Be.capture_size();
        }
        for (b = 0; b < k; b += 1) ($e = ne[b].nodes) === null || $e === void 0 || ($e = $e.a) === null || $e === void 0 || $e.set_position();
        for (b = 0; b < k; b += 1) (mt = ne[b].nodes) === null || mt === void 0 || (mt = mt.a) === null || mt === void 0 || mt.set_transform();
      }
      Zc(e, ne, L);
    }
  }
  s && en(() => {
    if (p !== void 0)
      for (u of p) {
        var me;
        (me = u.nodes) === null || me === void 0 || (me = me.a) === null || me === void 0 || me.apply();
      }
  });
}
function nu(e, t, n, i, r, s, a, l) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ gs(n, !1, !1) : fi(n) : null, c = (a & 2) !== 0 ? fi(r) : null;
  return {
    v: o,
    i: c,
    e: nt(() => (s(t, o != null ? o : n, c != null ? c : r, l), () => {
      e.delete(i);
    }))
  };
}
function ai(e, t, n) {
  if (e.nodes)
    for (var i = e.nodes.start, r = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; i !== null; ) {
      var a = /* @__PURE__ */ Pt(i);
      if (Sn(s, i), i === r) return;
      i = a;
    }
}
function ut(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function kt(e, t, n, i, r, s) {
  var a = e[jr];
  if (X || a !== n || a === void 0 || ke && T !== null) {
    var l = Qc(n, i, s);
    (!X || l !== rr(e, "class")) && (l == null ? Ss(e, "class") : t ? e.className = l : ms(e, "class", l)), e[jr] = n;
  } else if (s && r !== s) for (var o in s) {
    var c = !!s[o];
    (r == null || c !== !!r[o]) && dc(e, o, c);
  }
  return s;
}
function iu(e, t) {
  if (T) {
    ks(T, e, "selected", t);
    return;
  }
  t ? zr(e, "selected") || ms(e, "selected", "") : Ss(e, "selected");
}
var ru = /* @__PURE__ */ Symbol("is custom element"), su = /* @__PURE__ */ Symbol("is html"), au = lo ? "link" : "LINK";
function Ui(e) {
  if (X) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, zr(e, "value")) {
          var i = e.value;
          Je(e, "value", null), e.value = i;
        }
        if (zr(e, "checked")) {
          var r = e.checked;
          Je(e, "checked", null), e.checked = r;
        }
      }
    };
    e[li] = n, en(n), fl();
  }
}
function Tr(e, t) {
  var n = Bs(e);
  n.value === (n.value = t != null ? t : void 0) || T == null && typeof t == "string" && e.value === t || ac(e, t);
}
function lu(e, t) {
  var n = Bs(e);
  n.checked !== (n.checked = t != null ? t : void 0) && lc(e, t);
}
function Je(e, t, n, i) {
  var r = Bs(e);
  if (X && (r[t] = rr(e, t), t === "src" || t === "srcset" || t === "href" && ws(e) === au)) {
    i || uu(e, t, n != null ? n : "");
    return;
  }
  var s = r[t];
  s !== (r[t] = n) && (n == null ? Ss(e, t) : typeof n != "string" && cu(e).has(t) ? e[t] = n : X && (typeof n == "number" || typeof n == "boolean") && s === String(n) || ms(e, t, n));
}
function Bs(e) {
  var t;
  return (t = e[qr]) !== null && t !== void 0 ? t : e[qr] = {
    [ru]: ws(e).includes("-"),
    [su]: T == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var fa = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new Set();
function cu(e) {
  if (T) return ou;
  var t = rr(e, "is"), n = t || ws(e), i = fa.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && fa.set(n, i);
  for (var r, s = e, a = Element.prototype; a !== s; ) {
    r = Ql(s);
    for (var l in r) r[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    s = as(s);
  }
  return i;
}
function uu(e, t, n) {
  var i;
}
function Zr(e, t) {
  return e === t || T != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function ha(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function du(e, t) {
  if (T != null) return !0;
  var n = ha(e.srcset), i = ha(t);
  return i.length === n.length && i.every(([r, s], a) => s === n[a][1] && (Zr(n[a][0], r) || Zr(r, n[a][0])));
}
function Ol(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  kc(e, "input", async (r) => {
    var s = r ? e.defaultValue : e.value;
    if (s = $r(e) ? Er(s) : s, n(s), R !== null && i.add(R), await Lc(), s !== (s = t())) {
      var a, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (a = s) !== null && a !== void 0 ? a : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (X && e.defaultValue !== e.value || cr(t) == null && e.value) && (n($r(e) ? Er(e.value) : e.value), R !== null && i.add(R)), Ts(() => {
    var r = t();
    e === document.activeElement && i.has(ue) || $r(e) && r === Er(e.value) || e.type === "date" && !r && !e.value || r !== e.value && (e.value = r != null ? r : "");
  });
}
function $r(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Er(e) {
  return e === "" ? null : +e;
}
var Rl, Rn = /* @__PURE__ */ new WeakMap(), Xi = /* @__PURE__ */ new WeakMap(), Mr = /* @__PURE__ */ new WeakMap(), pa = /* @__PURE__ */ new WeakSet(), ql = class {
  constructor(e) {
    fs(this, pa), Q(this, Rn, /* @__PURE__ */ new WeakMap()), Q(this, Xi, void 0), Q(this, Mr, void 0), se(Mr, this, e);
  }
  observe(e, t) {
    var n = f(Rn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Rn, this).set(e, n), I(pa, this, vu).call(this).observe(e, f(Mr, this)), () => {
      var i = f(Rn, this).get(e);
      i.delete(t), i.size === 0 && (f(Rn, this).delete(e), f(Xi, this).unobserve(e));
    };
  }
};
Rl = ql;
function vu() {
  var e;
  return (e = f(Xi, this)) !== null && e !== void 0 ? e : se(Xi, this, new ResizeObserver((t) => {
    for (var n of t) {
      Rl.entries.set(n.target, n);
      for (var i of f(Rn, this).get(n.target) || []) i(n);
    }
  }));
}
ie(ql, "entries", /* @__PURE__ */ new WeakMap());
function Cr(e, t) {
  return e === t || (e == null ? void 0 : e[$i]) === t;
}
function Jn(e = vs(), t, n, i) {
  var r = Ae.r, s = ee;
  return mc(() => {
    var a, l;
    return Ts(() => {
      a = l, l = (i == null ? void 0 : i()) || [], cr(() => {
        Cr(n(...l), e) || (t(e, ...l), a && Cr(n(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = s;
      for (; o !== r && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && Cr(n(...l), e) && t(null, ...l);
      }, d = o.teardown;
      o.teardown = () => {
        c(), d == null || d();
      };
    };
  }), e;
}
function jl(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), hn;
  const i = cr(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Bn = [];
function fu(e, t = hn) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function r(l) {
    if (Oa(e, l) && (e = l, n)) {
      const o = !Bn.length;
      for (const c of i)
        c[1](), Bn.push(c, e);
      if (o) {
        for (let c = 0; c < Bn.length; c += 2) Bn[c][0](Bn[c + 1]);
        Bn.length = 0;
      }
    }
  }
  function s(l) {
    r(l(e));
  }
  function a(l, o = hn) {
    const c = [l, o];
    return i.add(c), i.size === 1 && (n = t(r, s) || hn), l(e), () => {
      i.delete(c), i.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: r,
    update: s,
    subscribe: a
  };
}
function hu(e) {
  let t;
  return jl(e, (n) => t = n)(), t;
}
var es = /* @__PURE__ */ Symbol("unmounted");
function pu(e, t, n) {
  var i;
  const r = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ gs(void 0),
    unsubscribe: hn
  };
  if (r.store !== e && !(es in n))
    if (r.unsubscribe(), r.store = e != null ? e : null, e == null)
      r.source.v = void 0, r.unsubscribe = hn;
    else {
      var s = !0;
      r.unsubscribe = jl(e, (a) => {
        s ? r.source.v = a : O(r.source, a);
      }), s = !1;
    }
  return e && es in n ? hu(e) : v(r.source);
}
function gu() {
  const e = {};
  function t() {
    xs(() => {
      for (var n in e) e[n].unsubscribe();
      Yi(e, es, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function _u(e) {
  return new mu(e);
}
var cn = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), mu = class {
  constructor(e) {
    var t, n;
    Q(this, cn, void 0), Q(this, wt, void 0);
    var i = /* @__PURE__ */ new Map(), r = (l, o) => {
      var c = /* @__PURE__ */ gs(o, !1, !1);
      return i.set(l, c), c;
    };
    const s = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(l, o) {
        var c;
        return v((c = i.get(o)) !== null && c !== void 0 ? c : r(o, Reflect.get(l, o)));
      },
      has(l, o) {
        var c;
        return o === ro ? !0 : (v((c = i.get(o)) !== null && c !== void 0 ? c : r(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var d;
        return O((d = i.get(o)) !== null && d !== void 0 ? d : r(o, c), c), Reflect.set(l, o, c);
      }
    }), a = {
      target: e.target,
      anchor: e.anchor,
      props: s,
      context: e.context,
      intro: (t = e.intro) !== null && t !== void 0 ? t : !1,
      recover: e.recover,
      transformError: e.transformError
    };
    se(wt, this, e.hydrate ? Vc(e.component, a) : it(e.component, a)), !oe && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && ps(), se(cn, this, s.$$events);
    for (const l of Object.keys(f(wt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || Yi(this, l, {
        get() {
          return f(wt, this)[l];
        },
        set(o) {
          f(wt, this)[l] = o;
        },
        enumerable: !0
      });
    f(wt, this).$set = (l) => {
      Object.assign(s, l);
    }, f(wt, this).$destroy = () => {
      Uc(f(wt, this));
    };
  }
  $set(e) {
    f(wt, this).$set(e);
  }
  $on(e, t) {
    f(cn, this)[e] = f(cn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return f(cn, this)[e].push(n), () => {
      f(cn, this)[e] = f(cn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    f(wt, this).$destroy();
  }
}, bu;
typeof HTMLElement == "function" && (bu = class extends HTMLElement {
  constructor(e, t, n) {
    super(), ie(this, "$$ctor", void 0), ie(this, "$$s", void 0), ie(this, "$$c", void 0), ie(this, "$$cn", !1), ie(this, "$$d", {}), ie(this, "$$r", !1), ie(this, "$$p_d", {}), ie(this, "$$l", {}), ie(this, "$$l_u", /* @__PURE__ */ new Map()), ie(this, "$$me", void 0), ie(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
        return (r) => {
          const s = rl("slot");
          i !== "default" && (s.name = i), H(r, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = wu(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const r = this.$$g_p(i.name);
        r in this.$$d || (this.$$d[r] = Ar(r, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = _u({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = gc(() => {
        Ts(() => {
          this.$$r = !0;
          for (const r of Ks(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[r]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[r] = this.$$c[r];
            const s = Ar(r, this.$$d[r], this.$$p_d, "toAttribute");
            s == null ? this.removeAttribute(this.$$p_d[r].attribute || r) : this.setAttribute(this.$$p_d[r].attribute || r, s);
          }
          this.$$r = !1;
        });
      });
      for (const i in this.$$l) for (const r of this.$$l[i]) {
        const s = this.$$c.$on(i, r);
        this.$$l_u.set(r, s);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, n) {
    var i;
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ar(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Ks(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ar(e, t, n, i) {
  var r;
  const s = (r = n[e]) === null || r === void 0 ? void 0 : r.type;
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
function wu(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
ec();
if (typeof window != "undefined") {
  var ga, Pr, _a, Ir;
  ((Pr = (ga = (Ir = (_a = globalThis).__svelte) !== null && Ir !== void 0 ? Ir : _a.__svelte = {}).v) !== null && Pr !== void 0 ? Pr : ga.v = /* @__PURE__ */ new Set()).add("5");
}
var ma = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, yu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, ba = [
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
    run: () => yu("#toggle-search")
  },
  {
    id: "toggle-sqlite",
    title: "Bật/Tắt SQLite cho phiên",
    keywords: "sqlite sql db phiên",
    run: () => {
      var e, t, n, i;
      const r = !!(!((e = (t = window).useSqliteSessions) === null || e === void 0) && e.call(t));
      (n = (i = window).setUseSqliteSessions) === null || n === void 0 || n.call(i, !r);
    }
  },
  {
    id: "migrate-sqlite",
    title: "Migrate IndexedDB → SQLite",
    keywords: "migrate migration chuyển sqlite",
    run: () => ma("#btn-migrate-sqlite")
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
    run: () => ma("#tts-open-btn")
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
      const r = window.JarvisAgentChat, s = !!(!(r == null || (e = r.isEnabled) === null || e === void 0) && e.call(r));
      r == null || (t = r.setEnabled) === null || t === void 0 || t.call(r, !s), (n = (i = window).showToast) === null || n === void 0 || n.call(i, s ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function ku(e) {
  const t = e.trim().toLowerCase();
  return t ? ba.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : ba;
}
var Su = /* @__PURE__ */ V('<span class="cp-hint svelte-43etrz"> </span>'), xu = /* @__PURE__ */ V('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Tu = /* @__PURE__ */ V('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), $u = /* @__PURE__ */ V('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Eu(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(!1), i = /* @__PURE__ */ le(""), r = /* @__PURE__ */ le(0), s = /* @__PURE__ */ le(void 0);
  const a = /* @__PURE__ */ xt(() => ku(v(i)));
  function l() {
    O(n, !0), O(i, ""), O(r, 0), queueMicrotask(() => {
      var g;
      return (g = v(s)) === null || g === void 0 ? void 0 : g.focus();
    });
  }
  function o() {
    O(n, !1);
  }
  function c(g) {
    const w = v(a)[g];
    if (w) {
      o();
      try {
        w.run();
      } catch (u) {
        console.warn("[CommandPalette] command failed:", u);
      }
    }
  }
  function d(g) {
    if ((g.ctrlKey || g.metaKey) && (g.key === "k" || g.key === "K")) {
      g.preventDefault(), v(n) ? o() : l();
      return;
    }
    v(n) && (g.key === "Escape" ? (g.preventDefault(), o()) : g.key === "ArrowDown" ? (g.preventDefault(), O(r, (v(r) + 1) % Math.max(v(a).length, 1))) : g.key === "ArrowUp" ? (g.preventDefault(), O(r, (v(r) - 1 + Math.max(v(a).length, 1)) % Math.max(v(a).length, 1))) : g.key === "Enter" && (g.preventDefault(), c(v(r))));
  }
  qe(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var p = Ls(), h = Ht(p), _ = (g) => {
    var w = $u(), u = $(w), b = m(u, 2), y = $(b);
    Ui(y), Jn(y, (E) => O(s, E), () => v(s));
    var C = m(y, 2);
    Yt(C, 23, () => v(a), (E) => E.id, (E, S, D) => {
      var W = xu(), q = $(W);
      let te;
      var fe = $(q), he = pe(fe, !0), ye = m(fe, 2), ne = (k) => {
        var L = Su(), $e = pe(L, !0);
        ge(() => ce($e, v(S).keywords)), H(k, L);
      };
      Re(ye, (k) => {
        v(S).keywords && k(ne);
      }), x(q), x(W), ge(() => {
        te = kt(q, 1, "cp-item svelte-43etrz", null, te, { active: v(D) === v(r) }), Je(q, "aria-selected", v(D) === v(r)), ce(he, v(S).title);
      }), Al("mouseenter", q, () => O(r, v(D), !0)), j("click", q, () => c(v(D))), H(E, W);
    }, (E) => {
      var S = Tu();
      H(E, S);
    }), x(C), Te(2), x(b), x(w), j("click", u, o), j("input", y, () => O(r, 0)), Ol(y, () => v(i), (E) => O(i, E)), H(g, w);
  };
  Re(h, (g) => {
    v(n) && g(_);
  }), H(e, p), rn();
}
sn(["click", "input"]);
var Os = fu([]), Mu = 0;
function wa(e, t, n) {
  return new Promise((i) => {
    Os.update((r) => [...r, {
      id: ++Mu,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function Cu(e) {
  Os.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var Au = /* @__PURE__ */ V('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Pu = /* @__PURE__ */ V('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Iu = /* @__PURE__ */ V('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Lu(e, t) {
  nn(t, !0);
  const n = () => pu(Os, "$confirmQueue", i), [i, r] = gu();
  let s = /* @__PURE__ */ le(""), a = /* @__PURE__ */ le(void 0), l = /* @__PURE__ */ le(void 0), o = /* @__PURE__ */ le(void 0), c = null;
  const d = /* @__PURE__ */ xt(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), p = /* @__PURE__ */ xt(() => {
    var S;
    return ((S = v(d)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function h(S) {
    Cu(S), O(s, "");
  }
  function _() {
    v(d) && h(v(p) ? v(s) : !0);
  }
  function g() {
    v(d) && h(v(p) ? null : !1);
  }
  qe(() => {
    const S = v(d), D = v(l);
    if (D) {
      if (!S) {
        if (c = null, D.open) {
          const q = window.__jarvisCloseModalDialog;
          typeof q == "function" ? q(D) : D.close();
        }
        return;
      }
      if (!D.open) {
        const q = window.__jarvisOpenModalDialog;
        typeof q == "function" ? q(D) : typeof D.showModal == "function" ? D.showModal() : D.setAttribute("open", "");
      }
      if (c !== S.id)
        if (c = S.id, S.type === "prompt") {
          var W;
          O(s, (W = S.defaultValue) !== null && W !== void 0 ? W : "", !0), queueMicrotask(() => {
            var q, te;
            (q = v(a)) === null || q === void 0 || q.focus(), (te = v(a)) === null || te === void 0 || te.select();
          });
        } else queueMicrotask(() => {
          var q;
          return (q = v(o)) === null || q === void 0 ? void 0 : q.focus();
        });
    }
  }), qe(() => {
    const S = v(l);
    if (!(!S || !v(d)))
      return S.__jarvisCloseHandler = g, () => {
        S.__jarvisCloseHandler === g && (S.__jarvisCloseHandler = null);
      };
  });
  function w(S) {
    S.preventDefault(), g();
  }
  function u(S) {
    S.target === v(l) && g();
  }
  function b(S) {
    S.key === "Enter" ? (S.preventDefault(), _()) : S.key === "Escape" && (S.preventDefault(), g());
  }
  var y = Iu(), C = $(y), E = (S) => {
    var D = Pu(), W = $(D), q = pe(W, !0), te = m(W, 2), fe = (k) => {
      var L = Au();
      Ui(L), Jn(L, ($e) => O(a, $e), () => v(a)), Ol(L, () => v(s), ($e) => O(s, $e)), H(k, L);
    };
    Re(te, (k) => {
      v(p) && k(fe);
    });
    var he = m(te, 2), ye = $(he), ne = m(ye, 2);
    Jn(ne, (k) => O(o, k), () => v(o)), x(he), x(D), ge(() => ce(q, v(d).message)), j("click", ye, g), j("click", ne, _), H(S, D);
  };
  Re(C, (S) => {
    v(d) && S(E);
  }), x(y), Jn(y, (S) => O(l, S), () => v(l)), ge(() => {
    var S;
    return Je(y, "aria-label", ((S = v(d)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), Al("cancel", y, w), j("click", y, u), j("keydown", y, b), H(e, y), rn(), r();
}
sn(["click", "keydown"]);
var Nu = /* @__PURE__ */ V("<!> <!> <!>", 1);
function Bu(e) {
  var t = Nu(), n = Ht(t);
  var i = m(n, 2);
  Eu(i, {});
  var r = m(i, 2);
  Lu(r, {}), H(e, t);
}
var Rs = "jarvis_agent_traces", qs = [
  Rs,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Ou = 2592e6, Ru = /* @__PURE__ */ new Set([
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
]), qu = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function qn(e) {
  let t = String(e == null ? "" : e);
  for (const n of qu)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function js() {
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
function ju(e) {
  return Ru.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function ts(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return qn(e);
  if (Array.isArray(e)) return e.map((n) => ts(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, r] of Object.entries(e))
      ju(i) || (n[i] = ts(r, t + 1));
    return n;
  }
  return e;
}
function Du(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: qn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = qn(String(e.tool))), e.result != null && (t.result = qn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = ts(e.args)), e.model != null && (t.model = qn(String(e.model))), e.sessionId != null && (t.sessionId = qn(String(e.sessionId))), t;
}
function Gu(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Dl(e, t = Date.now()) {
  const n = t - Ou, i = e.filter(Gu).map(Du).filter(Boolean).filter((r) => !Number.isFinite(r.ts) || r.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function Ku() {
  const e = js();
  if (!e) return [];
  for (const t of qs) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const r = Dl(i);
    try {
      e.setItem(Rs, JSON.stringify(r));
    } catch (s) {
    }
    return r;
  } catch (n) {
    return [];
  }
  return [];
}
function Ju(e) {
  const t = js(), n = Dl(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(Rs, i);
    for (const r of qs) try {
      t.setItem(r, i);
    } catch (s) {
    }
  } catch (i) {
  }
  return n;
}
function Hu() {
  const e = js();
  if (e) for (const t of qs) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var ns = 280, is = 560, Gl = 360, ya = "jarvis_side_panel_width", ka = "jarvis_side_panel_open", rs = /* @__PURE__ */ new Set();
function Wu(e, t, n, i) {
  try {
    const r = Number(localStorage.getItem(e));
    if (Number.isFinite(r) && r >= n && r <= i) return r;
  } catch (r) {
  }
  return t;
}
function zu(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Fu() {
  const e = St({
    rightPanelOpen: zu(ka, !1),
    rightPanelWidth: Wu(ya, Gl, ns, is),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Ku()
  }), t = () => {
    const i = { ...e };
    rs.forEach((r) => {
      try {
        r(i);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(ya, String(e.rightPanelWidth)), localStorage.setItem(ka, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(is, Math.max(ns, Math.round(i))), n(), t();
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
        Ju(e.agentTrace);
      } catch (r) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Hu();
      } catch (i) {
      }
      t();
    }
  };
}
var ve = Fu();
function Kl(e) {
  return rs.add(e), () => rs.delete(e);
}
function Vu() {
  return { ...ve.state };
}
var Uu = {
  min: ns,
  max: is,
  default: Gl
}, Xu = /* @__PURE__ */ V("<span>Dừng</span> 🛑", 1), Qu = /* @__PURE__ */ V('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Yu = /* @__PURE__ */ V('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Zu(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(null), i = /* @__PURE__ */ xt(() => ve.state.composerSending);
  function r() {
    const u = v(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function s() {
    var u, b;
    const y = v(n);
    if (y) {
      try {
        localStorage.setItem("jarvis_draft", y.value);
      } catch (C) {
      }
      r(), (u = (b = window).updateTokenCount) === null || u === void 0 || u.call(b);
    }
  }
  function a(u) {
    const b = v(n);
    if (b && u.key === "Enter") {
      var y, C;
      const D = b.value.trim();
      if (D.startsWith("/") && (!((y = (C = window).executeChatSlashCommand) === null || y === void 0) && y.call(C, D))) {
        var E, S;
        u.preventDefault(), b.value = "", b.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (W) {
        }
        (E = (S = window).updateTokenCount) === null || E === void 0 || E.call(S);
        return;
      }
      (u.ctrlKey || u.metaKey) && (u.preventDefault(), o());
    }
  }
  function l() {
    o();
  }
  function o() {
    window.dispatchEvent(new CustomEvent("jarvis:composer-send"));
  }
  qe(() => {
    var u, b;
    if (v(n)) {
      try {
        v(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (y) {
      }
      r(), (u = (b = window).updateTokenCount) === null || u === void 0 || u.call(b);
    }
  }), qe(() => {
    const u = (b) => {
      const y = b.detail;
      typeof y != "string" || !v(n) || (v(n).value = y, v(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), qe(() => {
    const u = () => {
      var b, y;
      if (v(n)) {
        v(n).value = "", v(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (C) {
        }
        (b = (y = window).updateTokenCount) === null || b === void 0 || b.call(y);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = Yu(), d = $(c);
  Jn(d, (u) => O(n, u), () => v(n));
  var p = m(d, 2);
  let h;
  var _ = $(p), g = (u) => {
    var b = Xu();
    Te(), H(u, b);
  }, w = (u) => {
    var b = Qu();
    Te(2), H(u, b);
  };
  Re(_, (u) => {
    v(i) ? u(g) : u(w, -1);
  }), x(p), x(c), ge(() => h = kt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": v(i) })), j("input", d, s), j("keydown", d, a), j("click", p, l), H(e, c), rn();
}
sn([
  "input",
  "keydown",
  "click"
]);
var ed = /* @__PURE__ */ V('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), td = /* @__PURE__ */ V('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), nd = /* @__PURE__ */ V('<div class="citation-source-meta"> </div>'), id = /* @__PURE__ */ V('<pre class="citation-source-passage"> </pre>'), rd = /* @__PURE__ */ V('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), sd = /* @__PURE__ */ V('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), ad = /* @__PURE__ */ V('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), ld = /* @__PURE__ */ V('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), od = /* @__PURE__ */ V(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), cd = /* @__PURE__ */ V('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Sa = /* @__PURE__ */ V("<li><code> </code> </li>"), ud = /* @__PURE__ */ V('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), dd = /* @__PURE__ */ V('<div class="agent-result"> </div>'), vd = /* @__PURE__ */ V('<button class="link-btn">xoá</button>'), fd = /* @__PURE__ */ V('<li class="muted">Chưa có bước nào.</li>'), hd = /* @__PURE__ */ V(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), pd = /* @__PURE__ */ V('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function gd(e, t) {
  nn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let r = /* @__PURE__ */ le(""), s = /* @__PURE__ */ le(!1), a = /* @__PURE__ */ le(null), l = /* @__PURE__ */ le(St([])), o = /* @__PURE__ */ le("(12*8+5)/2"), c = /* @__PURE__ */ le(0), d = /* @__PURE__ */ le(""), p = /* @__PURE__ */ le(!1), h = /* @__PURE__ */ le(""), _ = /* @__PURE__ */ le(""), g = /* @__PURE__ */ le(""), w = /* @__PURE__ */ le(null);
  const u = /* @__PURE__ */ xt(() => ve.state.panelTab), b = /* @__PURE__ */ xt(() => ve.state.agentTrace), y = /* @__PURE__ */ xt(() => C(v(_)));
  function C(P) {
    const K = String(P || "").trim();
    return K ? /^<!doctype\s+html/i.test(K) || /^<html[\s>]/i.test(K) ? K : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + K.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  qe(() => {
    const P = () => {
      try {
        var K, J;
        O(p, !!(!((K = window.JarvisAgentChat) === null || K === void 0 || (J = K.isEnabled) === null || J === void 0) && J.call(K)));
      } catch (be) {
        O(p, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function E(P) {
    var K, J, be, Ge;
    const Oe = P.currentTarget.checked;
    (K = window.JarvisAgentChat) === null || K === void 0 || (J = K.setEnabled) === null || J === void 0 || J.call(K, Oe), O(p, !!(!((be = window.JarvisAgentChat) === null || be === void 0 || (Ge = be.isEnabled) === null || Ge === void 0) && Ge.call(be)));
  }
  qe(() => {
    try {
      O(r, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const S = /* @__PURE__ */ xt(() => v(r).trim() ? v(r).trim().split(/\s+/).length : 0);
  function D(P) {
    O(r, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, v(r));
    } catch (K) {
    }
  }
  function W() {
    const P = v(r).trim();
    P && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: P }));
  }
  function q() {
    O(r, "");
    try {
      localStorage.removeItem(n);
    } catch (P) {
    }
  }
  qe(() => {
    try {
      const P = localStorage.getItem(i) || "";
      P && (O(h, P, !0), O(_, P, !0));
    } catch (P) {
    }
  }), qe(() => {
    const P = (K) => {
      const J = K.detail, be = typeof J == "string" ? J : J && typeof J == "object" && (J.html || J.code) || "";
      if (!(typeof be != "string" || !be.trim())) {
        O(w, null), O(h, be, !0), O(_, be, !0), O(g, typeof J == "object" && J && J.title ? String(J.title) : "", !0);
        try {
          localStorage.setItem(i, be);
        } catch (Ge) {
        }
        ve.setPanelTab("preview"), ve.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", P), () => window.removeEventListener("jarvis:artifact-open", P);
  }), qe(() => {
    const P = (K) => {
      const J = K.detail;
      !J || typeof J != "object" || (O(w, {
        index: Number(J.index) || 1,
        kind: J.kind === "web" ? "web" : "rag",
        title: String(J.title || "Nguồn"),
        url: String(J.url || ""),
        passage: String(J.passage || ""),
        source: String(J.source || "")
      }, !0), ve.setPanelTab("preview"), ve.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", P), () => window.removeEventListener("jarvis:citation-open", P);
  });
  function te() {
    O(w, null);
  }
  function fe(P) {
    O(h, P.currentTarget.value, !0);
    try {
      v(h) ? localStorage.setItem(i, v(h)) : localStorage.removeItem(i);
    } catch (K) {
    }
  }
  function he() {
    O(_, v(h).trim(), !0);
    try {
      v(_) ? localStorage.setItem(i, v(_)) : localStorage.removeItem(i);
    } catch (P) {
    }
  }
  function ye() {
    O(h, ""), O(_, ""), O(g, "");
    try {
      localStorage.removeItem(i);
    } catch (P) {
    }
  }
  function ne() {
    const P = window.JarvisAgent;
    if (!P) {
      O(l, [], !0), O(c, 0);
      return;
    }
    try {
      var K, J;
      O(l, ((K = P.listTools) === null || K === void 0 ? void 0 : K.call(P)) || [], !0), O(c, (((J = P.mcpServers) === null || J === void 0 ? void 0 : J.call(P)) || []).length, !0);
    } catch (be) {
      O(l, [], !0), O(c, 0);
    }
  }
  qe(() => {
    v(u) === "agent" && ne();
  });
  async function k() {
    const P = window.JarvisAgent;
    if (!P) {
      O(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    O(d, "…");
    const K = await P.runTool("calculate", { expression: v(o) });
    O(d, K.ok ? `= ${K.result.value}` : `Lỗi: ${K.error}`, !0), ve.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: v(o) },
      result: v(d),
      ok: !!K.ok
    });
  }
  function L() {
    ve.clearAgentTrace();
  }
  function $e(P) {
    P.preventDefault(), O(s, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function mt(P) {
    if (!v(s) || !v(a)) return;
    const K = v(a).parentElement;
    K && ve.setRightPanelWidth(K.getBoundingClientRect().right - P.clientX);
  }
  function an(P) {
    var K, J;
    O(s, !1), (K = (J = P.currentTarget).releasePointerCapture) === null || K === void 0 || K.call(J, P.pointerId);
  }
  var Be = pd();
  kt(Be, 1, "side-panel", null, {}, { open });
  var me = $(Be);
  let Tn;
  var $n = m(me, 2), Un = $($n), En = $(Un);
  let bi;
  var ln = m(En, 2);
  let Mn;
  var Cn = m(ln, 2);
  let An;
  x(Un);
  var wi = m(Un, 2);
  x($n);
  var Xn = m($n, 2), yi = (P) => {
    var K = ed(), J = Ht(K);
    ta(J);
    var be = m(J, 2), Ge = $(be), Oe = pe(Ge), Ke = m(Ge, 2), Ve = $(Ke), Ze = m(Ve, 2);
    x(Ke), x(be), ge(() => {
      var Ue;
      Tr(J, v(r)), ce(Oe, `${(Ue = v(S)) !== null && Ue !== void 0 ? Ue : ""} từ`);
    }), j("input", J, D), j("click", Ve, W), j("click", Ze, q), H(P, K);
  }, Qn = (P) => {
    var K = Ls(), J = Ht(K), be = (Oe) => {
      var Ke = ad(), Ve = $(Ke), Ze = $(Ve), Ue = pe(Ze), Vt = m(Ze, 2), M = $(Vt), A = (de) => {
        var _e = td();
        ge(() => Je(_e, "href", v(w).url)), H(de, _e);
      };
      Re(M, (de) => {
        v(w).url && de(A);
      });
      var U = m(M, 2);
      x(Vt), x(Ve);
      var N = m(Ve, 2), B = $(N), z = pe(B, !0), Ee = m(B, 2), rt = (de) => {
        var _e = nd(), bt = pe(_e, !0);
        ge(() => ce(bt, v(w).source)), H(de, _e);
      };
      Re(Ee, (de) => {
        v(w).source && de(rt);
      });
      var Me = m(Ee, 2), Xe = (de) => {
        var _e = id(), bt = pe(_e, !0);
        ge(() => ce(bt, v(w).passage)), H(de, _e);
      }, Bt = (de) => {
        var _e = rd();
        H(de, _e);
      };
      Re(Me, (de) => {
        v(w).passage ? de(Xe) : v(w).url || de(Bt, 1);
      });
      var Pn = m(Me, 2), In = (de) => {
        var _e = sd(), bt = pe(_e, !0);
        ge(() => {
          Je(_e, "href", v(w).url), ce(bt, v(w).url);
        }), H(de, _e);
      };
      Re(Pn, (de) => {
        v(w).url && de(In);
      }), x(N), x(Ke), ge(() => {
        var de;
        ce(Ue, `🔗 Nguồn [${(de = v(w).index) !== null && de !== void 0 ? de : ""}]`), ce(z, v(w).title);
      }), j("click", U, te), H(Oe, Ke);
    }, Ge = (Oe) => {
      var Ke = cd(), Ve = $(Ke), Ze = m($(Ve), 2), Ue = $(Ze), Vt = m(Ue, 2);
      x(Ze), x(Ve);
      var M = m(Ve, 2);
      ta(M);
      var A = m(M, 2), U = (B) => {
        var z = ld(), Ee = pe(z);
        ge(() => {
          Je(Ee, "title", v(g) || "Xem trước artifact"), Je(Ee, "srcdoc", v(y));
        }), H(B, z);
      }, N = (B) => {
        var z = od();
        H(B, z);
      };
      Re(A, (B) => {
        v(_) ? B(U) : B(N, -1);
      }), x(Ke), ge(() => Tr(M, v(h))), j("click", Ue, he), j("click", Vt, ye), j("input", M, fe), j("keydown", M, (B) => {
        (B.ctrlKey || B.metaKey) && B.key === "Enter" && (B.preventDefault(), he());
      }), H(Oe, Ke);
    };
    Re(J, (Oe) => {
      v(w) ? Oe(be) : Oe(Ge, -1);
    }), H(P, K);
  }, Yn = (P) => {
    var K = hd(), J = $(K), be = $(J), Ge = $(be);
    Ui(Ge), Te(2), x(be), Te(2), x(J);
    var Oe = m(J, 2), Ke = $(Oe), Ve = pe(Ke), Ze = m(Ke, 2), Ue = $(Ze);
    Yt(Ue, 17, () => v(l), (re) => re.name, (re, we) => {
      var Pe = Sa(), Zn = $(Pe), ki = pe(Zn, !0), ur = m(Zn);
      x(Pe), ge(() => {
        var ei;
        ce(ki, v(we).name), ce(ur, ` — ${(ei = v(we).description) !== null && ei !== void 0 ? ei : ""}`);
      }), H(re, Pe);
    });
    var Vt = m(Ue, 2), M = (re) => {
      var we = ud();
      H(re, we);
    };
    Re(Vt, (re) => {
      v(l).length === 0 && re(M);
    }), x(Ze), x(Oe);
    var A = m(Oe, 2), U = m($(A), 2), N = $(U);
    Ui(N);
    var B = m(N, 2);
    x(U);
    var z = m(U, 2), Ee = (re) => {
      var we = dd(), Pe = pe(we, !0);
      ge(() => ce(Pe, v(d))), H(re, we);
    };
    Re(z, (re) => {
      v(d) && re(Ee);
    }), x(A);
    var rt = m(A, 2), Me = $(rt), Xe = $(Me), Bt = m(Xe), Pn = (re) => {
      var we = vd();
      j("click", we, L), H(re, we);
    };
    Re(Bt, (re) => {
      v(b).length && re(Pn);
    }), x(Me);
    var In = m(Me, 2), de = $(In);
    Yt(de, 17, () => v(b), Yc, (re, we) => {
      var Pe = Sa();
      let Zn;
      var ki = $(Pe), ur = pe(ki, !0), ei = m(ki);
      x(Pe), ge((dr) => {
        Zn = kt(Pe, 1, "", null, Zn, { err: v(we).ok === !1 }), ce(ur, v(we).tool || v(we).step), ce(ei, ` → ${dr != null ? dr : ""}`);
      }, [() => String(v(we).result).slice(0, 120)]), H(re, Pe);
    });
    var _e = m(de, 2), bt = (re) => {
      var we = fd();
      H(re, we);
    };
    Re(_e, (re) => {
      v(b).length === 0 && re(bt);
    }), x(In), x(rt), x(K), ge(() => {
      var re, we, Pe;
      lu(Ge, v(p)), ce(Ve, `Tool đã đăng ký (${(re = v(l).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(we = v(c)) !== null && we !== void 0 ? we : ""}`), Tr(N, v(o)), ce(Xe, `Trace (${(Pe = v(b).length) !== null && Pe !== void 0 ? Pe : ""}) `);
    }), j("change", Ge, E), j("input", N, (re) => O(o, re.currentTarget.value, !0)), j("keydown", N, (re) => re.key === "Enter" && k()), j("click", B, k), H(P, K);
  };
  Re(Xn, (P) => {
    v(u) === "notes" ? P(yi) : v(u) === "preview" ? P(Qn, 1) : P(Yn, -1);
  }), x(Be), Jn(Be, (P) => O(a, P), () => v(a)), ge(() => {
    var P;
    Tn = kt(me, 1, "panel-resize-handle", null, Tn, { dragging: v(s) }), Je(me, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = Uu.min) !== null && P !== void 0 ? P : ""}px)`), bi = kt(En, 1, "panel-tab", null, bi, { active: v(u) === "notes" }), Je(En, "aria-selected", v(u) === "notes"), Mn = kt(ln, 1, "panel-tab", null, Mn, { active: v(u) === "agent" }), Je(ln, "aria-selected", v(u) === "agent"), An = kt(Cn, 1, "panel-tab", null, An, { active: v(u) === "preview" }), Je(Cn, "aria-selected", v(u) === "preview");
  }), j("pointerdown", me, $e), j("pointermove", me, mt), j("pointerup", me, an), j("click", En, () => ve.setPanelTab("notes")), j("click", ln, () => ve.setPanelTab("agent")), j("click", Cn, () => ve.setPanelTab("preview")), j("click", wi, () => ve.setRightPanelOpen(!1)), H(e, Be), rn();
}
sn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var _d = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function md() {
  return St({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var He = md();
function bd(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return xo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function xa(e, t) {
  e === "sessions" ? He.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? He.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? He.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? He.activeId = t != null ? t : null : e === "sessionFilter" && (He.sessionFilter = t == null ? "" : String(t));
}
function wd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of _d) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => He[t],
        set: (n) => xa(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: He,
      snapshot: bd,
      get: (t) => He[t],
      set: (t, n) => xa(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var yd = /* @__PURE__ */ V("<option>(Không có phiên khớp)</option>"), kd = /* @__PURE__ */ V("<option> </option>"), Sd = /* @__PURE__ */ V("<span> </span>"), xd = /* @__PURE__ */ V('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Td = /* @__PURE__ */ V('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), $d = /* @__PURE__ */ V('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Ed(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(null), i = /* @__PURE__ */ le(!1), r = /* @__PURE__ */ le(St([])), s = /* @__PURE__ */ le("Đang tải…");
  function a(M) {
    const A = [], U = window;
    let N = null;
    try {
      var B;
      N = ((B = U.getModelMeta) === null || B === void 0 || (B = B.call(U, M)) === null || B === void 0 ? void 0 : B.model) || null;
    } catch (Me) {
      N = null;
    }
    const z = String(M || "").toLowerCase();
    ((Array.isArray(N == null ? void 0 : N.inputModalities) ? N.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(z)) && A.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ee = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), rt = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(z);
    return (Ee || rt) && A.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(z) && A.push({
      text: "Fast",
      cls: "b-fast"
    }), A.slice(0, 3);
  }
  function l() {
    try {
      let A = 0;
      for (let U = 1; U <= 10; U++) {
        var M;
        (((M = window.localStorage) === null || M === void 0 ? void 0 : M.getItem(`jarvis_api_${U}`)) || "").trim() && A++;
      }
      return A;
    } catch (A) {
      return 0;
    }
  }
  function o() {
    const M = v(n);
    if (!M) return;
    const A = M.options[M.selectedIndex];
    O(s, A ? A.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const M = v(n);
    if (!M) return;
    const A = [], U = (N, B) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: B,
      badges: a(N.value)
    });
    Array.from(M.children).forEach((N) => {
      if (N.tagName === "OPTGROUP") {
        const B = N, z = Array.from(B.querySelectorAll("option")).map((Ee) => U(Ee, Ee.dataset.provider || ""));
        A.push({
          label: B.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || B.label,
          count: z.length,
          items: z
        });
      } else if (N.tagName === "OPTION") {
        const B = N;
        let z = A.find((Ee) => Ee.label === "Khác");
        z || (z = {
          label: "Khác",
          count: 0,
          items: []
        }, A.push(z)), z.items.push(U(B, B.dataset.provider || "")), z.count = z.items.length;
      }
    }), O(r, A, !0), o();
  }
  function d(M, A) {
    return M ? String(M.name || "").toLowerCase().includes(A) ? !0 : (M.his || []).some((U) => String(U.model || "").toLowerCase().includes(A) ? !0 : String(U.text || "").toLowerCase().includes(A)) : !1;
  }
  const p = /* @__PURE__ */ xt(() => {
    const M = (He.sessionFilter || "").trim().toLowerCase(), A = He.sessions || [];
    let U = A;
    if (M) {
      const N = A.filter((z) => d(z, M)), B = A.find((z) => z.id === He.activeId);
      U = B && !N.includes(B) ? [B, ...N] : N;
    }
    return U.map((N) => {
      var B, z;
      const Ee = N.pinned ? "📌 " : N.color ? "● " : "";
      return {
        id: String((B = N.id) !== null && B !== void 0 ? B : ""),
        label: `${Ee}${(z = N.name) !== null && z !== void 0 ? z : ""}`
      };
    });
  }), h = /* @__PURE__ */ xt(() => {
    const M = He.sessions.find((N) => N.id === He.activeId), A = window.apiKeys, U = (M == null ? void 0 : M.engine) === "interactions" && (M != null && M.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(A) ? A.indexOf(M.assignedApiKey) : -1) + 1}` : "";
    return `${He.chatHistory.length} tin nhắn${U}`;
  });
  qe(() => {
    const M = He.activeId, A = document.getElementById("session-select");
    A && M && A.value !== M && (A.value = M);
  }), qe(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function _(M, A) {
    const U = v(n);
    if (!U) return;
    const N = Array.from(U.options), B = N.find((z) => z.value === M && (!A || z.dataset.provider === A)) || N.find((z) => z.value === M);
    B && (U.selectedIndex = N.indexOf(B), U.dispatchEvent(new Event("change", { bubbles: !0 })), o(), w(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    O(i, !0), c();
  }
  function w() {
    O(i, !1);
  }
  function u() {
    v(i) ? w() : g();
  }
  function b(M) {
    M.key === "Escape" && (M.preventDefault(), w());
  }
  qe(() => {
    let M = null, A = 0, U = !1;
    const N = () => {
      if (U) return;
      const B = document.getElementById("model-select");
      if (!B) {
        A++ < 50 && setTimeout(N, 100);
        return;
      }
      O(n, B, !0), c(), M = new MutationObserver(() => c()), M.observe(B, {
        childList: !0,
        subtree: !0
      }), B.addEventListener("change", o);
    };
    return N(), () => {
      U = !0, M && M.disconnect();
      const B = document.getElementById("model-select");
      B && B.removeEventListener("change", o);
    };
  }), qe(() => {
    if (!v(i)) return;
    const M = (A) => {
      const U = document.getElementById("model-picker");
      U && !U.contains(A.target) && w();
    };
    return document.addEventListener("click", M, !0), () => document.removeEventListener("click", M, !0);
  });
  var y = $d(), C = m($(y), 2), E = m($(C), 2), S = m($(E), 2), D = $(S), W = (M) => {
    var A = yd();
    A.value = A.__value = "", H(M, A);
  }, q = (M) => {
    var A = Ls(), U = Ht(A);
    Yt(U, 17, () => v(p), (N) => N.id, (N, B) => {
      var z = kd(), Ee = pe(z, !0), rt = {};
      ge(() => {
        if (iu(z, v(B).id === He.activeId), ce(Ee, v(B).label), rt !== (rt = v(B).id)) {
          var Me;
          z.value = (Me = z.__value = rt) !== null && Me !== void 0 ? Me : "";
        }
      }), H(N, z);
    }), H(M, A);
  };
  Re(D, (M) => {
    v(p).length === 0 ? M(W) : M(q, -1);
  }), x(S);
  var te = m(S, 4), fe = m($(te), 4), he = $(fe), ye = $(he);
  ye.value = ye.__value = "tavily";
  var ne = m(ye);
  ne.value = ne.__value = "serper", x(he), x(fe), Te(12), x(te);
  var k = m(te, 2), L = m(k, 2), $e = m($(L), 4), mt = $($e), an = pe(mt, !0);
  Te(2), x($e);
  var Be = m($e, 2);
  let me;
  var Tn = $(Be), $n = $(Tn), Un = pe($n), En = m($n, 2), bi = pe(En);
  x(Tn);
  var ln = m(Tn, 2);
  Yt(ln, 21, () => v(r), (M) => M.label, (M, A) => {
    var U = Td(), N = Ht(U), B = $(N), z = m(B), Ee = pe(z);
    x(N);
    var rt = m(N, 2);
    Yt(rt, 17, () => v(A).items, (Me) => Me.provider + "::" + Me.value, (Me, Xe) => {
      var Bt = xd(), Pn = $(Bt), In = pe(Pn, !0), de = m(Pn, 2);
      Yt(de, 21, () => v(Xe).badges, (_e) => _e.text, (_e, bt) => {
        var re = Sd(), we = pe(re, !0);
        ge(() => {
          var Pe;
          kt(re, 1, `mbadge ${(Pe = v(bt).cls) !== null && Pe !== void 0 ? Pe : ""}`), ce(we, v(bt).text);
        }), H(_e, re);
      }), x(de), x(Bt), ge(() => {
        var _e;
        Je(Bt, "aria-selected", v(Xe).value === ((_e = v(n)) === null || _e === void 0 ? void 0 : _e.value)), ce(In, v(Xe).label);
      }), j("click", Bt, () => _(v(Xe).value, v(Xe).provider)), H(Me, Bt);
    }), ge(() => {
      var Me, Xe;
      ce(B, `${(Me = v(A).label) !== null && Me !== void 0 ? Me : ""} `), ce(Ee, `(${(Xe = v(A).items.length) !== null && Xe !== void 0 ? Xe : ""})`);
    }), H(M, U);
  }), x(ln), x(Be), x(L);
  var Mn = m(L, 2), Cn = m($(Mn), 2), An = $(Cn);
  An.value = An.__value = "stream";
  var wi = m(An);
  wi.value = wi.__value = "interactions", x(Cn), x(Mn);
  var Xn = m(Mn, 2), yi = m($(Xn), 2), Qn = $(yi);
  Qn.value = Qn.__value = "minimal";
  var Yn = m(Qn);
  Yn.value = Yn.__value = "low";
  var P = m(Yn);
  P.value = P.__value = "medium";
  var K = m(P);
  K.value = K.__value = "high", x(yi), x(Xn);
  var J = m(Xn, 2), be = m($(J), 2), Ge = $(be);
  Ge.value = Ge.__value = "auto", x(be), Te(2), x(J), Te(6), x(E), x(C);
  var Oe = m(C, 2), Ke = $(Oe), Ve = pe(Ke, !0), Ze = m(Ke, 2), Ue = $(Ze), Vt = m(Ue, 2);
  Te(2), x(Ze), x(Oe), x(y), ge((M, A) => {
    Je($e, "aria-expanded", v(i)), ce(an, v(s)), me = kt(Be, 1, "model-picker-popover", null, me, { open: v(i) }), ce(Un, `Google: ${M != null ? M : ""} key`), ce(bi, `${A != null ? A : ""} model`), ce(Ve, v(h));
  }, [() => l(), () => v(r).reduce((M, A) => M + A.items.length, 0)]), j("click", k, () => {
    var M, A;
    return (M = (A = window).openKnowledgeModal) === null || M === void 0 ? void 0 : M.call(A);
  }), j("click", $e, u), j("keydown", Be, b), j("click", Ue, () => {
    var M, A;
    return (M = (A = window).openCloudSyncModal) === null || M === void 0 ? void 0 : M.call(A);
  }), j("click", Vt, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), H(e, y), rn();
}
sn(["click", "keydown"]);
var Md = /* @__PURE__ */ V('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Cd(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le("…");
  qe(() => {
    const k = document.querySelector('meta[name="jarvis-app-version"]');
    k && O(n, k.getAttribute("content") || "…", !0);
  });
  var i = Md(), r = Ht(i), s = $(r), a = m($(s), 2), l = m($(a), 4), o = pe(l);
  x(a), x(s);
  var c = m(s, 2), d = $(c), p = m(d, 2), h = m(p, 2), _ = m(h, 6), g = $(_), w = m(g, 2), u = $(w), b = m(u, 2), y = m(b, 2);
  Te(6), x(w), x(_), x(c), x(r);
  var C = m(r, 10), E = m($(C), 2), S = m($(E), 10), D = m(S, 2), W = m(D, 2);
  x(E);
  var q = m(E, 2), te = $(q), fe = m(te, 2), he = m(fe, 2), ye = m(he, 2), ne = m(ye, 2);
  x(q), Te(6), x(C), ge(() => {
    var k;
    return ce(o, `v${(k = v(n)) !== null && k !== void 0 ? k : ""}`);
  }), j("click", d, () => {
    var k, L;
    return (k = (L = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", p, () => {
    var k, L;
    return (k = (L = window).startLiveVoiceCall) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", h, () => {
    var k, L;
    return (k = (L = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", g, () => {
    var k, L;
    return (k = (L = window).toggleHeaderMore) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", u, () => {
    var k, L;
    return (k = (L = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", b, () => {
    var k, L;
    return (k = (L = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", y, () => {
    var k, L;
    return (k = (L = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", S, () => {
    var k, L;
    return (k = (L = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", D, () => {
    var k, L;
    return (k = (L = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", W, () => {
    var k, L;
    return (k = (L = window).toggleComposerMore) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", te, () => {
    var k, L;
    return (k = (L = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", fe, () => {
    var k, L;
    return (k = (L = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", he, () => {
    var k, L;
    return (k = (L = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", ye, () => {
    var k, L;
    return (k = (L = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(L);
  }), j("click", ne, () => {
    var k, L;
    return (k = (L = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(L);
  }), H(e, i), rn();
}
sn(["click"]);
var Ad = /* @__PURE__ */ V('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), Pd = /* @__PURE__ */ V('<div class="settings-nav-root" style="display: contents"></div>');
function Id(e, t) {
  nn(t, !0);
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
    } catch (a) {
    }
  }
  var r = Pd();
  Yt(r, 21, () => n, (s) => s.id, (s, a) => {
    var l = Ad(), o = $(l), c = pe(o, !0), d = m(o, 2), p = $(d), h = pe(p, !0), _ = m(p, 2), g = pe(_, !0);
    x(d), Te(2), x(l), ge(() => {
      Je(l, "data-category", v(a).id), Je(l, "aria-label", v(a).ariaLabel), ce(c, v(a).icon), ce(h, v(a).name), ce(g, v(a).subtitle);
    }), j("click", l, () => i(v(a).id)), H(s, l);
  }), x(r), H(e, r), rn();
}
sn(["click"]);
var Ld = /* @__PURE__ */ V(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function Nd(e) {
  function t() {
    var _;
    const g = window;
    (_ = g.openMcpServersModal) === null || _ === void 0 || _.call(g);
  }
  var n = Ld(), i = m(Ht(n), 2), r = $(i), s = m($(r), 2), a = $(s), l = m($(a), 2), o = $(l);
  o.value = o.__value = "tavily";
  var c = m(o);
  c.value = c.__value = "serper", x(l), x(a), Te(8), x(s), x(r);
  var d = m(r, 2), p = m($(d), 2), h = $(p);
  Te(4), x(p), x(d), x(i), j("click", h, t), H(e, n);
}
sn(["click"]);
var Bd = /* @__PURE__ */ V('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Od(e) {
  var t = Bd();
  Te(2), H(e, t);
}
var Rd = /* @__PURE__ */ V('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function qd(e) {
  var t = Rd();
  Te(2), H(e, t);
}
var jd = /* @__PURE__ */ V('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function Dd(e) {
  var t = jd();
  Te(2), H(e, t);
}
var Gd = /* @__PURE__ */ V(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function Kd(e) {
  var t = Gd(), n = m(Ht(t), 2), i = m($(n), 4), r = m($(i), 2), s = m($(r), 2), a = m($(s), 4), l = m($(a)), o = $(l);
  o.value = o.__value = "light";
  var c = m(o);
  c.value = c.__value = "minimal";
  var d = m(c);
  d.value = d.__value = "none", x(l), x(a);
  var p = m(a, 2), h = m($(p)), _ = $(h);
  _.value = _.__value = "gentle";
  var g = m(_);
  g.value = g.__value = "bright";
  var w = m(g);
  w.value = w.__value = "silent", x(h), x(p);
  var u = m(p, 2), b = m($(u)), y = $(b);
  y.value = y.__value = "off";
  var C = m(y);
  C.value = C.__value = "light";
  var E = m(C);
  E.value = E.__value = "strong", x(b), x(u), Te(2), x(s);
  var S = m(s, 2), D = m($(S), 2), W = m($(D)), q = $(W);
  q.value = q.__value = "full";
  var te = m(q);
  te.value = te.__value = "subtle";
  var fe = m(te);
  fe.value = fe.__value = "off", x(W), x(D), Te(2), x(S), x(r), x(i), x(n), H(e, t);
}
var Jl = class {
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
    const r = this.tools.get(e);
    if (!r) return {
      ok: !1,
      error: `Tool không tồn tại: ${e}`
    };
    const s = Array.isArray((i = r.parameters) === null || i === void 0 ? void 0 : i.required) ? r.parameters.required : [];
    for (const c of s) if (t == null || t[c] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${c}'`
    };
    const a = Promise.resolve().then(() => r.handler(t)).then((c) => ({
      ok: !0,
      result: c
    })).catch((c) => ({
      ok: !1,
      error: String((c == null ? void 0 : c.message) || c)
    }));
    if (!n) return a;
    let l;
    const o = new Promise((c) => {
      l = setTimeout(() => c({
        ok: !1,
        error: `Tool ${e}: timeout ${n}ms`
      }), n);
    });
    try {
      return await Promise.race([a, o]);
    } finally {
      clearTimeout(l);
    }
  }
};
function Jd(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Hl(e) {
  const t = Jd(String(e));
  let n = 0;
  const i = () => t[n], r = () => t[n++];
  function s() {
    const p = i();
    if (p === "(") {
      r();
      const _ = c();
      if (r() !== ")") throw new Error("Thiếu đóng ngoặc");
      return _;
    }
    if (p === void 0 || !/^[0-9.]+$/.test(p)) throw new Error(`Token lạ: ${p}`);
    r();
    const h = Number(p);
    if (!Number.isFinite(h)) throw new Error("Số không hợp lệ");
    return h;
  }
  function a() {
    return i() === "-" ? (r(), -a()) : i() === "+" ? (r(), a()) : l();
  }
  function l() {
    const p = s();
    return i() === "^" ? (r(), Math.pow(p, a())) : p;
  }
  function o() {
    let p = a();
    for (; i() === "*" || i() === "/" || i() === "%"; ) {
      const h = r(), _ = a();
      h === "*" ? p *= _ : h === "/" ? p /= _ : p %= _;
    }
    return p;
  }
  function c() {
    let p = o();
    for (; i() === "+" || i() === "-"; ) {
      const h = r(), _ = o();
      p = h === "+" ? p + _ : p - _;
    }
    return p;
  }
  const d = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return d;
}
function Wl(e = {}) {
  const t = new Jl();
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
      value: Hl(n)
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
    handler: async ({ query: n, topK: i = 4 }) => typeof e.ragSearch != "function" ? { error: "RAG search chưa sẵn sàng (module rag chưa nạp)" } : (await e.ragSearch(n, { topK: i }) || []).map((r) => {
      var s, a, l, o;
      return {
        text: ((s = r.item) === null || s === void 0 ? void 0 : s.text) || "",
        title: ((a = r.item) === null || a === void 0 ? void 0 : a.title) || ((l = r.item) === null || l === void 0 ? void 0 : l.docName) || "",
        similarity: (o = r.similarity) !== null && o !== void 0 ? o : r.finalScore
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
      var r;
      return typeof ((r = e.mcp) === null || r === void 0 ? void 0 : r.call) != "function" ? { error: "Chưa cấu hình MCP server" } : e.mcp.call(n, i);
    }
  }), t;
}
typeof window != "undefined" && (window.JarvisToolRegistry = {
  ToolRegistry: Jl,
  createDefaultRegistry: Wl,
  safeCalc: Hl
});
function Ds(e = []) {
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
function zl(e) {
  var t;
  if (!e) return null;
  let n = String(e).trim();
  const i = n.match(/```(?:json)?\s*([\s\S]*?)```/i);
  i && (n = i[1].trim());
  const r = (o) => {
    try {
      return JSON.parse(o);
    } catch (c) {
      return null;
    }
  };
  let s = r(n);
  if (!s) {
    const o = n.indexOf("{"), c = n.lastIndexOf("}");
    o >= 0 && c > o && (s = r(n.slice(o, c + 1)));
  }
  if (!s || typeof s != "object") return null;
  const a = s.action === "final" || s.action === "tool" ? s.action : void 0, l = s.name || s.tool;
  return !a && !l && !s.answer ? null : {
    action: a,
    name: l,
    arguments: s.arguments || s.args || s.input || {},
    answer: (t = s.answer) !== null && t !== void 0 ? t : s.response
  };
}
async function Fl(e = {}) {
  const { goal: t, llm: n, registry: i, maxSteps: r = 50, onStep: s, systemPrompt: a, history: l = [] } = e;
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
  const o = typeof i.list == "function" ? i.list() : [], c = a || Ds(o), d = [];
  let p = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), h = 0;
  for (let g = 1; g <= Math.max(1, r); g++) {
    const w = `${c}

${p}`;
    let u;
    try {
      u = await n(w);
    } catch (S) {
      return d.push({
        step: g,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(S == null ? void 0 : S.message) || S}`
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: d
      };
    }
    const b = zl(u);
    if (!b) {
      if (h++, p += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, h >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: d,
        rawReply: u
      };
      continue;
    }
    if (b.action === "final" || b.action !== "tool" && b.answer) {
      var _;
      const S = (_ = b.answer) !== null && _ !== void 0 ? _ : "";
      return d.push({
        step: g,
        tool: null,
        ok: !0,
        result: S,
        final: !0
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !0,
        answer: S,
        steps: d
      };
    }
    const y = b.name;
    if (!y) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
    };
    const C = await i.execute(y, b.arguments || {});
    h = C.ok ? 0 : h + 1;
    const E = {
      step: g,
      tool: y,
      args: b.arguments || {},
      ok: !!C.ok,
      result: C.ok ? C.result : C.error
    };
    if (d.push(E), s == null || s(E, { goal: t }), p += `
Kết quả công cụ [${y}]: ${JSON.stringify(C).slice(0, 4e3)}`, h >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: d
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${r} bước mà chưa kết luận`,
    steps: d
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: Ds,
  extractJsonAction: zl,
  runAgent: Fl,
  ...window.JarvisAgent || {}
});
var Vl = "jarvis_mcp_servers";
function Gs() {
  try {
    const e = localStorage.getItem(Vl), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Ul(e) {
  try {
    return localStorage.setItem(Vl, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Hd(e = {}) {
  const { getClient: t } = e, n = Gs();
  if (!n.length) return null;
  let i = null;
  const r = () => (i || (i = (async () => {
    let s = null;
    return t || ({ McpClient: s } = await import("./mcp-client-DAPmEDQy.js")), n.map((a) => {
      const l = t ? t(a) : new s(a);
      return {
        name: a.name || a.url,
        client: l
      };
    });
  })()), i);
  return {
    list: async () => {
      const s = [];
      for (const { name: a, client: l } of await r()) try {
        (await l.listTools() || []).forEach((o) => s.push({
          server: a,
          ...o
        }));
      } catch (o) {
        s.push({
          server: a,
          error: String((o == null ? void 0 : o.message) || o)
        });
      }
      return s;
    },
    call: async (s, a) => {
      let l;
      for (const { client: o } of await r()) try {
        return await o.callTool(s, a);
      } catch (c) {
        l = c;
      }
      throw l || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${s}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: Gs,
  saveMcpServers: Ul,
  createMcpHandlers: Hd
});
function Ta(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? it(Bu, { target: t }) : null;
}
function $a(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? it(Zu, { target: t }) : null;
}
function Ea(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? it(Ed, { target: t }) : null;
}
function Ma(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? it(Cd, { target: t }) : null;
}
function Lr(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = it(Id, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function Nr(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = it(Nd, { target: t });
    t.dataset.svelteSettingsTools = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (a) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsTools, console.error("[SvelteIsland] SettingsToolsPage mount failed:", s), null;
  }
}
function Wd(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = it(Od, { target: t });
    t.dataset.svelteSettingsChatLive = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (a) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsChatLive, console.error("[SvelteIsland] SettingsChatLivePage mount failed:", s), null;
  }
}
function Br(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = it(qd, { target: t });
    t.dataset.svelteSettingsMemoryData = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (a) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (a) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsMemoryData, console.error("[SvelteIsland] SettingsMemoryDataPage mount failed:", s), null;
  }
}
function Or(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = it(Dd, { target: t });
    t.dataset.svelteSettingsSystem = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (a) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (a) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsSystem, console.error("[SvelteIsland] SettingsSystemPage mount failed:", s), null;
  }
}
function Ca(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = it(Kd, { target: t });
    t.dataset.svelteSettingsPersonaVoice = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (o) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (o) {
    }
    try {
      var s, a;
      (s = (a = window).initVoiceMotionSettings) === null || s === void 0 || s.call(a);
    } catch (o) {
    }
    return l;
  } catch (l) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsPersonaVoice, console.error("[SvelteIsland] SettingsPersonaVoicePage mount failed:", l), null;
  }
}
function Aa(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = it(gd, { target: t });
  let i = ve.state.rightPanelOpen;
  const r = (s = !1) => {
    const a = ve.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", ve.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", a), t.setAttribute("aria-hidden", a ? "false" : "true");
    }, o = a !== i;
    if (i = a, s && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(l);
        return;
      } catch (d) {
      }
    }
    l();
  };
  return r(!1), Kl(() => r(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const r = () => {
      const s = ve.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => ve.toggleRightPanel()), Kl(r), r();
  };
  wd(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => wa("confirm", String(i != null ? i : "")).then((r) => r === !0), window.appPrompt = (i, r) => wa("prompt", String(i != null ? i : ""), r).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => ve.toggleRightPanel(),
    setRightPanelOpen: (i) => ve.setRightPanelOpen(i),
    setRightPanelWidth: (i) => ve.setRightPanelWidth(i),
    setPanelTab: (i) => ve.setPanelTab(i),
    setComposerSending: (i) => ve.setComposerSending(i),
    pushAgentTrace: (i) => ve.pushAgentTrace(i),
    clearAgentTrace: () => ve.clearAgentTrace(),
    getSnapshot: () => Vu()
  }, window.mountJarvisIsland = Ta, window.mountJarvisComposer = $a, window.mountJarvisSidePanel = Aa, window.mountJarvisSidebar = Ea, window.mountJarvisChatView = Ma, window.mountJarvisSettingsNav = Lr, window.mountJarvisSettingsTools = Nr, window.mountJarvisSettingsChatLive = Wd, window.mountJarvisSettingsMemoryData = Br, window.mountJarvisSettingsSystem = Or, window.mountJarvisSettingsPersonaVoice = Ca;
  const e = Wl({
    ragSearch: (i, r) => {
      var s, a, l;
      return (s = (a = window.JarvisRAG) === null || a === void 0 || (l = a.searchSimilar) === null || l === void 0 ? void 0 : l.call(a, i, r)) !== null && s !== void 0 ? s : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var i;
        const r = (i = window.JarvisMcpTools) === null || i === void 0 ? void 0 : i.createMcpHandlers();
        return r ? r.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (i, r) => {
        var s;
        const a = (s = window.JarvisMcpTools) === null || s === void 0 ? void 0 : s.createMcpHandlers();
        return a ? a.call(i, r) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (i, r) => e.execute(i, r),
    runAgent: (i) => Fl({
      registry: e,
      ...i
    }),
    systemPrompt: () => Ds(e.list()),
    mcpServers: () => Gs(),
    setMcpServers: (i) => Ul(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && Ta();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Ea();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Ma();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && $a();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Aa();
      }],
      ["PanelToggle", () => n()],
      ["SettingsNav", () => {
        Lr();
      }],
      ["SettingsToolsPage", () => {
        Nr();
      }],
      ["SettingsMemoryDataPage", () => {
        Br();
      }],
      ["SettingsSystemPage", () => {
        Or();
      }],
      ["SettingsPersonaVoicePage", () => {
        Ca();
      }]
    ];
    for (const [r, s] of i) try {
      s();
    } catch (a) {
      console.error("[SvelteIsland] mount failed:", r, a);
    }
    try {
      window.__jarvisIslandReady = !0, window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (r) {
    }
  };
  document.addEventListener("jarvis:partial-injected", (i) => {
    var r;
    if ((i == null || (r = i.detail) === null || r === void 0 ? void 0 : r.name) === "settings")
      try {
        Lr(), Nr(), Br(), Or();
      } catch (s) {
        console.error("[SvelteIsland] Settings lazy mount failed:", s);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Ma as mountJarvisChatView,
  $a as mountJarvisComposer,
  Ta as mountJarvisIsland,
  Wd as mountJarvisSettingsChatLive,
  Br as mountJarvisSettingsMemoryData,
  Lr as mountJarvisSettingsNav,
  Ca as mountJarvisSettingsPersonaVoice,
  Or as mountJarvisSettingsSystem,
  Nr as mountJarvisSettingsTools,
  Aa as mountJarvisSidePanel,
  Ea as mountJarvisSidebar
};
