var ns = Array.isArray, Ja = Array.prototype.indexOf, Jn = Array.prototype.includes, Yr = Array.from, qs = Object.keys, Qr = Object.defineProperty, un = Object.getOwnPropertyDescriptor, za = Object.getOwnPropertyDescriptors, Tl = Object.prototype, Ha = Array.prototype, rs = Object.getPrototypeOf, js = Object.isExtensible, hn = () => {
};
function Fa(e) {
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
function Va(e, t) {
  if (ur(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (ur(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ua(e) {
  var t = Va(e, "string");
  return ur(t) == "symbol" ? t : t + "";
}
function ne(e, t, n) {
  return (t = Ua(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var di, Ev = 1 << 24, Mt = 1024, At = 2048, ze = 4096, is = 8192, Ml = 16384, ss = 32768, Bi = 1 << 25, Zr = 65536, Mv = 1 << 17, Av = 1 << 18, zn = 1 << 19, Xa = 1 << 20, pn = 1 << 25, Ks = 1 << 21, ls = 1 << 22, mn = 1 << 23, Ya = 1 << 27, kn = 1 << 26, Tr = /* @__PURE__ */ Symbol("$state"), Al = /* @__PURE__ */ Symbol("component"), Qa = /* @__PURE__ */ Symbol("legacy props"), Za = /* @__PURE__ */ Symbol("proxy path"), Oi = /* @__PURE__ */ Symbol("attributes"), Li = /* @__PURE__ */ Symbol("class"), eo = /* @__PURE__ */ Symbol("style"), Er = /* @__PURE__ */ Symbol("text"), ar = /* @__PURE__ */ Symbol("form reset");
var Ri = new class extends Error {
  constructor(...t) {
    super(...t), ne(this, "name", "StaleReactionError"), ne(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), to = !!(!((di = globalThis.document) === null || di === void 0) && di.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var no = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Zt = {}, Ee = /* @__PURE__ */ Symbol("uninitialized");
function ro() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function io(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function ei(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function so() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var U = !1;
function at(e) {
  U = e;
}
var ie;
function Ye(e) {
  if (e === null)
    throw ei(), Zt;
  return ie = e;
}
function ti() {
  return Ye(/* @__PURE__ */ Pt(ie));
}
function M(e) {
  if (U) {
    if (/* @__PURE__ */ Pt(ie) !== null)
      throw ei(), Zt;
    ie = e;
  }
}
function tt(e = 1) {
  if (U) {
    for (var t = e, n = ie; t--; ) n = /* @__PURE__ */ Pt(n);
    ie = n;
  }
}
function Or(e = !0) {
  for (var t = 0, n = ie; ; ) {
    if (It(n) === 8) {
      var r, i = (r = Tn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Pt(n);
    e && ms(n), n = s;
  }
}
function as(e) {
  var t;
  if (!e || It(e) !== 8)
    throw ei(), Zt;
  return (t = Tn(e)) !== null && t !== void 0 ? t : "";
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
function Nl(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function lo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ao(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function oo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function uo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function co() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function vo() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Bl() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function fo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ho() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function po() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function _o() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var le = !1, os = !1;
var ye = !1;
var go = [];
function mo(e, t = !1, n = !1) {
  return Mr(e, /* @__PURE__ */ new Map(), "", go, null, n);
}
function Mr(e, t, n, r, i = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var l = t.get(e);
    if (l !== void 0) return l;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (ns(e)) {
      var a = Array(e.length);
      t.set(e, a), i !== null && t.set(i, a);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (a[o] = Mr(c, t, n, r, null, s));
      }
      return a;
    }
    if (rs(e) === Tl) {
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
var vn = [];
function Ol() {
  var e = vn;
  vn = [], Fa(e);
}
function en(e) {
  if (vn.length === 0 && !or) {
    var t = vn;
    queueMicrotask(() => {
      t === vn && Ol();
    });
  }
  vn.push(e);
}
function wo() {
  for (; vn.length > 0; ) Ol();
}
var bo = ~(At | ze | Mt);
function We(e, t) {
  e.f = e.f & bo | t;
}
function gr(e) {
  (e.f & 512) !== 0 || e.edges === null ? We(e, Mt) : We(e, ze);
}
var $e = null;
function Gn(e) {
  $e = e;
}
function Sn(e, t = !1, n) {
  $e = {
    p: $e,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: ee,
    l: os && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function xn(e) {
  var t = $e, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) ra(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, $e = t.p, 0)
    var i;
  return us(e);
}
function us(e = {}) {
  return Qr(e, Al, { value: !0 }), e;
}
function mr() {
  return !os || $e !== null && $e.l === null;
}
var S = null;
function Ll(e) {
  S = e;
}
var Lr = 0, Ar = [];
function Ht(e) {
  var t = S;
  return S = e, Lr += 1, U && e !== null && (at(!1), Ar.push(Lr)), t;
}
function Ft(e) {
  Ar[Ar.length - 1] === Lr && (Ar.pop(), at(!0)), Lr -= 1, S = e;
}
function Rl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function cs(e, t) {
  Rl(e, t), t.add(e);
}
function Y(e, t, n) {
  Rl(e, t), t.set(e, n);
}
function P(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function re(e, t, n) {
  return e.set(P(e, t), n), n;
}
function f(e, t) {
  return e.get(P(e, t));
}
function yo(e, t, n, r) {
  var i = ee, s = t.map(mr() ? vs : jl);
  if (!le) {
    r(s);
    return;
  }
  var l = e.filter((v) => !v.settled);
  if (l.length > 0) {
    var a = ko(), o = ql();
    (l.length === 1 ? l[0].promise : Promise.all(l.map((v) => v.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(l[0].run.get_batch());
        try {
          c();
        } catch (v) {
          Tt(v, i);
        }
        qi();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        r(s);
        return;
      }
      var v = n.map((h) => /* @__PURE__ */ $o(h)), p = null;
      si(() => {
        for (var h of v) if (To(h)) {
          d(h);
          return;
        }
        p !== null ? N.revalidate_branch(p) : p = rt(() => {
          try {
            r([...s, ...v]);
          } catch (g) {
            Tt(g, i);
          }
        });
      }, Zr);
    }
  }
}
function ko() {
  var e = ee, t = Q, n = $e, r = N, i = ye ? S : null;
  if (0) var s;
  return function(a = r) {
    Ct(e), ot(t), Gn(n), ye && Ll(i), a !== null && (e.f & 16384) === 0 && lt(a).activate();
  };
}
var So = !1;
function qi(e = !0) {
  So = !1, Ct(null), ot(null), Gn(null), ye && Ll(null), e && (N == null || N.deactivate());
}
var xo = null;
function ql() {
  var e = ee, t = e.b, n = lt(N);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), lt(n).decrement(e);
  };
}
function lt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function vs(e) {
  var t = 2 | At;
  return ee !== null && (ee.f |= zn), {
    ctx: $e,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Cl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ee,
    wv: 0,
    parent: ee,
    ac: null
  };
}
var yt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function $o(e, t, n, r) {
  var i = dr(Ee);
  i.f |= ls;
  var s = /* @__PURE__ */ new Set(), l = xo, a = l && N, o = l && [];
  function c(v = !1) {
    var p = o;
    if (p !== null) {
      o = v ? null : [], v && (a = null);
      for (const h of p) h();
    }
  }
  return du(() => {
    var v, p = ee, h = El();
    try {
      var g = e();
      if (g === Ee) return;
      var _ = Promise.resolve(g), w = Ce == null ? void 0 : Ce.signal;
      _.then((E) => {
        qi(), w != null && w.aborted || h.resolve(E);
      }, (E) => {
        qi(), !(w != null && w.aborted || E === Ri && l === null) && h.reject(E === Ri ? yt : E);
      });
    } catch (E) {
      h.reject(E);
    }
    var u = N, m = ql();
    (v = u.async_deriveds.get(p)) === null || v === void 0 || v.reject(yt), s.add(h), u.async_deriveds.set(p, h);
    const b = (E, $ = void 0) => {
      if (o !== null && $ !== yt) {
        var j;
        if ((j = a) !== null && j !== void 0 || (a = u), lt(u) !== lt(a)) {
          o.push(() => {
            var F = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== h : !lt(u).linked);
            b(E, F ? yt : $);
          });
          return;
        }
      }
      if (m(), s.delete(h), $) {
        if (o !== null && a !== null && (s.size > 0 || $ === yt) && lt(a) === lt(u) && lt(u).async_deriveds.get(p) === h) {
          a = null, c();
          return;
        } else if ($ === yt) return;
      }
      var H = i.equals(E) && !$ && (i.f & 8388608) === 0;
      lt(u).capture(i, $ != null ? $ : E, H, !!$), l !== null && (l.switch(u), l.continued.push(() => c(!0)), l = null), r == null || r($), r = void 0;
    };
    h.promise.then(b, (E) => b(null, E || "unknown"));
  }), ys(() => {
    r == null || r(yt), r = void 0;
    for (const v of s) v.reject(yt);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function To(e) {
  var t;
  return ((t = q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).v === Ee;
}
// @__NO_SIDE_EFFECTS__
function xt(e) {
  const t = /* @__PURE__ */ vs(e);
  return le || ca(t), t;
}
// @__NO_SIDE_EFFECTS__
function jl(e) {
  const t = /* @__PURE__ */ vs(e);
  return t.equals = Il, t;
}
function Eo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) He(t[n]);
  }
}
function ni(e) {
  var t = ee, n = e.parent;
  if (!Bt && n !== null && e.v !== Ee && (n.f & 24576) !== 0)
    return ro(), gr(e), e.v;
  Ct(n);
  var r = fr;
  try {
    return Eo(e), pa(e);
  } finally {
    Ct(t);
  }
}
function cr(e) {
  var t = e;
  if (oi(t)) {
    var n = ce == null ? void 0 : ce.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && Hr(r.deps, r.dv) ? (n.delete(t), ma(t, r)) : ni(t);
  }
}
function Rr(e) {
  var t = ke, n = t.get(e);
  if (n !== void 0 || Ae !== null && (e.f & 512) === 0 && (n = wu(e), n !== void 0))
    return n;
  var r = pr, i = ce, s = q.get(e), l = s != null ? s : e, a = s === void 0 ? (e.f & kn) !== 0 : s.assigned, o = i.get_record(e);
  if (a && !Ts((o != null ? o : e).deps, l.wv)) n = l;
  else if (o !== void 0 && Hr(o.deps, o.dv)) n = o;
  else if (s === void 0 && !a && e.dv !== null && Hr(e.deps, e.dv)) n = e;
  else {
    var c, v;
    ni(e), n = (c = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Ae !== null && bu(e, n, r), n;
}
function Mo(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ms(n), n.fn !== null && (n.teardown = hn), As(n), Ss(n);
    }
  }
}
function Kl(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Wn(t);
}
var Dl, Re = null, cn = null, N = null, Cr = null, Z = null;
function ji(e) {
  Z = e;
}
function ri(e) {
  var t = Z = {
    reverted_values: new Map(Z == null ? void 0 : Z.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: Z
  };
  for (const [n, r] of e != null ? e : []) t.reverted_values.set(n, r);
  return t;
}
function Gl(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var q = null, ke = null, ce = null, Ki = null, Pr = /* @__PURE__ */ new Set(), wn = /* @__PURE__ */ new Set(), or = !1, vr = null, qr = null, Wl = 0;
var an = null, hi = 0, Ao = 1, jr = null, Di = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), Wt = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakSet(), Vt = class Jl {
  constructor() {
    cs(this, W), ne(this, "id", Ao++), ne(this, "started", !1), ne(this, "linked", !0), ne(this, "prev", null), ne(this, "next", null), ne(this, "async_deriveds", /* @__PURE__ */ new Map()), ne(this, "current", /* @__PURE__ */ new Map()), ne(this, "previous", /* @__PURE__ */ new Map()), ne(this, "records", null), ne(this, "folded", []), Y(this, Di, /* @__PURE__ */ new Map()), Y(this, pi, /* @__PURE__ */ new Map()), Y(this, Xe, /* @__PURE__ */ new Map()), Y(this, Dt, []), Y(this, ir, null), Y(this, Wt, /* @__PURE__ */ new Map()), Y(this, jt, []), Y(this, qn, /* @__PURE__ */ new Set()), Y(this, On, /* @__PURE__ */ new Set()), ne(this, "is_fork", !1), ne(this, "merged", null), ne(this, "merge_requests", /* @__PURE__ */ new Set()), Y(this, _i, !1), Y(this, tr, !1), cn === null ? Re = cn = this : (cn.next = this, this.prev = cn), cn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (P(W, this, sr).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!le) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (P(W, this, sr).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!le) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || P(W, this, sr).call(this, n)) return !1;
    for (var r = Re; r !== null; r = r.next)
      if (!(r !== this && !f(_i, r))) {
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
      (r & 24576) === 0 && !P(W, this, sr).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, ze), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, s = null) {
    var l = this.previous.get(t), a = qo(this, t);
    l === void 0 && (l = a == null ? void 0 : a.previous.get(t), l === void 0 && (t.v !== Ee || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & kn) !== 0
    }), l !== void 0 && this.previous.set(t, l)), Bt ? Gl(t) : l !== void 0 && (Z == null || Z.reverted_values.set(t, l), Z == null || Z.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : $s(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ls) !== 0
    };
    if (this.current.set(t, o), Ir) {
      var c;
      ((c = Kt) !== null && c !== void 0 ? c : Kt = /* @__PURE__ */ new Set()).add(t);
    }
    q == null || q.set(t, o), r && ai(), ke == null || ke.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && jo(t, o), r || (an = null, hi = 0, this.mark(t, At, s), an = null, Xs && fr.size > 0 && Go === 0 && Wo());
  }
  deactivate() {
    N = Cr = q = ke = ce = null;
  }
  flush() {
    var t = ri(this.previous);
    try {
      if (P(W, this, Gs).call(this), Pr.size > 0) for (const n of Pr)
        Pr.delete(n), n.linked && !f(tr, n) && P(W, n, Gs).call(n);
    } finally {
      Wl = 0, Ki = null, vr = null, qr = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    P(W, this, Fl).call(this, f(pi, this));
    for (const n of this.async_deriveds.values()) n.reject(yt);
    P(W, this, Dr).call(this), (t = f(ir, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    le && (re(_i, this, !0), P(W, this, Bo).call(this), this.linked && this.prev !== null && P(W, this, Oo).call(this));
  }
  increment(t) {
    var n;
    if (le) {
      var r = (n = f(Xe, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Xe, this).set(t, r + 1);
    }
  }
  decrement(t) {
    le && (f(Dt, this).push(t), !f(tr, this) && (re(tr, this, !0), en(() => {
      re(tr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Di, this).set(t, st != null && st.size ? st : null);
  }
  ondiscard(t) {
    f(pi, this).set(t, st != null && st.size ? st : null);
  }
  settled() {
    var t;
    return ((t = f(ir, this)) !== null && t !== void 0 ? t : re(ir, this, El())).promise;
  }
  static ensure() {
    if (N === null) {
      const t = N = new Jl();
      Cr === null && !or && en(() => {
        t.started || t.flush();
      });
    }
    return N;
  }
  activate() {
    if (N = this, ce = this, jr !== this.id && (jr = null), !le) {
      q = ke = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      q = ke = null;
      return;
    }
    q = new Map(this.current), ke = /* @__PURE__ */ new Map();
    for (let t = Re; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && P(W, t, Hl).call(t, this)) this.folded.push(t);
        else for (const [n, r] of t.previous) !q.has(n) && ((n.f & 2) !== 0 || !n.equals(r.v)) && q.set(n, r);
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
      if (hi += l, hi > 1e5 && an === null && (an = /* @__PURE__ */ new Set()), an !== null) {
        if (an.has(t)) return;
        an.add(t);
      }
      for (var a = 0; a < l; a++) {
        var o = i[a], c = o.f;
        if (!(!s && o === ee)) {
          var v = (c & At) === 0;
          if (Xs && (c & 131072) !== 0)
            this.is_fork || (v && We(o, n), fr.add(o));
          else if ((c & 2) !== 0) {
            v && We(o, n);
            var p = o;
            ke == null || ke.delete(p), this.mark(p, ze, r);
          } else if (v) {
            var h = o;
            (c & 16) !== 0 && et !== null && (We(h, n), et.add(h)), r !== null ? (We(h, n), r.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Ki = t, ce !== null && ce !== this && t !== Q) {
      P(W, this, Kr).call(this, t, (t.f & 2097152) !== 0 ? n : ze);
      return;
    }
    if (Cr !== this && Q === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        P(W, this, Kr).call(this, t, ze);
        return;
      }
      n = ze;
    }
    P(W, this, Vl).call(this, t, n);
  }
};
Dl = Vt;
function Ds() {
  if (!le) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Xe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function sr(e) {
  return f(qn, this).has(e) || (e.f & 33554432) !== 0 && !f(On, this).has(e);
}
function Co() {
  var e = [];
  for (const i of f(jt, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, n = !1; t.parent !== null; ) {
        t = t.parent;
        var r = t.f;
        if ((r & 96) !== 0) {
          if ((r & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= Mt;
        }
      }
      n || e.push(t);
    }
  return re(jt, this, []), e;
}
function Gs() {
  for (var e = this; e !== null; ) e = P(W, e, Po).call(e);
}
function Po() {
  var e;
  if (N = Cr = this, f(Dt, this).length > 0) {
    for (const u of f(Dt, this)) {
      var t, n = (t = f(Xe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Xe, this).delete(u) : f(Xe, this).set(u, n - 1);
    }
    f(Dt, this).length = 0;
  }
  if (Z == null || Z.derived_cache.clear(), le && this.started && jr !== this.id && P(W, this, zl).call(this, this.current.keys()), this.started = !0, jr = this.id, f(Wt, this).size > 0) {
    for (const [u, m] of f(Wt, this)) P(W, this, Vl).call(this, u, m);
    f(Wt, this).clear();
  }
  this.activate();
  for (var r = vr = [], i = [], s = qr = []; f(jt, this).length > 0; ) {
    Wl++ > 1e3 && (P(W, this, Dr).call(this), Lo());
    for (const u of P(W, this, Co).call(this)) try {
      P(W, this, Io).call(this, u, r, i);
    } catch (m) {
      throw Gi(u, !0), P(W, this, Ds).call(this) || this.discard(), m;
    }
    if (f(jt, this).length > 0) {
      for (const u of i) f(jt, this).push(u);
      for (const u of r) f(jt, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (N = null, s.length > 0) {
    var l = Dl.ensure();
    for (const u of s) (u.f & 1024) === 0 && l.schedule(u, ze);
  }
  if (vr = null, qr = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, lt).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, b) => m.id - b.id);
    if (this.merge_requests.clear(), u.length > 0) {
      P(W, this, In).call(this, i), P(W, this, In).call(this, r);
      for (var a = this, o = u.length; o--; ) {
        var c = u[o];
        c !== a && (P(W, c, Ws).call(c, a), a = c);
      }
      return a;
    }
  }
  if (P(W, this, Ds).call(this)) {
    P(W, this, In).call(this, i), P(W, this, In).call(this, r);
    for (const u of f(qn, this)) Gi(u);
    return s.length > 0 ? N : null;
  }
  const v = P(W, this, No).call(this);
  if (v)
    return P(W, this, In).call(this, i), P(W, this, In).call(this, r), P(W, v, Ws).call(v, this), v;
  if (le && wn.size > 0)
    for (const u of wn) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  P(W, this, Ul).call(this, !0), P(W, this, Fl).call(this, f(Di, this));
  var p = Ir, h = Kt;
  try {
    Ir = !0;
    var g = zs(i);
    ye && Js !== null && Js(), zs(r, g);
  } finally {
    Ir = p, Kt = h;
  }
  (e = f(ir, this)) === null || e === void 0 || e.resolve();
  var _ = N;
  if (f(Xe, this).size === 0 && (f(jt, this).length === 0 || _ !== null) && P(W, this, Dr).call(this), le && this.commit_writes(), _ !== null && Z !== null)
    for (const [u, m] of Z.reverted_values) {
      var w;
      ((w = _.previous.get(u)) === null || w === void 0 ? void 0 : w.wv) !== m.wv && Z.reverted_values.delete(u);
    }
  return _;
}
function zl(e) {
  if (le) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const l of t) {
      var r = l.reactions;
      if (r !== null)
        for (const a of r) {
          var i = a.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && We(a, ze), t.add(a);
            continue;
          }
          var s = a;
          n.has(s) || (n.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ze));
        }
    }
  }
}
function Io(e, t, n) {
  e.f ^= Mt;
  for (var r = e.first; r !== null; ) {
    var i = r.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || P(W, this, sr).call(this, r)) && r.fn !== null) {
      s ? r.f ^= Mt : (i & 4) !== 0 ? t.push(r) : le && (i & 16777224) !== 0 ? n.push(r) : oi(r) && Wn(r);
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
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && P(W, this, Hl).call(this, e)) return e;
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
  if (f(Dt, e).length > 0) {
    for (const o of f(Dt, e)) f(Dt, this).push(o);
    f(Dt, e).length = 0;
  }
  if (f(Wt, e).size > 0) {
    for (const [o, c] of f(Wt, e)) P(W, this, Kr).call(this, o, c);
    f(Wt, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, P(W, e, Dr).call(e);
}
function Kr(e, t) {
  (t === 2048 || f(Wt, this).get(e) !== 2048) && f(Wt, this).set(e, t);
}
function In(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (At | ze);
    r !== 0 && (P(W, this, Kr).call(this, n, n.dv === null ? ze : r), We(n, Mt));
  }
}
function Bo() {
  if (le) {
    for (let i = Re; i !== null; i = i.next)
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
          r && e ? i.discard() : t.length > 0 && (P(W, i, zl).call(i, t), Pr.add(i));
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
        Z = t.parent;
      }
    }
  }), e.clear();
}
function Vl(e, t) {
  (e.f & 2048) === 0 && We(e, t), f(jt, this).push(e);
}
function Ul(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, l] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && Ji(l) && !Ji(s);
        if (e && !n && (ma(s, l), (s.f & 4194304) !== 0))
          for (let a = Re; a !== null; a = a.next) {
            var r;
            if (a !== this && !(!((r = a.records) === null || r === void 0) && r.has(s))) {
              var i;
              (i = a.async_deriveds.get(s)) === null || i === void 0 || i.reject(yt);
            }
          }
        Tu(s);
      }
      Fr(s, l);
    }
  }
}
function Oo() {
  if (le) {
    var e = this.prev, t = Re;
    e.next = this.next, this.next === null ? cn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Re = this, this.id = t.id - 1;
  }
}
function Dr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Re = t : e.next = t, t === null ? cn = e : t.prev = e, this.linked = !1, P(W, this, Ul).call(this);
  }
}
var Js = null;
function fs(e) {
  var t = or, n = ce !== N ? ce : null;
  or = !0;
  try {
    var r;
    for (e && (fs(), r = e()); ; ) {
      if (wo(), N === null) return r;
      N.flush();
    }
  } finally {
    or = t, ce = n;
  }
}
function Lo() {
  if (0) {
    var e;
    for (const r of N.current.keys()) {
      var t;
      for (const [i, s] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    co();
  } catch (r) {
    Tt(r, Ki);
  }
}
var Ir = !1, Kt = null, et = null, st = null;
function Ro(e) {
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
    if ((i.f & 24576) === 0 && !(N != null && N.is_skipped(i)) && !Ro(i) && oi(i)) {
      et = /* @__PURE__ */ new Set();
      var s = hr;
      if (Wn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && sa(i), (et == null ? void 0 : et.size) > 0) {
        var l = Z;
        t !== null && ri(t);
        var a = st;
        st = new Map(t);
        try {
          for (const v of et) {
            if ((v.f & 24576) !== 0 || N != null && N.is_skipped(v)) continue;
            const p = [v];
            let h = v.parent;
            for (; h !== null; )
              et.has(h) && (et.delete(h), p.push(h)), h = h.parent;
            for (let g = p.length - 1; g >= 0; g--) {
              const _ = p[g];
              (_.f & 24576) !== 0 || N != null && N.is_skipped(_) || Wn(_);
            }
          }
        } finally {
          st = a, et == null || et.clear(), Z = l;
        }
      }
      if (hr !== s && N !== null && Kt !== null) for (const v of Kt) {
        var o = N.current.get(v);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(v, o);
        }
      }
    }
    Kt == null || Kt.clear();
  }
  return et = null, t;
}
function qo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function jo(e, t) {
  ai(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= kn, gr(e));
}
function Ko(e) {
  var t = q, n = ke, r = ce;
  q = ke = ce = null;
  try {
    e();
  } finally {
    q = t, ke = n, ce = r;
  }
}
function Gi(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    We(e, Mt);
    for (var n = e.first; n !== null; )
      Gi(n, t), n = n.next;
  }
}
function Hs(e, t) {
  return e.label = t, Do(e.v, t), e;
}
function Do(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Za];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var fr = /* @__PURE__ */ new Set();
var Go = 0;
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
function oe(e, t) {
  const n = dr(e, t);
  return ca(n), n;
}
// @__NO_SIDE_EFFECTS__
function ds(e, t = !1, n = !0) {
  const r = dr(e);
  if (t || (r.equals = Il), os && n && $e !== null && $e.l !== null) {
    var i, s;
    ((s = (i = $e.l).s) !== null && s !== void 0 ? s : i.s = []).push(r);
  }
  return r;
}
function Nr(e) {
  Q !== null && (!ft || (Q.f & 131072) !== 0) && mr() && (Q.f & 4325394) !== 0 && (pt === null || !pt.has(e)) && po();
}
function O(e, t, n = !1) {
  return Nr(e), Qt(e, t, n);
}
function Qt(e, t, n = !1) {
  let r = n ? St(t) : t;
  return Gr(e, r, qr);
}
function Gr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = q == null ? void 0 : q.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Vt.ensure();
    if ((e.f & 67110914) === 2050 && ni(e), s.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || ee !== null))
      var l, a, o;
    mr() && ee !== null && (ee.f & 1024) !== 0 && (ee.f & 96) === 0 && (it === null ? gu([e]) : it.push(e));
  } else Bt && Gl(e);
  return t;
}
function Wo() {
  Ko(Jo);
}
function Jo() {
  for (const e of fr) {
    (e.f & 1024) !== 0 && We(e, ze);
    let t;
    try {
      t = oi(e);
    } catch (n) {
      t = !0;
    }
    t && Wn(e);
  }
  fr.clear();
}
function Fs(e) {
  Qt(e, e.v + 1);
}
var zo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function gi(e) {
  var t;
  return ((t = q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Vs(e) {
  var t, n = Bt && e.wv <= li ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).v;
}
function St(e) {
  if (typeof e != "object" || e === null || Tr in e || Al in e) return e;
  const t = rs(e);
  if (t !== Tl && t !== Ha) return e;
  var n = /* @__PURE__ */ new Map(), r = ns(e), i = /* @__PURE__ */ oe(0), s = null, l = _n, a = (h) => {
    if (_n === l) return h();
    var g = Q, _ = _n;
    ot(null), el(l);
    var w = h();
    return ot(g), el(_), w;
  };
  r && n.set("length", /* @__PURE__ */ oe(e.length, s));
  var o = "";
  let c = !1;
  function v(h) {
    if (!c) {
      c = !0, o = h, Hs(i, `${o} version`);
      for (const [g, _] of n) Hs(_, Ho(o, g));
      c = !1;
    }
  }
  var p = (h, g) => a(() => {
    var _ = g != null && g.writable ? g.value : Ee, w = /* @__PURE__ */ oe(_, s);
    try {
      w.v = St(_);
    } catch (u) {
    }
    return w;
  });
  return new Proxy(e, {
    defineProperty(h, g, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && fo(), Nr(i);
      var w = n.get(g);
      return w === void 0 ? a(() => {
        var u = /* @__PURE__ */ oe(_.value, s);
        return n.set(g, u), u;
      }) : Qt(w, _.value, !0), !0;
    },
    deleteProperty(h, g) {
      Nr(i);
      var _ = n.get(g);
      return _ === void 0 && g in h && (_ = p(g, un(h, g)), n.set(g, _)), _ !== void 0 && (Qt(_, Ee), Fs(i)), !0;
    },
    get(h, g, _) {
      var w;
      if (g === Tr) return e;
      var u = n.get(g), m = g in h;
      if (u === void 0 && (!m || !((w = un(h, g)) === null || w === void 0) && w.writable) && (u = a(() => {
        var E = St(m ? h[g] : Ee), $ = /* @__PURE__ */ oe(E, s);
        return $;
      }), n.set(g, u)), u !== void 0) {
        var b = d(u);
        return b === Ee ? void 0 : b;
      }
      return Reflect.get(h, g, _);
    },
    getOwnPropertyDescriptor(h, g) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, h, g);
      var w = Reflect.getOwnPropertyDescriptor(h, g), u = n.get(g);
      if (u !== void 0) {
        var m = d(u);
        if (m === Ee) return;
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
      return w !== void 0 || (ee !== null || Q !== null) && (!u || !((_ = un(h, g)) === null || _ === void 0) && _.writable) ? (w === void 0 && (w = a(() => {
        var m = u ? St(h[g]) : Ee, b = /* @__PURE__ */ oe(m, s);
        return b;
      }), n.set(g, w)), d(w) !== Ee) : u;
    },
    set(h, g, _, w) {
      Nr(i);
      var u = n.get(g), m = g in h;
      if (r && g === "length") for (var b = _; b < gi(u); b += 1) {
        var E = n.get(b + "");
        E === void 0 && b in h && (E = p(b + "", un(h, b)), n.set(b + "", E)), E !== void 0 && Qt(E, Ee);
      }
      var $ = un(h, g);
      if (u === void 0)
        (!m || $ != null && $.writable) && (u = p(g, $), Qt(u, St(_)), n.set(g, u));
      else {
        m = gi(u) !== Ee;
        var j = a(() => St(_));
        Qt(u, j);
      }
      if ($ != null && $.set && $.set.call(w, _), !m) {
        if (r && typeof g == "string") {
          var H = n.get("length"), F = Number(g);
          Number.isInteger(F) && F >= gi(H) && Qt(H, F + 1);
        }
        Fs(i);
      }
      return !0;
    },
    ownKeys(h) {
      d(i);
      var g = Reflect.ownKeys(h).filter((u) => {
        var m = n.get(u);
        return m === void 0 || Vs(m) !== Ee;
      });
      for (var [_, w] of n) Vs(w) !== Ee && !(_ in h) && g.push(_);
      return g;
    },
    setPrototypeOf() {
      ho();
    }
  });
}
function Ho(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : zo.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Us, Fo;
var Xl = Bl, Yl = Bl;
function Vo() {
  if (Us === void 0) {
    Us = window, Fo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Xl = un(t, "firstChild").get, Yl = un(t, "nextSibling").get, js(e) && (e[Li] = void 0, e[Oi] = null, e[eo] = void 0, e.__e = void 0), js(n) && (n[Er] = void 0);
  }
}
function Wr() {
  return S ? S.createText("") : document.createTextNode("");
}
function bn() {
  return S ? S.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
  return S ? S.getFirstChild(e) : Xl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return S ? S.getNextSibling(e) : Yl.call(e);
}
function C(e, t) {
  if (!U) return /* @__PURE__ */ zt(e);
  var n = /* @__PURE__ */ zt(ie);
  if (n === null) n = _t(ie, Wr());
  else if (t && It(n) !== 3) {
    var r = Wr();
    return $n(n, r), Ye(r), r;
  }
  return t && _s(n), Ye(n), n;
}
function tn(e, t = !1) {
  if (!U) {
    var n = /* @__PURE__ */ zt(e);
    return Xo(n) && Tn(n) === "" ? /* @__PURE__ */ Pt(n) : n;
  }
  if (t) {
    if (It(ie) !== 3) {
      var r = Wr();
      return ie && $n(ie, r), Ye(r), r;
    }
    _s(ie);
  }
  return ie;
}
function be(e, t = !1) {
  if (!U) return /* @__PURE__ */ zt(e);
  var n = C(e, t);
  return M(e), n;
}
function y(e, t = 1, n = !1) {
  let r = U ? ie : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ Pt(r);
  if (!U) return r;
  if (n) {
    if (It(r) !== 3) {
      var s = Wr();
      return r === null ? i && Yo(i, s) : $n(r, s), Ye(s), s;
    }
    _s(r);
  }
  return Ye(r), r;
}
function hs(e) {
  if (S) {
    for (var t = S.getFirstChild(e); t !== null; ) {
      var n = S.getNextSibling(t);
      S.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function Ql() {
  return !le && st === null ? !1 : (ee.f & ss) !== 0;
}
function Zl(e, t, n) {
  return S ? S.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function yn() {
  return S ? S.createFragment() : document.createDocumentFragment();
}
function Uo(e = "") {
  return S ? S.createComment(e) : document.createComment(e);
}
function ps(e, t, n = "") {
  if (S) {
    S.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function _s(e) {
  if (S || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && It(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Xo(e) {
  return S ? !!e && It(e) === 8 : e instanceof Comment;
}
function It(e) {
  if (e != null) {
    if (S) {
      const t = S.getNodeType(e);
      return no[t];
    }
    return e.nodeType;
  }
}
function gs(e) {
  return S ? "" : e.nodeName;
}
function ea(e) {
  return S ? S.getLastChild(e) : e.lastChild;
}
function ta(e) {
  return S ? S.getParent(e) : e.parentNode;
}
function _t(e, t) {
  return S ? (S.insert(e, t, null), t) : e.appendChild(t);
}
function $n(e, t) {
  if (S) {
    var n = S.getParent(e);
    S.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Yo(e, t) {
  if (S) {
    var n = S.getParent(e), r = S.getNextSibling(e);
    S.insert(n, t, r);
    return;
  }
  e.after(t);
}
function ms(e) {
  if (S) {
    S.remove(e);
    return;
  }
  e.remove();
}
function Qo(e, t) {
  return S ? (S.remove(t), t) : e.removeChild(t);
}
function Zo(e, t) {
  if (S) {
    S.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Tn(e) {
  return S ? S.getText(e) : e.nodeValue;
}
function ws(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function eu(e, t) {
  if (S) {
    ws(S, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function tu(e, t) {
  if (S) {
    ws(S, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ii(e, t) {
  return S ? S.getAttribute(e, t) : e.getAttribute(t);
}
function bs(e, t) {
  if (S) {
    S.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Wi(e, t) {
  return S ? S.hasAttribute(e, t) : e.hasAttribute(t);
}
function nu(e, t) {
  S && Nl("innerHTML"), e.innerHTML = t;
}
function ru(e, t) {
  return S && Nl("importNode"), document.importNode(e, t);
}
function na(e, t, n, r) {
  if (S) {
    S.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function iu(e, t, n, r) {
  if (S) {
    S.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function su(e, t, n) {
  e.classList.toggle(t, n);
}
function lu(e) {
  var t = ee;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Tt(e, t);
}
function Tt(e, t) {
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
function au(e) {
  ee === null && (Q === null && uo(e), oo()), Bt && ao(e);
}
function ou(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Nt(e, t) {
  var n = ee;
  n !== null && (n.f & 8192) !== 0 && (e |= is);
  var r = {
    ctx: $e,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | At | 512,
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
    r: S
  }, i = r;
  if ((e & 4) !== 0)
    vr !== null ? vr.push(r) : Vt.ensure().schedule(r, At);
  else if (t !== null) {
    try {
      Wn(r);
    } catch (a) {
      throw He(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Zr));
  }
  if (i !== null && (i.parent = n, n !== null && ou(i, n), Q !== null && (Q.f & 2) !== 0 && (e & 64) === 0)) {
    var s, l = Q;
    ((s = l.effects) !== null && s !== void 0 ? s : l.effects = []).push(i);
  }
  return r;
}
function uu() {
  return Q !== null && !ft;
}
function ys(e) {
  const t = Nt(8, null);
  return We(t, Mt), t.teardown = e, t;
}
function Ge(e) {
  au("$effect");
  var t = ee.f;
  if (!Q && (t & 32) !== 0 && $e !== null && !$e.i) {
    var n, r = $e;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return ra(e);
}
function ra(e) {
  return Nt(4 | Xa, e);
}
var Xs = !1;
function cu(e) {
  Vt.ensure();
  const t = Nt(64 | zn, e);
  return () => {
    He(t);
  };
}
function vu(e) {
  Vt.ensure();
  const t = Nt(64 | zn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Hn(t, () => {
      He(t), r(void 0);
    }) : (He(t), r(void 0));
  });
}
function fu(e) {
  return Nt(4, e);
}
function du(e) {
  return Nt(ls | zn, e);
}
function ks(e, t = 0) {
  return Nt(8 | t, e);
}
function we(e, t = [], n = [], r = []) {
  yo(r, t, n, (i) => {
    Nt(8, () => {
      e(...i.map(d));
    });
  });
}
function si(e, t = 0) {
  var n = Nt(16 | t, e);
  return n;
}
function rt(e) {
  return Nt(32 | zn, e);
}
function ia(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Bt, r = li, i = Z, s = Q;
    Zs(!0), ot(null);
    try {
      t.call(null);
    } catch (l) {
      Tt(l, e.parent);
    } finally {
      Zs(n, r), ji(i), ot(s);
    }
  }
}
function Ss(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ms(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : He(n, t), n = r;
  }
}
function hu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && He(t), t = n;
  }
}
function He(e, t = !0) {
  var n = !1, r = ye ? Ht(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (pu(e.nodes.start, e.nodes.end), n = !0), e.f |= Bi, Ss(e, t && !n), As(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const l of i) l.stop();
    ia(e);
  } finally {
    ye && Ft(r);
  }
  e.f ^= Bi, e.f |= Ml;
  var s = e.parent;
  s !== null && s.first !== null && sa(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function pu(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Pt(e);
    ms(e), e = n;
  }
}
function sa(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Hn(e, t, n = !0) {
  var r = [];
  e.f |= 256, la(e, r, !0);
  var i = () => {
    n && He(e), t && t();
  }, s = r.length;
  if (s > 0) {
    var l = Z, a = () => {
      if (!--s) {
        var c = Z;
        try {
          l && (l.derived_cache.clear(), ji(l)), i();
        } finally {
          l && ji(c);
        }
      }
    };
    for (var o of r) o.out(a);
  } else i();
}
function la(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= is;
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
    e.f ^= is;
    var r = le && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && Vt.ensure().schedule(e, ze);
    for (var i = e.first; i !== null; ) {
      var s = i.next, l = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      aa(i, l ? t : !1), i = s;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a) (o.is_global || t) && o.in();
  }
}
function xs(e, t) {
  if (e.nodes) {
    var n = ye ? Ht(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var s = r === i ? null : /* @__PURE__ */ Pt(r);
        _t(t, r), r = s;
      }
    } finally {
      ye && Ft(n);
    }
  }
}
var mi = null;
function Ys(e) {
  U && /* @__PURE__ */ zt(e) !== null && hs(e);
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
  var t = Q, n = ee;
  ot(null), Ct(null);
  try {
    return e();
  } finally {
    ot(t), Ct(n);
  }
}
function _u(e, t, n, r = n) {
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
}, Q = null, ft = !1;
function ot(e) {
  Q = e;
}
var ee = null;
function Ct(e) {
  ee = e;
}
var pt = null;
function ca(e) {
  if (Q !== null && (!le && (Q.f & 2097152) !== 0 || (Q.f & 2) !== 0)) {
    var t;
    ((t = pt) !== null && t !== void 0 ? t : pt = /* @__PURE__ */ new Set()).add(e);
  }
}
var Se = null, nt = 0, Jt = null, it = null;
function gu(e) {
  it = e;
}
var hr = 1, fn = 0, _n = fn;
function el(e) {
  _n = e;
}
var Et = 0, Ae = null, pr = 0;
function ai() {
  Et !== 0 && (Ae == null || Ae.clear(), pr++);
}
function mu() {
  Et = 0, Ae = null;
}
function wu(e) {
  if (Ae !== null) {
    var t = Ae.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function bu(e, t, n) {
  Ae !== null && n === pr && Ae.set(e, {
    entry: t,
    wv: t.wv
  });
}
function $s(e = !1) {
  return e || ai(), ++hr;
}
function va(e) {
  var t;
  return q === null ? (cr(e), e.wv) : (e.f & 2) !== 0 ? Rr(e).wv : ((t = q.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Hr(e, t) {
  if (e !== null) {
    if (Et !== 0 && q !== null) {
      var n;
      Et += t.length, Et > 1e5 && ((n = Ae) !== null && n !== void 0 || (Ae = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (va(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Ts(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (va(i) > t) return !0;
      continue;
    }
    var s = i;
    if (q === null ? cr(i) : s = Rr(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Ts(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function fa(e) {
  return (e.f & 4194320) !== 0 && (ce == null ? void 0 : ce.get_record(e)) || e;
}
function oi(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ts(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = fa(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (q === null) {
      var s = Et !== 0, l = pr;
      if (s && (Et += i.length, Et > 1e5)) {
        var a;
        if ((a = Ae) !== null && a !== void 0 || (Ae = /* @__PURE__ */ new Map()), (t & 512) === 0 && Ae.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var v = r[o];
        if (cr(v), v.wv !== i[o]) return !0;
      }
      s && (t & 514) === 2 && l === pr && (Ae == null || Ae.set(e, null));
    } else if (!Hr(r, i)) return !0;
  }
  return (t & 512) !== 0 && We(e, Mt), !1;
}
function da(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!le && pt !== null && pt.has(e)))
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if ((s.f & 2) !== 0) {
        var l, a = s;
        if ((l = n) !== null && l !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), da(a, t, n);
      } else t === s && N.schedule(t, n === void 0 ? At : ze);
    }
}
var Ce = null, gt = !1;
function nn(e) {
  gt && e && zr(() => e.abort(Ri));
}
function Fr(e, t, n = !1) {
  if (!(!gt || !(t != null && t.ac))) {
    for (var r = Re; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === ce || Es(N, r)))) return;
    }
    nn(t.ac), t.ac = null;
  }
}
function yu(e, t) {
  var n, r = N, i = (t & 2) !== 0;
  if (!(i && Bt)) {
    var s = r === null || !r.is_fork;
    Fr(e, ce == null || (n = ce.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? q === null || s && Ji(e) : s) && nn(e.ac);
    for (var l = Re; l !== null; l = l.next) {
      var a;
      Es(r, l) && Fr(e, (a = l.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function ha(e) {
  nn(e.ac), e.ac = Ce;
}
function Ji({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Es(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (q === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ms(e) {
  if (!gt || (e.f & 134217728) === 0) return !1;
  e.f ^= Ya, nn(e.ac), e.ac = null;
  for (var t = Re; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (nn(r.ac), r.ac = null);
  }
  return !0;
}
function ku(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ce !== null && ce === N;
}
function pa(e) {
  const t = N;
  var n = Se, r = nt, i = Jt, s = it, l = Q, a = pt, o = $e, c = ft, v = _n, p = e.f;
  Se = null, nt = 0, Jt = null, it = null, Q = (p & 96) === 0 ? e : null, pt = null, Gn(e.ctx), ft = !1, _n = ++fn;
  var h = Ce;
  Ce = null, gt && (p & 134217728) !== 0 && yu(e, p);
  try {
    e.f |= Ks;
    var g = e.fn, _ = g();
    if (e.f |= ss, tl(e, p, _, !1), mr() && it !== null && !ft && (Se !== null || nt > 0) && (e.f & 6146) === 0) for (var w = 0; w < it.length; w++) da(it[w], e);
    if (l !== null && l !== e) {
      if (fn++, l.deps !== null) for (let b = 0; b < r; b += 1) l.deps[b].rv = fn;
      if (n !== null) for (const b of n) b.rv = fn;
      it !== null && (s === null ? s = it : s.push(...it));
    }
    return _;
  } catch (b) {
    var u = b;
    try {
      u = lu(b);
    } finally {
      tl(e, p, u, u === b);
    }
    return u;
  } finally {
    var m = Ce == null ? void 0 : Ce.signal;
    gt && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (N !== null) {
        const b = lt(t);
        b !== N && b.linked && !b.is_fork && N.merge_requests.add(b);
      }
    }), e.f ^= Ks, Se = n, nt = r, Jt = i, it = s, Q = l, pt = a, Gn(o), ft = c, _n = v, Ce = h;
  }
}
function tl(e, t, n, r) {
  var i = e.deps, s = nt + (Se === null ? 0 : Se.length), l = e.dv;
  if ((e.f & 16384) !== 0) {
    nn(Ce);
    return;
  }
  if (gt && Ce !== null && (e.f & 134217728) === 0 && (nn(Ce), Ce = null), (t & 2) !== 0 && Bt) {
    for (var a = 0, o = 0; o < s; o++) {
      var c = o < nt ? i[o] : Se[o - nt];
      a = Math.max(a, Sa(c));
    }
    ua = {
      v: n,
      wv: a,
      e: r,
      assigned: (t & kn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && q === null && Re !== null && Re.next !== null && ga(e, t), Se === null && q === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < s; v++) l[v] = i[v].wv;
    l.length !== s && (l.length = s), (t & 2) !== 0 && _a(e, n, r), gt && (e.ac || Ce) && ha(e);
    return;
  }
  Su(e, t, s, n, r);
}
function _a(e, t, n) {
  var r = e.f & ~kn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = $s(!0), r = n ? r | mn : r & ~mn), e.f = r, gr(e);
}
function Su(e, t, n, r, i) {
  var s = ku(t);
  if (q !== null && (t & 2) !== 0) {
    var l = q.get(e);
    l !== void 0 && l.wv !== e.wv && (s = !0);
  }
  var a = e.deps, o = a;
  if (Se !== null || nt !== (a == null ? void 0 : a.length)) {
    var c;
    o = nt === 0 ? Se : a.slice(0, nt).concat((c = Se) !== null && c !== void 0 ? c : []);
  }
  for (var v = !s && q === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    v[p] = xu(h), q !== null && (t & 2) !== 0 && (v[p] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  v.length !== n && (v.length = n), !s && q !== null && (t & 2) !== 0 && ga(e, t);
  var g = s || wa(e), _ = uu() && (e.f & 512) !== 0, w = e.edges;
  if (s && w !== null) {
    if (Se !== null) {
      e.edges = w = w.slice();
      for (h of Se) if (!Jn.call(w, h)) {
        var u, m;
        w.push(h), _ && ((m = (u = h).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!g && w === a) {
    if (w !== null) for (p = nt; p < w.length; p++) Vr(e, w[p]);
    if (_ && Se !== null) {
      var b, E;
      for (h of Se) ((E = (b = h).reactions) !== null && E !== void 0 ? E : b.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var $, j = new Set(o);
    if (g) for (var H = Re; H !== null; H = H.next) {
      var F, V;
      for (h of (F = (V = H.records) === null || V === void 0 || (V = V.get(e)) === null || V === void 0 ? void 0 : V.deps) !== null && F !== void 0 ? F : []) j.add(h);
    }
    var de = g ? Array.from(j) : o;
    for (h of ($ = w) !== null && $ !== void 0 ? $ : []) j.delete(h) || Vr(e, h);
    if (_) {
      var ge, ve;
      for (h of j) ((ve = (ge = h).reactions) !== null && ve !== void 0 ? ve : ge.reactions = []).push(e);
    }
    e.edges = de;
  }
  if (s) {
    var pe, X = ce;
    ((pe = X.records) !== null && pe !== void 0 ? pe : X.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: $u(e, X, r, i),
      ac: Ce
    } : {
      deps: o,
      dv: v,
      ac: Ce
    });
  } else if (e.deps = o, e.dv = v, gt && (e.ac || Ce) && ha(e), (t & 2) !== 0) {
    var k;
    _a(e, r, i), ce == null || (k = ce.records) === null || k === void 0 || k.delete(e);
  }
}
function ga(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = gt ? e.ac : null, s = i !== null && N !== null && N.is_fork && !i.signal.aborted, l = Re; l !== null; l = l.next) {
      var a;
      if (l !== ce && !(!((a = l.records) === null || a === void 0) && a.has(e)) && (i === null || s || Es(N, l))) {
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
function xu(e) {
  var t;
  if (q === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = ke.get(e);
    return r !== void 0 ? r.wv : (n = Jt == null ? void 0 : Jt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = q.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function $u(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return $s(!0);
}
function ma(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | mn : r.f & ~mn) & ~kn, gr(r);
  }
  gt && nn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function wa(e) {
  for (var t = Re; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Tu(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || wa(e))) {
    for (var r of t) (n === null || !Jn.call(n, r)) && Vr(e, r);
    e.edges = n;
  }
}
function ba(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  Jn.call(r, t) || r.push(t);
}
function Vr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Ja.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Se === null || !Jn.call(Se, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, ke == null || ke.delete(s)), s.v !== Ee && gr(s), gt && Ms(s)) {
      var l;
      ai(), We(s, At), s.dv = null;
      for (var a = Re; a !== null; a = a.next) (l = a.records) === null || l === void 0 || l.delete(s);
      ke == null || ke.delete(s);
    }
    Mo(s), As(s);
  }
}
function As(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Vr(e, t[n]);
}
function Wn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    We(e, Mt);
    var n = ee;
    ee = e;
    var r = ye ? Ht(e.r) : null;
    if (0)
      var i, s, l;
    try {
      (t & 16777232) !== 0 ? hu(e) : Ss(e), ia(e);
      var a = pa(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = hr, 0)
        for (var o of e.edges) ;
    } finally {
      ee = n, ye && Ft(r);
    }
  }
}
async function Eu() {
  if (le) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), fs();
}
function d(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  mi == null || mi.add(e);
  var i = null;
  if (Q !== null && !ft && !(ee !== null && (ee.f & 16384) !== 0) && (pt === null || !pt.has(e))) {
    r = n && (e.f & 512) === 0 && (Q.f & 512) !== 0;
    var s = Q.deps;
    if ((Q.f & 2097152) !== 0)
      e.rv < fn && (e.rv = fn, Se === null && s !== null && s[nt] === e ? nt++ : Se === null ? Se = [e] : Se.push(e));
    else {
      i = Q;
      var l = Q.edges;
      (l === null || !Jn.call(l, e)) && (Q.edges = l === null ? [e] : [...l, e]), ba(e, Q);
    }
  }
  if (0) {
    if (!ft && ce === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !ft && tracing_expressions !== null && Q !== null && tracing_expressions.reaction === Q && !e.trace) {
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
    var h = e, g = (h.f & ss) === 0;
    if (r && (h.f |= 512), (t & 512) === 0 && !g && Et === 0) {
      Et = 1;
      try {
        q === null ? cr(h) : p = Rr(h);
      } finally {
        mu();
      }
    } else q === null ? cr(h) : p = Rr(h);
    if (p !== void 0 && (h.f & 512) === 0 && Q !== null && !ft && (Q.f & 2097152) !== 0) {
      var _, w = ((_ = Jt) !== null && _ !== void 0 ? _ : Jt = /* @__PURE__ */ new Map()).get(h);
      Jt.set(h, w === void 0 || w === p.wv ? p.wv : -1);
    }
    r && !g && (Kl(h), ya(h));
  } else q !== null && (p = q.get(e));
  if (i !== null && Mu(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Mu(e, t, n) {
  var r = fa(e), i = r.deps;
  r.dv !== null && (i === null || !Jn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function ya(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ba(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Kl(t), ya(t));
}
function ka(e) {
  var t, n, r, i = e.wv > li || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var s = e, l = (Z != null ? Z : ri()).derived_cache, a = l.get(s);
  if (a !== void 0) return a;
  var o = i != null ? i : q == null ? void 0 : q.get(s), c = o === void 0 ? (s.f & kn) !== 0 : o.assigned, v = o === void 0 && !c ? s.dv : null, p = (t = s.deps) !== null && t !== void 0 ? t : [], h = c || v !== null, g = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : p.length;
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
  return ((t = (n = ka(e)) !== null && n !== void 0 ? n : q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function ui(e) {
  var t = ft;
  try {
    return ft = !0, e();
  } finally {
    ft = t;
  }
}
var Au = [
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
  ...Au,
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
], Cu = ["touchstart", "touchmove"];
function Pu(e) {
  return Cu.includes(e);
}
var Iu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Iv = [
  ...Iu,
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
], jn = /* @__PURE__ */ Symbol("events"), Br = /* @__PURE__ */ Symbol("propagation stopped at"), xa = /* @__PURE__ */ new Set(), zi = /* @__PURE__ */ new Set();
function Nu(e, t, n, r = {}) {
  var i = S != null;
  function s(...l) {
    if (i) return zr(() => n == null ? void 0 : n.apply(this, l));
    var a = l[0];
    if (r.capture || Hi.call(t, a), r.capture || a[Br] !== t) return zr(() => n == null ? void 0 : n.call(this, a));
  }
  return na(t, e, s, r), s;
}
function Bu(e, t, n, r, i) {
  var s = {
    capture: r,
    passive: i
  }, l = Nu(e, t, n, s);
  S == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ys(() => {
    iu(t, e, l, s);
  });
}
function R(e, t, n) {
  var r;
  ((r = t[jn]) !== null && r !== void 0 ? r : t[jn] = {})[e] = n;
}
function Fn(e) {
  for (var t = 0; t < e.length; t++) xa.add(e[t]);
  for (var n of zi) n(e);
}
var Sr = /* @__PURE__ */ new Map();
function Ou(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if (!t.has(s)) {
        t.add(s);
        var l = Pu(s);
        for (const c of [e, document]) {
          var a = Sr.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), Sr.set(c, a));
          var o = a.get(s);
          o === void 0 ? (c.addEventListener(s, Hi, { passive: l }), a.set(s, 1)) : a.set(s, o + 1);
        }
      }
    }
  };
  return n(Yr(xa)), zi.add(n), () => {
    for (var r of t) for (const l of [e, document]) {
      var i = Sr.get(l), s = i.get(r);
      --s == 0 ? (l.removeEventListener(r, Hi), i.delete(r), i.size === 0 && Sr.delete(l)) : i.set(r, s);
    }
    zi.delete(n);
  };
}
var wi = null, bi = !1;
function Hi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Br] === n)) {
    r || delete e[Br];
    var i = n.ownerDocument, s = e.type, l = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], a = l[0] || e.target;
    wi = e, bi || (bi = !0, setTimeout(() => {
      bi = !1, wi = null;
    }));
    var o = 0, c = wi === e && e[jn];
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
      var h = Q, g = ee;
      ot(null), Ct(null);
      try {
        for (var _, w = []; a !== null && a !== n; ) {
          try {
            var u, m = (u = a[jn]) === null || u === void 0 ? void 0 : u[s];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (b) {
            _ ? w.push(b) : _ = b;
          }
          if (e.cancelBubble) {
            r || (e[Br] = n);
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
        a = null, e[jn] = n, delete e.currentTarget, ot(h), Ct(g);
      }
    }
  }
}
var Nn, yi = ((Nn = globalThis) === null || Nn === void 0 || (Nn = Nn.window) === null || Nn === void 0 ? void 0 : Nn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Lu(e) {
  var t;
  return (t = yi == null ? void 0 : yi.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Ru(e) {
  var t = Zl("template");
  return nu(t, Lu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Dn(e, t) {
  var n = ee;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function te(e, t) {
  var n = (t & 1) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (U)
      return Dn(ie, null), ie;
    r === void 0 && (r = Ru(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ zt(r)));
    var s = ru(r, !0);
    return n ? Dn(/* @__PURE__ */ zt(s), ea(s)) : Dn(s, s), s;
  };
}
function ci() {
  if (U)
    return Dn(ie, null), ie;
  var e = yn(), t = Uo(""), n = bn();
  return _t(e, t), _t(e, n), Dn(t, n), e;
}
function z(e, t) {
  if (U) {
    var n = ee;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = ie), ti();
    return;
  }
  e !== null && $n(e, t);
}
var qu = Zr | zn, $a = !1, $t = /* @__PURE__ */ new WeakMap(), Fi = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakMap(), Le = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), vt = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), $r = /* @__PURE__ */ new WeakMap(), xe = /* @__PURE__ */ new WeakSet(), ju = class {
  constructor(e, t, n, r) {
    var i, s;
    cs(this, xe), ne(this, "parent", void 0), ne(this, "is_pending", !1), ne(this, "transform_error", void 0), Y(this, $t, void 0), Y(this, Fi, U ? ie : null), Y(this, Gt, void 0), Y(this, _r, void 0), Y(this, Le, void 0), Y(this, dt, null), Y(this, vt, null), Y(this, ht, null), Y(this, Kn, null), ne(this, "local_pending_count", 0), Y(this, xr, !1), Y(this, $r, []), ne(this, "effect_pending", null), ne(this, "effect_pending_subscriber", null), re($t, this, e), re(Gt, this, t), re(_r, this, (l) => {
      var a = ee;
      a.b = this, a.f |= 128, n(l);
    }), this.parent = ee.b, this.transform_error = (i = r != null ? r : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && i !== void 0 ? i : ((l) => l), re(Le, this, si(() => {
      if (U) {
        const l = as(f(Fi, this));
        ti();
        const a = le && l === "[!";
        if (l.startsWith("[?")) {
          const o = JSON.parse(l.slice(2));
          P(xe, this, Du).call(this, o);
        } else a ? P(xe, this, Gu).call(this) : P(xe, this, Ku).call(this);
      } else P(xe, this, Ea).call(this);
      if (le && t.pending) return () => {
        wn.delete(this);
      };
    }, qu)), U && re($t, this, ie);
  }
  defer_effect(e) {
    f($r, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(dt, this));
  }
  reveal() {
    if (this.is_pending = !1, le && wn.delete(this), f(vt, this) && Hn(f(vt, this), () => {
      re(vt, this, null);
    }), f(Kn, this)) {
      var e = ye ? Ht(f(Le, this).r) : null;
      try {
        $n(f($t, this), f(Kn, this)), re(Kn, this, null);
      } finally {
        ye && Ft(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f($r, this))
      We(t, At), e.push(t);
    f($r, this).length = 0;
  }
  update_effect_pending(e) {
    le && (this.local_pending_count += e, !(!this.effect_pending || f(xr, this)) && (re(xr, this, !0), en(() => {
      re(xr, this, !1), this.effect_pending && Gr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Zt || !$a || !f(Gt, this).onerror && !f(Gt, this).failed) throw e;
    le && (N != null && N.is_fork) ? (f(dt, this) && N.skip_effect(f(dt, this)), f(vt, this) && N.skip_effect(f(vt, this)), f(ht, this) && N.skip_effect(f(ht, this)), N.oncommit(() => {
      P(xe, this, gn).call(this) || P(xe, this, nl).call(this, e);
    })) : P(xe, this, nl).call(this, e);
  }
};
function Ku() {
  var e = U;
  try {
    re(dt, this, rt(() => f(_r, this).call(this, f($t, this))));
  } catch (t) {
    e && at(!0), this.error(t);
  }
}
function Du(e) {
  const t = f(Gt, this).failed, { reset: n, invoke_onerror: r } = P(xe, this, Ta).call(this, e);
  en(r), t && re(ht, this, rt(() => {
    t(f($t, this), () => e, () => n);
  }));
}
function Ta(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!P(xe, this, gn).call(this)) {
      if (t) {
        so();
        return;
      }
      t = !0, n && _o(), f(ht, this) !== null && Hn(f(ht, this), () => {
        re(ht, this, null);
      }), P(xe, this, Cs).call(this, () => {
        P(xe, this, Ea).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!P(xe, this, gn).call(this))
        try {
          var s, l;
          n = !0, (s = (l = f(Gt, this)).onerror) === null || s === void 0 || s.call(l, e, r), n = !1;
        } catch (a) {
          Tt(a, f(Le, this) && f(Le, this).parent);
        }
    }
  };
}
function gn() {
  return (f(Le, this).f & (Ml | Bi)) !== 0;
}
function Gu() {
  const e = f(Gt, this).pending;
  !le || !e || (this.is_pending = !0, re(vt, this, rt(() => e(f($t, this)))), en(() => {
    if (!P(xe, this, gn).call(this)) {
      var t = ye ? Ht(f(Le, this).r) : null, n = re(Kn, this, yn()), r = bn();
      _t(n, r);
      try {
        re(dt, this, P(xe, this, Cs).call(this, () => rt(() => f(_r, this).call(this, r))));
        var i = Vt.ensure();
        !le || this.is_ready(i) ? this.reveal() : wn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (l) {
          Tt(l, f(Le, this).parent);
        }
      } finally {
        ye && Ft(t);
      }
    }
  }));
}
function Ea() {
  try {
    this.local_pending_count = 0, re(dt, this, rt(() => {
      f(_r, this).call(this, f($t, this));
    }));
    const n = le ? f(Gt, this).pending : void 0;
    var e = Vt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = re(Kn, this, yn());
      xs(f(dt, this), t), re(vt, this, rt(() => n(f($t, this)))), wn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Cs(e) {
  var t = ee, n = Q, r = $e;
  Ct(f(Le, this)), ot(f(Le, this)), Gn(f(Le, this).ctx);
  var i = ye ? Ht(f(Le, this).r) : null;
  try {
    return Vt.ensure(), e();
  } finally {
    Ct(t), ot(n), Gn(r), ye && Ft(i);
  }
}
function nl(e) {
  if (!$a) return;
  le && this.is_pending && (this.is_pending = !1, wn.delete(this)), f(dt, this) && (He(f(dt, this)), re(dt, this, null)), f(vt, this) && (He(f(vt, this)), re(vt, this, null)), f(ht, this) && (He(f(ht, this)), re(ht, this, null)), U && (Ye(f(Fi, this)), tt(), Ye(Or()));
  let t = f(Gt, this).failed;
  const n = (r) => {
    if (P(xe, this, gn).call(this)) return;
    const { reset: i, invoke_onerror: s } = P(xe, this, Ta).call(this, r);
    s(), t && !P(xe, this, gn).call(this) && re(ht, this, P(xe, this, Cs).call(this, () => {
      try {
        return rt(() => {
          var l = ee;
          l.b = this, l.f |= 128, t(f($t, this), () => r, () => i);
        });
      } catch (l) {
        return Tt(l, f(Le, this).parent), null;
      }
    }));
  };
  en(() => {
    if (!P(xe, this, gn).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        Tt(i, f(Le, this) && f(Le, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => Tt(i, f(Le, this) && f(Le, this).parent)) : n(r);
    }
  });
}
var rl = !0;
function he(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Er]) !== null && n !== void 0 ? n : e[Er] = Tn(e)) && (e[Er] = r, Zo(e, `${r}`));
}
function En(e, t) {
  return Ma(e, t);
}
function Wu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = U, s = ie;
  try {
    for (var l = /* @__PURE__ */ zt(r); l && (It(l) !== 8 || Tn(l) !== "["); ) l = /* @__PURE__ */ Pt(l);
    if (!l) throw Zt;
    at(!0), Ye(l);
    const a = Ma(e, {
      ...t,
      anchor: l
    });
    return le && N !== null && N.commit_writes(), at(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Zt && console.warn("Failed to hydrate: ", a), t.recover === !1 && vo(), hs(r), at(!1), En(e, t);
  } finally {
    at(i), Ye(s);
  }
}
function Ma(e, t) {
  if (ye && t.renderer) {
    var n = Ht(t.renderer);
    try {
      return il(e, t);
    } finally {
      Ft(n);
    }
  }
  return il(e, t);
}
function il(e, { target: t, anchor: n, props: r = {}, events: i, context: s, intro: l = !0, transformError: a, renderer: o }) {
  var c = void 0, v = vu(() => {
    var p = n != null ? n : _t(t, bn());
    new ju(p, { pending: () => {
    } }, (g) => {
      Sn({});
      var _ = $e;
      if (s && (_.c = s), i && (r.$$events = i), U && Dn(g, null), rl = l, c = e(g, r) || us(), rl = !0, U && (ee.nodes.end = ie, ie === null || It(ie) !== 8 || Tn(ie) !== "]"))
        throw ei(), Zt;
      xn();
    }, a);
    var h = o ? null : Ou(t);
    return () => {
      if (h == null || h(), p !== n) {
        var g = ta(p);
        g && Qo(g, p);
      }
    };
  });
  return Vi.set(c, v), c;
}
var Vi = /* @__PURE__ */ new WeakMap();
function Ju(e, t) {
  const n = Vi.get(e);
  return n ? (Vi.delete(e), n(t)) : Promise.resolve();
}
var Xt = /* @__PURE__ */ new WeakMap(), Yt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), $i = /* @__PURE__ */ new WeakMap(), zu = class {
  constructor(e, t = !0) {
    ne(this, "anchor", void 0), Y(this, Xt, /* @__PURE__ */ new Map()), Y(this, Yt, /* @__PURE__ */ new Map()), Y(this, qt, /* @__PURE__ */ new Map()), Y(this, nr, /* @__PURE__ */ new Set()), Y(this, ki, !0), Y(this, Si, null), Y(this, xi, (n) => {
      if (f(Xt, this).has(n)) {
        var r = ye ? Ht(f(Si, this)) : null;
        try {
          var i = f(Xt, this).get(n), s = f(Yt, this).get(i);
          if (s)
            Jr(s), f(nr, this).delete(i);
          else {
            var l = f(qt, this).get(i);
            l && (Jr(l.effect), f(Yt, this).set(i, l.effect), f(qt, this).delete(i), ms(ea(l.fragment)), $n(this.anchor, l.fragment), s = l.effect, s.f &= ~pn);
          }
          f($i, this).call(this, n);
          for (const [a, o] of f(Yt, this)) {
            if (a === i || f(nr, this).has(a)) continue;
            const c = () => {
              if (Array.from(f(Xt, this).values()).includes(a)) {
                var v = yn();
                xs(o, v), _t(v, bn()), f(qt, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else He(o);
              f(nr, this).delete(a), f(Yt, this).delete(a);
            };
            f(ki, this) || !s ? (f(nr, this).add(a), Hn(o, c, !1)) : c();
          }
        } finally {
          ye && Ft(r);
        }
      }
    }), Y(this, $i, (n) => {
      for (const i of f(Xt, this).keys()) (i === n || !i.linked) && f(Xt, this).delete(i);
      const r = Array.from(f(Xt, this).values());
      for (const [i, s] of f(qt, this)) r.includes(i) || (He(s.effect), f(qt, this).delete(i));
    }), this.anchor = e, re(ki, this, t), re(Si, this, S);
  }
  ensure(e, t) {
    var n = N, r = Ql();
    if (t && !f(Yt, this).has(e) && !f(qt, this).has(e))
      if (r) {
        var i = yn(), s = bn();
        _t(i, s);
        var l = rt(() => t(s));
        l.f |= pn, n.unskip_new_effect(l), f(qt, this).set(e, {
          effect: l,
          fragment: i
        });
      } else f(Yt, this).set(e, rt(() => t(this.anchor)));
    if (f(Xt, this).set(n, e), r) {
      for (const [a, o] of f(Yt, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of f(qt, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(xi, this)), n.ondiscard(f($i, this));
    } else
      U && (this.anchor = ie), f(xi, this).call(this, n);
  }
};
function Me(e, t, n = !1) {
  var r;
  U && (r = ie, ti());
  var i = new zu(e), s = n ? Zr : 0;
  function l(a, o) {
    if (U) {
      var c = as(r);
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
    Hn(p, () => {
      if (s) {
        if (s.pending.delete(p), s.done.add(p), s.pending.size === 0) {
          var h = e.outrogroups;
          Ui(e, Yr(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, c = ta(o);
      hs(c), _t(c, o), e.items.clear();
    }
    Ui(e, t, !a);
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
function Aa(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Ui(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? Aa(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (r != null && r.has(s)) {
      s.f |= pn;
      const l = yn();
      xs(s, l), s !== e.effect.last && (ct(e, s.prev, s.next), ct(e, e.effect.last, s), ct(e, s, null));
    } else He(t[i], n);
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
  var e = ll.get(S != null ? S : al);
  if (e) return e;
  var t = bn();
  if (S) {
    var n = yn();
    _t(n, t);
  }
  return ll.set(S != null ? S : al, t), t;
}
function dn(e, t, n, r, i, s = null) {
  var l = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = S;
  if (o) {
    var v = e;
    l = U ? Ye(/* @__PURE__ */ zt(v)) : _t(v, bn());
  }
  U && ti();
  var p = null, h = /* @__PURE__ */ jl(() => {
    var E = n();
    return ns(E) ? E : E == null ? [] : Yr(E);
  }), g = /* @__PURE__ */ new Map(), _ = !0;
  function w(E) {
    if ((b.effect.f & 16384) === 0) {
      var $ = ye ? Ht(c) : null;
      try {
        b.pending.delete(E);
        var j = d(h);
        b.fallback = p, Xu(b, j, l, t, r), p !== null && (j.length === 0 ? (p.f & 33554432) === 0 ? Jr(p) : (p.f ^= pn, lr(p, null, l)) : Hn(p, () => {
          p = null;
        }));
      } finally {
        ye && Ft($);
      }
      m();
    }
  }
  function u(E) {
    b.pending.delete(E), (b.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var E, $ = b.effect.last; $ !== null; ) {
      var j = $.prev;
      if (($.f & 32) !== 0 && $ !== p) {
        var H;
        if (($.f & 33554432) === 0) break;
        (H = E) !== null && H !== void 0 || (E = Aa(b)), !E.has($) && !Uu(b, $) && He($);
      }
      $ = j;
    }
  }
  var b = {
    effect: si(() => {
      var E = d(h), $ = E.length;
      let j = !1;
      U && as(l) === "[!" != ($ === 0) && (l = Or(), Ye(l), at(!1), j = !0);
      for (var H = /* @__PURE__ */ new Set(), F = N, V = Ql(), de = 0; de < $; de += 1) {
        U && It(ie) === 8 && Tn(ie) === "]" && (l = ie, j = !0, at(!1));
        var ge = E[de], ve = r(ge, de);
        if (0)
          var pe;
        var X = _ ? null : a.get(ve);
        X ? (X.v && Gr(X.v, ge), X.i && Gr(X.i, de), V && F.unskip_effect(X.e)) : (X = Yu(a, _ ? l : ol(), ge, ve, de, i, t, n), _ || (X.e.f |= pn, V && F.unskip_new_effect(X.e)), a.set(ve, X)), H.add(ve);
      }
      if ($ === 0 && s && !p && (_ ? p = rt(() => s(l)) : (p = rt(() => s(ol())), p.f |= pn, V && F.unskip_new_effect(p))), V && p !== null && ($ === 0 ? F.unskip_effect(p) : F.skip_effect(p)), $ > H.size && lo("", "", ""), U && $ > 0 && Ye(Or()), !_)
        if (g.set(F, H), V) {
          for (const [k, I] of a) H.has(k) || F.skip_effect(I.e);
          F.oncommit(w), F.ondiscard(u);
        } else w(F);
      j && at(!0), d(h);
    }),
    flags: t,
    items: a,
    pending: g,
    outrogroups: null,
    fallback: p
  };
  _ = !1, U && (l = ie);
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
    if (_ = t[m], w = i(_, m), u = a.get(w).e, e.outrogroups !== null) for (const me of e.outrogroups)
      me.pending.delete(u), me.done.delete(u);
    if ((u.f & 8192) !== 0 && (Jr(u), s)) {
      var $, j;
      ($ = u.nodes) === null || $ === void 0 || ($ = $.a) === null || $ === void 0 || $.unfix(), ((j = p) !== null && j !== void 0 ? j : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= pn, u === o) lr(u, null, n);
      else {
        var H = v ? v.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ct(e, v, u), ct(e, u, H), lr(u, H, n), v = u, h = [], g = [], o = rr(v.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (h.length < g.length) {
          var F = g[0], V;
          v = F.prev;
          var de = h[0], ge = h[h.length - 1];
          for (V = 0; V < h.length; V += 1) lr(h[V], F, n);
          for (V = 0; V < g.length; V += 1) c.delete(g[V]);
          ct(e, de.prev, ge.next), ct(e, v, de), ct(e, ge, F), o = F, v = ge, m -= 1, h = [], g = [];
        } else
          c.delete(u), lr(u, o, n), ct(e, u.prev, u.next), ct(e, u, v === null ? e.effect.first : v.next), ct(e, v, u), v = u;
        continue;
      }
      for (h = [], g = []; o !== null && o !== u; ) {
        var ve;
        ((ve = c) !== null && ve !== void 0 ? ve : c = /* @__PURE__ */ new Set()).add(o), g.push(o), o = rr(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && h.push(u), v = u, o = rr(u.next);
  }
  if (e.outrogroups !== null) {
    for (const me of e.outrogroups) if (me.pending.size === 0) {
      var pe;
      Ui(e, Yr(me.done)), (pe = e.outrogroups) === null || pe === void 0 || pe.delete(me);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var X = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && X.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && X.push(o), o = rr(o.next);
    var k = X.length;
    if (k > 0) {
      var I = (r & 4) !== 0 && l === 0 ? n : null;
      if (s) {
        var qe, mt;
        for (m = 0; m < k; m += 1) {
          var rn, Pe = (rn = X[m].nodes) === null || rn === void 0 ? void 0 : rn.a;
          Pe == null || Pe.measure(), Pe == null || Pe.capture_size();
        }
        for (m = 0; m < k; m += 1) (qe = X[m].nodes) === null || qe === void 0 || (qe = qe.a) === null || qe === void 0 || qe.set_position();
        for (m = 0; m < k; m += 1) (mt = X[m].nodes) === null || mt === void 0 || (mt = mt.a) === null || mt === void 0 || mt.set_transform();
      }
      Vu(e, X, I);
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
function Yu(e, t, n, r, i, s, l, a) {
  var o = (l & 1) !== 0 ? (l & 16) === 0 ? /* @__PURE__ */ ds(n, !1, !1) : dr(n) : null, c = (l & 2) !== 0 ? dr(i) : null;
  return {
    v: o,
    i: c,
    e: rt(() => (s(t, o != null ? o : n, c != null ? c : i, a), () => {
      e.delete(r);
    }))
  };
}
function lr(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var l = /* @__PURE__ */ Pt(r);
      if ($n(s, r), r === i) return;
      r = l;
    }
}
function ct(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function kt(e, t, n, r, i, s) {
  var l = e[Li];
  if (U || l !== n || l === void 0 || ye && S !== null) {
    var a = Hu(n, r, s);
    (!U || a !== ii(e, "class")) && (a == null ? bs(e, "class") : t ? e.className = a : ps(e, "class", a)), e[Li] = n;
  } else if (s && i !== s) for (var o in s) {
    var c = !!s[o];
    (i == null || c !== !!i[o]) && su(e, o, c);
  }
  return s;
}
function Qu(e, t) {
  if (S) {
    ws(S, e, "selected", t);
    return;
  }
  t ? Wi(e, "selected") || ps(e, "selected", "") : bs(e, "selected");
}
var Zu = /* @__PURE__ */ Symbol("is custom element"), ec = /* @__PURE__ */ Symbol("is html"), tc = to ? "link" : "LINK";
function Ur(e) {
  if (U) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Wi(e, "value")) {
          var r = e.value;
          Ue(e, "value", null), e.value = r;
        }
        if (Wi(e, "checked")) {
          var i = e.checked;
          Ue(e, "checked", null), e.checked = i;
        }
      }
    };
    e[ar] = n, en(n), oa();
  }
}
function Ti(e, t) {
  var n = Ps(e);
  n.value === (n.value = t != null ? t : void 0) || S == null && typeof t == "string" && e.value === t || eu(e, t);
}
function nc(e, t) {
  var n = Ps(e);
  n.checked !== (n.checked = t != null ? t : void 0) && tu(e, t);
}
function Ue(e, t, n, r) {
  var i = Ps(e);
  if (U && (i[t] = ii(e, t), t === "src" || t === "srcset" || t === "href" && gs(e) === tc)) {
    r || sc(e, t, n != null ? n : "");
    return;
  }
  var s = i[t];
  s !== (i[t] = n) && (n == null ? bs(e, t) : typeof n != "string" && ic(e).has(t) ? e[t] = n : U && (typeof n == "number" || typeof n == "boolean") && s === String(n) || ps(e, t, n));
}
function Ps(e) {
  var t;
  return (t = e[Oi]) !== null && t !== void 0 ? t : e[Oi] = {
    [Zu]: gs(e).includes("-"),
    [ec]: S == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var ul = /* @__PURE__ */ new Map(), rc = /* @__PURE__ */ new Set();
function ic(e) {
  if (S) return rc;
  var t = ii(e, "is"), n = t || gs(e), r = ul.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && ul.set(n, r);
  for (var i, s = e, l = Element.prototype; l !== s; ) {
    i = za(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    s = rs(s);
  }
  return r;
}
function sc(e, t, n) {
  var r;
}
function Xi(e, t) {
  return e === t || S != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function cl(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function lc(e, t) {
  if (S != null) return !0;
  var n = cl(e.srcset), r = cl(t);
  return r.length === n.length && r.every(([i, s], l) => s === n[l][1] && (Xi(n[l][0], i) || Xi(i, n[l][0])));
}
function Ca(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  _u(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Ei(e) ? Mi(s) : s, n(s), N !== null && r.add(N), await Eu(), s !== (s = t())) {
      var l, a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (l = s) !== null && l !== void 0 ? l : "", o !== null) {
        var v = e.value.length;
        a === o && o === c && v > c ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (U && e.defaultValue !== e.value || ui(t) == null && e.value) && (n(Ei(e) ? Mi(e.value) : e.value), N !== null && r.add(N)), ks(() => {
    var i = t();
    e === document.activeElement && r.has(ce) || Ei(e) && i === Mi(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function Ei(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Mi(e) {
  return e === "" ? null : +e;
}
var Pa, Ln = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap(), vl = /* @__PURE__ */ new WeakSet(), Ia = class {
  constructor(e) {
    cs(this, vl), Y(this, Ln, /* @__PURE__ */ new WeakMap()), Y(this, Xr, void 0), Y(this, Ai, void 0), re(Ai, this, e);
  }
  observe(e, t) {
    var n = f(Ln, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Ln, this).set(e, n), P(vl, this, ac).call(this).observe(e, f(Ai, this)), () => {
      var r = f(Ln, this).get(e);
      r.delete(t), r.size === 0 && (f(Ln, this).delete(e), f(Xr, this).unobserve(e));
    };
  }
};
Pa = Ia;
function ac() {
  var e;
  return (e = f(Xr, this)) !== null && e !== void 0 ? e : re(Xr, this, new ResizeObserver((t) => {
    for (var n of t) {
      Pa.entries.set(n.target, n);
      for (var r of f(Ln, this).get(n.target) || []) r(n);
    }
  }));
}
ne(Ia, "entries", /* @__PURE__ */ new WeakMap());
function Ci(e, t) {
  return e === t || (e == null ? void 0 : e[Tr]) === t;
}
function vi(e = us(), t, n, r) {
  var i = $e.r, s = ee;
  return fu(() => {
    var l, a;
    return ks(() => {
      l = a, a = (r == null ? void 0 : r()) || [], ui(() => {
        Ci(n(...a), e) || (t(e, ...a), l && Ci(n(...l), e) && t(null, ...l));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        a && Ci(n(...a), e) && t(null, ...a);
      }, v = o.teardown;
      o.teardown = () => {
        c(), v == null || v();
      };
    };
  }), e;
}
function Na(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), hn;
  const r = ui(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Bn = [];
function oc(e, t = hn) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (Pl(e, a) && (e = a, n)) {
      const o = !Bn.length;
      for (const c of r)
        c[1](), Bn.push(c, e);
      if (o) {
        for (let c = 0; c < Bn.length; c += 2) Bn[c][0](Bn[c + 1]);
        Bn.length = 0;
      }
    }
  }
  function s(a) {
    i(a(e));
  }
  function l(a, o = hn) {
    const c = [a, o];
    return r.add(c), r.size === 1 && (n = t(i, s) || hn), a(e), () => {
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
var Yi = /* @__PURE__ */ Symbol("unmounted");
function cc(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ ds(void 0),
    unsubscribe: hn
  };
  if (i.store !== e && !(Yi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = hn;
    else {
      var s = !0;
      i.unsubscribe = Na(e, (l) => {
        s ? i.source.v = l : O(i.source, l);
      }), s = !1;
    }
  return e && Yi in n ? uc(e) : d(i.source);
}
function vc() {
  const e = {};
  function t() {
    ys(() => {
      for (var n in e) e[n].unsubscribe();
      Qr(e, Yi, {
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
var on = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), dc = class {
  constructor(e) {
    var t, n;
    Y(this, on, void 0), Y(this, bt, void 0);
    var r = /* @__PURE__ */ new Map(), i = (a, o) => {
      var c = /* @__PURE__ */ ds(o, !1, !1);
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
        return o === Qa ? !0 : (d((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o))), Reflect.has(a, o));
      },
      set(a, o, c) {
        var v;
        return O((v = r.get(o)) !== null && v !== void 0 ? v : i(o, c), c), Reflect.set(a, o, c);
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
    re(bt, this, e.hydrate ? Wu(e.component, l) : En(e.component, l)), !le && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && fs(), re(on, this, s.$$events);
    for (const a of Object.keys(f(bt, this)))
      a === "$set" || a === "$destroy" || a === "$on" || Qr(this, a, {
        get() {
          return f(bt, this)[a];
        },
        set(o) {
          f(bt, this)[a] = o;
        },
        enumerable: !0
      });
    f(bt, this).$set = (a) => {
      Object.assign(s, a);
    }, f(bt, this).$destroy = () => {
      Ju(f(bt, this));
    };
  }
  $set(e) {
    f(bt, this).$set(e);
  }
  $on(e, t) {
    f(on, this)[e] = f(on, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(on, this)[e].push(n), () => {
      f(on, this)[e] = f(on, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(bt, this).$destroy();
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
          r !== "default" && (s.name = r), z(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = pc(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = Pi(i, r.value, this.$$p_d, "toProp"));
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
      }), this.$$me = cu(() => {
        ks(() => {
          this.$$r = !0;
          for (const i of qs(this.$$c)) {
            var r;
            if (!(!((r = this.$$p_d[i]) === null || r === void 0) && r.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const s = Pi(i, this.$$d[i], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Pi(e, n, this.$$p_d, "toProp"), (r = this.$$c) === null || r === void 0 || r.$set({ [e]: this.$$d[e] }));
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
function Pi(e, t, n, r) {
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
Vo();
if (typeof window != "undefined") {
  var fl, Ii, dl, Ni;
  ((Ii = (fl = (Ni = (dl = globalThis).__svelte) !== null && Ni !== void 0 ? Ni : dl.__svelte = {}).v) !== null && Ii !== void 0 ? Ii : fl.v = /* @__PURE__ */ new Set()).add("5");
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
var mc = /* @__PURE__ */ te('<span class="cp-hint svelte-43etrz"> </span>'), wc = /* @__PURE__ */ te('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), bc = /* @__PURE__ */ te('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), yc = /* @__PURE__ */ te('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function kc(e, t) {
  Sn(t, !0);
  let n = /* @__PURE__ */ oe(!1), r = /* @__PURE__ */ oe(""), i = /* @__PURE__ */ oe(0), s = /* @__PURE__ */ oe(void 0);
  const l = /* @__PURE__ */ xt(() => gc(d(r)));
  function a() {
    O(n, !0), O(r, ""), O(i, 0), queueMicrotask(() => {
      var _;
      return (_ = d(s)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    O(n, !1);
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
    d(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), O(i, (d(i) + 1) % Math.max(d(l).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), O(i, (d(i) - 1 + Math.max(d(l).length, 1)) % Math.max(d(l).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(d(i))));
  }
  Ge(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var p = ci(), h = tn(p), g = (_) => {
    var w = yc(), u = C(w), m = y(u, 2), b = C(m);
    Ur(b), vi(b, ($) => O(s, $), () => d(s));
    var E = y(b, 2);
    dn(E, 23, () => d(l), ($) => $.id, ($, j, H) => {
      var F = wc(), V = C(F);
      let de;
      var ge = C(V), ve = be(ge, !0), pe = y(ge, 2), X = (k) => {
        var I = mc(), qe = be(I, !0);
        we(() => he(qe, d(j).keywords)), z(k, I);
      };
      Me(pe, (k) => {
        d(j).keywords && k(X);
      }), M(V), M(F), we(() => {
        de = kt(V, 1, "cp-item svelte-43etrz", null, de, { active: d(H) === d(i) }), Ue(V, "aria-selected", d(H) === d(i)), he(ve, d(j).title);
      }), Bu("mouseenter", V, () => O(i, d(H), !0)), R("click", V, () => c(d(H))), z($, F);
    }, ($) => {
      var j = bc();
      z($, j);
    }), M(E), tt(2), M(m), M(w), R("click", u, o), R("input", b, () => O(i, 0)), Ca(b, () => d(r), ($) => O(r, $)), z(_, w);
  };
  Me(h, (_) => {
    d(n) && _(g);
  }), z(e, p), xn();
}
Fn(["click", "input"]);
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
var $c = /* @__PURE__ */ te('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Tc = /* @__PURE__ */ te('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Ec(e, t) {
  Sn(t, !0);
  const n = () => cc(Is, "$confirmQueue", r), [r, i] = vc();
  let s = /* @__PURE__ */ oe(""), l = /* @__PURE__ */ oe(void 0);
  const a = /* @__PURE__ */ xt(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ xt(() => {
    var u;
    return ((u = d(a)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  Ge(() => {
    if (d(a) && d(a).type === "prompt") {
      var u;
      O(s, (u = d(a).defaultValue) !== null && u !== void 0 ? u : "", !0), queueMicrotask(() => {
        var m, b;
        (m = d(l)) === null || m === void 0 || m.focus(), (b = d(l)) === null || b === void 0 || b.select();
      });
    }
  });
  function c(u) {
    xc(u), O(s, "");
  }
  function v() {
    d(a) && c(d(o) ? d(s) : !0);
  }
  function p() {
    d(a) && c(d(o) ? null : !1);
  }
  function h(u) {
    u.key === "Enter" ? (u.preventDefault(), v()) : u.key === "Escape" && (u.preventDefault(), p());
  }
  var g = ci(), _ = tn(g), w = (u) => {
    var m = Tc(), b = C(m), E = y(b, 2), $ = C(E), j = be($, !0), H = y($, 2), F = (ve) => {
      var pe = $c();
      Ur(pe), vi(pe, (X) => O(l, X), () => d(l)), Ca(pe, () => d(s), (X) => O(s, X)), z(ve, pe);
    };
    Me(H, (ve) => {
      d(o) && ve(F);
    });
    var V = y(H, 2), de = C(V), ge = y(de, 2);
    M(V), M(E), M(m), we(() => {
      Ue(m, "aria-label", d(a).message), he(j, d(a).message);
    }), R("click", b, p), R("keydown", E, h), R("click", de, p), R("click", ge, v), z(u, m);
  };
  Me(_, (u) => {
    d(a) && u(w);
  }), z(e, g), xn(), i();
}
Fn(["click", "keydown"]);
var Mc = /* @__PURE__ */ te("<!> <!> <!>", 1);
function Ac(e) {
  var t = Mc(), n = tn(t);
  var r = y(n, 2);
  kc(r, {});
  var i = y(r, 2);
  Ec(i, {}), z(e, t);
}
var Ns = "jarvis_agent_traces", Bs = [
  Ns,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Cc = 2592e6, Pc = /* @__PURE__ */ new Set([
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
]), Ic = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Rn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Ic)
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
  return Pc.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Qi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Rn(e);
  if (Array.isArray(e)) return e.map((n) => Qi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      Nc(r) || (n[r] = Qi(i, t + 1));
    return n;
  }
  return e;
}
function Bc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Rn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Rn(String(e.tool))), e.result != null && (t.result = Rn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Qi(e.args)), e.model != null && (t.model = Rn(String(e.model))), e.sessionId != null && (t.sessionId = Rn(String(e.sessionId))), t;
}
function Oc(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ba(e, t = Date.now()) {
  const n = t - Cc, r = e.filter(Oc).map(Bc).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function Lc() {
  const e = Os();
  if (!e) return [];
  for (const t of Bs) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = Ba(r);
    try {
      e.setItem(Ns, JSON.stringify(i));
    } catch (s) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function Rc(e) {
  const t = Os(), n = Ba(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(Ns, r);
    for (const i of Bs) try {
      t.setItem(i, r);
    } catch (s) {
    }
  } catch (r) {
  }
  return n;
}
function qc() {
  const e = Os();
  if (e) for (const t of Bs) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var Zi = 280, es = 560, Oa = 360, gl = "jarvis_side_panel_width", ml = "jarvis_side_panel_open", ts = /* @__PURE__ */ new Set();
function jc(e, t, n, r) {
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
function Dc() {
  const e = St({
    rightPanelOpen: Kc(ml, !1),
    rightPanelWidth: jc(gl, Oa, Zi, es),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Lc()
  }), t = () => {
    const r = { ...e };
    ts.forEach((i) => {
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
      e.rightPanelWidth = Math.min(es, Math.max(Zi, Math.round(r))), n(), t();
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
        Rc(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        qc();
      } catch (r) {
      }
      t();
    }
  };
}
var fe = Dc();
function La(e) {
  return ts.add(e), () => ts.delete(e);
}
function Gc() {
  return { ...fe.state };
}
var Wc = {
  min: Zi,
  max: es,
  default: Oa
}, Jc = /* @__PURE__ */ te("<span>Dừng</span> 🛑", 1), zc = /* @__PURE__ */ te('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Hc = /* @__PURE__ */ te('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Fc(e, t) {
  Sn(t, !0);
  let n = /* @__PURE__ */ oe(null), r = /* @__PURE__ */ xt(() => fe.state.composerSending);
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
      const H = m.value.trim();
      if (H.startsWith("/") && (!((b = (E = window).executeChatSlashCommand) === null || b === void 0) && b.call(E, H))) {
        var $, j;
        u.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (F) {
        }
        ($ = (j = window).updateTokenCount) === null || $ === void 0 || $.call(j);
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
  Ge(() => {
    var u, m;
    if (d(n)) {
      try {
        d(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (b) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }), Ge(() => {
    const u = (m) => {
      const b = m.detail;
      typeof b != "string" || !d(n) || (d(n).value = b, d(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), Ge(() => {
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
  var c = Hc(), v = C(c);
  vi(v, (u) => O(n, u), () => d(n));
  var p = y(v, 2);
  let h;
  var g = C(p), _ = (u) => {
    var m = Jc();
    tt(), z(u, m);
  }, w = (u) => {
    var m = zc();
    tt(2), z(u, m);
  };
  Me(g, (u) => {
    d(r) ? u(_) : u(w, -1);
  }), M(p), M(c), we(() => h = kt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": d(r) })), R("input", v, s), R("keydown", v, l), R("click", p, a), z(e, c), xn();
}
Fn([
  "input",
  "keydown",
  "click"
]);
var Vc = /* @__PURE__ */ te('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Uc = /* @__PURE__ */ te('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Xc = /* @__PURE__ */ te('<div class="citation-source-meta"> </div>'), Yc = /* @__PURE__ */ te('<pre class="citation-source-passage"> </pre>'), Qc = /* @__PURE__ */ te('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), Zc = /* @__PURE__ */ te('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), ev = /* @__PURE__ */ te('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), tv = /* @__PURE__ */ te('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), nv = /* @__PURE__ */ te(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), rv = /* @__PURE__ */ te('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), wl = /* @__PURE__ */ te("<li><code> </code> </li>"), iv = /* @__PURE__ */ te('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), sv = /* @__PURE__ */ te('<div class="agent-result"> </div>'), lv = /* @__PURE__ */ te('<button class="link-btn">xoá</button>'), av = /* @__PURE__ */ te('<li class="muted">Chưa có bước nào.</li>'), ov = /* @__PURE__ */ te(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), uv = /* @__PURE__ */ te('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function cv(e, t) {
  Sn(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ oe(""), s = /* @__PURE__ */ oe(!1), l = /* @__PURE__ */ oe(null), a = /* @__PURE__ */ oe(St([])), o = /* @__PURE__ */ oe("(12*8+5)/2"), c = /* @__PURE__ */ oe(0), v = /* @__PURE__ */ oe(""), p = /* @__PURE__ */ oe(!1), h = /* @__PURE__ */ oe(""), g = /* @__PURE__ */ oe(""), _ = /* @__PURE__ */ oe(""), w = /* @__PURE__ */ oe(null);
  const u = /* @__PURE__ */ xt(() => fe.state.panelTab), m = /* @__PURE__ */ xt(() => fe.state.agentTrace), b = /* @__PURE__ */ xt(() => E(d(g)));
  function E(A) {
    const L = String(A || "").trim();
    return L ? /^<!doctype\s+html/i.test(L) || /^<html[\s>]/i.test(L) ? L : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + L.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Ge(() => {
    const A = () => {
      try {
        var L, K;
        O(p, !!(!((L = window.JarvisAgentChat) === null || L === void 0 || (K = L.isEnabled) === null || K === void 0) && K.call(L)));
      } catch (_e) {
        O(p, !1);
      }
    };
    return A(), window.addEventListener("jarvis:agent-mode", A), () => window.removeEventListener("jarvis:agent-mode", A);
  });
  function $(A) {
    var L, K, _e, je;
    const Ie = A.currentTarget.checked;
    (L = window.JarvisAgentChat) === null || L === void 0 || (K = L.setEnabled) === null || K === void 0 || K.call(L, Ie), O(p, !!(!((_e = window.JarvisAgentChat) === null || _e === void 0 || (je = _e.isEnabled) === null || je === void 0) && je.call(_e)));
  }
  Ge(() => {
    try {
      O(i, localStorage.getItem(n) || "", !0);
    } catch (A) {
    }
  });
  const j = /* @__PURE__ */ xt(() => d(i).trim() ? d(i).trim().split(/\s+/).length : 0);
  function H(A) {
    O(i, A.currentTarget.value, !0);
    try {
      localStorage.setItem(n, d(i));
    } catch (L) {
    }
  }
  function F() {
    const A = d(i).trim();
    A && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: A }));
  }
  function V() {
    O(i, "");
    try {
      localStorage.removeItem(n);
    } catch (A) {
    }
  }
  Ge(() => {
    try {
      const A = localStorage.getItem(r) || "";
      A && (O(h, A, !0), O(g, A, !0));
    } catch (A) {
    }
  }), Ge(() => {
    const A = (L) => {
      const K = L.detail, _e = typeof K == "string" ? K : K && typeof K == "object" && (K.html || K.code) || "";
      if (!(typeof _e != "string" || !_e.trim())) {
        O(w, null), O(h, _e, !0), O(g, _e, !0), O(_, typeof K == "object" && K && K.title ? String(K.title) : "", !0);
        try {
          localStorage.setItem(r, _e);
        } catch (je) {
        }
        fe.setPanelTab("preview"), fe.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", A), () => window.removeEventListener("jarvis:artifact-open", A);
  }), Ge(() => {
    const A = (L) => {
      const K = L.detail;
      !K || typeof K != "object" || (O(w, {
        index: Number(K.index) || 1,
        kind: K.kind === "web" ? "web" : "rag",
        title: String(K.title || "Nguồn"),
        url: String(K.url || ""),
        passage: String(K.passage || ""),
        source: String(K.source || "")
      }, !0), fe.setPanelTab("preview"), fe.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", A), () => window.removeEventListener("jarvis:citation-open", A);
  });
  function de() {
    O(w, null);
  }
  function ge(A) {
    O(h, A.currentTarget.value, !0);
    try {
      d(h) ? localStorage.setItem(r, d(h)) : localStorage.removeItem(r);
    } catch (L) {
    }
  }
  function ve() {
    O(g, d(h).trim(), !0);
    try {
      d(g) ? localStorage.setItem(r, d(g)) : localStorage.removeItem(r);
    } catch (A) {
    }
  }
  function pe() {
    O(h, ""), O(g, ""), O(_, "");
    try {
      localStorage.removeItem(r);
    } catch (A) {
    }
  }
  function X() {
    const A = window.JarvisAgent;
    if (!A) {
      O(a, [], !0), O(c, 0);
      return;
    }
    try {
      var L, K;
      O(a, ((L = A.listTools) === null || L === void 0 ? void 0 : L.call(A)) || [], !0), O(c, (((K = A.mcpServers) === null || K === void 0 ? void 0 : K.call(A)) || []).length, !0);
    } catch (_e) {
      O(a, [], !0), O(c, 0);
    }
  }
  Ge(() => {
    d(u) === "agent" && X();
  });
  async function k() {
    const A = window.JarvisAgent;
    if (!A) {
      O(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    O(v, "…");
    const L = await A.runTool("calculate", { expression: d(o) });
    O(v, L.ok ? `= ${L.result.value}` : `Lỗi: ${L.error}`, !0), fe.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: d(o) },
      result: d(v),
      ok: !!L.ok
    });
  }
  function I() {
    fe.clearAgentTrace();
  }
  function qe(A) {
    A.preventDefault(), O(s, !0), A.currentTarget.setPointerCapture(A.pointerId);
  }
  function mt(A) {
    if (!d(s) || !d(l)) return;
    const L = d(l).parentElement;
    L && fe.setRightPanelWidth(L.getBoundingClientRect().right - A.clientX);
  }
  function rn(A) {
    var L, K;
    O(s, !1), (L = (K = A.currentTarget).releasePointerCapture) === null || L === void 0 || L.call(K, A.pointerId);
  }
  var Pe = uv();
  kt(Pe, 1, "side-panel", null, {}, { open });
  var me = C(Pe);
  let Mn;
  var An = y(me, 2), Vn = C(An), Cn = C(Vn);
  let wr;
  var sn = y(Cn, 2);
  let Un;
  var Xn = y(sn, 2);
  let br;
  M(Vn);
  var Yn = y(Vn, 2);
  M(An);
  var yr = y(An, 2), Qn = (A) => {
    var L = Vc(), K = tn(L);
    Ys(K);
    var _e = y(K, 2), je = C(_e), Ie = be(je), Ke = y(je, 2), Je = C(Ke), Qe = y(Je, 2);
    M(Ke), M(_e), we(() => {
      var Fe;
      Ti(K, d(i)), he(Ie, `${(Fe = d(j)) !== null && Fe !== void 0 ? Fe : ""} từ`);
    }), R("input", K, H), R("click", Je, F), R("click", Qe, V), z(A, L);
  }, kr = (A) => {
    var L = ci(), K = tn(L), _e = (Ie) => {
      var Ke = ev(), Je = C(Ke), Qe = C(Je), Fe = be(Qe), Ut = y(Qe, 2), Ze = C(Ut), wt = (ae) => {
        var Te = Uc();
        we(() => Ue(Te, "href", d(w).url)), z(ae, Te);
      };
      Me(Ze, (ae) => {
        d(w).url && ae(wt);
      });
      var Ot = y(Ze, 2);
      M(Ut), M(Je);
      var x = y(Je, 2), T = C(x), G = be(T, !0), B = y(T, 2), D = (ae) => {
        var Te = Xc(), Lt = be(Te, !0);
        we(() => he(Lt, d(w).source)), z(ae, Te);
      };
      Me(B, (ae) => {
        d(w).source && ae(D);
      });
      var J = y(B, 2), Ne = (ae) => {
        var Te = Yc(), Lt = be(Te, !0);
        we(() => he(Lt, d(w).passage)), z(ae, Te);
      }, ut = (ae) => {
        var Te = Qc();
        z(ae, Te);
      };
      Me(J, (ae) => {
        d(w).passage ? ae(Ne) : d(w).url || ae(ut, 1);
      });
      var Be = y(J, 2), Ve = (ae) => {
        var Te = Zc(), Lt = be(Te, !0);
        we(() => {
          Ue(Te, "href", d(w).url), he(Lt, d(w).url);
        }), z(ae, Te);
      };
      Me(Be, (ae) => {
        d(w).url && ae(Ve);
      }), M(x), M(Ke), we(() => {
        var ae;
        he(Fe, `🔗 Nguồn [${(ae = d(w).index) !== null && ae !== void 0 ? ae : ""}]`), he(G, d(w).title);
      }), R("click", Ot, de), z(Ie, Ke);
    }, je = (Ie) => {
      var Ke = rv(), Je = C(Ke), Qe = y(C(Je), 2), Fe = C(Qe), Ut = y(Fe, 2);
      M(Qe), M(Je);
      var Ze = y(Je, 2);
      Ys(Ze);
      var wt = y(Ze, 2), Ot = (T) => {
        var G = tv(), B = be(G);
        we(() => {
          Ue(B, "title", d(_) || "Xem trước artifact"), Ue(B, "srcdoc", d(b));
        }), z(T, G);
      }, x = (T) => {
        var G = nv();
        z(T, G);
      };
      Me(wt, (T) => {
        d(g) ? T(Ot) : T(x, -1);
      }), M(Ke), we(() => Ti(Ze, d(h))), R("click", Fe, ve), R("click", Ut, pe), R("input", Ze, ge), R("keydown", Ze, (T) => {
        (T.ctrlKey || T.metaKey) && T.key === "Enter" && (T.preventDefault(), ve());
      }), z(Ie, Ke);
    };
    Me(K, (Ie) => {
      d(w) ? Ie(_e) : Ie(je, -1);
    }), z(A, L);
  }, Zn = (A) => {
    var L = ov(), K = C(L), _e = C(K), je = C(_e);
    Ur(je), tt(2), M(_e), tt(2), M(K);
    var Ie = y(K, 2), Ke = C(Ie), Je = be(Ke), Qe = y(Ke, 2), Fe = C(Qe);
    dn(Fe, 17, () => d(a), (se) => se.name, (se, ue) => {
      var Oe = wl(), Rt = C(Oe), Pn = be(Rt, !0), ln = y(Rt);
      M(Oe), we(() => {
        var er;
        he(Pn, d(ue).name), he(ln, ` — ${(er = d(ue).description) !== null && er !== void 0 ? er : ""}`);
      }), z(se, Oe);
    });
    var Ut = y(Fe, 2), Ze = (se) => {
      var ue = iv();
      z(se, ue);
    };
    Me(Ut, (se) => {
      d(a).length === 0 && se(Ze);
    }), M(Qe), M(Ie);
    var wt = y(Ie, 2), Ot = y(C(wt), 2), x = C(Ot);
    Ur(x);
    var T = y(x, 2);
    M(Ot);
    var G = y(Ot, 2), B = (se) => {
      var ue = sv(), Oe = be(ue, !0);
      we(() => he(Oe, d(v))), z(se, ue);
    };
    Me(G, (se) => {
      d(v) && se(B);
    }), M(wt);
    var D = y(wt, 2), J = C(D), Ne = C(J), ut = y(Ne), Be = (se) => {
      var ue = lv();
      R("click", ue, I), z(se, ue);
    };
    Me(ut, (se) => {
      d(m).length && se(Be);
    }), M(J);
    var Ve = y(J, 2), ae = C(Ve);
    dn(ae, 17, () => d(m), Fu, (se, ue) => {
      var Oe = wl();
      let Rt;
      var Pn = C(Oe), ln = be(Pn, !0), er = y(Pn);
      M(Oe), we((fi) => {
        Rt = kt(Oe, 1, "", null, Rt, { err: d(ue).ok === !1 }), he(ln, d(ue).tool || d(ue).step), he(er, ` → ${fi != null ? fi : ""}`);
      }, [() => String(d(ue).result).slice(0, 120)]), z(se, Oe);
    });
    var Te = y(ae, 2), Lt = (se) => {
      var ue = av();
      z(se, ue);
    };
    Me(Te, (se) => {
      d(m).length === 0 && se(Lt);
    }), M(Ve), M(D), M(L), we(() => {
      var se, ue, Oe;
      nc(je, d(p)), he(Je, `Tool đã đăng ký (${(se = d(a).length) !== null && se !== void 0 ? se : ""}) · MCP server: ${(ue = d(c)) !== null && ue !== void 0 ? ue : ""}`), Ti(x, d(o)), he(Ne, `Trace (${(Oe = d(m).length) !== null && Oe !== void 0 ? Oe : ""}) `);
    }), R("change", je, $), R("input", x, (se) => O(o, se.currentTarget.value, !0)), R("keydown", x, (se) => se.key === "Enter" && k()), R("click", T, k), z(A, L);
  };
  Me(yr, (A) => {
    d(u) === "notes" ? A(Qn) : d(u) === "preview" ? A(kr, 1) : A(Zn, -1);
  }), M(Pe), vi(Pe, (A) => O(l, A), () => d(l)), we(() => {
    var A;
    Mn = kt(me, 1, "panel-resize-handle", null, Mn, { dragging: d(s) }), Ue(me, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(A = Wc.min) !== null && A !== void 0 ? A : ""}px)`), wr = kt(Cn, 1, "panel-tab", null, wr, { active: d(u) === "notes" }), Ue(Cn, "aria-selected", d(u) === "notes"), Un = kt(sn, 1, "panel-tab", null, Un, { active: d(u) === "agent" }), Ue(sn, "aria-selected", d(u) === "agent"), br = kt(Xn, 1, "panel-tab", null, br, { active: d(u) === "preview" }), Ue(Xn, "aria-selected", d(u) === "preview");
  }), R("pointerdown", me, qe), R("pointermove", me, mt), R("pointerup", me, rn), R("click", Cn, () => fe.setPanelTab("notes")), R("click", sn, () => fe.setPanelTab("agent")), R("click", Xn, () => fe.setPanelTab("preview")), R("click", Yn, () => fe.setRightPanelOpen(!1)), z(e, Pe), xn();
}
Fn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var vv = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function fv() {
  return St({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var De = fv();
function dv(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return mo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function bl(e, t) {
  e === "sessions" ? De.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? De.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? De.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? De.activeId = t != null ? t : null : e === "sessionFilter" && (De.sessionFilter = t == null ? "" : String(t));
}
function hv() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of vv) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => De[t],
        set: (n) => bl(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: De,
      snapshot: dv,
      get: (t) => De[t],
      set: (t, n) => bl(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var pv = /* @__PURE__ */ te("<option>(Không có phiên khớp)</option>"), _v = /* @__PURE__ */ te("<option> </option>"), gv = /* @__PURE__ */ te("<span> </span>"), mv = /* @__PURE__ */ te('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), wv = /* @__PURE__ */ te('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), bv = /* @__PURE__ */ te('<div class="mp-empty">Không có model khớp.</div>'), yv = /* @__PURE__ */ te('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search"></use></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions"><button id="sidebar-search-btn" class="btn sidebar-search-btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg> Tìm sâu</button> <span id="sidebar-search-count" class="sidebar-search-count"></span></div></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"><!> <!></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function kv(e, t) {
  Sn(t, !0);
  let n = /* @__PURE__ */ oe(null), r = /* @__PURE__ */ oe(!1), i = /* @__PURE__ */ oe(St([])), s = /* @__PURE__ */ oe("Đang tải…");
  function l(x) {
    const T = [], G = window;
    let B = null;
    try {
      var D;
      B = ((D = G.getModelMeta) === null || D === void 0 || (D = D.call(G, x)) === null || D === void 0 ? void 0 : D.model) || null;
    } catch (Be) {
      B = null;
    }
    const J = String(x || "").toLowerCase();
    ((Array.isArray(B == null ? void 0 : B.inputModalities) ? B.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(J)) && T.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ne = !!B && (Array.isArray(B.thinkingLevels) || !!B.reasoning || !!B.reasoningBudgets || Array.isArray(B.levels) && B.noReasoning !== !0 || !!B.nvThinking), ut = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(J);
    return (Ne || ut) && T.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(J) && T.push({
      text: "Fast",
      cls: "b-fast"
    }), T.slice(0, 3);
  }
  function a() {
    try {
      let T = 0;
      for (let G = 1; G <= 10; G++) {
        var x;
        (((x = window.localStorage) === null || x === void 0 ? void 0 : x.getItem(`jarvis_api_${G}`)) || "").trim() && T++;
      }
      return T;
    } catch (T) {
      return 0;
    }
  }
  function o() {
    const x = d(n);
    if (!x) return;
    const T = x.options[x.selectedIndex];
    O(s, T ? T.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const x = d(n);
    if (!x) return;
    const T = [], G = (B, D) => ({
      value: B.value,
      label: B.textContent.trim(),
      provider: D,
      badges: l(B.value)
    });
    Array.from(x.children).forEach((B) => {
      if (B.tagName === "OPTGROUP") {
        const D = B, J = Array.from(D.querySelectorAll("option")).map((Ne) => G(Ne, Ne.dataset.provider || ""));
        T.push({
          label: D.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || D.label,
          count: J.length,
          items: J
        });
      } else if (B.tagName === "OPTION") {
        const D = B;
        let J = T.find((Ne) => Ne.label === "Khác");
        J || (J = {
          label: "Khác",
          count: 0,
          items: []
        }, T.push(J)), J.items.push(G(D, D.dataset.provider || "")), J.count = J.items.length;
      }
    }), O(i, T, !0), o();
  }
  function v(x, T) {
    return x ? String(x.name || "").toLowerCase().includes(T) ? !0 : (x.his || []).some((G) => String(G.model || "").toLowerCase().includes(T) ? !0 : String(G.text || "").toLowerCase().includes(T)) : !1;
  }
  const p = /* @__PURE__ */ xt(() => {
    const x = (De.sessionFilter || "").trim().toLowerCase(), T = De.sessions || [];
    let G = T;
    if (x) {
      const B = T.filter((J) => v(J, x)), D = T.find((J) => J.id === De.activeId);
      G = D && !B.includes(D) ? [D, ...B] : B;
    }
    return G.map((B) => {
      var D, J;
      const Ne = B.pinned ? "📌 " : B.color ? "● " : "";
      return {
        id: String((D = B.id) !== null && D !== void 0 ? D : ""),
        label: `${Ne}${(J = B.name) !== null && J !== void 0 ? J : ""}`
      };
    });
  }), h = /* @__PURE__ */ xt(() => {
    const x = De.sessions.find((B) => B.id === De.activeId), T = window.apiKeys, G = (x == null ? void 0 : x.engine) === "interactions" && (x != null && x.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(T) ? T.indexOf(x.assignedApiKey) : -1) + 1}` : "";
    return `${De.chatHistory.length} tin nhắn${G}`;
  });
  Ge(() => {
    const x = De.activeId, T = document.getElementById("session-select");
    T && x && T.value !== x && (T.value = x);
  }), Ge(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function g(x, T) {
    const G = d(n);
    if (!G) return;
    const B = Array.from(G.options), D = B.find((J) => J.value === x && (!T || J.dataset.provider === T)) || B.find((J) => J.value === x);
    D && (G.selectedIndex = B.indexOf(D), G.dispatchEvent(new Event("change", { bubbles: !0 })), o(), w(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function _() {
    O(r, !0), c();
  }
  function w() {
    O(r, !1);
  }
  function u() {
    d(r) ? w() : _();
  }
  function m(x) {
    x.key === "Escape" && (x.preventDefault(), w());
  }
  Ge(() => {
    let x = null, T = 0, G = !1;
    const B = () => {
      if (G) return;
      const D = document.getElementById("model-select");
      if (!D) {
        T++ < 50 && setTimeout(B, 100);
        return;
      }
      O(n, D, !0), c(), x = new MutationObserver(() => c()), x.observe(D, {
        childList: !0,
        subtree: !0
      }), D.addEventListener("change", o);
    };
    return B(), () => {
      G = !0, x && x.disconnect();
      const D = document.getElementById("model-select");
      D && D.removeEventListener("change", o);
    };
  }), Ge(() => {
    if (!d(r)) return;
    const x = (T) => {
      const G = document.getElementById("model-picker");
      G && !G.contains(T.target) && w();
    };
    return document.addEventListener("click", x, !0), () => document.removeEventListener("click", x, !0);
  });
  var b = yv(), E = y(C(b), 2), $ = y(C(E), 2), j = y(C($), 2), H = C(j), F = (x) => {
    var T = pv();
    T.value = T.__value = "", z(x, T);
  }, V = (x) => {
    var T = ci(), G = tn(T);
    dn(G, 17, () => d(p), (B) => B.id, (B, D) => {
      var J = _v(), Ne = be(J, !0), ut = {};
      we(() => {
        if (Qu(J, d(D).id === De.activeId), he(Ne, d(D).label), ut !== (ut = d(D).id)) {
          var Be;
          J.value = (Be = J.__value = ut) !== null && Be !== void 0 ? Be : "";
        }
      }), z(B, J);
    }), z(x, T);
  };
  Me(H, (x) => {
    d(p).length === 0 ? x(F) : x(V, -1);
  }), M(j);
  var de = y(j, 4), ge = y(C(de), 4), ve = C(ge), pe = C(ve);
  pe.value = pe.__value = "tavily";
  var X = y(pe);
  X.value = X.__value = "serper", M(ve), M(ge), tt(12), M(de);
  var k = y(de, 2), I = y(k, 2), qe = y(C(I), 4), mt = C(qe), rn = be(mt, !0);
  tt(2), M(qe);
  var Pe = y(qe, 2);
  let me;
  var Mn = C(Pe), An = C(Mn), Vn = be(An), Cn = y(An, 2), wr = be(Cn);
  M(Mn);
  var sn = y(Mn, 2), Un = C(sn);
  dn(Un, 17, () => d(i), (x) => x.label, (x, T) => {
    var G = wv(), B = tn(G), D = C(B), J = y(D), Ne = be(J);
    M(B);
    var ut = y(B, 2);
    dn(ut, 17, () => d(T).items, (Be) => Be.provider + "::" + Be.value, (Be, Ve) => {
      var ae = mv(), Te = C(ae), Lt = be(Te, !0), se = y(Te, 2);
      dn(se, 21, () => d(Ve).badges, (ue) => ue.text, (ue, Oe) => {
        var Rt = gv(), Pn = be(Rt, !0);
        we(() => {
          var ln;
          kt(Rt, 1, `mbadge ${(ln = d(Oe).cls) !== null && ln !== void 0 ? ln : ""}`), he(Pn, d(Oe).text);
        }), z(ue, Rt);
      }), M(se), M(ae), we(() => {
        var ue;
        Ue(ae, "aria-selected", d(Ve).value === ((ue = d(n)) === null || ue === void 0 ? void 0 : ue.value)), he(Lt, d(Ve).label);
      }), R("click", ae, () => g(d(Ve).value, d(Ve).provider)), z(Be, ae);
    }), we(() => {
      var Be, Ve;
      he(D, `${(Be = d(T).label) !== null && Be !== void 0 ? Be : ""} `), he(Ne, `(${(Ve = d(T).items.length) !== null && Ve !== void 0 ? Ve : ""})`);
    }), z(x, G);
  });
  var Xn = y(Un, 2), br = (x) => {
    var T = bv();
    z(x, T);
  };
  Me(Xn, (x) => {
    d(i).length === 0 && x(br);
  }), M(sn), M(Pe), M(I);
  var Yn = y(I, 2), yr = y(C(Yn), 2), Qn = C(yr);
  Qn.value = Qn.__value = "stream";
  var kr = y(Qn);
  kr.value = kr.__value = "interactions", M(yr), M(Yn);
  var Zn = y(Yn, 2), A = y(C(Zn), 2), L = C(A);
  L.value = L.__value = "minimal";
  var K = y(L);
  K.value = K.__value = "low";
  var _e = y(K);
  _e.value = _e.__value = "medium";
  var je = y(_e);
  je.value = je.__value = "high", M(A), M(Zn);
  var Ie = y(Zn, 2), Ke = y(C(Ie), 2), Je = C(Ke);
  Je.value = Je.__value = "auto", M(Ke), tt(2), M(Ie), tt(6), M($), M(E);
  var Qe = y(E, 2), Fe = C(Qe), Ut = be(Fe, !0), Ze = y(Fe, 2), wt = C(Ze), Ot = y(wt, 2);
  tt(2), M(Ze), M(Qe), M(b), we((x, T) => {
    Ue(qe, "aria-expanded", d(r)), he(rn, d(s)), me = kt(Pe, 1, "model-picker-popover", null, me, { open: d(r) }), he(Vn, `Google: ${x != null ? x : ""} key`), he(wr, `${T != null ? T : ""} model`), he(Ut, d(h));
  }, [() => a(), () => d(i).reduce((x, T) => x + T.items.length, 0)]), R("click", k, () => {
    var x, T;
    return (x = (T = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(T);
  }), R("click", qe, u), R("keydown", Pe, m), R("click", wt, () => {
    var x, T;
    return (x = (T = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call(T);
  }), R("click", Ot, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), z(e, b), xn();
}
Fn(["click", "keydown"]);
var Sv = /* @__PURE__ */ te('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function xv(e, t) {
  Sn(t, !0);
  let n = /* @__PURE__ */ oe("…");
  Ge(() => {
    const k = document.querySelector('meta[name="jarvis-app-version"]');
    k && O(n, k.getAttribute("content") || "…", !0);
  });
  var r = Sv(), i = tn(r), s = C(i), l = y(C(s), 2), a = y(C(l), 4), o = be(a);
  M(l), M(s);
  var c = y(s, 2), v = C(c), p = y(v, 2), h = y(p, 2), g = y(h, 6), _ = C(g), w = y(_, 2), u = C(w), m = y(u, 2), b = y(m, 2);
  tt(6), M(w), M(g), M(c), M(i);
  var E = y(i, 10), $ = y(C(E), 2), j = y(C($), 10), H = y(j, 2), F = y(H, 2);
  M($);
  var V = y($, 2), de = C(V), ge = y(de, 2), ve = y(ge, 2), pe = y(ve, 2), X = y(pe, 2);
  M(V), tt(6), M(E), we(() => {
    var k;
    return he(o, `v${(k = d(n)) !== null && k !== void 0 ? k : ""}`);
  }), R("click", v, () => {
    var k, I;
    return (k = (I = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", p, () => {
    var k, I;
    return (k = (I = window).startLiveVoiceCall) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", h, () => {
    var k, I;
    return (k = (I = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", _, () => {
    var k, I;
    return (k = (I = window).toggleHeaderMore) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", u, () => {
    var k, I;
    return (k = (I = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", m, () => {
    var k, I;
    return (k = (I = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", b, () => {
    var k, I;
    return (k = (I = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", j, () => {
    var k, I;
    return (k = (I = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", H, () => {
    var k, I;
    return (k = (I = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", F, () => {
    var k, I;
    return (k = (I = window).toggleComposerMore) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", de, () => {
    var k, I;
    return (k = (I = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", ge, () => {
    var k, I;
    return (k = (I = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", ve, () => {
    var k, I;
    return (k = (I = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", pe, () => {
    var k, I;
    return (k = (I = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(I);
  }), R("click", X, () => {
    var k, I;
    return (k = (I = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(I);
  }), z(e, r), xn();
}
Fn(["click"]);
var Ra = class {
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
function qa(e) {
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
function ja(e = {}) {
  const t = new Ra();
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
      value: qa(n)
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
  ToolRegistry: Ra,
  createDefaultRegistry: ja,
  safeCalc: qa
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
async function Da(e = {}) {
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
    } catch (j) {
      return v.push({
        step: _,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(j == null ? void 0 : j.message) || j}`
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
      const j = (g = m.answer) !== null && g !== void 0 ? g : "";
      return v.push({
        step: _,
        tool: null,
        ok: !0,
        result: j,
        final: !0
      }), s == null || s(v[v.length - 1], { goal: t }), {
        done: !0,
        answer: j,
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
    const $ = {
      step: _,
      tool: b,
      args: m.arguments || {},
      ok: !!E.ok,
      result: E.ok ? E.result : E.error
    };
    if (v.push($), s == null || s($, { goal: t }), p += `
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
  runAgent: Da,
  ...window.JarvisAgent || {}
});
var Ga = "jarvis_mcp_servers";
function Rs() {
  try {
    const e = localStorage.getItem(Ga), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Wa(e) {
  try {
    return localStorage.setItem(Ga, JSON.stringify(Array.isArray(e) ? e : [])), !0;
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
  saveMcpServers: Wa,
  createMcpHandlers: Tv
});
function yl(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? En(Ac, { target: t }) : null;
}
function kl(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? En(Fc, { target: t }) : null;
}
function Sl(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? En(kv, { target: t }) : null;
}
function xl(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? En(xv, { target: t }) : null;
}
function $l(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = En(cv, { target: t });
  let r = fe.state.rightPanelOpen;
  const i = (s = !1) => {
    const l = fe.state.rightPanelOpen, a = () => {
      t.style.setProperty("--panel-width", fe.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", l), t.setAttribute("aria-hidden", l ? "false" : "true");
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
  return i(!1), La(() => i(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const s = fe.state.rightPanelOpen;
      r.setAttribute("aria-pressed", s ? "true" : "false"), r.classList.toggle("active", s);
    };
    r.addEventListener("click", () => fe.toggleRightPanel()), La(i), i();
  };
  hv(), window.__jarvisIslandReady = !1, window.appConfirm = (r) => _l("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => _l("prompt", String(r != null ? r : ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => fe.toggleRightPanel(),
    setRightPanelOpen: (r) => fe.setRightPanelOpen(r),
    setRightPanelWidth: (r) => fe.setRightPanelWidth(r),
    setPanelTab: (r) => fe.setPanelTab(r),
    setComposerSending: (r) => fe.setComposerSending(r),
    pushAgentTrace: (r) => fe.pushAgentTrace(r),
    clearAgentTrace: () => fe.clearAgentTrace(),
    getSnapshot: () => Gc()
  }, window.mountJarvisIsland = yl, window.mountJarvisComposer = kl, window.mountJarvisSidePanel = $l, window.mountJarvisSidebar = Sl, window.mountJarvisChatView = xl;
  const e = ja({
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
    runAgent: (r) => Da({
      registry: e,
      ...r
    }),
    systemPrompt: () => Ls(e.list()),
    mcpServers: () => Rs(),
    setMcpServers: (r) => Wa(r)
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
