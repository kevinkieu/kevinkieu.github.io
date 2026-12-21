var ts = Array.isArray, za = Array.prototype.indexOf, zn = Array.prototype.includes, Yr = Array.from, qs = Object.keys, Qr = Object.defineProperty, rn = Object.getOwnPropertyDescriptor, Ha = Object.getOwnPropertyDescriptors, Tl = Object.prototype, Fa = Array.prototype, ns = Object.getPrototypeOf, js = Object.isExtensible, un = () => {
};
function Va(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function El() {
  var e, t;
  return {
    promise: new Promise((n, r) => {
      e = n, t = r;
    }),
    resolve: e,
    reject: t
  };
}
function ur(e) {
  "@babel/helpers - typeof";
  return ur = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ur(e);
}
function Ua(e, t) {
  if (ur(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (ur(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Xa(e) {
  var t = Ua(e, "string");
  return ur(t) == "symbol" ? t : t + "";
}
function ne(e, t, n) {
  return (t = Xa(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var fi, Ev = 1 << 24, Et = 1024, Mt = 2048, Je = 4096, rs = 8192, Ml = 16384, is = 32768, Bi = 1 << 25, Zr = 65536, Mv = 1 << 17, Av = 1 << 18, Hn = 1 << 19, Ya = 1 << 20, cn = 1 << 25, Ds = 1 << 21, ss = 1 << 22, dn = 1 << 23, Qa = 1 << 27, mn = 1 << 26, Tr = /* @__PURE__ */ Symbol("$state"), Al = /* @__PURE__ */ Symbol("component"), Za = /* @__PURE__ */ Symbol("legacy props"), eo = /* @__PURE__ */ Symbol("proxy path"), Ni = /* @__PURE__ */ Symbol("attributes"), Oi = /* @__PURE__ */ Symbol("class"), to = /* @__PURE__ */ Symbol("style"), Er = /* @__PURE__ */ Symbol("text"), ar = /* @__PURE__ */ Symbol("form reset");
var Li = new class extends Error {
  constructor(...t) {
    super(...t), ne(this, "name", "StaleReactionError"), ne(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), no = !!(!((fi = globalThis.document) === null || fi === void 0) && fi.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var ro = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Xt = {}, Pe = /* @__PURE__ */ Symbol("uninitialized");
function io() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function so(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function ei(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function lo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var U = !1;
function at(e) {
  U = e;
}
var se;
function Ye(e) {
  if (e === null)
    throw ei(), Xt;
  return se = e;
}
function ti() {
  return Ye(/* @__PURE__ */ Ct(se));
}
function C(e) {
  if (U) {
    if (/* @__PURE__ */ Ct(se) !== null)
      throw ei(), Xt;
    se = e;
  }
}
function et(e = 1) {
  if (U) {
    for (var t = e, n = se; t--; ) n = /* @__PURE__ */ Ct(n);
    se = n;
  }
}
function Or(e = !0) {
  for (var t = 0, n = se; ; ) {
    if (Pt(n) === 8) {
      var r, i = (r = kn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Ct(n);
    e && gs(n), n = s;
  }
}
function ls(e) {
  var t;
  if (!e || Pt(e) !== 8)
    throw ei(), Xt;
  return (t = kn(e)) !== null && t !== void 0 ? t : "";
}
function Cl(e) {
  return e === this.v;
}
function Pl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Il(e) {
  return !Pl(e, this.v);
}
function Bl(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function ao(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function oo(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function uo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function co(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function vo() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function fo() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Nl() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function ho() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function po() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function _o() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function go() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ae = !1, as = !1;
var ke = !1;
var mo = [];
function wo(e, t = !1, n = !1) {
  return Mr(e, /* @__PURE__ */ new Map(), "", mo, null, n);
}
function Mr(e, t, n, r, i = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var l = t.get(e);
    if (l !== void 0) return l;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (ts(e)) {
      var a = Array(e.length);
      t.set(e, a), i !== null && t.set(i, a);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (a[o] = Mr(c, t, n, r, null, s));
      }
      return a;
    }
    if (ns(e) === Tl) {
      a = {}, t.set(e, a), i !== null && t.set(i, a);
      for (var v of Object.keys(e)) a[v] = Mr(e[v], t, n, r, null, s);
      return a;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Mr(e.toJSON(), t, n, r, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (p) {
    return e;
  }
}
var ln = [];
function Ol() {
  var e = ln;
  ln = [], Va(e);
}
function Yt(e) {
  if (ln.length === 0 && !or) {
    var t = ln;
    queueMicrotask(() => {
      t === ln && Ol();
    });
  }
  ln.push(e);
}
function bo() {
  for (; ln.length > 0; ) Ol();
}
var yo = ~(Mt | Je | Et);
function We(e, t) {
  e.f = e.f & yo | t;
}
function gr(e) {
  (e.f & 512) !== 0 || e.edges === null ? We(e, Et) : We(e, Je);
}
var Ae = null;
function Wn(e) {
  Ae = e;
}
function wn(e, t = !1, n) {
  Ae = {
    p: Ae,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Z,
    l: as && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function bn(e) {
  var t = Ae, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) ra(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ae = t.p, 0)
    var i;
  return os(e);
}
function os(e = {}) {
  return Qr(e, Al, { value: !0 }), e;
}
function mr() {
  return !as || Ae !== null && Ae.l === null;
}
var x = null;
function Ll(e) {
  x = e;
}
var Lr = 0, Ar = [];
function Wt(e) {
  var t = x;
  return x = e, Lr += 1, U && e !== null && (at(!1), Ar.push(Lr)), t;
}
function Jt(e) {
  Ar[Ar.length - 1] === Lr && (Ar.pop(), at(!0)), Lr -= 1, x = e;
}
function Rl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function us(e, t) {
  Rl(e, t), t.add(e);
}
function X(e, t, n) {
  Rl(e, t), t.set(e, n);
}
function I(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function ie(e, t, n) {
  return e.set(I(e, t), n), n;
}
function f(e, t) {
  return e.get(I(e, t));
}
function ko(e, t, n, r) {
  var i = Z, s = t.map(mr() ? cs : jl);
  if (!ae) {
    r(s);
    return;
  }
  var l = e.filter((v) => !v.settled);
  if (l.length > 0) {
    var a = So(), o = ql();
    (l.length === 1 ? l[0].promise : Promise.all(l.map((v) => v.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(l[0].run.get_batch());
        try {
          c();
        } catch (v) {
          $t(v, i);
        }
        Ri();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        r(s);
        return;
      }
      var v = n.map((h) => /* @__PURE__ */ To(h)), p = null;
      si(() => {
        for (var h of v) if (Eo(h)) {
          d(h);
          return;
        }
        p !== null ? R.revalidate_branch(p) : p = nt(() => {
          try {
            r([...s, ...v]);
          } catch (g) {
            $t(g, i);
          }
        });
      }, Zr);
    }
  }
}
function So() {
  var e = Z, t = Y, n = Ae, r = R, i = ke ? x : null;
  if (0) var s;
  return function(a = r) {
    At(e), ot(t), Wn(n), ke && Ll(i), a !== null && (e.f & 16384) === 0 && lt(a).activate();
  };
}
var xo = !1;
function Ri(e = !0) {
  xo = !1, At(null), ot(null), Wn(null), ke && Ll(null), e && (R == null || R.deactivate());
}
var $o = null;
function ql() {
  var e = Z, t = e.b, n = lt(R);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), lt(n).decrement(e);
  };
}
function lt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function cs(e) {
  var t = 2 | Mt;
  return Z !== null && (Z.f |= Hn), {
    ctx: Ae,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Cl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Pe,
    wv: 0,
    parent: Z,
    ac: null
  };
}
var bt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function To(e, t, n, r) {
  var i = dr(Pe);
  i.f |= ss;
  var s = /* @__PURE__ */ new Set(), l = $o, a = l && R, o = l && [];
  function c(v = !1) {
    var p = o;
    if (p !== null) {
      o = v ? null : [], v && (a = null);
      for (const h of p) h();
    }
  }
  return hu(() => {
    var v, p = Z, h = El();
    try {
      var g = e();
      if (g === Pe) return;
      var _ = Promise.resolve(g), w = Be == null ? void 0 : Be.signal;
      _.then((E) => {
        Ri(), w != null && w.aborted || h.resolve(E);
      }, (E) => {
        Ri(), !(w != null && w.aborted || E === Li && l === null) && h.reject(E === Li ? bt : E);
      });
    } catch (E) {
      h.reject(E);
    }
    var u = R, m = ql();
    (v = u.async_deriveds.get(p)) === null || v === void 0 || v.reject(bt), s.add(h), u.async_deriveds.set(p, h);
    const b = (E, T = void 0) => {
      if (o !== null && T !== bt) {
        var k;
        if ((k = a) !== null && k !== void 0 || (a = u), lt(u) !== lt(a)) {
          o.push(() => {
            var J = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== h : !lt(u).linked);
            b(E, J ? bt : T);
          });
          return;
        }
      }
      if (m(), s.delete(h), T) {
        if (o !== null && a !== null && (s.size > 0 || T === bt) && lt(a) === lt(u) && lt(u).async_deriveds.get(p) === h) {
          a = null, c();
          return;
        } else if (T === bt) return;
      }
      var G = i.equals(E) && !T && (i.f & 8388608) === 0;
      lt(u).capture(i, T != null ? T : E, G, !!T), l !== null && (l.switch(u), l.continued.push(() => c(!0)), l = null), r == null || r(T), r = void 0;
    };
    h.promise.then(b, (E) => b(null, E || "unknown"));
  }), bs(() => {
    r == null || r(bt), r = void 0;
    for (const v of s) v.reject(bt);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function Eo(e) {
  var t;
  return ((t = D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v === Pe;
}
// @__NO_SIDE_EFFECTS__
function St(e) {
  const t = /* @__PURE__ */ cs(e);
  return ae || ca(t), t;
}
// @__NO_SIDE_EFFECTS__
function jl(e) {
  const t = /* @__PURE__ */ cs(e);
  return t.equals = Il, t;
}
function Mo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) ze(t[n]);
  }
}
function ni(e) {
  var t = Z, n = e.parent;
  if (!Bt && n !== null && e.v !== Pe && (n.f & 24576) !== 0)
    return io(), gr(e), e.v;
  At(n);
  var r = fr;
  try {
    return Mo(e), pa(e);
  } finally {
    At(t);
  }
}
function cr(e) {
  var t = e;
  if (oi(t)) {
    var n = ue == null ? void 0 : ue.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && Hr(r.deps, r.dv) ? (n.delete(t), ma(t, r)) : ni(t);
  }
}
function Rr(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Ie !== null && (e.f & 512) === 0 && (n = bu(e), n !== void 0))
    return n;
  var r = pr, i = ue, s = D.get(e), l = s != null ? s : e, a = s === void 0 ? (e.f & mn) !== 0 : s.assigned, o = i.get_record(e);
  if (a && !$s((o != null ? o : e).deps, l.wv)) n = l;
  else if (o !== void 0 && Hr(o.deps, o.dv)) n = o;
  else if (s === void 0 && !a && e.dv !== null && Hr(e.deps, e.dv)) n = e;
  else {
    var c, v;
    ni(e), n = (c = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Ie !== null && yu(e, n, r), n;
}
function Ao(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Es(n), n.fn !== null && (n.teardown = un), Ms(n), ks(n);
    }
  }
}
function Dl(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Jn(t);
}
var Kl, je = null, sn = null, R = null, Cr = null, Q = null;
function qi(e) {
  Q = e;
}
function ri(e) {
  var t = Q = {
    reverted_values: new Map(Q == null ? void 0 : Q.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: Q
  };
  for (const [n, r] of e != null ? e : []) t.reverted_values.set(n, r);
  return t;
}
function Gl(e) {
  for (var t = Q; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var D = null, Se = null, ue = null, ji = null, Pr = /* @__PURE__ */ new Set(), hn = /* @__PURE__ */ new Set(), or = !1, vr = null, qr = null, Wl = 0;
var tn = null, di = 0, Co = 1, jr = null, Di = /* @__PURE__ */ new WeakMap(), hi = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), H = /* @__PURE__ */ new WeakSet(), zt = class Jl {
  constructor() {
    us(this, H), ne(this, "id", Co++), ne(this, "started", !1), ne(this, "linked", !0), ne(this, "prev", null), ne(this, "next", null), ne(this, "async_deriveds", /* @__PURE__ */ new Map()), ne(this, "current", /* @__PURE__ */ new Map()), ne(this, "previous", /* @__PURE__ */ new Map()), ne(this, "records", null), ne(this, "folded", []), X(this, Di, /* @__PURE__ */ new Map()), X(this, hi, /* @__PURE__ */ new Map()), X(this, Xe, /* @__PURE__ */ new Map()), X(this, qt, []), X(this, ir, null), X(this, Dt, /* @__PURE__ */ new Map()), X(this, Lt, []), X(this, qn, /* @__PURE__ */ new Set()), X(this, On, /* @__PURE__ */ new Set()), ne(this, "is_fork", !1), ne(this, "merged", null), ne(this, "merge_requests", /* @__PURE__ */ new Set()), X(this, pi, !1), X(this, tr, !1), sn === null ? je = sn = this : (sn.next = this, this.prev = sn), sn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (I(H, this, sr).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ae) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (I(H, this, sr).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!ae) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || I(H, this, sr).call(this, n)) return !1;
    for (var r = je; r !== null; r = r.next)
      if (!(r !== this && !f(pi, r))) {
        for (const i of f(Xe, r).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    f(qn, this).add(t), f(On, this).delete(t);
  }
  unskip_effect(t) {
    (f(qn, this).delete(t) || !f(On, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => f(qn, n).has(t)))) && this.revalidate_branch(t), f(On, this).add(t);
  }
  unskip_new_effect(t) {
    f(On, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & 24576) === 0 && !I(H, this, sr).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, Je), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, s = null) {
    var l = this.previous.get(t), a = jo(this, t);
    l === void 0 && (l = a == null ? void 0 : a.previous.get(t), l === void 0 && (t.v !== Pe || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & dn) !== 0,
      assigned: (t.f & mn) !== 0
    }), l !== void 0 && this.previous.set(t, l)), Bt ? Gl(t) : l !== void 0 && (Q == null || Q.reverted_values.set(t, l), Q == null || Q.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : xs(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ss) !== 0
    };
    if (this.current.set(t, o), Ir) {
      var c;
      ((c = Rt) !== null && c !== void 0 ? c : Rt = /* @__PURE__ */ new Set()).add(t);
    }
    D == null || D.set(t, o), r && ai(), Se == null || Se.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && Do(t, o), r || (tn = null, di = 0, this.mark(t, Mt, s), tn = null, Xs && fr.size > 0 && Wo === 0 && Jo());
  }
  deactivate() {
    R = Cr = D = Se = ue = null;
  }
  flush() {
    var t = ri(this.previous);
    try {
      if (I(H, this, Gs).call(this), Pr.size > 0) for (const n of Pr)
        Pr.delete(n), n.linked && !f(tr, n) && I(H, n, Gs).call(n);
    } finally {
      Wl = 0, ji = null, vr = null, qr = null, Q = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    I(H, this, Fl).call(this, f(hi, this));
    for (const n of this.async_deriveds.values()) n.reject(bt);
    I(H, this, Kr).call(this), (t = f(ir, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ae && (ie(pi, this, !0), I(H, this, Oo).call(this), this.linked && this.prev !== null && I(H, this, Lo).call(this));
  }
  increment(t) {
    var n;
    if (ae) {
      var r = (n = f(Xe, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Xe, this).set(t, r + 1);
    }
  }
  decrement(t) {
    ae && (f(qt, this).push(t), !f(tr, this) && (ie(tr, this, !0), Yt(() => {
      ie(tr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Di, this).set(t, st != null && st.size ? st : null);
  }
  ondiscard(t) {
    f(hi, this).set(t, st != null && st.size ? st : null);
  }
  settled() {
    var t;
    return ((t = f(ir, this)) !== null && t !== void 0 ? t : ie(ir, this, El())).promise;
  }
  static ensure() {
    if (R === null) {
      const t = R = new Jl();
      Cr === null && !or && Yt(() => {
        t.started || t.flush();
      });
    }
    return R;
  }
  activate() {
    if (R = this, ue = this, jr !== this.id && (jr = null), !ae) {
      D = Se = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      D = Se = null;
      return;
    }
    D = new Map(this.current), Se = /* @__PURE__ */ new Map();
    for (let t = je; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && I(H, t, Hl).call(t, this)) this.folded.push(t);
        else for (const [n, r] of t.previous) !D.has(n) && ((n.f & 2) !== 0 || !n.equals(r.v)) && D.set(n, r);
  }
  get_record(t) {
    for (var n, r = (n = this.records) === null || n === void 0 ? void 0 : n.get(t), i = this.folded.length; r === void 0 && i--; ) {
      var s;
      r = (s = this.folded[i].records) === null || s === void 0 ? void 0 : s.get(t);
    }
    return r;
  }
  mark(t, n, r = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = mr(), l = i.length;
      if (di += l, di > 1e5 && tn === null && (tn = /* @__PURE__ */ new Set()), tn !== null) {
        if (tn.has(t)) return;
        tn.add(t);
      }
      for (var a = 0; a < l; a++) {
        var o = i[a], c = o.f;
        if (!(!s && o === Z)) {
          var v = (c & Mt) === 0;
          if (Xs && (c & 131072) !== 0)
            this.is_fork || (v && We(o, n), fr.add(o));
          else if ((c & 2) !== 0) {
            v && We(o, n);
            var p = o;
            Se == null || Se.delete(p), this.mark(p, Je, r);
          } else if (v) {
            var h = o;
            (c & 16) !== 0 && Ze !== null && (We(h, n), Ze.add(h)), r !== null ? (We(h, n), r.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (ji = t, ue !== null && ue !== this && t !== Y) {
      I(H, this, Dr).call(this, t, (t.f & 2097152) !== 0 ? n : Je);
      return;
    }
    if (Cr !== this && Y === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        I(H, this, Dr).call(this, t, Je);
        return;
      }
      n = Je;
    }
    I(H, this, Vl).call(this, t, n);
  }
};
Kl = zt;
function Ks() {
  if (!ae) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Xe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function sr(e) {
  return f(qn, this).has(e) || (e.f & 33554432) !== 0 && !f(On, this).has(e);
}
function Po() {
  var e = [];
  for (const i of f(Lt, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, n = !1; t.parent !== null; ) {
        t = t.parent;
        var r = t.f;
        if ((r & 96) !== 0) {
          if ((r & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= Et;
        }
      }
      n || e.push(t);
    }
  return ie(Lt, this, []), e;
}
function Gs() {
  for (var e = this; e !== null; ) e = I(H, e, Io).call(e);
}
function Io() {
  var e;
  if (R = Cr = this, f(qt, this).length > 0) {
    for (const u of f(qt, this)) {
      var t, n = (t = f(Xe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Xe, this).delete(u) : f(Xe, this).set(u, n - 1);
    }
    f(qt, this).length = 0;
  }
  if (Q == null || Q.derived_cache.clear(), ae && this.started && jr !== this.id && I(H, this, zl).call(this, this.current.keys()), this.started = !0, jr = this.id, f(Dt, this).size > 0) {
    for (const [u, m] of f(Dt, this)) I(H, this, Vl).call(this, u, m);
    f(Dt, this).clear();
  }
  this.activate();
  for (var r = vr = [], i = [], s = qr = []; f(Lt, this).length > 0; ) {
    Wl++ > 1e3 && (I(H, this, Kr).call(this), Ro());
    for (const u of I(H, this, Po).call(this)) try {
      I(H, this, Bo).call(this, u, r, i);
    } catch (m) {
      throw Ki(u, !0), I(H, this, Ks).call(this) || this.discard(), m;
    }
    if (f(Lt, this).length > 0) {
      for (const u of i) f(Lt, this).push(u);
      for (const u of r) f(Lt, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (R = null, s.length > 0) {
    var l = Kl.ensure();
    for (const u of s) (u.f & 1024) === 0 && l.schedule(u, Je);
  }
  if (vr = null, qr = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, lt).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, b) => m.id - b.id);
    if (this.merge_requests.clear(), u.length > 0) {
      I(H, this, In).call(this, i), I(H, this, In).call(this, r);
      for (var a = this, o = u.length; o--; ) {
        var c = u[o];
        c !== a && (I(H, c, Ws).call(c, a), a = c);
      }
      return a;
    }
  }
  if (I(H, this, Ks).call(this)) {
    I(H, this, In).call(this, i), I(H, this, In).call(this, r);
    for (const u of f(qn, this)) Ki(u);
    return s.length > 0 ? R : null;
  }
  const v = I(H, this, No).call(this);
  if (v)
    return I(H, this, In).call(this, i), I(H, this, In).call(this, r), I(H, v, Ws).call(v, this), v;
  if (ae && hn.size > 0)
    for (const u of hn) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  I(H, this, Ul).call(this, !0), I(H, this, Fl).call(this, f(Di, this));
  var p = Ir, h = Rt;
  try {
    Ir = !0;
    var g = zs(i);
    ke && Js !== null && Js(), zs(r, g);
  } finally {
    Ir = p, Rt = h;
  }
  (e = f(ir, this)) === null || e === void 0 || e.resolve();
  var _ = R;
  if (f(Xe, this).size === 0 && (f(Lt, this).length === 0 || _ !== null) && I(H, this, Kr).call(this), ae && this.commit_writes(), _ !== null && Q !== null)
    for (const [u, m] of Q.reverted_values) {
      var w;
      ((w = _.previous.get(u)) === null || w === void 0 ? void 0 : w.wv) !== m.wv && Q.reverted_values.delete(u);
    }
  return _;
}
function zl(e) {
  if (ae) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const l of t) {
      var r = l.reactions;
      if (r !== null)
        for (const a of r) {
          var i = a.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && We(a, Je), t.add(a);
            continue;
          }
          var s = a;
          n.has(s) || (n.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, Je));
        }
    }
  }
}
function Bo(e, t, n) {
  e.f ^= Et;
  for (var r = e.first; r !== null; ) {
    var i = r.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || I(H, this, sr).call(this, r)) && r.fn !== null) {
      s ? r.f ^= Et : (i & 4) !== 0 ? t.push(r) : ae && (i & 16777224) !== 0 ? n.push(r) : oi(r) && Jn(r);
      var l = r.first;
      if (l !== null) {
        r = l;
        continue;
      }
    }
    for (; r !== null; ) {
      var a = r.next;
      if (a !== null) {
        r = a;
        break;
      }
      r = r.parent;
    }
  }
}
function No() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && I(H, this, Hl).call(this, e)) return e;
  return null;
}
function Hl(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Ws(e) {
  var t;
  for (const o of e.merge_requests) this.merge_requests.add(o);
  e.merge_requests.clear();
  for (const [o, c] of e.current) {
    if (!this.previous.has(o)) {
      const v = e.previous.get(o);
      v && this.previous.set(o, v);
    }
    this.current.set(o, c);
  }
  for (const [o, c] of e.async_deriveds) {
    const v = this.async_deriveds.get(o);
    v && v !== c && c.promise.then(v.resolve, v.reject), this.async_deriveds.set(o, c);
  }
  for (const [o, c] of (t = e.records) !== null && t !== void 0 ? t : []) if ((o.f & 16) === 0) {
    var n, r, i, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, c), (i = e.records) === null || i === void 0 || i.delete(o), Fr(o, s);
  }
  if (e.async_deriveds.clear(), f(Xe, e).size > 0) {
    for (const [o, c] of f(Xe, e)) {
      var l;
      f(Xe, this).set(o, ((l = f(Xe, this).get(o)) !== null && l !== void 0 ? l : 0) + c);
    }
    f(Xe, e).clear();
  }
  if (f(qt, e).length > 0) {
    for (const o of f(qt, e)) f(qt, this).push(o);
    f(qt, e).length = 0;
  }
  if (f(Dt, e).size > 0) {
    for (const [o, c] of f(Dt, e)) I(H, this, Dr).call(this, o, c);
    f(Dt, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, I(H, e, Kr).call(e);
}
function Dr(e, t) {
  (t === 2048 || f(Dt, this).get(e) !== 2048) && f(Dt, this).set(e, t);
}
function In(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (Mt | Je);
    r !== 0 && (I(H, this, Dr).call(this, n, n.dv === null ? Je : r), We(n, Et));
  }
}
function Oo() {
  if (ae) {
    for (let i = je; i !== null; i = i.next)
      if (i !== this) {
        var e = i.id < this.id, t = [];
        for (const [s, l] of this.current) {
          var n = i.current.get(s);
          if (n !== void 0)
            if (e && l.v !== n.v && !n.async) i.current.set(s, l);
            else continue;
          t.push(s);
        }
        if (!(!i.started || i.current.size === 0)) {
          var r = !0;
          for (const s of i.current.keys()) if (!this.current.has(s)) {
            r = !1;
            break;
          }
          r && e ? i.discard() : t.length > 0 && (I(H, i, zl).call(i, t), Pr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Fl(e) {
  ui(() => {
    for (const [n, r] of e) {
      if (r === null) {
        n(this);
        continue;
      }
      var t = ri();
      for (const [i, s] of r) t.reverted_values.has(i) && t.reverted_values.set(i, s);
      try {
        n(this);
      } finally {
        Q = t.parent;
      }
    }
  }), e.clear();
}
function Vl(e, t) {
  (e.f & 2048) === 0 && We(e, t), f(Lt, this).push(e);
}
function Ul(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, l] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && Wi(l) && !Wi(s);
        if (e && !n && (ma(s, l), (s.f & 4194304) !== 0))
          for (let a = je; a !== null; a = a.next) {
            var r;
            if (a !== this && !(!((r = a.records) === null || r === void 0) && r.has(s))) {
              var i;
              (i = a.async_deriveds.get(s)) === null || i === void 0 || i.reject(bt);
            }
          }
        Eu(s);
      }
      Fr(s, l);
    }
  }
}
function Lo() {
  if (ae) {
    var e = this.prev, t = je;
    e.next = this.next, this.next === null ? sn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = je = this, this.id = t.id - 1;
  }
}
function Kr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? je = t : e.next = t, t === null ? sn = e : t.prev = e, this.linked = !1, I(H, this, Ul).call(this);
  }
}
var Js = null;
function vs(e) {
  var t = or, n = ue !== R ? ue : null;
  or = !0;
  try {
    var r;
    for (e && (vs(), r = e()); ; ) {
      if (bo(), R === null) return r;
      R.flush();
    }
  } finally {
    or = t, ue = n;
  }
}
function Ro() {
  if (0) {
    var e;
    for (const r of R.current.keys()) {
      var t;
      for (const [i, s] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    vo();
  } catch (r) {
    $t(r, ji);
  }
}
var Ir = !1, Rt = null, Ze = null, st = null;
function qo(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function zs(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && !(R != null && R.is_skipped(i)) && !qo(i) && oi(i)) {
      Ze = /* @__PURE__ */ new Set();
      var s = hr;
      if (Jn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && sa(i), (Ze == null ? void 0 : Ze.size) > 0) {
        var l = Q;
        t !== null && ri(t);
        var a = st;
        st = new Map(t);
        try {
          for (const v of Ze) {
            if ((v.f & 24576) !== 0 || R != null && R.is_skipped(v)) continue;
            const p = [v];
            let h = v.parent;
            for (; h !== null; )
              Ze.has(h) && (Ze.delete(h), p.push(h)), h = h.parent;
            for (let g = p.length - 1; g >= 0; g--) {
              const _ = p[g];
              (_.f & 24576) !== 0 || R != null && R.is_skipped(_) || Jn(_);
            }
          }
        } finally {
          st = a, Ze == null || Ze.clear(), Q = l;
        }
      }
      if (hr !== s && R !== null && Rt !== null) for (const v of Rt) {
        var o = R.current.get(v);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(v, o);
        }
      }
    }
    Rt == null || Rt.clear();
  }
  return Ze = null, t;
}
function jo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Do(e, t) {
  ai(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | dn : e.f & ~dn, (e.f & 2) !== 0 && (e.f |= mn, gr(e));
}
function Ko(e) {
  var t = D, n = Se, r = ue;
  D = Se = ue = null;
  try {
    e();
  } finally {
    D = t, Se = n, ue = r;
  }
}
function Ki(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    We(e, Et);
    for (var n = e.first; n !== null; )
      Ki(n, t), n = n.next;
  }
}
function Hs(e, t) {
  return e.label = t, Go(e.v, t), e;
}
function Go(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[eo];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var fr = /* @__PURE__ */ new Set();
var Wo = 0;
function dr(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Cl,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const n = dr(e, t);
  return ca(n), n;
}
// @__NO_SIDE_EFFECTS__
function fs(e, t = !1, n = !0) {
  const r = dr(e);
  if (t || (r.equals = Il), as && n && Ae !== null && Ae.l !== null) {
    var i, s;
    ((s = (i = Ae.l).s) !== null && s !== void 0 ? s : i.s = []).push(r);
  }
  return r;
}
function Br(e) {
  Y !== null && (!vt || (Y.f & 131072) !== 0) && mr() && (Y.f & 4325394) !== 0 && (ht === null || !ht.has(e)) && _o();
}
function L(e, t, n = !1) {
  return Br(e), Ut(e, t, n);
}
function Ut(e, t, n = !1) {
  let r = n ? kt(t) : t;
  return Gr(e, r, qr);
}
function Gr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = D == null ? void 0 : D.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = zt.ensure();
    if ((e.f & 67110914) === 2050 && ni(e), s.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || Z !== null))
      var l, a, o;
    mr() && Z !== null && (Z.f & 1024) !== 0 && (Z.f & 96) === 0 && (it === null ? mu([e]) : it.push(e));
  } else Bt && Gl(e);
  return t;
}
function Jo() {
  Ko(zo);
}
function zo() {
  for (const e of fr) {
    (e.f & 1024) !== 0 && We(e, Je);
    let t;
    try {
      t = oi(e);
    } catch (n) {
      t = !0;
    }
    t && Jn(e);
  }
  fr.clear();
}
function Fs(e) {
  Ut(e, e.v + 1);
}
var Ho = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function _i(e) {
  var t;
  return ((t = D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Vs(e) {
  var t, n = Bt && e.wv <= li ? Q == null ? void 0 : Q.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v;
}
function kt(e) {
  if (typeof e != "object" || e === null || Tr in e || Al in e) return e;
  const t = ns(e);
  if (t !== Tl && t !== Fa) return e;
  var n = /* @__PURE__ */ new Map(), r = ts(e), i = /* @__PURE__ */ le(0), s = null, l = vn, a = (h) => {
    if (vn === l) return h();
    var g = Y, _ = vn;
    ot(null), el(l);
    var w = h();
    return ot(g), el(_), w;
  };
  r && n.set("length", /* @__PURE__ */ le(e.length, s));
  var o = "";
  let c = !1;
  function v(h) {
    if (!c) {
      c = !0, o = h, Hs(i, `${o} version`);
      for (const [g, _] of n) Hs(_, Fo(o, g));
      c = !1;
    }
  }
  var p = (h, g) => a(() => {
    var _ = g != null && g.writable ? g.value : Pe, w = /* @__PURE__ */ le(_, s);
    try {
      w.v = kt(_);
    } catch (u) {
    }
    return w;
  });
  return new Proxy(e, {
    defineProperty(h, g, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && ho(), Br(i);
      var w = n.get(g);
      return w === void 0 ? a(() => {
        var u = /* @__PURE__ */ le(_.value, s);
        return n.set(g, u), u;
      }) : Ut(w, _.value, !0), !0;
    },
    deleteProperty(h, g) {
      Br(i);
      var _ = n.get(g);
      return _ === void 0 && g in h && (_ = p(g, rn(h, g)), n.set(g, _)), _ !== void 0 && (Ut(_, Pe), Fs(i)), !0;
    },
    get(h, g, _) {
      var w;
      if (g === Tr) return e;
      var u = n.get(g), m = g in h;
      if (u === void 0 && (!m || !((w = rn(h, g)) === null || w === void 0) && w.writable) && (u = a(() => {
        var E = kt(m ? h[g] : Pe), T = /* @__PURE__ */ le(E, s);
        return T;
      }), n.set(g, u)), u !== void 0) {
        var b = d(u);
        return b === Pe ? void 0 : b;
      }
      return Reflect.get(h, g, _);
    },
    getOwnPropertyDescriptor(h, g) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, h, g);
      var w = Reflect.getOwnPropertyDescriptor(h, g), u = n.get(g);
      if (u !== void 0) {
        var m = d(u);
        if (m === Pe) return;
        if (w && "value" in w) w.value = m;
        else return {
          enumerable: !0,
          configurable: !0,
          value: m,
          writable: !0
        };
      }
      return w;
    },
    has(h, g) {
      var _;
      if (g === Tr) return !0;
      var w = n.get(g), u = w === void 0 && Reflect.has(h, g);
      return w !== void 0 || (Z !== null || Y !== null) && (!u || !((_ = rn(h, g)) === null || _ === void 0) && _.writable) ? (w === void 0 && (w = a(() => {
        var m = u ? kt(h[g]) : Pe, b = /* @__PURE__ */ le(m, s);
        return b;
      }), n.set(g, w)), d(w) !== Pe) : u;
    },
    set(h, g, _, w) {
      Br(i);
      var u = n.get(g), m = g in h;
      if (r && g === "length") for (var b = _; b < _i(u); b += 1) {
        var E = n.get(b + "");
        E === void 0 && b in h && (E = p(b + "", rn(h, b)), n.set(b + "", E)), E !== void 0 && Ut(E, Pe);
      }
      var T = rn(h, g);
      if (u === void 0)
        (!m || T != null && T.writable) && (u = p(g, T), Ut(u, kt(_)), n.set(g, u));
      else {
        m = _i(u) !== Pe;
        var k = a(() => kt(_));
        Ut(u, k);
      }
      if (T != null && T.set && T.set.call(w, _), !m) {
        if (r && typeof g == "string") {
          var G = n.get("length"), J = Number(g);
          Number.isInteger(J) && J >= _i(G) && Ut(G, J + 1);
        }
        Fs(i);
      }
      return !0;
    },
    ownKeys(h) {
      d(i);
      var g = Reflect.ownKeys(h).filter((u) => {
        var m = n.get(u);
        return m === void 0 || Vs(m) !== Pe;
      });
      for (var [_, w] of n) Vs(w) !== Pe && !(_ in h) && g.push(_);
      return g;
    },
    setPrototypeOf() {
      po();
    }
  });
}
function Fo(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Ho.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Us, Vo;
var Xl = Nl, Yl = Nl;
function Uo() {
  if (Us === void 0) {
    Us = window, Vo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Xl = rn(t, "firstChild").get, Yl = rn(t, "nextSibling").get, js(e) && (e[Oi] = void 0, e[Ni] = null, e[to] = void 0, e.__e = void 0), js(n) && (n[Er] = void 0);
  }
}
function Wr() {
  return x ? x.createText("") : document.createTextNode("");
}
function pn() {
  return x ? x.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
  return x ? x.getFirstChild(e) : Xl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ct(e) {
  return x ? x.getNextSibling(e) : Yl.call(e);
}
function P(e, t) {
  if (!U) return /* @__PURE__ */ Gt(e);
  var n = /* @__PURE__ */ Gt(se);
  if (n === null) n = pt(se, Wr());
  else if (t && Pt(n) !== 3) {
    var r = Wr();
    return yn(n, r), Ye(r), r;
  }
  return t && ps(n), Ye(n), n;
}
function _n(e, t = !1) {
  if (!U) {
    var n = /* @__PURE__ */ Gt(e);
    return Yo(n) && kn(n) === "" ? /* @__PURE__ */ Ct(n) : n;
  }
  if (t) {
    if (Pt(se) !== 3) {
      var r = Wr();
      return se && yn(se, r), Ye(r), r;
    }
    ps(se);
  }
  return se;
}
function be(e, t = !1) {
  if (!U) return /* @__PURE__ */ Gt(e);
  var n = P(e, t);
  return C(e), n;
}
function S(e, t = 1, n = !1) {
  let r = U ? se : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ Ct(r);
  if (!U) return r;
  if (n) {
    if (Pt(r) !== 3) {
      var s = Wr();
      return r === null ? i && Qo(i, s) : yn(r, s), Ye(s), s;
    }
    ps(r);
  }
  return Ye(r), r;
}
function ds(e) {
  if (x) {
    for (var t = x.getFirstChild(e); t !== null; ) {
      var n = x.getNextSibling(t);
      x.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function Ql() {
  return !ae && st === null ? !1 : (Z.f & is) !== 0;
}
function Zl(e, t, n) {
  return x ? x.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function gn() {
  return x ? x.createFragment() : document.createDocumentFragment();
}
function Xo(e = "") {
  return x ? x.createComment(e) : document.createComment(e);
}
function hs(e, t, n = "") {
  if (x) {
    x.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function ps(e) {
  if (x || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Pt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Yo(e) {
  return x ? !!e && Pt(e) === 8 : e instanceof Comment;
}
function Pt(e) {
  if (e != null) {
    if (x) {
      const t = x.getNodeType(e);
      return ro[t];
    }
    return e.nodeType;
  }
}
function _s(e) {
  return x ? "" : e.nodeName;
}
function ea(e) {
  return x ? x.getLastChild(e) : e.lastChild;
}
function ta(e) {
  return x ? x.getParent(e) : e.parentNode;
}
function pt(e, t) {
  return x ? (x.insert(e, t, null), t) : e.appendChild(t);
}
function yn(e, t) {
  if (x) {
    var n = x.getParent(e);
    x.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Qo(e, t) {
  if (x) {
    var n = x.getParent(e), r = x.getNextSibling(e);
    x.insert(n, t, r);
    return;
  }
  e.after(t);
}
function gs(e) {
  if (x) {
    x.remove(e);
    return;
  }
  e.remove();
}
function Zo(e, t) {
  return x ? (x.remove(t), t) : e.removeChild(t);
}
function eu(e, t) {
  if (x) {
    x.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function kn(e) {
  return x ? x.getText(e) : e.nodeValue;
}
function ms(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function tu(e, t) {
  if (x) {
    ms(x, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function nu(e, t) {
  if (x) {
    ms(x, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ii(e, t) {
  return x ? x.getAttribute(e, t) : e.getAttribute(t);
}
function ws(e, t) {
  if (x) {
    x.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Gi(e, t) {
  return x ? x.hasAttribute(e, t) : e.hasAttribute(t);
}
function ru(e, t) {
  x && Bl("innerHTML"), e.innerHTML = t;
}
function iu(e, t) {
  return x && Bl("importNode"), document.importNode(e, t);
}
function na(e, t, n, r) {
  if (x) {
    x.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function su(e, t, n, r) {
  if (x) {
    x.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function lu(e, t, n) {
  e.classList.toggle(t, n);
}
function au(e) {
  var t = Z;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  $t(e, t);
}
function $t(e, t) {
  if (e === Xt) throw e;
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
function ou(e) {
  Z === null && (Y === null && co(e), uo()), Bt && oo(e);
}
function uu(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function It(e, t) {
  var n = Z;
  n !== null && (n.f & 8192) !== 0 && (e |= rs);
  var r = {
    ctx: Ae,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Mt | 512,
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
    r: x
  }, i = r;
  if ((e & 4) !== 0)
    vr !== null ? vr.push(r) : zt.ensure().schedule(r, Mt);
  else if (t !== null) {
    try {
      Jn(r);
    } catch (a) {
      throw ze(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Zr));
  }
  if (i !== null && (i.parent = n, n !== null && uu(i, n), Y !== null && (Y.f & 2) !== 0 && (e & 64) === 0)) {
    var s, l = Y;
    ((s = l.effects) !== null && s !== void 0 ? s : l.effects = []).push(i);
  }
  return r;
}
function cu() {
  return Y !== null && !vt;
}
function bs(e) {
  const t = It(8, null);
  return We(t, Et), t.teardown = e, t;
}
function Re(e) {
  ou("$effect");
  var t = Z.f;
  if (!Y && (t & 32) !== 0 && Ae !== null && !Ae.i) {
    var n, r = Ae;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return ra(e);
}
function ra(e) {
  return It(4 | Ya, e);
}
var Xs = !1;
function vu(e) {
  zt.ensure();
  const t = It(64 | Hn, e);
  return () => {
    ze(t);
  };
}
function fu(e) {
  zt.ensure();
  const t = It(64 | Hn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Fn(t, () => {
      ze(t), r(void 0);
    }) : (ze(t), r(void 0));
  });
}
function du(e) {
  return It(4, e);
}
function hu(e) {
  return It(ss | Hn, e);
}
function ys(e, t = 0) {
  return It(8 | t, e);
}
function pe(e, t = [], n = [], r = []) {
  ko(r, t, n, (i) => {
    It(8, () => {
      e(...i.map(d));
    });
  });
}
function si(e, t = 0) {
  var n = It(16 | t, e);
  return n;
}
function nt(e) {
  return It(32 | Hn, e);
}
function ia(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Bt, r = li, i = Q, s = Y;
    Zs(!0), ot(null);
    try {
      t.call(null);
    } catch (l) {
      $t(l, e.parent);
    } finally {
      Zs(n, r), qi(i), ot(s);
    }
  }
}
function ks(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Es(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : ze(n, t), n = r;
  }
}
function pu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && ze(t), t = n;
  }
}
function ze(e, t = !0) {
  var n = !1, r = ke ? Wt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (_u(e.nodes.start, e.nodes.end), n = !0), e.f |= Bi, ks(e, t && !n), Ms(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const l of i) l.stop();
    ia(e);
  } finally {
    ke && Jt(r);
  }
  e.f ^= Bi, e.f |= Ml;
  var s = e.parent;
  s !== null && s.first !== null && sa(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function _u(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Ct(e);
    gs(e), e = n;
  }
}
function sa(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Fn(e, t, n = !0) {
  var r = [];
  e.f |= 256, la(e, r, !0);
  var i = () => {
    n && ze(e), t && t();
  }, s = r.length;
  if (s > 0) {
    var l = Q, a = () => {
      if (!--s) {
        var c = Q;
        try {
          l && (l.derived_cache.clear(), qi(l)), i();
        } finally {
          l && qi(c);
        }
      }
    };
    for (var o of r) o.out(a);
  } else i();
}
function la(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= rs;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r) (a.is_global || n) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var l = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        la(i, t, l ? n : !1);
      }
      i = s;
    }
  }
}
function Jr(e) {
  e.f &= -257, aa(e, !0);
}
function aa(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= rs;
    var r = ae && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && zt.ensure().schedule(e, Je);
    for (var i = e.first; i !== null; ) {
      var s = i.next, l = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      aa(i, l ? t : !1), i = s;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a) (o.is_global || t) && o.in();
  }
}
function Ss(e, t) {
  if (e.nodes) {
    var n = ke ? Wt(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var s = r === i ? null : /* @__PURE__ */ Ct(r);
        pt(t, r), r = s;
      }
    } finally {
      ke && Jt(n);
    }
  }
}
var gi = null;
function Ys(e) {
  U && /* @__PURE__ */ Gt(e) !== null && ds(e);
}
var Qs = !1;
function oa() {
  Qs || (Qs = !0, na(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[ar]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function zr(e) {
  var t = Y, n = Z;
  ot(null), At(null);
  try {
    return e();
  } finally {
    ot(t), At(n);
  }
}
function gu(e, t, n, r = n) {
  e.addEventListener(t, () => zr(n));
  const i = e[ar];
  i ? e[ar] = () => {
    i(), r(!0);
  } : e[ar] = () => r(!0), oa();
}
var Bt = !1, li = 0;
function Zs(e, t = hr) {
  Bt = e, li = t;
}
var ua = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Y = null, vt = !1;
function ot(e) {
  Y = e;
}
var Z = null;
function At(e) {
  Z = e;
}
var ht = null;
function ca(e) {
  if (Y !== null && (!ae && (Y.f & 2097152) !== 0 || (Y.f & 2) !== 0)) {
    var t;
    ((t = ht) !== null && t !== void 0 ? t : ht = /* @__PURE__ */ new Set()).add(e);
  }
}
var xe = null, tt = 0, Kt = null, it = null;
function mu(e) {
  it = e;
}
var hr = 1, an = 0, vn = an;
function el(e) {
  vn = e;
}
var Tt = 0, Ie = null, pr = 0;
function ai() {
  Tt !== 0 && (Ie == null || Ie.clear(), pr++);
}
function wu() {
  Tt = 0, Ie = null;
}
function bu(e) {
  if (Ie !== null) {
    var t = Ie.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function yu(e, t, n) {
  Ie !== null && n === pr && Ie.set(e, {
    entry: t,
    wv: t.wv
  });
}
function xs(e = !1) {
  return e || ai(), ++hr;
}
function va(e) {
  var t;
  return D === null ? (cr(e), e.wv) : (e.f & 2) !== 0 ? Rr(e).wv : ((t = D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Hr(e, t) {
  if (e !== null) {
    if (Tt !== 0 && D !== null) {
      var n;
      Tt += t.length, Tt > 1e5 && ((n = Ie) !== null && n !== void 0 || (Ie = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (va(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function $s(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (va(i) > t) return !0;
      continue;
    }
    var s = i;
    if (D === null ? cr(i) : s = Rr(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if ($s(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function fa(e) {
  return (e.f & 4194320) !== 0 && (ue == null ? void 0 : ue.get_record(e)) || e;
}
function oi(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if ($s(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = fa(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (D === null) {
      var s = Tt !== 0, l = pr;
      if (s && (Tt += i.length, Tt > 1e5)) {
        var a;
        if ((a = Ie) !== null && a !== void 0 || (Ie = /* @__PURE__ */ new Map()), (t & 512) === 0 && Ie.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var v = r[o];
        if (cr(v), v.wv !== i[o]) return !0;
      }
      s && (t & 514) === 2 && l === pr && (Ie == null || Ie.set(e, null));
    } else if (!Hr(r, i)) return !0;
  }
  return (t & 512) !== 0 && We(e, Et), !1;
}
function da(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!ae && ht !== null && ht.has(e)))
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if ((s.f & 2) !== 0) {
        var l, a = s;
        if ((l = n) !== null && l !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), da(a, t, n);
      } else t === s && R.schedule(t, n === void 0 ? Mt : Je);
    }
}
var Be = null, _t = !1;
function Qt(e) {
  _t && e && zr(() => e.abort(Li));
}
function Fr(e, t, n = !1) {
  if (!(!_t || !(t != null && t.ac))) {
    for (var r = je; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === ue || Ts(R, r)))) return;
    }
    Qt(t.ac), t.ac = null;
  }
}
function ku(e, t) {
  var n, r = R, i = (t & 2) !== 0;
  if (!(i && Bt)) {
    var s = r === null || !r.is_fork;
    Fr(e, ue == null || (n = ue.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? D === null || s && Wi(e) : s) && Qt(e.ac);
    for (var l = je; l !== null; l = l.next) {
      var a;
      Ts(r, l) && Fr(e, (a = l.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function ha(e) {
  Qt(e.ac), e.ac = Be;
}
function Wi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Ts(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (D === null || t.previous.size === 0 || e.folded.includes(t));
}
function Es(e) {
  if (!_t || (e.f & 134217728) === 0) return !1;
  e.f ^= Qa, Qt(e.ac), e.ac = null;
  for (var t = je; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (Qt(r.ac), r.ac = null);
  }
  return !0;
}
function Su(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ue !== null && ue === R;
}
function pa(e) {
  const t = R;
  var n = xe, r = tt, i = Kt, s = it, l = Y, a = ht, o = Ae, c = vt, v = vn, p = e.f;
  xe = null, tt = 0, Kt = null, it = null, Y = (p & 96) === 0 ? e : null, ht = null, Wn(e.ctx), vt = !1, vn = ++an;
  var h = Be;
  Be = null, _t && (p & 134217728) !== 0 && ku(e, p);
  try {
    e.f |= Ds;
    var g = e.fn, _ = g();
    if (e.f |= is, tl(e, p, _, !1), mr() && it !== null && !vt && (xe !== null || tt > 0) && (e.f & 6146) === 0) for (var w = 0; w < it.length; w++) da(it[w], e);
    if (l !== null && l !== e) {
      if (an++, l.deps !== null) for (let b = 0; b < r; b += 1) l.deps[b].rv = an;
      if (n !== null) for (const b of n) b.rv = an;
      it !== null && (s === null ? s = it : s.push(...it));
    }
    return _;
  } catch (b) {
    var u = b;
    try {
      u = au(b);
    } finally {
      tl(e, p, u, u === b);
    }
    return u;
  } finally {
    var m = Be == null ? void 0 : Be.signal;
    _t && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (R !== null) {
        const b = lt(t);
        b !== R && b.linked && !b.is_fork && R.merge_requests.add(b);
      }
    }), e.f ^= Ds, xe = n, tt = r, Kt = i, it = s, Y = l, ht = a, Wn(o), vt = c, vn = v, Be = h;
  }
}
function tl(e, t, n, r) {
  var i = e.deps, s = tt + (xe === null ? 0 : xe.length), l = e.dv;
  if ((e.f & 16384) !== 0) {
    Qt(Be);
    return;
  }
  if (_t && Be !== null && (e.f & 134217728) === 0 && (Qt(Be), Be = null), (t & 2) !== 0 && Bt) {
    for (var a = 0, o = 0; o < s; o++) {
      var c = o < tt ? i[o] : xe[o - tt];
      a = Math.max(a, Sa(c));
    }
    ua = {
      v: n,
      wv: a,
      e: r,
      assigned: (t & mn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && D === null && je !== null && je.next !== null && ga(e, t), xe === null && D === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < s; v++) l[v] = i[v].wv;
    l.length !== s && (l.length = s), (t & 2) !== 0 && _a(e, n, r), _t && (e.ac || Be) && ha(e);
    return;
  }
  xu(e, t, s, n, r);
}
function _a(e, t, n) {
  var r = e.f & ~mn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = xs(!0), r = n ? r | dn : r & ~dn), e.f = r, gr(e);
}
function xu(e, t, n, r, i) {
  var s = Su(t);
  if (D !== null && (t & 2) !== 0) {
    var l = D.get(e);
    l !== void 0 && l.wv !== e.wv && (s = !0);
  }
  var a = e.deps, o = a;
  if (xe !== null || tt !== (a == null ? void 0 : a.length)) {
    var c;
    o = tt === 0 ? xe : a.slice(0, tt).concat((c = xe) !== null && c !== void 0 ? c : []);
  }
  for (var v = !s && D === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    v[p] = $u(h), D !== null && (t & 2) !== 0 && (v[p] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  v.length !== n && (v.length = n), !s && D !== null && (t & 2) !== 0 && ga(e, t);
  var g = s || wa(e), _ = cu() && (e.f & 512) !== 0, w = e.edges;
  if (s && w !== null) {
    if (xe !== null) {
      e.edges = w = w.slice();
      for (h of xe) if (!zn.call(w, h)) {
        var u, m;
        w.push(h), _ && ((m = (u = h).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!g && w === a) {
    if (w !== null) for (p = tt; p < w.length; p++) Vr(e, w[p]);
    if (_ && xe !== null) {
      var b, E;
      for (h of xe) ((E = (b = h).reactions) !== null && E !== void 0 ? E : b.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var T, k = new Set(o);
    if (g) for (var G = je; G !== null; G = G.next) {
      var J, q;
      for (h of (J = (q = G.records) === null || q === void 0 || (q = q.get(e)) === null || q === void 0 ? void 0 : q.deps) !== null && J !== void 0 ? J : []) k.add(h);
    }
    var oe = g ? Array.from(k) : o;
    for (h of (T = w) !== null && T !== void 0 ? T : []) k.delete(h) || Vr(e, h);
    if (_) {
      var _e, fe;
      for (h of k) ((fe = (_e = h).reactions) !== null && fe !== void 0 ? fe : _e.reactions = []).push(e);
    }
    e.edges = oe;
  }
  if (s) {
    var ye, te = ue;
    ((ye = te.records) !== null && ye !== void 0 ? ye : te.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: Tu(e, te, r, i),
      ac: Be
    } : {
      deps: o,
      dv: v,
      ac: Be
    });
  } else if (e.deps = o, e.dv = v, _t && (e.ac || Be) && ha(e), (t & 2) !== 0) {
    var y;
    _a(e, r, i), ue == null || (y = ue.records) === null || y === void 0 || y.delete(e);
  }
}
function ga(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = _t ? e.ac : null, s = i !== null && R !== null && R.is_fork && !i.signal.aborted, l = je; l !== null; l = l.next) {
      var a;
      if (l !== ue && !(!((a = l.records) === null || a === void 0) && a.has(e)) && (i === null || s || Ts(R, l))) {
        var o, c, v;
        (o = r) !== null && o !== void 0 || (r = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((v = (c = l).records) !== null && v !== void 0 ? v : c.records = /* @__PURE__ */ new Map()).set(e, r);
      }
    }
    s && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function $u(e) {
  var t;
  if (D === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = Se.get(e);
    return r !== void 0 ? r.wv : (n = Kt == null ? void 0 : Kt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Tu(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return xs(!0);
}
function ma(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | dn : r.f & ~dn) & ~mn, gr(r);
  }
  _t && Qt(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function wa(e) {
  for (var t = je; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Eu(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || wa(e))) {
    for (var r of t) (n === null || !zn.call(n, r)) && Vr(e, r);
    e.edges = n;
  }
}
function ba(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  zn.call(r, t) || r.push(t);
}
function Vr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = za.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (xe === null || !zn.call(xe, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Se == null || Se.delete(s)), s.v !== Pe && gr(s), _t && Es(s)) {
      var l;
      ai(), We(s, Mt), s.dv = null;
      for (var a = je; a !== null; a = a.next) (l = a.records) === null || l === void 0 || l.delete(s);
      Se == null || Se.delete(s);
    }
    Ao(s), Ms(s);
  }
}
function Ms(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Vr(e, t[n]);
}
function Jn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    We(e, Et);
    var n = Z;
    Z = e;
    var r = ke ? Wt(e.r) : null;
    if (0)
      var i, s, l;
    try {
      (t & 16777232) !== 0 ? pu(e) : ks(e), ia(e);
      var a = pa(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = hr, 0)
        for (var o of e.edges) ;
    } finally {
      Z = n, ke && Jt(r);
    }
  }
}
async function Mu() {
  if (ae) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), vs();
}
function d(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  gi == null || gi.add(e);
  var i = null;
  if (Y !== null && !vt && !(Z !== null && (Z.f & 16384) !== 0) && (ht === null || !ht.has(e))) {
    r = n && (e.f & 512) === 0 && (Y.f & 512) !== 0;
    var s = Y.deps;
    if ((Y.f & 2097152) !== 0)
      e.rv < an && (e.rv = an, xe === null && s !== null && s[tt] === e ? tt++ : xe === null ? xe = [e] : xe.push(e));
    else {
      i = Y;
      var l = Y.edges;
      (l === null || !zn.call(l, e)) && (Y.edges = l === null ? [e] : [...l, e]), ba(e, Y);
    }
  }
  if (0) {
    if (!vt && ue === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !vt && tracing_expressions !== null && Y !== null && tracing_expressions.reaction === Y && !e.trace) {
      if (a)
        var o, c;
    }
  }
  if (Bt) {
    var v = ka(e);
    if (v !== void 0) {
      if (v.e) throw v.v;
      return v.v;
    }
  }
  var p;
  if (n) {
    var h = e, g = (h.f & is) === 0;
    if (r && (h.f |= 512), (t & 512) === 0 && !g && Tt === 0) {
      Tt = 1;
      try {
        D === null ? cr(h) : p = Rr(h);
      } finally {
        wu();
      }
    } else D === null ? cr(h) : p = Rr(h);
    if (p !== void 0 && (h.f & 512) === 0 && Y !== null && !vt && (Y.f & 2097152) !== 0) {
      var _, w = ((_ = Kt) !== null && _ !== void 0 ? _ : Kt = /* @__PURE__ */ new Map()).get(h);
      Kt.set(h, w === void 0 || w === p.wv ? p.wv : -1);
    }
    r && !g && (Dl(h), ya(h));
  } else D !== null && (p = D.get(e));
  if (i !== null && Au(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Au(e, t, n) {
  var r = fa(e), i = r.deps;
  r.dv !== null && (i === null || !zn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function ya(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ba(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Dl(t), ya(t));
}
function ka(e) {
  var t, n, r, i = e.wv > li || Q == null ? void 0 : Q.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var s = e, l = (Q != null ? Q : ri()).derived_cache, a = l.get(s);
  if (a !== void 0) return a;
  var o = i != null ? i : D == null ? void 0 : D.get(s), c = o === void 0 ? (s.f & mn) !== 0 : o.assigned, v = o === void 0 && !c ? s.dv : null, p = (t = s.deps) !== null && t !== void 0 ? t : [], h = c || v !== null, g = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : p.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var _ = 0; h && _ < g; _++) {
    var w = Sa(p[_]);
    h = v === null ? w <= o.wv : w === v[_];
  }
  return h ? a = o : (ni(s), a = ua, o.wv < a.wv && !o.e && !a.e && s.equals.call(o, a.v) && (a.wv = o.wv)), l.set(s, a), a;
}
function Sa(e) {
  var t, n;
  return ((t = (n = ka(e)) !== null && n !== void 0 ? n : D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function ui(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
  }
}
var Cu = [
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
], Pv = [
  ...Cu,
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
], Pu = ["touchstart", "touchmove"];
function Iu(e) {
  return Pu.includes(e);
}
var Bu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Iv = [
  ...Bu,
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
], jn = /* @__PURE__ */ Symbol("events"), Nr = /* @__PURE__ */ Symbol("propagation stopped at"), xa = /* @__PURE__ */ new Set(), Ji = /* @__PURE__ */ new Set();
function Nu(e, t, n, r = {}) {
  var i = x != null;
  function s(...l) {
    if (i) return zr(() => n == null ? void 0 : n.apply(this, l));
    var a = l[0];
    if (r.capture || zi.call(t, a), r.capture || a[Nr] !== t) return zr(() => n == null ? void 0 : n.call(this, a));
  }
  return na(t, e, s, r), s;
}
function $a(e, t, n, r, i) {
  var s = {
    capture: r,
    passive: i
  }, l = Nu(e, t, n, s);
  x == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && bs(() => {
    su(t, e, l, s);
  });
}
function j(e, t, n) {
  var r;
  ((r = t[jn]) !== null && r !== void 0 ? r : t[jn] = {})[e] = n;
}
function Vn(e) {
  for (var t = 0; t < e.length; t++) xa.add(e[t]);
  for (var n of Ji) n(e);
}
var Sr = /* @__PURE__ */ new Map();
function Ou(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if (!t.has(s)) {
        t.add(s);
        var l = Iu(s);
        for (const c of [e, document]) {
          var a = Sr.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), Sr.set(c, a));
          var o = a.get(s);
          o === void 0 ? (c.addEventListener(s, zi, { passive: l }), a.set(s, 1)) : a.set(s, o + 1);
        }
      }
    }
  };
  return n(Yr(xa)), Ji.add(n), () => {
    for (var r of t) for (const l of [e, document]) {
      var i = Sr.get(l), s = i.get(r);
      --s == 0 ? (l.removeEventListener(r, zi), i.delete(r), i.size === 0 && Sr.delete(l)) : i.set(r, s);
    }
    Ji.delete(n);
  };
}
var mi = null, wi = !1;
function zi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Nr] === n)) {
    r || delete e[Nr];
    var i = n.ownerDocument, s = e.type, l = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], a = l[0] || e.target;
    mi = e, wi || (wi = !0, setTimeout(() => {
      wi = !1, mi = null;
    }));
    var o = 0, c = mi === e && e[jn];
    if (c) {
      var v = l.indexOf(c);
      if (v !== -1 && (n === document || n === window)) {
        e[jn] = n;
        return;
      }
      var p = l.indexOf(n);
      if (p === -1) return;
      v <= p && (o = v);
    }
    if (a = l[o] || e.target, a !== n) {
      Qr(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || i;
        }
      });
      var h = Y, g = Z;
      ot(null), At(null);
      try {
        for (var _, w = []; a !== null && a !== n; ) {
          try {
            var u, m = (u = a[jn]) === null || u === void 0 ? void 0 : u[s];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (b) {
            _ ? w.push(b) : _ = b;
          }
          if (e.cancelBubble) {
            r || (e[Nr] = n);
            break;
          }
          o++, a = o < l.length ? l[o] : null;
        }
        if (_) {
          for (let b of w) queueMicrotask(() => {
            throw b;
          });
          throw _;
        }
      } finally {
        a = null, e[jn] = n, delete e.currentTarget, ot(h), At(g);
      }
    }
  }
}
var Bn, bi = ((Bn = globalThis) === null || Bn === void 0 || (Bn = Bn.window) === null || Bn === void 0 ? void 0 : Bn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Lu(e) {
  var t;
  return (t = bi == null ? void 0 : bi.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Ru(e) {
  var t = Zl("template");
  return ru(t, Lu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Kn(e, t) {
  var n = Z;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function ee(e, t) {
  var n = (t & 1) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (U)
      return Kn(se, null), se;
    r === void 0 && (r = Ru(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Gt(r)));
    var s = iu(r, !0);
    return n ? Kn(/* @__PURE__ */ Gt(s), ea(s)) : Kn(s, s), s;
  };
}
function As() {
  if (U)
    return Kn(se, null), se;
  var e = gn(), t = Xo(""), n = pn();
  return pt(e, t), pt(e, n), Kn(t, n), e;
}
function V(e, t) {
  if (U) {
    var n = Z;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = se), ti();
    return;
  }
  e !== null && yn(e, t);
}
var qu = Zr | Hn, Ta = !1, xt = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), Dn = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), $r = /* @__PURE__ */ new WeakMap(), Me = /* @__PURE__ */ new WeakSet(), ju = class {
  constructor(e, t, n, r) {
    var i, s;
    us(this, Me), ne(this, "parent", void 0), ne(this, "is_pending", !1), ne(this, "transform_error", void 0), X(this, xt, void 0), X(this, Hi, U ? se : null), X(this, jt, void 0), X(this, _r, void 0), X(this, qe, void 0), X(this, ft, null), X(this, ct, null), X(this, dt, null), X(this, Dn, null), ne(this, "local_pending_count", 0), X(this, xr, !1), X(this, $r, []), ne(this, "effect_pending", null), ne(this, "effect_pending_subscriber", null), ie(xt, this, e), ie(jt, this, t), ie(_r, this, (l) => {
      var a = Z;
      a.b = this, a.f |= 128, n(l);
    }), this.parent = Z.b, this.transform_error = (i = r != null ? r : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && i !== void 0 ? i : ((l) => l), ie(qe, this, si(() => {
      if (U) {
        const l = ls(f(Hi, this));
        ti();
        const a = ae && l === "[!";
        if (l.startsWith("[?")) {
          const o = JSON.parse(l.slice(2));
          I(Me, this, Ku).call(this, o);
        } else a ? I(Me, this, Gu).call(this) : I(Me, this, Du).call(this);
      } else I(Me, this, Ma).call(this);
      if (ae && t.pending) return () => {
        hn.delete(this);
      };
    }, qu)), U && ie(xt, this, se);
  }
  defer_effect(e) {
    f($r, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(ft, this));
  }
  reveal() {
    if (this.is_pending = !1, ae && hn.delete(this), f(ct, this) && Fn(f(ct, this), () => {
      ie(ct, this, null);
    }), f(Dn, this)) {
      var e = ke ? Wt(f(qe, this).r) : null;
      try {
        yn(f(xt, this), f(Dn, this)), ie(Dn, this, null);
      } finally {
        ke && Jt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f($r, this))
      We(t, Mt), e.push(t);
    f($r, this).length = 0;
  }
  update_effect_pending(e) {
    ae && (this.local_pending_count += e, !(!this.effect_pending || f(xr, this)) && (ie(xr, this, !0), Yt(() => {
      ie(xr, this, !1), this.effect_pending && Gr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Xt || !Ta || !f(jt, this).onerror && !f(jt, this).failed) throw e;
    ae && (R != null && R.is_fork) ? (f(ft, this) && R.skip_effect(f(ft, this)), f(ct, this) && R.skip_effect(f(ct, this)), f(dt, this) && R.skip_effect(f(dt, this)), R.oncommit(() => {
      I(Me, this, fn).call(this) || I(Me, this, nl).call(this, e);
    })) : I(Me, this, nl).call(this, e);
  }
};
function Du() {
  var e = U;
  try {
    ie(ft, this, nt(() => f(_r, this).call(this, f(xt, this))));
  } catch (t) {
    e && at(!0), this.error(t);
  }
}
function Ku(e) {
  const t = f(jt, this).failed, { reset: n, invoke_onerror: r } = I(Me, this, Ea).call(this, e);
  Yt(r), t && ie(dt, this, nt(() => {
    t(f(xt, this), () => e, () => n);
  }));
}
function Ea(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!I(Me, this, fn).call(this)) {
      if (t) {
        lo();
        return;
      }
      t = !0, n && go(), f(dt, this) !== null && Fn(f(dt, this), () => {
        ie(dt, this, null);
      }), I(Me, this, Cs).call(this, () => {
        I(Me, this, Ma).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!I(Me, this, fn).call(this))
        try {
          var s, l;
          n = !0, (s = (l = f(jt, this)).onerror) === null || s === void 0 || s.call(l, e, r), n = !1;
        } catch (a) {
          $t(a, f(qe, this) && f(qe, this).parent);
        }
    }
  };
}
function fn() {
  return (f(qe, this).f & (Ml | Bi)) !== 0;
}
function Gu() {
  const e = f(jt, this).pending;
  !ae || !e || (this.is_pending = !0, ie(ct, this, nt(() => e(f(xt, this)))), Yt(() => {
    if (!I(Me, this, fn).call(this)) {
      var t = ke ? Wt(f(qe, this).r) : null, n = ie(Dn, this, gn()), r = pn();
      pt(n, r);
      try {
        ie(ft, this, I(Me, this, Cs).call(this, () => nt(() => f(_r, this).call(this, r))));
        var i = zt.ensure();
        !ae || this.is_ready(i) ? this.reveal() : hn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (l) {
          $t(l, f(qe, this).parent);
        }
      } finally {
        ke && Jt(t);
      }
    }
  }));
}
function Ma() {
  try {
    this.local_pending_count = 0, ie(ft, this, nt(() => {
      f(_r, this).call(this, f(xt, this));
    }));
    const n = ae ? f(jt, this).pending : void 0;
    var e = zt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ie(Dn, this, gn());
      Ss(f(ft, this), t), ie(ct, this, nt(() => n(f(xt, this)))), hn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Cs(e) {
  var t = Z, n = Y, r = Ae;
  At(f(qe, this)), ot(f(qe, this)), Wn(f(qe, this).ctx);
  var i = ke ? Wt(f(qe, this).r) : null;
  try {
    return zt.ensure(), e();
  } finally {
    At(t), ot(n), Wn(r), ke && Jt(i);
  }
}
function nl(e) {
  if (!Ta) return;
  ae && this.is_pending && (this.is_pending = !1, hn.delete(this)), f(ft, this) && (ze(f(ft, this)), ie(ft, this, null)), f(ct, this) && (ze(f(ct, this)), ie(ct, this, null)), f(dt, this) && (ze(f(dt, this)), ie(dt, this, null)), U && (Ye(f(Hi, this)), et(), Ye(Or()));
  let t = f(jt, this).failed;
  const n = (r) => {
    if (I(Me, this, fn).call(this)) return;
    const { reset: i, invoke_onerror: s } = I(Me, this, Ea).call(this, r);
    s(), t && !I(Me, this, fn).call(this) && ie(dt, this, I(Me, this, Cs).call(this, () => {
      try {
        return nt(() => {
          var l = Z;
          l.b = this, l.f |= 128, t(f(xt, this), () => r, () => i);
        });
      } catch (l) {
        return $t(l, f(qe, this).parent), null;
      }
    }));
  };
  Yt(() => {
    if (!I(Me, this, fn).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        $t(i, f(qe, this) && f(qe, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => $t(i, f(qe, this) && f(qe, this).parent)) : n(r);
    }
  });
}
var rl = !0;
function de(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Er]) !== null && n !== void 0 ? n : e[Er] = kn(e)) && (e[Er] = r, eu(e, `${r}`));
}
function Sn(e, t) {
  return Aa(e, t);
}
function Wu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = U, s = se;
  try {
    for (var l = /* @__PURE__ */ Gt(r); l && (Pt(l) !== 8 || kn(l) !== "["); ) l = /* @__PURE__ */ Ct(l);
    if (!l) throw Xt;
    at(!0), Ye(l);
    const a = Aa(e, {
      ...t,
      anchor: l
    });
    return ae && R !== null && R.commit_writes(), at(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Xt && console.warn("Failed to hydrate: ", a), t.recover === !1 && fo(), ds(r), at(!1), Sn(e, t);
  } finally {
    at(i), Ye(s);
  }
}
function Aa(e, t) {
  if (ke && t.renderer) {
    var n = Wt(t.renderer);
    try {
      return il(e, t);
    } finally {
      Jt(n);
    }
  }
  return il(e, t);
}
function il(e, { target: t, anchor: n, props: r = {}, events: i, context: s, intro: l = !0, transformError: a, renderer: o }) {
  var c = void 0, v = fu(() => {
    var p = n != null ? n : pt(t, pn());
    new ju(p, { pending: () => {
    } }, (g) => {
      wn({});
      var _ = Ae;
      if (s && (_.c = s), i && (r.$$events = i), U && Kn(g, null), rl = l, c = e(g, r) || os(), rl = !0, U && (Z.nodes.end = se, se === null || Pt(se) !== 8 || kn(se) !== "]"))
        throw ei(), Xt;
      bn();
    }, a);
    var h = o ? null : Ou(t);
    return () => {
      if (h == null || h(), p !== n) {
        var g = ta(p);
        g && Zo(g, p);
      }
    };
  });
  return Fi.set(c, v), c;
}
var Fi = /* @__PURE__ */ new WeakMap();
function Ju(e, t) {
  const n = Fi.get(e);
  return n ? (Fi.delete(e), n(t)) : Promise.resolve();
}
var Ft = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), yi = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), zu = class {
  constructor(e, t = !0) {
    ne(this, "anchor", void 0), X(this, Ft, /* @__PURE__ */ new Map()), X(this, Vt, /* @__PURE__ */ new Map()), X(this, Ot, /* @__PURE__ */ new Map()), X(this, nr, /* @__PURE__ */ new Set()), X(this, yi, !0), X(this, ki, null), X(this, Si, (n) => {
      if (f(Ft, this).has(n)) {
        var r = ke ? Wt(f(ki, this)) : null;
        try {
          var i = f(Ft, this).get(n), s = f(Vt, this).get(i);
          if (s)
            Jr(s), f(nr, this).delete(i);
          else {
            var l = f(Ot, this).get(i);
            l && (Jr(l.effect), f(Vt, this).set(i, l.effect), f(Ot, this).delete(i), gs(ea(l.fragment)), yn(this.anchor, l.fragment), s = l.effect, s.f &= ~cn);
          }
          f(xi, this).call(this, n);
          for (const [a, o] of f(Vt, this)) {
            if (a === i || f(nr, this).has(a)) continue;
            const c = () => {
              if (Array.from(f(Ft, this).values()).includes(a)) {
                var v = gn();
                Ss(o, v), pt(v, pn()), f(Ot, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else ze(o);
              f(nr, this).delete(a), f(Vt, this).delete(a);
            };
            f(yi, this) || !s ? (f(nr, this).add(a), Fn(o, c, !1)) : c();
          }
        } finally {
          ke && Jt(r);
        }
      }
    }), X(this, xi, (n) => {
      for (const i of f(Ft, this).keys()) (i === n || !i.linked) && f(Ft, this).delete(i);
      const r = Array.from(f(Ft, this).values());
      for (const [i, s] of f(Ot, this)) r.includes(i) || (ze(s.effect), f(Ot, this).delete(i));
    }), this.anchor = e, ie(yi, this, t), ie(ki, this, x);
  }
  ensure(e, t) {
    var n = R, r = Ql();
    if (t && !f(Vt, this).has(e) && !f(Ot, this).has(e))
      if (r) {
        var i = gn(), s = pn();
        pt(i, s);
        var l = nt(() => t(s));
        l.f |= cn, n.unskip_new_effect(l), f(Ot, this).set(e, {
          effect: l,
          fragment: i
        });
      } else f(Vt, this).set(e, nt(() => t(this.anchor)));
    if (f(Ft, this).set(n, e), r) {
      for (const [a, o] of f(Vt, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of f(Ot, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(Si, this)), n.ondiscard(f(xi, this));
    } else
      U && (this.anchor = se), f(Si, this).call(this, n);
  }
};
function Le(e, t, n = !1) {
  var r;
  U && (r = se, ti());
  var i = new zu(e), s = n ? Zr : 0;
  function l(a, o) {
    if (U) {
      var c = ls(r);
      if (a !== parseInt(c.substring(1))) {
        var v = Or();
        Ye(v), i.anchor = v, at(!1), i.ensure(a, o), at(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  si(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, l(c, o);
    }), a || l(-1, null);
  }, s);
}
var sl = [...` 	
\r\f \v\uFEFF`];
function Hu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var s = i.length, l = 0; (l = r.indexOf(i, l)) >= 0; ) {
        var a = l + s;
        (l === 0 || sl.includes(r[l - 1])) && (a === r.length || sl.includes(r[a])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(a + 1) : l = a;
      }
  }
  return r === "" ? null : r;
}
function Fu(e, t) {
  return t;
}
function Vu(e, t, n) {
  for (var r = [], i = t.length, s, l = 0; l < i; l++) {
    let p = t[l];
    Fn(p, () => {
      if (s) {
        if (s.pending.delete(p), s.done.add(p), s.pending.size === 0) {
          var h = e.outrogroups;
          Vi(e, Yr(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, c = ta(o);
      ds(c), pt(c, o), e.items.clear();
    }
    Vi(e, t, !a);
  } else {
    var v;
    s = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const p of r) s.pending.delete(p);
    ((v = e.outrogroups) !== null && v !== void 0 ? v : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
  }
}
function Ca(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Vi(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? Ca(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (r != null && r.has(s)) {
      s.f |= cn;
      const l = gn();
      Ss(s, l), s !== e.effect.last && (ut(e, s.prev, s.next), ut(e, e.effect.last, s), ut(e, s, null));
    } else ze(t[i], n);
  }
}
function Uu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ll = /* @__PURE__ */ new WeakMap(), al = {};
function ol() {
  var e = ll.get(x != null ? x : al);
  if (e) return e;
  var t = pn();
  if (x) {
    var n = gn();
    pt(n, t);
  }
  return ll.set(x != null ? x : al, t), t;
}
function on(e, t, n, r, i, s = null) {
  var l = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = x;
  if (o) {
    var v = e;
    l = U ? Ye(/* @__PURE__ */ Gt(v)) : pt(v, pn());
  }
  U && ti();
  var p = null, h = /* @__PURE__ */ jl(() => {
    var E = n();
    return ts(E) ? E : E == null ? [] : Yr(E);
  }), g = /* @__PURE__ */ new Map(), _ = !0;
  function w(E) {
    if ((b.effect.f & 16384) === 0) {
      var T = ke ? Wt(c) : null;
      try {
        b.pending.delete(E);
        var k = d(h);
        b.fallback = p, Xu(b, k, l, t, r), p !== null && (k.length === 0 ? (p.f & 33554432) === 0 ? Jr(p) : (p.f ^= cn, lr(p, null, l)) : Fn(p, () => {
          p = null;
        }));
      } finally {
        ke && Jt(T);
      }
      m();
    }
  }
  function u(E) {
    b.pending.delete(E), (b.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var E, T = b.effect.last; T !== null; ) {
      var k = T.prev;
      if ((T.f & 32) !== 0 && T !== p) {
        var G;
        if ((T.f & 33554432) === 0) break;
        (G = E) !== null && G !== void 0 || (E = Ca(b)), !E.has(T) && !Uu(b, T) && ze(T);
      }
      T = k;
    }
  }
  var b = {
    effect: si(() => {
      var E = d(h), T = E.length;
      let k = !1;
      U && ls(l) === "[!" != (T === 0) && (l = Or(), Ye(l), at(!1), k = !0);
      for (var G = /* @__PURE__ */ new Set(), J = R, q = Ql(), oe = 0; oe < T; oe += 1) {
        U && Pt(se) === 8 && kn(se) === "]" && (l = se, k = !0, at(!1));
        var _e = E[oe], fe = r(_e, oe);
        if (0)
          var ye;
        var te = _ ? null : a.get(fe);
        te ? (te.v && Gr(te.v, _e), te.i && Gr(te.i, oe), q && J.unskip_effect(te.e)) : (te = Yu(a, _ ? l : ol(), _e, fe, oe, i, t, n), _ || (te.e.f |= cn, q && J.unskip_new_effect(te.e)), a.set(fe, te)), G.add(fe);
      }
      if (T === 0 && s && !p && (_ ? p = nt(() => s(l)) : (p = nt(() => s(ol())), p.f |= cn, q && J.unskip_new_effect(p))), q && p !== null && (T === 0 ? J.unskip_effect(p) : J.skip_effect(p)), T > G.size && ao("", "", ""), U && T > 0 && Ye(Or()), !_)
        if (g.set(J, G), q) {
          for (const [y, B] of a) G.has(y) || J.skip_effect(B.e);
          J.oncommit(w), J.ondiscard(u);
        } else w(J);
      k && at(!0), d(h);
    }),
    flags: t,
    items: a,
    pending: g,
    outrogroups: null,
    fallback: p
  };
  _ = !1, U && (l = se);
}
function rr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Xu(e, t, n, r, i) {
  var s = (r & 8) !== 0, l = t.length, a = e.items, o = rr(e.effect.first), c, v = null, p, h = [], g = [], _, w, u, m;
  if (s) {
    for (m = 0; m < l; m += 1)
      if (_ = t[m], w = i(_, m), u = a.get(w).e, (u.f & 33554432) === 0) {
        var b, E;
        (b = u.nodes) === null || b === void 0 || (b = b.a) === null || b === void 0 || b.measure(), ((E = p) !== null && E !== void 0 ? E : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (m = 0; m < l; m += 1) {
    if (_ = t[m], w = i(_, m), u = a.get(w).e, e.outrogroups !== null) for (const ge of e.outrogroups)
      ge.pending.delete(u), ge.done.delete(u);
    if ((u.f & 8192) !== 0 && (Jr(u), s)) {
      var T, k;
      (T = u.nodes) === null || T === void 0 || (T = T.a) === null || T === void 0 || T.unfix(), ((k = p) !== null && k !== void 0 ? k : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= cn, u === o) lr(u, null, n);
      else {
        var G = v ? v.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ut(e, v, u), ut(e, u, G), lr(u, G, n), v = u, h = [], g = [], o = rr(v.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (h.length < g.length) {
          var J = g[0], q;
          v = J.prev;
          var oe = h[0], _e = h[h.length - 1];
          for (q = 0; q < h.length; q += 1) lr(h[q], J, n);
          for (q = 0; q < g.length; q += 1) c.delete(g[q]);
          ut(e, oe.prev, _e.next), ut(e, v, oe), ut(e, _e, J), o = J, v = _e, m -= 1, h = [], g = [];
        } else
          c.delete(u), lr(u, o, n), ut(e, u.prev, u.next), ut(e, u, v === null ? e.effect.first : v.next), ut(e, v, u), v = u;
        continue;
      }
      for (h = [], g = []; o !== null && o !== u; ) {
        var fe;
        ((fe = c) !== null && fe !== void 0 ? fe : c = /* @__PURE__ */ new Set()).add(o), g.push(o), o = rr(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && h.push(u), v = u, o = rr(u.next);
  }
  if (e.outrogroups !== null) {
    for (const ge of e.outrogroups) if (ge.pending.size === 0) {
      var ye;
      Vi(e, Yr(ge.done)), (ye = e.outrogroups) === null || ye === void 0 || ye.delete(ge);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var te = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && te.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && te.push(o), o = rr(o.next);
    var y = te.length;
    if (y > 0) {
      var B = (r & 4) !== 0 && l === 0 ? n : null;
      if (s) {
        var $e, gt;
        for (m = 0; m < y; m += 1) {
          var Zt, Ne = (Zt = te[m].nodes) === null || Zt === void 0 ? void 0 : Zt.a;
          Ne == null || Ne.measure(), Ne == null || Ne.capture_size();
        }
        for (m = 0; m < y; m += 1) ($e = te[m].nodes) === null || $e === void 0 || ($e = $e.a) === null || $e === void 0 || $e.set_position();
        for (m = 0; m < y; m += 1) (gt = te[m].nodes) === null || gt === void 0 || (gt = gt.a) === null || gt === void 0 || gt.set_transform();
      }
      Vu(e, te, B);
    }
  }
  s && Yt(() => {
    if (p !== void 0)
      for (u of p) {
        var ge;
        (ge = u.nodes) === null || ge === void 0 || (ge = ge.a) === null || ge === void 0 || ge.apply();
      }
  });
}
function Yu(e, t, n, r, i, s, l, a) {
  var o = (l & 1) !== 0 ? (l & 16) === 0 ? /* @__PURE__ */ fs(n, !1, !1) : dr(n) : null, c = (l & 2) !== 0 ? dr(i) : null;
  return {
    v: o,
    i: c,
    e: nt(() => (s(t, o != null ? o : n, c != null ? c : i, a), () => {
      e.delete(r);
    }))
  };
}
function lr(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var l = /* @__PURE__ */ Ct(r);
      if (yn(s, r), r === i) return;
      r = l;
    }
}
function ut(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function yt(e, t, n, r, i, s) {
  var l = e[Oi];
  if (U || l !== n || l === void 0 || ke && x !== null) {
    var a = Hu(n, r, s);
    (!U || a !== ii(e, "class")) && (a == null ? ws(e, "class") : t ? e.className = a : hs(e, "class", a)), e[Oi] = n;
  } else if (s && i !== s) for (var o in s) {
    var c = !!s[o];
    (i == null || c !== !!i[o]) && lu(e, o, c);
  }
  return s;
}
function Qu(e, t) {
  if (x) {
    ms(x, e, "selected", t);
    return;
  }
  t ? Gi(e, "selected") || hs(e, "selected", "") : ws(e, "selected");
}
var Zu = /* @__PURE__ */ Symbol("is custom element"), ec = /* @__PURE__ */ Symbol("is html"), tc = no ? "link" : "LINK";
function Ur(e) {
  if (U) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Gi(e, "value")) {
          var r = e.value;
          Ue(e, "value", null), e.value = r;
        }
        if (Gi(e, "checked")) {
          var i = e.checked;
          Ue(e, "checked", null), e.checked = i;
        }
      }
    };
    e[ar] = n, Yt(n), oa();
  }
}
function $i(e, t) {
  var n = Ps(e);
  n.value === (n.value = t != null ? t : void 0) || x == null && typeof t == "string" && e.value === t || tu(e, t);
}
function nc(e, t) {
  var n = Ps(e);
  n.checked !== (n.checked = t != null ? t : void 0) && nu(e, t);
}
function Ue(e, t, n, r) {
  var i = Ps(e);
  if (U && (i[t] = ii(e, t), t === "src" || t === "srcset" || t === "href" && _s(e) === tc)) {
    r || sc(e, t, n != null ? n : "");
    return;
  }
  var s = i[t];
  s !== (i[t] = n) && (n == null ? ws(e, t) : typeof n != "string" && ic(e).has(t) ? e[t] = n : U && (typeof n == "number" || typeof n == "boolean") && s === String(n) || hs(e, t, n));
}
function Ps(e) {
  var t;
  return (t = e[Ni]) !== null && t !== void 0 ? t : e[Ni] = {
    [Zu]: _s(e).includes("-"),
    [ec]: x == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var ul = /* @__PURE__ */ new Map(), rc = /* @__PURE__ */ new Set();
function ic(e) {
  if (x) return rc;
  var t = ii(e, "is"), n = t || _s(e), r = ul.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && ul.set(n, r);
  for (var i, s = e, l = Element.prototype; l !== s; ) {
    i = Ha(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    s = ns(s);
  }
  return r;
}
function sc(e, t, n) {
  var r;
}
function Ui(e, t) {
  return e === t || x != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function cl(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function lc(e, t) {
  if (x != null) return !0;
  var n = cl(e.srcset), r = cl(t);
  return r.length === n.length && r.every(([i, s], l) => s === n[l][1] && (Ui(n[l][0], i) || Ui(i, n[l][0])));
}
function Pa(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  gu(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Ti(e) ? Ei(s) : s, n(s), R !== null && r.add(R), await Mu(), s !== (s = t())) {
      var l, a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (l = s) !== null && l !== void 0 ? l : "", o !== null) {
        var v = e.value.length;
        a === o && o === c && v > c ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (U && e.defaultValue !== e.value || ui(t) == null && e.value) && (n(Ti(e) ? Ei(e.value) : e.value), R !== null && r.add(R)), ys(() => {
    var i = t();
    e === document.activeElement && r.has(ue) || Ti(e) && i === Ei(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function Ti(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ei(e) {
  return e === "" ? null : +e;
}
var Ia, Ln = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap(), Mi = /* @__PURE__ */ new WeakMap(), vl = /* @__PURE__ */ new WeakSet(), Ba = class {
  constructor(e) {
    us(this, vl), X(this, Ln, /* @__PURE__ */ new WeakMap()), X(this, Xr, void 0), X(this, Mi, void 0), ie(Mi, this, e);
  }
  observe(e, t) {
    var n = f(Ln, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Ln, this).set(e, n), I(vl, this, ac).call(this).observe(e, f(Mi, this)), () => {
      var r = f(Ln, this).get(e);
      r.delete(t), r.size === 0 && (f(Ln, this).delete(e), f(Xr, this).unobserve(e));
    };
  }
};
Ia = Ba;
function ac() {
  var e;
  return (e = f(Xr, this)) !== null && e !== void 0 ? e : ie(Xr, this, new ResizeObserver((t) => {
    for (var n of t) {
      Ia.entries.set(n.target, n);
      for (var r of f(Ln, this).get(n.target) || []) r(n);
    }
  }));
}
ne(Ba, "entries", /* @__PURE__ */ new WeakMap());
function Ai(e, t) {
  return e === t || (e == null ? void 0 : e[Tr]) === t;
}
function Gn(e = os(), t, n, r) {
  var i = Ae.r, s = Z;
  return du(() => {
    var l, a;
    return ys(() => {
      l = a, a = (r == null ? void 0 : r()) || [], ui(() => {
        Ai(n(...a), e) || (t(e, ...a), l && Ai(n(...l), e) && t(null, ...l));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        a && Ai(n(...a), e) && t(null, ...a);
      }, v = o.teardown;
      o.teardown = () => {
        c(), v == null || v();
      };
    };
  }), e;
}
function Na(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), un;
  const r = ui(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Nn = [];
function oc(e, t = un) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (Pl(e, a) && (e = a, n)) {
      const o = !Nn.length;
      for (const c of r)
        c[1](), Nn.push(c, e);
      if (o) {
        for (let c = 0; c < Nn.length; c += 2) Nn[c][0](Nn[c + 1]);
        Nn.length = 0;
      }
    }
  }
  function s(a) {
    i(a(e));
  }
  function l(a, o = un) {
    const c = [a, o];
    return r.add(c), r.size === 1 && (n = t(i, s) || un), a(e), () => {
      r.delete(c), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: l
  };
}
function uc(e) {
  let t;
  return Na(e, (n) => t = n)(), t;
}
var Xi = /* @__PURE__ */ Symbol("unmounted");
function cc(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ fs(void 0),
    unsubscribe: un
  };
  if (i.store !== e && !(Xi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = un;
    else {
      var s = !0;
      i.unsubscribe = Na(e, (l) => {
        s ? i.source.v = l : L(i.source, l);
      }), s = !1;
    }
  return e && Xi in n ? uc(e) : d(i.source);
}
function vc() {
  const e = {};
  function t() {
    bs(() => {
      for (var n in e) e[n].unsubscribe();
      Qr(e, Xi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function fc(e) {
  return new dc(e);
}
var nn = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), dc = class {
  constructor(e) {
    var t, n;
    X(this, nn, void 0), X(this, wt, void 0);
    var r = /* @__PURE__ */ new Map(), i = (a, o) => {
      var c = /* @__PURE__ */ fs(o, !1, !1);
      return r.set(a, c), c;
    };
    const s = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(a, o) {
        var c;
        return d((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o)));
      },
      has(a, o) {
        var c;
        return o === Za ? !0 : (d((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o))), Reflect.has(a, o));
      },
      set(a, o, c) {
        var v;
        return L((v = r.get(o)) !== null && v !== void 0 ? v : i(o, c), c), Reflect.set(a, o, c);
      }
    }), l = {
      target: e.target,
      anchor: e.anchor,
      props: s,
      context: e.context,
      intro: (t = e.intro) !== null && t !== void 0 ? t : !1,
      recover: e.recover,
      transformError: e.transformError
    };
    ie(wt, this, e.hydrate ? Wu(e.component, l) : Sn(e.component, l)), !ae && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && vs(), ie(nn, this, s.$$events);
    for (const a of Object.keys(f(wt, this)))
      a === "$set" || a === "$destroy" || a === "$on" || Qr(this, a, {
        get() {
          return f(wt, this)[a];
        },
        set(o) {
          f(wt, this)[a] = o;
        },
        enumerable: !0
      });
    f(wt, this).$set = (a) => {
      Object.assign(s, a);
    }, f(wt, this).$destroy = () => {
      Ju(f(wt, this));
    };
  }
  $set(e) {
    f(wt, this).$set(e);
  }
  $on(e, t) {
    f(nn, this)[e] = f(nn, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(nn, this)[e].push(n), () => {
      f(nn, this)[e] = f(nn, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(wt, this).$destroy();
  }
}, hc;
typeof HTMLElement == "function" && (hc = class extends HTMLElement {
  constructor(e, t, n) {
    super(), ne(this, "$$ctor", void 0), ne(this, "$$s", void 0), ne(this, "$$c", void 0), ne(this, "$$cn", !1), ne(this, "$$d", {}), ne(this, "$$r", !1), ne(this, "$$p_d", {}), ne(this, "$$l", {}), ne(this, "$$l_u", /* @__PURE__ */ new Map()), ne(this, "$$me", void 0), ne(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
  }
  addEventListener(e, t, n) {
    if (this.$$l[e] = this.$$l[e] || [], this.$$l[e].push(t), this.$$c) {
      const r = this.$$c.$on(e, t);
      this.$$l_u.set(t, r);
    }
    super.addEventListener(e, t, n);
  }
  removeEventListener(e, t, n) {
    if (super.removeEventListener(e, t, n), this.$$c) {
      const r = this.$$l_u.get(t);
      r && (r(), this.$$l_u.delete(t));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let e = function(r) {
        return (i) => {
          const s = Zl("slot");
          r !== "default" && (s.name = r), V(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = pc(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = Ci(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = fc({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = vu(() => {
        ys(() => {
          this.$$r = !0;
          for (const i of qs(this.$$c)) {
            var r;
            if (!(!((r = this.$$p_d[i]) === null || r === void 0) && r.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const s = Ci(i, this.$$d[i], this.$$p_d, "toAttribute");
            s == null ? this.removeAttribute(this.$$p_d[i].attribute || i) : this.setAttribute(this.$$p_d[i].attribute || i, s);
          }
          this.$$r = !1;
        });
      });
      for (const r in this.$$l) for (const i of this.$$l[r]) {
        const s = this.$$c.$on(r, i);
        this.$$l_u.set(i, s);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, n) {
    var r;
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ci(e, n, this.$$p_d, "toProp"), (r = this.$$c) === null || r === void 0 || r.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return qs(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ci(e, t, n, r) {
  var i;
  const s = (i = n[e]) === null || i === void 0 ? void 0 : i.type;
  if (t = s === "Boolean" && typeof t != "boolean" ? t != null : t, !r || !n[e]) return t;
  if (r === "toAttribute") switch (s) {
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
function pc(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Uo();
if (typeof window != "undefined") {
  var fl, Pi, dl, Ii;
  ((Pi = (fl = (Ii = (dl = globalThis).__svelte) !== null && Ii !== void 0 ? Ii : dl.__svelte = {}).v) !== null && Pi !== void 0 ? Pi : fl.v = /* @__PURE__ */ new Set()).add("5");
}
var hl = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, _c = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, pl = [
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
    run: () => _c("#toggle-search")
  },
  {
    id: "toggle-sqlite",
    title: "Bật/Tắt SQLite cho phiên",
    keywords: "sqlite sql db phiên",
    run: () => {
      var e, t, n, r;
      const i = !!(!((e = (t = window).useSqliteSessions) === null || e === void 0) && e.call(t));
      (n = (r = window).setUseSqliteSessions) === null || n === void 0 || n.call(r, !i);
    }
  },
  {
    id: "migrate-sqlite",
    title: "Migrate IndexedDB → SQLite",
    keywords: "migrate migration chuyển sqlite",
    run: () => hl("#btn-migrate-sqlite")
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
    run: () => hl("#tts-open-btn")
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
      var e, t, n, r;
      const i = window.JarvisAgentChat, s = !!(!(i == null || (e = i.isEnabled) === null || e === void 0) && e.call(i));
      i == null || (t = i.setEnabled) === null || t === void 0 || t.call(i, !s), (n = (r = window).showToast) === null || n === void 0 || n.call(r, s ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function gc(e) {
  const t = e.trim().toLowerCase();
  return t ? pl.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : pl;
}
var mc = /* @__PURE__ */ ee('<span class="cp-hint svelte-43etrz"> </span>'), wc = /* @__PURE__ */ ee('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), bc = /* @__PURE__ */ ee('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), yc = /* @__PURE__ */ ee('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function kc(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ le(!1), r = /* @__PURE__ */ le(""), i = /* @__PURE__ */ le(0), s = /* @__PURE__ */ le(void 0);
  const l = /* @__PURE__ */ St(() => gc(d(r)));
  function a() {
    L(n, !0), L(r, ""), L(i, 0), queueMicrotask(() => {
      var _;
      return (_ = d(s)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    L(n, !1);
  }
  function c(_) {
    const w = d(l)[_];
    if (w) {
      o();
      try {
        w.run();
      } catch (u) {
        console.warn("[CommandPalette] command failed:", u);
      }
    }
  }
  function v(_) {
    if ((_.ctrlKey || _.metaKey) && (_.key === "k" || _.key === "K")) {
      _.preventDefault(), d(n) ? o() : a();
      return;
    }
    d(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), L(i, (d(i) + 1) % Math.max(d(l).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), L(i, (d(i) - 1 + Math.max(d(l).length, 1)) % Math.max(d(l).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(d(i))));
  }
  Re(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var p = As(), h = _n(p), g = (_) => {
    var w = yc(), u = P(w), m = S(u, 2), b = P(m);
    Ur(b), Gn(b, (T) => L(s, T), () => d(s));
    var E = S(b, 2);
    on(E, 23, () => d(l), (T) => T.id, (T, k, G) => {
      var J = wc(), q = P(J);
      let oe;
      var _e = P(q), fe = be(_e, !0), ye = S(_e, 2), te = (y) => {
        var B = mc(), $e = be(B, !0);
        pe(() => de($e, d(k).keywords)), V(y, B);
      };
      Le(ye, (y) => {
        d(k).keywords && y(te);
      }), C(q), C(J), pe(() => {
        oe = yt(q, 1, "cp-item svelte-43etrz", null, oe, { active: d(G) === d(i) }), Ue(q, "aria-selected", d(G) === d(i)), de(fe, d(k).title);
      }), $a("mouseenter", q, () => L(i, d(G), !0)), j("click", q, () => c(d(G))), V(T, J);
    }, (T) => {
      var k = bc();
      V(T, k);
    }), C(E), et(2), C(m), C(w), j("click", u, o), j("input", b, () => L(i, 0)), Pa(b, () => d(r), (T) => L(r, T)), V(_, w);
  };
  Le(h, (_) => {
    d(n) && _(g);
  }), V(e, p), bn();
}
Vn(["click", "input"]);
var Is = oc([]), Sc = 0;
function _l(e, t, n) {
  return new Promise((r) => {
    Is.update((i) => [...i, {
      id: ++Sc,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function xc(e) {
  Is.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var $c = /* @__PURE__ */ ee('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Tc = /* @__PURE__ */ ee('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Ec = /* @__PURE__ */ ee('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Mc(e, t) {
  wn(t, !0);
  const n = () => cc(Is, "$confirmQueue", r), [r, i] = vc();
  let s = /* @__PURE__ */ le(""), l = /* @__PURE__ */ le(void 0), a = /* @__PURE__ */ le(void 0), o = /* @__PURE__ */ le(void 0), c = null;
  const v = /* @__PURE__ */ St(() => {
    var k;
    return (k = n()[0]) !== null && k !== void 0 ? k : null;
  }), p = /* @__PURE__ */ St(() => {
    var k;
    return ((k = d(v)) === null || k === void 0 ? void 0 : k.type) === "prompt";
  });
  function h(k) {
    xc(k), L(s, "");
  }
  function g() {
    d(v) && h(d(p) ? d(s) : !0);
  }
  function _() {
    d(v) && h(d(p) ? null : !1);
  }
  Re(() => {
    const k = d(v), G = d(a);
    if (G) {
      if (!k) {
        if (c = null, G.open) {
          const q = window.__jarvisCloseModalDialog;
          typeof q == "function" ? q(G) : G.close();
        }
        return;
      }
      if (!G.open) {
        const q = window.__jarvisOpenModalDialog;
        typeof q == "function" ? q(G) : typeof G.showModal == "function" ? G.showModal() : G.setAttribute("open", "");
      }
      if (c !== k.id)
        if (c = k.id, k.type === "prompt") {
          var J;
          L(s, (J = k.defaultValue) !== null && J !== void 0 ? J : "", !0), queueMicrotask(() => {
            var q, oe;
            (q = d(l)) === null || q === void 0 || q.focus(), (oe = d(l)) === null || oe === void 0 || oe.select();
          });
        } else queueMicrotask(() => {
          var q;
          return (q = d(o)) === null || q === void 0 ? void 0 : q.focus();
        });
    }
  }), Re(() => {
    const k = d(a);
    if (!(!k || !d(v)))
      return k.__jarvisCloseHandler = _, () => {
        k.__jarvisCloseHandler === _ && (k.__jarvisCloseHandler = null);
      };
  });
  function w(k) {
    k.preventDefault(), _();
  }
  function u(k) {
    k.target === d(a) && _();
  }
  function m(k) {
    k.key === "Enter" ? (k.preventDefault(), g()) : k.key === "Escape" && (k.preventDefault(), _());
  }
  var b = Ec(), E = P(b), T = (k) => {
    var G = Tc(), J = P(G), q = be(J, !0), oe = S(J, 2), _e = (y) => {
      var B = $c();
      Ur(B), Gn(B, ($e) => L(l, $e), () => d(l)), Pa(B, () => d(s), ($e) => L(s, $e)), V(y, B);
    };
    Le(oe, (y) => {
      d(p) && y(_e);
    });
    var fe = S(oe, 2), ye = P(fe), te = S(ye, 2);
    Gn(te, (y) => L(o, y), () => d(o)), C(fe), C(G), pe(() => de(q, d(v).message)), j("click", ye, _), j("click", te, g), V(k, G);
  };
  Le(E, (k) => {
    d(v) && k(T);
  }), C(b), Gn(b, (k) => L(a, k), () => d(a)), pe(() => {
    var k;
    return Ue(b, "aria-label", ((k = d(v)) === null || k === void 0 ? void 0 : k.message) || "Xác nhận");
  }), $a("cancel", b, w), j("click", b, u), j("keydown", b, m), V(e, b), bn(), i();
}
Vn(["click", "keydown"]);
var Ac = /* @__PURE__ */ ee("<!> <!> <!>", 1);
function Cc(e) {
  var t = Ac(), n = _n(t);
  var r = S(n, 2);
  kc(r, {});
  var i = S(r, 2);
  Mc(i, {}), V(e, t);
}
var Bs = "jarvis_agent_traces", Ns = [
  Bs,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Pc = 2592e6, Ic = /* @__PURE__ */ new Set([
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
]), Bc = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Rn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Bc)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Os() {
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
function Nc(e) {
  return Ic.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Yi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Rn(e);
  if (Array.isArray(e)) return e.map((n) => Yi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      Nc(r) || (n[r] = Yi(i, t + 1));
    return n;
  }
  return e;
}
function Oc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Rn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Rn(String(e.tool))), e.result != null && (t.result = Rn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Yi(e.args)), e.model != null && (t.model = Rn(String(e.model))), e.sessionId != null && (t.sessionId = Rn(String(e.sessionId))), t;
}
function Lc(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Oa(e, t = Date.now()) {
  const n = t - Pc, r = e.filter(Lc).map(Oc).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function Rc() {
  const e = Os();
  if (!e) return [];
  for (const t of Ns) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = Oa(r);
    try {
      e.setItem(Bs, JSON.stringify(i));
    } catch (s) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function qc(e) {
  const t = Os(), n = Oa(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(Bs, r);
    for (const i of Ns) try {
      t.setItem(i, r);
    } catch (s) {
    }
  } catch (r) {
  }
  return n;
}
function jc() {
  const e = Os();
  if (e) for (const t of Ns) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var Qi = 280, Zi = 560, La = 360, gl = "jarvis_side_panel_width", ml = "jarvis_side_panel_open", es = /* @__PURE__ */ new Set();
function Dc(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function Kc(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Gc() {
  const e = kt({
    rightPanelOpen: Kc(ml, !1),
    rightPanelWidth: Dc(gl, La, Qi, Zi),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Rc()
  }), t = () => {
    const r = { ...e };
    es.forEach((i) => {
      try {
        i(r);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: r }));
  }, n = () => {
    try {
      localStorage.setItem(gl, String(e.rightPanelWidth)), localStorage.setItem(ml, String(e.rightPanelOpen));
    } catch (r) {
    }
  };
  return {
    state: e,
    emit: t,
    persist: n,
    toggleRightPanel() {
      e.rightPanelOpen = !e.rightPanelOpen, n(), t();
    },
    setRightPanelOpen(r) {
      e.rightPanelOpen = !!r, n(), t();
    },
    setRightPanelWidth(r) {
      e.rightPanelWidth = Math.min(Zi, Math.max(Qi, Math.round(r))), n(), t();
    },
    setPanelTab(r) {
      e.panelTab = r, t();
    },
    setComposerSending(r) {
      e.composerSending = !!r, t();
    },
    pushAgentTrace(r) {
      e.agentTrace.push(r);
      try {
        qc(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        jc();
      } catch (r) {
      }
      t();
    }
  };
}
var ve = Gc();
function Ra(e) {
  return es.add(e), () => es.delete(e);
}
function Wc() {
  return { ...ve.state };
}
var Jc = {
  min: Qi,
  max: Zi,
  default: La
}, zc = /* @__PURE__ */ ee("<span>Dừng</span> 🛑", 1), Hc = /* @__PURE__ */ ee('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Fc = /* @__PURE__ */ ee('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Vc(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ St(() => ve.state.composerSending);
  function i() {
    const u = d(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function s() {
    var u, m;
    const b = d(n);
    if (b) {
      try {
        localStorage.setItem("jarvis_draft", b.value);
      } catch (E) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }
  function l(u) {
    const m = d(n);
    if (m && u.key === "Enter") {
      var b, E;
      const G = m.value.trim();
      if (G.startsWith("/") && (!((b = (E = window).executeChatSlashCommand) === null || b === void 0) && b.call(E, G))) {
        var T, k;
        u.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (J) {
        }
        (T = (k = window).updateTokenCount) === null || T === void 0 || T.call(k);
        return;
      }
      (u.ctrlKey || u.metaKey) && (u.preventDefault(), o());
    }
  }
  function a() {
    o();
  }
  function o() {
    window.dispatchEvent(new CustomEvent("jarvis:composer-send"));
  }
  Re(() => {
    var u, m;
    if (d(n)) {
      try {
        d(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (b) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }), Re(() => {
    const u = (m) => {
      const b = m.detail;
      typeof b != "string" || !d(n) || (d(n).value = b, d(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), Re(() => {
    const u = () => {
      var m, b;
      if (d(n)) {
        d(n).value = "", d(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (E) {
        }
        (m = (b = window).updateTokenCount) === null || m === void 0 || m.call(b);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = Fc(), v = P(c);
  Gn(v, (u) => L(n, u), () => d(n));
  var p = S(v, 2);
  let h;
  var g = P(p), _ = (u) => {
    var m = zc();
    et(), V(u, m);
  }, w = (u) => {
    var m = Hc();
    et(2), V(u, m);
  };
  Le(g, (u) => {
    d(r) ? u(_) : u(w, -1);
  }), C(p), C(c), pe(() => h = yt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": d(r) })), j("input", v, s), j("keydown", v, l), j("click", p, a), V(e, c), bn();
}
Vn([
  "input",
  "keydown",
  "click"
]);
var Uc = /* @__PURE__ */ ee('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Xc = /* @__PURE__ */ ee('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Yc = /* @__PURE__ */ ee('<div class="citation-source-meta"> </div>'), Qc = /* @__PURE__ */ ee('<pre class="citation-source-passage"> </pre>'), Zc = /* @__PURE__ */ ee('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), ev = /* @__PURE__ */ ee('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), tv = /* @__PURE__ */ ee('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), nv = /* @__PURE__ */ ee('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), rv = /* @__PURE__ */ ee(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), iv = /* @__PURE__ */ ee('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), wl = /* @__PURE__ */ ee("<li><code> </code> </li>"), sv = /* @__PURE__ */ ee('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), lv = /* @__PURE__ */ ee('<div class="agent-result"> </div>'), av = /* @__PURE__ */ ee('<button class="link-btn">xoá</button>'), ov = /* @__PURE__ */ ee('<li class="muted">Chưa có bước nào.</li>'), uv = /* @__PURE__ */ ee(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), cv = /* @__PURE__ */ ee('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function vv(e, t) {
  wn(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ le(""), s = /* @__PURE__ */ le(!1), l = /* @__PURE__ */ le(null), a = /* @__PURE__ */ le(kt([])), o = /* @__PURE__ */ le("(12*8+5)/2"), c = /* @__PURE__ */ le(0), v = /* @__PURE__ */ le(""), p = /* @__PURE__ */ le(!1), h = /* @__PURE__ */ le(""), g = /* @__PURE__ */ le(""), _ = /* @__PURE__ */ le(""), w = /* @__PURE__ */ le(null);
  const u = /* @__PURE__ */ St(() => ve.state.panelTab), m = /* @__PURE__ */ St(() => ve.state.agentTrace), b = /* @__PURE__ */ St(() => E(d(g)));
  function E(A) {
    const K = String(A || "").trim();
    return K ? /^<!doctype\s+html/i.test(K) || /^<html[\s>]/i.test(K) ? K : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + K.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Re(() => {
    const A = () => {
      try {
        var K, W;
        L(p, !!(!((K = window.JarvisAgentChat) === null || K === void 0 || (W = K.isEnabled) === null || W === void 0) && W.call(K)));
      } catch (me) {
        L(p, !1);
      }
    };
    return A(), window.addEventListener("jarvis:agent-mode", A), () => window.removeEventListener("jarvis:agent-mode", A);
  });
  function T(A) {
    var K, W, me, De;
    const Oe = A.currentTarget.checked;
    (K = window.JarvisAgentChat) === null || K === void 0 || (W = K.setEnabled) === null || W === void 0 || W.call(K, Oe), L(p, !!(!((me = window.JarvisAgentChat) === null || me === void 0 || (De = me.isEnabled) === null || De === void 0) && De.call(me)));
  }
  Re(() => {
    try {
      L(i, localStorage.getItem(n) || "", !0);
    } catch (A) {
    }
  });
  const k = /* @__PURE__ */ St(() => d(i).trim() ? d(i).trim().split(/\s+/).length : 0);
  function G(A) {
    L(i, A.currentTarget.value, !0);
    try {
      localStorage.setItem(n, d(i));
    } catch (K) {
    }
  }
  function J() {
    const A = d(i).trim();
    A && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: A }));
  }
  function q() {
    L(i, "");
    try {
      localStorage.removeItem(n);
    } catch (A) {
    }
  }
  Re(() => {
    try {
      const A = localStorage.getItem(r) || "";
      A && (L(h, A, !0), L(g, A, !0));
    } catch (A) {
    }
  }), Re(() => {
    const A = (K) => {
      const W = K.detail, me = typeof W == "string" ? W : W && typeof W == "object" && (W.html || W.code) || "";
      if (!(typeof me != "string" || !me.trim())) {
        L(w, null), L(h, me, !0), L(g, me, !0), L(_, typeof W == "object" && W && W.title ? String(W.title) : "", !0);
        try {
          localStorage.setItem(r, me);
        } catch (De) {
        }
        ve.setPanelTab("preview"), ve.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", A), () => window.removeEventListener("jarvis:artifact-open", A);
  }), Re(() => {
    const A = (K) => {
      const W = K.detail;
      !W || typeof W != "object" || (L(w, {
        index: Number(W.index) || 1,
        kind: W.kind === "web" ? "web" : "rag",
        title: String(W.title || "Nguồn"),
        url: String(W.url || ""),
        passage: String(W.passage || ""),
        source: String(W.source || "")
      }, !0), ve.setPanelTab("preview"), ve.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", A), () => window.removeEventListener("jarvis:citation-open", A);
  });
  function oe() {
    L(w, null);
  }
  function _e(A) {
    L(h, A.currentTarget.value, !0);
    try {
      d(h) ? localStorage.setItem(r, d(h)) : localStorage.removeItem(r);
    } catch (K) {
    }
  }
  function fe() {
    L(g, d(h).trim(), !0);
    try {
      d(g) ? localStorage.setItem(r, d(g)) : localStorage.removeItem(r);
    } catch (A) {
    }
  }
  function ye() {
    L(h, ""), L(g, ""), L(_, "");
    try {
      localStorage.removeItem(r);
    } catch (A) {
    }
  }
  function te() {
    const A = window.JarvisAgent;
    if (!A) {
      L(a, [], !0), L(c, 0);
      return;
    }
    try {
      var K, W;
      L(a, ((K = A.listTools) === null || K === void 0 ? void 0 : K.call(A)) || [], !0), L(c, (((W = A.mcpServers) === null || W === void 0 ? void 0 : W.call(A)) || []).length, !0);
    } catch (me) {
      L(a, [], !0), L(c, 0);
    }
  }
  Re(() => {
    d(u) === "agent" && te();
  });
  async function y() {
    const A = window.JarvisAgent;
    if (!A) {
      L(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    L(v, "…");
    const K = await A.runTool("calculate", { expression: d(o) });
    L(v, K.ok ? `= ${K.result.value}` : `Lỗi: ${K.error}`, !0), ve.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: d(o) },
      result: d(v),
      ok: !!K.ok
    });
  }
  function B() {
    ve.clearAgentTrace();
  }
  function $e(A) {
    A.preventDefault(), L(s, !0), A.currentTarget.setPointerCapture(A.pointerId);
  }
  function gt(A) {
    if (!d(s) || !d(l)) return;
    const K = d(l).parentElement;
    K && ve.setRightPanelWidth(K.getBoundingClientRect().right - A.clientX);
  }
  function Zt(A) {
    var K, W;
    L(s, !1), (K = (W = A.currentTarget).releasePointerCapture) === null || K === void 0 || K.call(W, A.pointerId);
  }
  var Ne = cv();
  yt(Ne, 1, "side-panel", null, {}, { open });
  var ge = P(Ne);
  let xn;
  var $n = S(ge, 2), Un = P($n), Tn = P(Un);
  let wr;
  var en = S(Tn, 2);
  let En;
  var Mn = S(en, 2);
  let An;
  C(Un);
  var br = S(Un, 2);
  C($n);
  var Xn = S($n, 2), yr = (A) => {
    var K = Uc(), W = _n(K);
    Ys(W);
    var me = S(W, 2), De = P(me), Oe = be(De), Ke = S(De, 2), He = P(Ke), Qe = S(He, 2);
    C(Ke), C(me), pe(() => {
      var Fe;
      $i(W, d(i)), de(Oe, `${(Fe = d(k)) !== null && Fe !== void 0 ? Fe : ""} từ`);
    }), j("input", W, G), j("click", He, J), j("click", Qe, q), V(A, K);
  }, Yn = (A) => {
    var K = As(), W = _n(K), me = (Oe) => {
      var Ke = tv(), He = P(Ke), Qe = P(He), Fe = be(Qe), Ht = S(Qe, 2), $ = P(Ht), M = (ce) => {
        var he = Xc();
        pe(() => Ue(he, "href", d(w).url)), V(ce, he);
      };
      Le($, (ce) => {
        d(w).url && ce(M);
      });
      var F = S($, 2);
      C(Ht), C(He);
      var N = S(He, 2), O = P(N), z = be(O, !0), Te = S(O, 2), rt = (ce) => {
        var he = Yc(), mt = be(he, !0);
        pe(() => de(mt, d(w).source)), V(ce, he);
      };
      Le(Te, (ce) => {
        d(w).source && ce(rt);
      });
      var Ee = S(Te, 2), Ve = (ce) => {
        var he = Qc(), mt = be(he, !0);
        pe(() => de(mt, d(w).passage)), V(ce, he);
      }, Nt = (ce) => {
        var he = Zc();
        V(ce, he);
      };
      Le(Ee, (ce) => {
        d(w).passage ? ce(Ve) : d(w).url || ce(Nt, 1);
      });
      var Cn = S(Ee, 2), Pn = (ce) => {
        var he = ev(), mt = be(he, !0);
        pe(() => {
          Ue(he, "href", d(w).url), de(mt, d(w).url);
        }), V(ce, he);
      };
      Le(Cn, (ce) => {
        d(w).url && ce(Pn);
      }), C(N), C(Ke), pe(() => {
        var ce;
        de(Fe, `🔗 Nguồn [${(ce = d(w).index) !== null && ce !== void 0 ? ce : ""}]`), de(z, d(w).title);
      }), j("click", F, oe), V(Oe, Ke);
    }, De = (Oe) => {
      var Ke = iv(), He = P(Ke), Qe = S(P(He), 2), Fe = P(Qe), Ht = S(Fe, 2);
      C(Qe), C(He);
      var $ = S(He, 2);
      Ys($);
      var M = S($, 2), F = (O) => {
        var z = nv(), Te = be(z);
        pe(() => {
          Ue(Te, "title", d(_) || "Xem trước artifact"), Ue(Te, "srcdoc", d(b));
        }), V(O, z);
      }, N = (O) => {
        var z = rv();
        V(O, z);
      };
      Le(M, (O) => {
        d(g) ? O(F) : O(N, -1);
      }), C(Ke), pe(() => $i($, d(h))), j("click", Fe, fe), j("click", Ht, ye), j("input", $, _e), j("keydown", $, (O) => {
        (O.ctrlKey || O.metaKey) && O.key === "Enter" && (O.preventDefault(), fe());
      }), V(Oe, Ke);
    };
    Le(W, (Oe) => {
      d(w) ? Oe(me) : Oe(De, -1);
    }), V(A, K);
  }, Qn = (A) => {
    var K = uv(), W = P(K), me = P(W), De = P(me);
    Ur(De), et(2), C(me), et(2), C(W);
    var Oe = S(W, 2), Ke = P(Oe), He = be(Ke), Qe = S(Ke, 2), Fe = P(Qe);
    on(Fe, 17, () => d(a), (re) => re.name, (re, we) => {
      var Ce = wl(), Zn = P(Ce), kr = be(Zn, !0), ci = S(Zn);
      C(Ce), pe(() => {
        var er;
        de(kr, d(we).name), de(ci, ` — ${(er = d(we).description) !== null && er !== void 0 ? er : ""}`);
      }), V(re, Ce);
    });
    var Ht = S(Fe, 2), $ = (re) => {
      var we = sv();
      V(re, we);
    };
    Le(Ht, (re) => {
      d(a).length === 0 && re($);
    }), C(Qe), C(Oe);
    var M = S(Oe, 2), F = S(P(M), 2), N = P(F);
    Ur(N);
    var O = S(N, 2);
    C(F);
    var z = S(F, 2), Te = (re) => {
      var we = lv(), Ce = be(we, !0);
      pe(() => de(Ce, d(v))), V(re, we);
    };
    Le(z, (re) => {
      d(v) && re(Te);
    }), C(M);
    var rt = S(M, 2), Ee = P(rt), Ve = P(Ee), Nt = S(Ve), Cn = (re) => {
      var we = av();
      j("click", we, B), V(re, we);
    };
    Le(Nt, (re) => {
      d(m).length && re(Cn);
    }), C(Ee);
    var Pn = S(Ee, 2), ce = P(Pn);
    on(ce, 17, () => d(m), Fu, (re, we) => {
      var Ce = wl();
      let Zn;
      var kr = P(Ce), ci = be(kr, !0), er = S(kr);
      C(Ce), pe((vi) => {
        Zn = yt(Ce, 1, "", null, Zn, { err: d(we).ok === !1 }), de(ci, d(we).tool || d(we).step), de(er, ` → ${vi != null ? vi : ""}`);
      }, [() => String(d(we).result).slice(0, 120)]), V(re, Ce);
    });
    var he = S(ce, 2), mt = (re) => {
      var we = ov();
      V(re, we);
    };
    Le(he, (re) => {
      d(m).length === 0 && re(mt);
    }), C(Pn), C(rt), C(K), pe(() => {
      var re, we, Ce;
      nc(De, d(p)), de(He, `Tool đã đăng ký (${(re = d(a).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(we = d(c)) !== null && we !== void 0 ? we : ""}`), $i(N, d(o)), de(Ve, `Trace (${(Ce = d(m).length) !== null && Ce !== void 0 ? Ce : ""}) `);
    }), j("change", De, T), j("input", N, (re) => L(o, re.currentTarget.value, !0)), j("keydown", N, (re) => re.key === "Enter" && y()), j("click", O, y), V(A, K);
  };
  Le(Xn, (A) => {
    d(u) === "notes" ? A(yr) : d(u) === "preview" ? A(Yn, 1) : A(Qn, -1);
  }), C(Ne), Gn(Ne, (A) => L(l, A), () => d(l)), pe(() => {
    var A;
    xn = yt(ge, 1, "panel-resize-handle", null, xn, { dragging: d(s) }), Ue(ge, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(A = Jc.min) !== null && A !== void 0 ? A : ""}px)`), wr = yt(Tn, 1, "panel-tab", null, wr, { active: d(u) === "notes" }), Ue(Tn, "aria-selected", d(u) === "notes"), En = yt(en, 1, "panel-tab", null, En, { active: d(u) === "agent" }), Ue(en, "aria-selected", d(u) === "agent"), An = yt(Mn, 1, "panel-tab", null, An, { active: d(u) === "preview" }), Ue(Mn, "aria-selected", d(u) === "preview");
  }), j("pointerdown", ge, $e), j("pointermove", ge, gt), j("pointerup", ge, Zt), j("click", Tn, () => ve.setPanelTab("notes")), j("click", en, () => ve.setPanelTab("agent")), j("click", Mn, () => ve.setPanelTab("preview")), j("click", br, () => ve.setRightPanelOpen(!1)), V(e, Ne), bn();
}
Vn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var fv = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function dv() {
  return kt({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var Ge = dv();
function hv(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return wo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function bl(e, t) {
  e === "sessions" ? Ge.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? Ge.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? Ge.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? Ge.activeId = t != null ? t : null : e === "sessionFilter" && (Ge.sessionFilter = t == null ? "" : String(t));
}
function pv() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of fv) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => Ge[t],
        set: (n) => bl(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: Ge,
      snapshot: hv,
      get: (t) => Ge[t],
      set: (t, n) => bl(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var _v = /* @__PURE__ */ ee("<option>(Không có phiên khớp)</option>"), gv = /* @__PURE__ */ ee("<option> </option>"), mv = /* @__PURE__ */ ee("<span> </span>"), wv = /* @__PURE__ */ ee('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), bv = /* @__PURE__ */ ee('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), yv = /* @__PURE__ */ ee('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search"></use></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions"><button id="sidebar-search-btn" class="btn sidebar-search-btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg> Tìm sâu</button> <span id="sidebar-search-count" class="sidebar-search-count"></span></div></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function kv(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ le(!1), i = /* @__PURE__ */ le(kt([])), s = /* @__PURE__ */ le("Đang tải…");
  function l($) {
    const M = [], F = window;
    let N = null;
    try {
      var O;
      N = ((O = F.getModelMeta) === null || O === void 0 || (O = O.call(F, $)) === null || O === void 0 ? void 0 : O.model) || null;
    } catch (Ee) {
      N = null;
    }
    const z = String($ || "").toLowerCase();
    ((Array.isArray(N == null ? void 0 : N.inputModalities) ? N.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(z)) && M.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Te = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), rt = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(z);
    return (Te || rt) && M.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(z) && M.push({
      text: "Fast",
      cls: "b-fast"
    }), M.slice(0, 3);
  }
  function a() {
    try {
      let M = 0;
      for (let F = 1; F <= 10; F++) {
        var $;
        ((($ = window.localStorage) === null || $ === void 0 ? void 0 : $.getItem(`jarvis_api_${F}`)) || "").trim() && M++;
      }
      return M;
    } catch (M) {
      return 0;
    }
  }
  function o() {
    const $ = d(n);
    if (!$) return;
    const M = $.options[$.selectedIndex];
    L(s, M ? M.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const $ = d(n);
    if (!$) return;
    const M = [], F = (N, O) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: O,
      badges: l(N.value)
    });
    Array.from($.children).forEach((N) => {
      if (N.tagName === "OPTGROUP") {
        const O = N, z = Array.from(O.querySelectorAll("option")).map((Te) => F(Te, Te.dataset.provider || ""));
        M.push({
          label: O.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || O.label,
          count: z.length,
          items: z
        });
      } else if (N.tagName === "OPTION") {
        const O = N;
        let z = M.find((Te) => Te.label === "Khác");
        z || (z = {
          label: "Khác",
          count: 0,
          items: []
        }, M.push(z)), z.items.push(F(O, O.dataset.provider || "")), z.count = z.items.length;
      }
    }), L(i, M, !0), o();
  }
  function v($, M) {
    return $ ? String($.name || "").toLowerCase().includes(M) ? !0 : ($.his || []).some((F) => String(F.model || "").toLowerCase().includes(M) ? !0 : String(F.text || "").toLowerCase().includes(M)) : !1;
  }
  const p = /* @__PURE__ */ St(() => {
    const $ = (Ge.sessionFilter || "").trim().toLowerCase(), M = Ge.sessions || [];
    let F = M;
    if ($) {
      const N = M.filter((z) => v(z, $)), O = M.find((z) => z.id === Ge.activeId);
      F = O && !N.includes(O) ? [O, ...N] : N;
    }
    return F.map((N) => {
      var O, z;
      const Te = N.pinned ? "📌 " : N.color ? "● " : "";
      return {
        id: String((O = N.id) !== null && O !== void 0 ? O : ""),
        label: `${Te}${(z = N.name) !== null && z !== void 0 ? z : ""}`
      };
    });
  }), h = /* @__PURE__ */ St(() => {
    const $ = Ge.sessions.find((N) => N.id === Ge.activeId), M = window.apiKeys, F = ($ == null ? void 0 : $.engine) === "interactions" && ($ != null && $.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(M) ? M.indexOf($.assignedApiKey) : -1) + 1}` : "";
    return `${Ge.chatHistory.length} tin nhắn${F}`;
  });
  Re(() => {
    const $ = Ge.activeId, M = document.getElementById("session-select");
    M && $ && M.value !== $ && (M.value = $);
  }), Re(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function g($, M) {
    const F = d(n);
    if (!F) return;
    const N = Array.from(F.options), O = N.find((z) => z.value === $ && (!M || z.dataset.provider === M)) || N.find((z) => z.value === $);
    O && (F.selectedIndex = N.indexOf(O), F.dispatchEvent(new Event("change", { bubbles: !0 })), o(), w(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function _() {
    L(r, !0), c();
  }
  function w() {
    L(r, !1);
  }
  function u() {
    d(r) ? w() : _();
  }
  function m($) {
    $.key === "Escape" && ($.preventDefault(), w());
  }
  Re(() => {
    let $ = null, M = 0, F = !1;
    const N = () => {
      if (F) return;
      const O = document.getElementById("model-select");
      if (!O) {
        M++ < 50 && setTimeout(N, 100);
        return;
      }
      L(n, O, !0), c(), $ = new MutationObserver(() => c()), $.observe(O, {
        childList: !0,
        subtree: !0
      }), O.addEventListener("change", o);
    };
    return N(), () => {
      F = !0, $ && $.disconnect();
      const O = document.getElementById("model-select");
      O && O.removeEventListener("change", o);
    };
  }), Re(() => {
    if (!d(r)) return;
    const $ = (M) => {
      const F = document.getElementById("model-picker");
      F && !F.contains(M.target) && w();
    };
    return document.addEventListener("click", $, !0), () => document.removeEventListener("click", $, !0);
  });
  var b = yv(), E = S(P(b), 2), T = S(P(E), 2), k = S(P(T), 2), G = P(k), J = ($) => {
    var M = _v();
    M.value = M.__value = "", V($, M);
  }, q = ($) => {
    var M = As(), F = _n(M);
    on(F, 17, () => d(p), (N) => N.id, (N, O) => {
      var z = gv(), Te = be(z, !0), rt = {};
      pe(() => {
        if (Qu(z, d(O).id === Ge.activeId), de(Te, d(O).label), rt !== (rt = d(O).id)) {
          var Ee;
          z.value = (Ee = z.__value = rt) !== null && Ee !== void 0 ? Ee : "";
        }
      }), V(N, z);
    }), V($, M);
  };
  Le(G, ($) => {
    d(p).length === 0 ? $(J) : $(q, -1);
  }), C(k);
  var oe = S(k, 4), _e = S(P(oe), 4), fe = P(_e), ye = P(fe);
  ye.value = ye.__value = "tavily";
  var te = S(ye);
  te.value = te.__value = "serper", C(fe), C(_e), et(12), C(oe);
  var y = S(oe, 2), B = S(y, 2), $e = S(P(B), 4), gt = P($e), Zt = be(gt, !0);
  et(2), C($e);
  var Ne = S($e, 2);
  let ge;
  var xn = P(Ne), $n = P(xn), Un = be($n), Tn = S($n, 2), wr = be(Tn);
  C(xn);
  var en = S(xn, 2);
  on(en, 21, () => d(i), ($) => $.label, ($, M) => {
    var F = bv(), N = _n(F), O = P(N), z = S(O), Te = be(z);
    C(N);
    var rt = S(N, 2);
    on(rt, 17, () => d(M).items, (Ee) => Ee.provider + "::" + Ee.value, (Ee, Ve) => {
      var Nt = wv(), Cn = P(Nt), Pn = be(Cn, !0), ce = S(Cn, 2);
      on(ce, 21, () => d(Ve).badges, (he) => he.text, (he, mt) => {
        var re = mv(), we = be(re, !0);
        pe(() => {
          var Ce;
          yt(re, 1, `mbadge ${(Ce = d(mt).cls) !== null && Ce !== void 0 ? Ce : ""}`), de(we, d(mt).text);
        }), V(he, re);
      }), C(ce), C(Nt), pe(() => {
        var he;
        Ue(Nt, "aria-selected", d(Ve).value === ((he = d(n)) === null || he === void 0 ? void 0 : he.value)), de(Pn, d(Ve).label);
      }), j("click", Nt, () => g(d(Ve).value, d(Ve).provider)), V(Ee, Nt);
    }), pe(() => {
      var Ee, Ve;
      de(O, `${(Ee = d(M).label) !== null && Ee !== void 0 ? Ee : ""} `), de(Te, `(${(Ve = d(M).items.length) !== null && Ve !== void 0 ? Ve : ""})`);
    }), V($, F);
  }), C(en), C(Ne), C(B);
  var En = S(B, 2), Mn = S(P(En), 2), An = P(Mn);
  An.value = An.__value = "stream";
  var br = S(An);
  br.value = br.__value = "interactions", C(Mn), C(En);
  var Xn = S(En, 2), yr = S(P(Xn), 2), Yn = P(yr);
  Yn.value = Yn.__value = "minimal";
  var Qn = S(Yn);
  Qn.value = Qn.__value = "low";
  var A = S(Qn);
  A.value = A.__value = "medium";
  var K = S(A);
  K.value = K.__value = "high", C(yr), C(Xn);
  var W = S(Xn, 2), me = S(P(W), 2), De = P(me);
  De.value = De.__value = "auto", C(me), et(2), C(W), et(6), C(T), C(E);
  var Oe = S(E, 2), Ke = P(Oe), He = be(Ke, !0), Qe = S(Ke, 2), Fe = P(Qe), Ht = S(Fe, 2);
  et(2), C(Qe), C(Oe), C(b), pe(($, M) => {
    Ue($e, "aria-expanded", d(r)), de(Zt, d(s)), ge = yt(Ne, 1, "model-picker-popover", null, ge, { open: d(r) }), de(Un, `Google: ${$ != null ? $ : ""} key`), de(wr, `${M != null ? M : ""} model`), de(He, d(h));
  }, [() => a(), () => d(i).reduce(($, M) => $ + M.items.length, 0)]), j("click", y, () => {
    var $, M;
    return ($ = (M = window).openKnowledgeModal) === null || $ === void 0 ? void 0 : $.call(M);
  }), j("click", $e, u), j("keydown", Ne, m), j("click", Fe, () => {
    var $, M;
    return ($ = (M = window).openCloudSyncModal) === null || $ === void 0 ? void 0 : $.call(M);
  }), j("click", Ht, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), V(e, b), bn();
}
Vn(["click", "keydown"]);
var Sv = /* @__PURE__ */ ee('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function xv(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ le("…");
  Re(() => {
    const y = document.querySelector('meta[name="jarvis-app-version"]');
    y && L(n, y.getAttribute("content") || "…", !0);
  });
  var r = Sv(), i = _n(r), s = P(i), l = S(P(s), 2), a = S(P(l), 4), o = be(a);
  C(l), C(s);
  var c = S(s, 2), v = P(c), p = S(v, 2), h = S(p, 2), g = S(h, 6), _ = P(g), w = S(_, 2), u = P(w), m = S(u, 2), b = S(m, 2);
  et(6), C(w), C(g), C(c), C(i);
  var E = S(i, 10), T = S(P(E), 2), k = S(P(T), 10), G = S(k, 2), J = S(G, 2);
  C(T);
  var q = S(T, 2), oe = P(q), _e = S(oe, 2), fe = S(_e, 2), ye = S(fe, 2), te = S(ye, 2);
  C(q), et(6), C(E), pe(() => {
    var y;
    return de(o, `v${(y = d(n)) !== null && y !== void 0 ? y : ""}`);
  }), j("click", v, () => {
    var y, B;
    return (y = (B = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", p, () => {
    var y, B;
    return (y = (B = window).startLiveVoiceCall) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", h, () => {
    var y, B;
    return (y = (B = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", _, () => {
    var y, B;
    return (y = (B = window).toggleHeaderMore) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", u, () => {
    var y, B;
    return (y = (B = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", m, () => {
    var y, B;
    return (y = (B = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", b, () => {
    var y, B;
    return (y = (B = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", k, () => {
    var y, B;
    return (y = (B = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", G, () => {
    var y, B;
    return (y = (B = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", J, () => {
    var y, B;
    return (y = (B = window).toggleComposerMore) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", oe, () => {
    var y, B;
    return (y = (B = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", _e, () => {
    var y, B;
    return (y = (B = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", fe, () => {
    var y, B;
    return (y = (B = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", ye, () => {
    var y, B;
    return (y = (B = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(B);
  }), j("click", te, () => {
    var y, B;
    return (y = (B = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(B);
  }), V(e, r), bn();
}
Vn(["click"]);
var qa = class {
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
    var r;
    const i = this.tools.get(e);
    if (!i) return {
      ok: !1,
      error: `Tool không tồn tại: ${e}`
    };
    const s = Array.isArray((r = i.parameters) === null || r === void 0 ? void 0 : r.required) ? i.parameters.required : [];
    for (const c of s) if (t == null || t[c] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${c}'`
    };
    const l = Promise.resolve().then(() => i.handler(t)).then((c) => ({
      ok: !0,
      result: c
    })).catch((c) => ({
      ok: !1,
      error: String((c == null ? void 0 : c.message) || c)
    }));
    if (!n) return l;
    let a;
    const o = new Promise((c) => {
      a = setTimeout(() => c({
        ok: !1,
        error: `Tool ${e}: timeout ${n}ms`
      }), n);
    });
    try {
      return await Promise.race([l, o]);
    } finally {
      clearTimeout(a);
    }
  }
};
function $v(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function ja(e) {
  const t = $v(String(e));
  let n = 0;
  const r = () => t[n], i = () => t[n++];
  function s() {
    const p = r();
    if (p === "(") {
      i();
      const g = c();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return g;
    }
    if (p === void 0 || !/^[0-9.]+$/.test(p)) throw new Error(`Token lạ: ${p}`);
    i();
    const h = Number(p);
    if (!Number.isFinite(h)) throw new Error("Số không hợp lệ");
    return h;
  }
  function l() {
    return r() === "-" ? (i(), -l()) : r() === "+" ? (i(), l()) : a();
  }
  function a() {
    const p = s();
    return r() === "^" ? (i(), Math.pow(p, l())) : p;
  }
  function o() {
    let p = l();
    for (; r() === "*" || r() === "/" || r() === "%"; ) {
      const h = i(), g = l();
      h === "*" ? p *= g : h === "/" ? p /= g : p %= g;
    }
    return p;
  }
  function c() {
    let p = o();
    for (; r() === "+" || r() === "-"; ) {
      const h = i(), g = o();
      p = h === "+" ? p + g : p - g;
    }
    return p;
  }
  const v = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return v;
}
function Da(e = {}) {
  const t = new qa();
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
      value: ja(n)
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
    handler: async ({ query: n, topK: r = 4 }) => typeof e.ragSearch != "function" ? { error: "RAG search chưa sẵn sàng (module rag chưa nạp)" } : (await e.ragSearch(n, { topK: r }) || []).map((i) => {
      var s, l, a, o;
      return {
        text: ((s = i.item) === null || s === void 0 ? void 0 : s.text) || "",
        title: ((l = i.item) === null || l === void 0 ? void 0 : l.title) || ((a = i.item) === null || a === void 0 ? void 0 : a.docName) || "",
        similarity: (o = i.similarity) !== null && o !== void 0 ? o : i.finalScore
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
    handler: async ({ name: n, arguments: r = {} }) => {
      var i;
      return typeof ((i = e.mcp) === null || i === void 0 ? void 0 : i.call) != "function" ? { error: "Chưa cấu hình MCP server" } : e.mcp.call(n, r);
    }
  }), t;
}
typeof window != "undefined" && (window.JarvisToolRegistry = {
  ToolRegistry: qa,
  createDefaultRegistry: Da,
  safeCalc: ja
});
function Ls(e = []) {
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
function Ka(e) {
  var t;
  if (!e) return null;
  let n = String(e).trim();
  const r = n.match(/```(?:json)?\s*([\s\S]*?)```/i);
  r && (n = r[1].trim());
  const i = (o) => {
    try {
      return JSON.parse(o);
    } catch (c) {
      return null;
    }
  };
  let s = i(n);
  if (!s) {
    const o = n.indexOf("{"), c = n.lastIndexOf("}");
    o >= 0 && c > o && (s = i(n.slice(o, c + 1)));
  }
  if (!s || typeof s != "object") return null;
  const l = s.action === "final" || s.action === "tool" ? s.action : void 0, a = s.name || s.tool;
  return !l && !a && !s.answer ? null : {
    action: l,
    name: a,
    arguments: s.arguments || s.args || s.input || {},
    answer: (t = s.answer) !== null && t !== void 0 ? t : s.response
  };
}
async function Ga(e = {}) {
  const { goal: t, llm: n, registry: r, maxSteps: i = 50, onStep: s, systemPrompt: l, history: a = [] } = e;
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
  if (!r || typeof r.execute != "function") return {
    done: !1,
    answer: "Thiếu tool registry",
    steps: []
  };
  const o = typeof r.list == "function" ? r.list() : [], c = l || Ls(o), v = [];
  let p = [
    ...a,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), h = 0;
  for (let _ = 1; _ <= Math.max(1, i); _++) {
    const w = `${c}

${p}`;
    let u;
    try {
      u = await n(w);
    } catch (k) {
      return v.push({
        step: _,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(k == null ? void 0 : k.message) || k}`
      }), s == null || s(v[v.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: v
      };
    }
    const m = Ka(u);
    if (!m) {
      if (h++, p += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, h >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: v,
        rawReply: u
      };
      continue;
    }
    if (m.action === "final" || m.action !== "tool" && m.answer) {
      var g;
      const k = (g = m.answer) !== null && g !== void 0 ? g : "";
      return v.push({
        step: _,
        tool: null,
        ok: !0,
        result: k,
        final: !0
      }), s == null || s(v[v.length - 1], { goal: t }), {
        done: !0,
        answer: k,
        steps: v
      };
    }
    const b = m.name;
    if (!b) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: v
    };
    const E = await r.execute(b, m.arguments || {});
    h = E.ok ? 0 : h + 1;
    const T = {
      step: _,
      tool: b,
      args: m.arguments || {},
      ok: !!E.ok,
      result: E.ok ? E.result : E.error
    };
    if (v.push(T), s == null || s(T, { goal: t }), p += `
Kết quả công cụ [${b}]: ${JSON.stringify(E).slice(0, 4e3)}`, h >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: v
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${i} bước mà chưa kết luận`,
    steps: v
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: Ls,
  extractJsonAction: Ka,
  runAgent: Ga,
  ...window.JarvisAgent || {}
});
var Wa = "jarvis_mcp_servers";
function Rs() {
  try {
    const e = localStorage.getItem(Wa), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Ja(e) {
  try {
    return localStorage.setItem(Wa, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Tv(e = {}) {
  const { getClient: t } = e, n = Rs();
  if (!n.length) return null;
  let r = null;
  const i = () => (r || (r = (async () => {
    let s = null;
    return t || ({ McpClient: s } = await import("./mcp-client-DAPmEDQy.js")), n.map((l) => {
      const a = t ? t(l) : new s(l);
      return {
        name: l.name || l.url,
        client: a
      };
    });
  })()), r);
  return {
    list: async () => {
      const s = [];
      for (const { name: l, client: a } of await i()) try {
        (await a.listTools() || []).forEach((o) => s.push({
          server: l,
          ...o
        }));
      } catch (o) {
        s.push({
          server: l,
          error: String((o == null ? void 0 : o.message) || o)
        });
      }
      return s;
    },
    call: async (s, l) => {
      let a;
      for (const { client: o } of await i()) try {
        return await o.callTool(s, l);
      } catch (c) {
        a = c;
      }
      throw a || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${s}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: Rs,
  saveMcpServers: Ja,
  createMcpHandlers: Tv
});
function yl(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Sn(Cc, { target: t }) : null;
}
function kl(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Sn(Vc, { target: t }) : null;
}
function Sl(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Sn(kv, { target: t }) : null;
}
function xl(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Sn(xv, { target: t }) : null;
}
function $l(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Sn(vv, { target: t });
  let r = ve.state.rightPanelOpen;
  const i = (s = !1) => {
    const l = ve.state.rightPanelOpen, a = () => {
      t.style.setProperty("--panel-width", ve.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", l), t.setAttribute("aria-hidden", l ? "false" : "true");
    }, o = l !== r;
    if (r = l, s && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(a);
        return;
      } catch (v) {
      }
    }
    a();
  };
  return i(!1), Ra(() => i(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const s = ve.state.rightPanelOpen;
      r.setAttribute("aria-pressed", s ? "true" : "false"), r.classList.toggle("active", s);
    };
    r.addEventListener("click", () => ve.toggleRightPanel()), Ra(i), i();
  };
  pv(), window.__jarvisIslandReady = !1, window.appConfirm = (r) => _l("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => _l("prompt", String(r != null ? r : ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => ve.toggleRightPanel(),
    setRightPanelOpen: (r) => ve.setRightPanelOpen(r),
    setRightPanelWidth: (r) => ve.setRightPanelWidth(r),
    setPanelTab: (r) => ve.setPanelTab(r),
    setComposerSending: (r) => ve.setComposerSending(r),
    pushAgentTrace: (r) => ve.pushAgentTrace(r),
    clearAgentTrace: () => ve.clearAgentTrace(),
    getSnapshot: () => Wc()
  }, window.mountJarvisIsland = yl, window.mountJarvisComposer = kl, window.mountJarvisSidePanel = $l, window.mountJarvisSidebar = Sl, window.mountJarvisChatView = xl;
  const e = Da({
    ragSearch: (r, i) => {
      var s, l, a;
      return (s = (l = window.JarvisRAG) === null || l === void 0 || (a = l.searchSimilar) === null || a === void 0 ? void 0 : a.call(l, r, i)) !== null && s !== void 0 ? s : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var r;
        const i = (r = window.JarvisMcpTools) === null || r === void 0 ? void 0 : r.createMcpHandlers();
        return i ? i.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (r, i) => {
        var s;
        const l = (s = window.JarvisMcpTools) === null || s === void 0 ? void 0 : s.createMcpHandlers();
        return l ? l.call(r, i) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (r, i) => e.execute(r, i),
    runAgent: (r) => Ga({
      registry: e,
      ...r
    }),
    systemPrompt: () => Ls(e.list()),
    mcpServers: () => Rs(),
    setMcpServers: (r) => Ja(r)
  };
  const t = () => {
    const r = [
      ["Island", () => {
        document.getElementById("svelte-root") && yl();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Sl();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && xl();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && kl();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && $l();
      }],
      ["PanelToggle", () => n()]
    ];
    for (const [i, s] of r) try {
      s();
    } catch (l) {
      console.error("[SvelteIsland] mount failed:", i, l);
    }
    try {
      window.__jarvisIslandReady = !0, window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (i) {
    }
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  xl as mountJarvisChatView,
  kl as mountJarvisComposer,
  yl as mountJarvisIsland,
  $l as mountJarvisSidePanel,
  Sl as mountJarvisSidebar
};
