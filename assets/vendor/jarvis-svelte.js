var ns = Array.isArray, Ja = Array.prototype.indexOf, Jn = Array.prototype.includes, Xr = Array.from, qs = Object.keys, Yr = Object.defineProperty, sn = Object.getOwnPropertyDescriptor, za = Object.getOwnPropertyDescriptors, Tl = Object.prototype, Ha = Array.prototype, rs = Object.getPrototypeOf, js = Object.isExtensible, cn = () => {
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
function or(e) {
  "@babel/helpers - typeof";
  return or = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, or(e);
}
function Va(e, t) {
  if (or(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (or(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ua(e) {
  var t = Va(e, "string");
  return or(t) == "symbol" ? t : t + "";
}
function te(e, t, n) {
  return (t = Ua(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var di, Tv = 1 << 24, Et = 1024, Mt = 2048, Je = 4096, is = 8192, Ml = 16384, ss = 32768, Bi = 1 << 25, Qr = 65536, Ev = 1 << 17, Mv = 1 << 18, zn = 1 << 19, Xa = 1 << 20, vn = 1 << 25, Ds = 1 << 21, ls = 1 << 22, hn = 1 << 23, Ya = 1 << 27, mn = 1 << 26, $r = /* @__PURE__ */ Symbol("$state"), Al = /* @__PURE__ */ Symbol("component"), Qa = /* @__PURE__ */ Symbol("legacy props"), Za = /* @__PURE__ */ Symbol("proxy path"), Oi = /* @__PURE__ */ Symbol("attributes"), Li = /* @__PURE__ */ Symbol("class"), eo = /* @__PURE__ */ Symbol("style"), Tr = /* @__PURE__ */ Symbol("text"), lr = /* @__PURE__ */ Symbol("form reset");
var Ri = new class extends Error {
  constructor(...t) {
    super(...t), te(this, "name", "StaleReactionError"), te(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), to = !!(!((di = globalThis.document) === null || di === void 0) && di.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var no = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Xt = {}, Ce = /* @__PURE__ */ Symbol("uninitialized");
function ro() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function io(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function Zr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function so() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var U = !1;
function at(e) {
  U = e;
}
var se;
function Ye(e) {
  if (e === null)
    throw Zr(), Xt;
  return se = e;
}
function ei() {
  return Ye(/* @__PURE__ */ Ct(se));
}
function A(e) {
  if (U) {
    if (/* @__PURE__ */ Ct(se) !== null)
      throw Zr(), Xt;
    se = e;
  }
}
function et(e = 1) {
  if (U) {
    for (var t = e, n = se; t--; ) n = /* @__PURE__ */ Ct(n);
    se = n;
  }
}
function Br(e = !0) {
  for (var t = 0, n = se; ; ) {
    if (Pt(n) === 8) {
      var r, i = (r = kn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Ct(n);
    e && ms(n), n = s;
  }
}
function as(e) {
  var t;
  if (!e || Pt(e) !== 8)
    throw Zr(), Xt;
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
var ke = !1;
var go = [];
function mo(e, t = !1, n = !1) {
  return Er(e, /* @__PURE__ */ new Map(), "", go, null, n);
}
function Er(e, t, n, r, i = null, s = !1) {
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
        o in e && (a[o] = Er(c, t, n, r, null, s));
      }
      return a;
    }
    if (rs(e) === Tl) {
      a = {}, t.set(e, a), i !== null && t.set(i, a);
      for (var v of Object.keys(e)) a[v] = Er(e[v], t, n, r, null, s);
      return a;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Er(e.toJSON(), t, n, r, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (p) {
    return e;
  }
}
var an = [];
function Ol() {
  var e = an;
  an = [], Fa(e);
}
function Yt(e) {
  if (an.length === 0 && !ar) {
    var t = an;
    queueMicrotask(() => {
      t === an && Ol();
    });
  }
  an.push(e);
}
function wo() {
  for (; an.length > 0; ) Ol();
}
var bo = ~(Mt | Je | Et);
function We(e, t) {
  e.f = e.f & bo | t;
}
function _r(e) {
  (e.f & 512) !== 0 || e.edges === null ? We(e, Et) : We(e, Je);
}
var Me = null;
function Gn(e) {
  Me = e;
}
function wn(e, t = !1, n) {
  Me = {
    p: Me,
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
function bn(e) {
  var t = Me, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) ra(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Me = t.p, 0)
    var i;
  return us(e);
}
function us(e = {}) {
  return Yr(e, Al, { value: !0 }), e;
}
function gr() {
  return !os || Me !== null && Me.l === null;
}
var S = null;
function Ll(e) {
  S = e;
}
var Or = 0, Mr = [];
function Wt(e) {
  var t = S;
  return S = e, Or += 1, U && e !== null && (at(!1), Mr.push(Or)), t;
}
function Jt(e) {
  Mr[Mr.length - 1] === Or && (Mr.pop(), at(!0)), Or -= 1, S = e;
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
function ie(e, t, n) {
  return e.set(P(e, t), n), n;
}
function f(e, t) {
  return e.get(P(e, t));
}
function yo(e, t, n, r) {
  var i = ee, s = t.map(gr() ? vs : jl);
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
          $t(v, i);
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
      ii(() => {
        for (var h of v) if (To(h)) {
          d(h);
          return;
        }
        p !== null ? O.revalidate_branch(p) : p = nt(() => {
          try {
            r([...s, ...v]);
          } catch (g) {
            $t(g, i);
          }
        });
      }, Qr);
    }
  }
}
function ko() {
  var e = ee, t = Q, n = Me, r = O, i = ke ? S : null;
  if (0) var s;
  return function(a = r) {
    At(e), ot(t), Gn(n), ke && Ll(i), a !== null && (e.f & 16384) === 0 && lt(a).activate();
  };
}
var So = !1;
function qi(e = !0) {
  So = !1, At(null), ot(null), Gn(null), ke && Ll(null), e && (O == null || O.deactivate());
}
var xo = null;
function ql() {
  var e = ee, t = e.b, n = lt(O);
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
  var t = 2 | Mt;
  return ee !== null && (ee.f |= zn), {
    ctx: Me,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Cl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ce,
    wv: 0,
    parent: ee,
    ac: null
  };
}
var bt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function $o(e, t, n, r) {
  var i = fr(Ce);
  i.f |= ls;
  var s = /* @__PURE__ */ new Set(), l = xo, a = l && O, o = l && [];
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
      if (g === Ce) return;
      var _ = Promise.resolve(g), w = Ie == null ? void 0 : Ie.signal;
      _.then((T) => {
        qi(), w != null && w.aborted || h.resolve(T);
      }, (T) => {
        qi(), !(w != null && w.aborted || T === Ri && l === null) && h.reject(T === Ri ? bt : T);
      });
    } catch (T) {
      h.reject(T);
    }
    var u = O, m = ql();
    (v = u.async_deriveds.get(p)) === null || v === void 0 || v.reject(bt), s.add(h), u.async_deriveds.set(p, h);
    const b = (T, $ = void 0) => {
      if (o !== null && $ !== bt) {
        var j;
        if ((j = a) !== null && j !== void 0 || (a = u), lt(u) !== lt(a)) {
          o.push(() => {
            var F = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== h : !lt(u).linked);
            b(T, F ? bt : $);
          });
          return;
        }
      }
      if (m(), s.delete(h), $) {
        if (o !== null && a !== null && (s.size > 0 || $ === bt) && lt(a) === lt(u) && lt(u).async_deriveds.get(p) === h) {
          a = null, c();
          return;
        } else if ($ === bt) return;
      }
      var H = i.equals(T) && !$ && (i.f & 8388608) === 0;
      lt(u).capture(i, $ != null ? $ : T, H, !!$), l !== null && (l.switch(u), l.continued.push(() => c(!0)), l = null), r == null || r($), r = void 0;
    };
    h.promise.then(b, (T) => b(null, T || "unknown"));
  }), ys(() => {
    r == null || r(bt), r = void 0;
    for (const v of s) v.reject(bt);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function To(e) {
  var t;
  return ((t = q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).v === Ce;
}
// @__NO_SIDE_EFFECTS__
function St(e) {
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
    for (var n = 0; n < t.length; n += 1) ze(t[n]);
  }
}
function ti(e) {
  var t = ee, n = e.parent;
  if (!Nt && n !== null && e.v !== Ce && (n.f & 24576) !== 0)
    return ro(), _r(e), e.v;
  At(n);
  var r = vr;
  try {
    return Eo(e), pa(e);
  } finally {
    At(t);
  }
}
function ur(e) {
  var t = e;
  if (ai(t)) {
    var n = oe == null ? void 0 : oe.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && zr(r.deps, r.dv) ? (n.delete(t), ma(t, r)) : ti(t);
  }
}
function Lr(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Pe !== null && (e.f & 512) === 0 && (n = wu(e), n !== void 0))
    return n;
  var r = hr, i = oe, s = q.get(e), l = s != null ? s : e, a = s === void 0 ? (e.f & mn) !== 0 : s.assigned, o = i.get_record(e);
  if (a && !Ts((o != null ? o : e).deps, l.wv)) n = l;
  else if (o !== void 0 && zr(o.deps, o.dv)) n = o;
  else if (s === void 0 && !a && e.dv !== null && zr(e.deps, e.dv)) n = e;
  else {
    var c, v;
    ti(e), n = (c = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Pe !== null && bu(e, n, r), n;
}
function Mo(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ms(n), n.fn !== null && (n.teardown = cn), As(n), Ss(n);
    }
  }
}
function Dl(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Wn(t);
}
var Kl, Re = null, ln = null, O = null, Ar = null, Z = null;
function ji(e) {
  Z = e;
}
function ni(e) {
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
var q = null, Se = null, oe = null, Di = null, Cr = /* @__PURE__ */ new Set(), pn = /* @__PURE__ */ new Set(), ar = !1, cr = null, Rr = null, Wl = 0;
var nn = null, hi = 0, Ao = 1, qr = null, Ki = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap(), er = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakSet(), zt = class Jl {
  constructor() {
    cs(this, W), te(this, "id", Ao++), te(this, "started", !1), te(this, "linked", !0), te(this, "prev", null), te(this, "next", null), te(this, "async_deriveds", /* @__PURE__ */ new Map()), te(this, "current", /* @__PURE__ */ new Map()), te(this, "previous", /* @__PURE__ */ new Map()), te(this, "records", null), te(this, "folded", []), Y(this, Ki, /* @__PURE__ */ new Map()), Y(this, pi, /* @__PURE__ */ new Map()), Y(this, Xe, /* @__PURE__ */ new Map()), Y(this, qt, []), Y(this, rr, null), Y(this, Dt, /* @__PURE__ */ new Map()), Y(this, Lt, []), Y(this, qn, /* @__PURE__ */ new Set()), Y(this, On, /* @__PURE__ */ new Set()), te(this, "is_fork", !1), te(this, "merged", null), te(this, "merge_requests", /* @__PURE__ */ new Set()), Y(this, _i, !1), Y(this, er, !1), ln === null ? Re = ln = this : (ln.next = this, this.prev = ln), ln = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (P(W, this, ir).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!le) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (P(W, this, ir).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!le) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || P(W, this, ir).call(this, n)) return !1;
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
      (r & 24576) === 0 && !P(W, this, ir).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, Je), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, s = null) {
    var l = this.previous.get(t), a = qo(this, t);
    l === void 0 && (l = a == null ? void 0 : a.previous.get(t), l === void 0 && (t.v !== Ce || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & hn) !== 0,
      assigned: (t.f & mn) !== 0
    }), l !== void 0 && this.previous.set(t, l)), Nt ? Gl(t) : l !== void 0 && (Z == null || Z.reverted_values.set(t, l), Z == null || Z.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : $s(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ls) !== 0
    };
    if (this.current.set(t, o), Pr) {
      var c;
      ((c = Rt) !== null && c !== void 0 ? c : Rt = /* @__PURE__ */ new Set()).add(t);
    }
    q == null || q.set(t, o), r && li(), Se == null || Se.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && jo(t, o), r || (nn = null, hi = 0, this.mark(t, Mt, s), nn = null, Xs && vr.size > 0 && Go === 0 && Wo());
  }
  deactivate() {
    O = Ar = q = Se = oe = null;
  }
  flush() {
    var t = ni(this.previous);
    try {
      if (P(W, this, Gs).call(this), Cr.size > 0) for (const n of Cr)
        Cr.delete(n), n.linked && !f(er, n) && P(W, n, Gs).call(n);
    } finally {
      Wl = 0, Di = null, cr = null, Rr = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    P(W, this, Fl).call(this, f(pi, this));
    for (const n of this.async_deriveds.values()) n.reject(bt);
    P(W, this, Dr).call(this), (t = f(rr, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    le && (ie(_i, this, !0), P(W, this, Bo).call(this), this.linked && this.prev !== null && P(W, this, Oo).call(this));
  }
  increment(t) {
    var n;
    if (le) {
      var r = (n = f(Xe, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Xe, this).set(t, r + 1);
    }
  }
  decrement(t) {
    le && (f(qt, this).push(t), !f(er, this) && (ie(er, this, !0), Yt(() => {
      ie(er, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Ki, this).set(t, st != null && st.size ? st : null);
  }
  ondiscard(t) {
    f(pi, this).set(t, st != null && st.size ? st : null);
  }
  settled() {
    var t;
    return ((t = f(rr, this)) !== null && t !== void 0 ? t : ie(rr, this, El())).promise;
  }
  static ensure() {
    if (O === null) {
      const t = O = new Jl();
      Ar === null && !ar && Yt(() => {
        t.started || t.flush();
      });
    }
    return O;
  }
  activate() {
    if (O = this, oe = this, qr !== this.id && (qr = null), !le) {
      q = Se = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      q = Se = null;
      return;
    }
    q = new Map(this.current), Se = /* @__PURE__ */ new Map();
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
      var s = gr(), l = i.length;
      if (hi += l, hi > 1e5 && nn === null && (nn = /* @__PURE__ */ new Set()), nn !== null) {
        if (nn.has(t)) return;
        nn.add(t);
      }
      for (var a = 0; a < l; a++) {
        var o = i[a], c = o.f;
        if (!(!s && o === ee)) {
          var v = (c & Mt) === 0;
          if (Xs && (c & 131072) !== 0)
            this.is_fork || (v && We(o, n), vr.add(o));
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
    if (Di = t, oe !== null && oe !== this && t !== Q) {
      P(W, this, jr).call(this, t, (t.f & 2097152) !== 0 ? n : Je);
      return;
    }
    if (Ar !== this && Q === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        P(W, this, jr).call(this, t, Je);
        return;
      }
      n = Je;
    }
    P(W, this, Vl).call(this, t, n);
  }
};
Kl = zt;
function Ks() {
  if (!le) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Xe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function ir(e) {
  return f(qn, this).has(e) || (e.f & 33554432) !== 0 && !f(On, this).has(e);
}
function Co() {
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
  for (var e = this; e !== null; ) e = P(W, e, Po).call(e);
}
function Po() {
  var e;
  if (O = Ar = this, f(qt, this).length > 0) {
    for (const u of f(qt, this)) {
      var t, n = (t = f(Xe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Xe, this).delete(u) : f(Xe, this).set(u, n - 1);
    }
    f(qt, this).length = 0;
  }
  if (Z == null || Z.derived_cache.clear(), le && this.started && qr !== this.id && P(W, this, zl).call(this, this.current.keys()), this.started = !0, qr = this.id, f(Dt, this).size > 0) {
    for (const [u, m] of f(Dt, this)) P(W, this, Vl).call(this, u, m);
    f(Dt, this).clear();
  }
  this.activate();
  for (var r = cr = [], i = [], s = Rr = []; f(Lt, this).length > 0; ) {
    Wl++ > 1e3 && (P(W, this, Dr).call(this), Lo());
    for (const u of P(W, this, Co).call(this)) try {
      P(W, this, Io).call(this, u, r, i);
    } catch (m) {
      throw Gi(u, !0), P(W, this, Ks).call(this) || this.discard(), m;
    }
    if (f(Lt, this).length > 0) {
      for (const u of i) f(Lt, this).push(u);
      for (const u of r) f(Lt, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (O = null, s.length > 0) {
    var l = Kl.ensure();
    for (const u of s) (u.f & 1024) === 0 && l.schedule(u, Je);
  }
  if (cr = null, Rr = null, this.merge_requests.size > 0) {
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
  if (P(W, this, Ks).call(this)) {
    P(W, this, In).call(this, i), P(W, this, In).call(this, r);
    for (const u of f(qn, this)) Gi(u);
    return s.length > 0 ? O : null;
  }
  const v = P(W, this, No).call(this);
  if (v)
    return P(W, this, In).call(this, i), P(W, this, In).call(this, r), P(W, v, Ws).call(v, this), v;
  if (le && pn.size > 0)
    for (const u of pn) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  P(W, this, Ul).call(this, !0), P(W, this, Fl).call(this, f(Ki, this));
  var p = Pr, h = Rt;
  try {
    Pr = !0;
    var g = zs(i);
    ke && Js !== null && Js(), zs(r, g);
  } finally {
    Pr = p, Rt = h;
  }
  (e = f(rr, this)) === null || e === void 0 || e.resolve();
  var _ = O;
  if (f(Xe, this).size === 0 && (f(Lt, this).length === 0 || _ !== null) && P(W, this, Dr).call(this), le && this.commit_writes(), _ !== null && Z !== null)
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
            (i & 1024) !== 0 && We(a, Je), t.add(a);
            continue;
          }
          var s = a;
          n.has(s) || (n.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, Je));
        }
    }
  }
}
function Io(e, t, n) {
  e.f ^= Et;
  for (var r = e.first; r !== null; ) {
    var i = r.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || P(W, this, ir).call(this, r)) && r.fn !== null) {
      s ? r.f ^= Et : (i & 4) !== 0 ? t.push(r) : le && (i & 16777224) !== 0 ? n.push(r) : ai(r) && Wn(r);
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
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, c), (i = e.records) === null || i === void 0 || i.delete(o), Hr(o, s);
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
    for (const [o, c] of f(Dt, e)) P(W, this, jr).call(this, o, c);
    f(Dt, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, P(W, e, Dr).call(e);
}
function jr(e, t) {
  (t === 2048 || f(Dt, this).get(e) !== 2048) && f(Dt, this).set(e, t);
}
function In(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (Mt | Je);
    r !== 0 && (P(W, this, jr).call(this, n, n.dv === null ? Je : r), We(n, Et));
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
          r && e ? i.discard() : t.length > 0 && (P(W, i, zl).call(i, t), Cr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Fl(e) {
  oi(() => {
    for (const [n, r] of e) {
      if (r === null) {
        n(this);
        continue;
      }
      var t = ni();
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
  (e.f & 2048) === 0 && We(e, t), f(Lt, this).push(e);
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
              (i = a.async_deriveds.get(s)) === null || i === void 0 || i.reject(bt);
            }
          }
        Tu(s);
      }
      Hr(s, l);
    }
  }
}
function Oo() {
  if (le) {
    var e = this.prev, t = Re;
    e.next = this.next, this.next === null ? ln = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Re = this, this.id = t.id - 1;
  }
}
function Dr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Re = t : e.next = t, t === null ? ln = e : t.prev = e, this.linked = !1, P(W, this, Ul).call(this);
  }
}
var Js = null;
function fs(e) {
  var t = ar, n = oe !== O ? oe : null;
  ar = !0;
  try {
    var r;
    for (e && (fs(), r = e()); ; ) {
      if (wo(), O === null) return r;
      O.flush();
    }
  } finally {
    ar = t, oe = n;
  }
}
function Lo() {
  if (0) {
    var e;
    for (const r of O.current.keys()) {
      var t;
      for (const [i, s] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    co();
  } catch (r) {
    $t(r, Di);
  }
}
var Pr = !1, Rt = null, Ze = null, st = null;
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
    if ((i.f & 24576) === 0 && !(O != null && O.is_skipped(i)) && !Ro(i) && ai(i)) {
      Ze = /* @__PURE__ */ new Set();
      var s = dr;
      if (Wn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && sa(i), (Ze == null ? void 0 : Ze.size) > 0) {
        var l = Z;
        t !== null && ni(t);
        var a = st;
        st = new Map(t);
        try {
          for (const v of Ze) {
            if ((v.f & 24576) !== 0 || O != null && O.is_skipped(v)) continue;
            const p = [v];
            let h = v.parent;
            for (; h !== null; )
              Ze.has(h) && (Ze.delete(h), p.push(h)), h = h.parent;
            for (let g = p.length - 1; g >= 0; g--) {
              const _ = p[g];
              (_.f & 24576) !== 0 || O != null && O.is_skipped(_) || Wn(_);
            }
          }
        } finally {
          st = a, Ze == null || Ze.clear(), Z = l;
        }
      }
      if (dr !== s && O !== null && Rt !== null) for (const v of Rt) {
        var o = O.current.get(v);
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
function qo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function jo(e, t) {
  li(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | hn : e.f & ~hn, (e.f & 2) !== 0 && (e.f |= mn, _r(e));
}
function Do(e) {
  var t = q, n = Se, r = oe;
  q = Se = oe = null;
  try {
    e();
  } finally {
    q = t, Se = n, oe = r;
  }
}
function Gi(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    We(e, Et);
    for (var n = e.first; n !== null; )
      Gi(n, t), n = n.next;
  }
}
function Hs(e, t) {
  return e.label = t, Ko(e.v, t), e;
}
function Ko(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Za];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var vr = /* @__PURE__ */ new Set();
var Go = 0;
function fr(e, t) {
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
function ae(e, t) {
  const n = fr(e, t);
  return ca(n), n;
}
// @__NO_SIDE_EFFECTS__
function ds(e, t = !1, n = !0) {
  const r = fr(e);
  if (t || (r.equals = Il), os && n && Me !== null && Me.l !== null) {
    var i, s;
    ((s = (i = Me.l).s) !== null && s !== void 0 ? s : i.s = []).push(r);
  }
  return r;
}
function Ir(e) {
  Q !== null && (!vt || (Q.f & 131072) !== 0) && gr() && (Q.f & 4325394) !== 0 && (ht === null || !ht.has(e)) && po();
}
function L(e, t, n = !1) {
  return Ir(e), Ut(e, t, n);
}
function Ut(e, t, n = !1) {
  let r = n ? kt(t) : t;
  return Kr(e, r, Rr);
}
function Kr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = q == null ? void 0 : q.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = zt.ensure();
    if ((e.f & 67110914) === 2050 && ti(e), s.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || ee !== null))
      var l, a, o;
    gr() && ee !== null && (ee.f & 1024) !== 0 && (ee.f & 96) === 0 && (it === null ? gu([e]) : it.push(e));
  } else Nt && Gl(e);
  return t;
}
function Wo() {
  Do(Jo);
}
function Jo() {
  for (const e of vr) {
    (e.f & 1024) !== 0 && We(e, Je);
    let t;
    try {
      t = ai(e);
    } catch (n) {
      t = !0;
    }
    t && Wn(e);
  }
  vr.clear();
}
function Fs(e) {
  Ut(e, e.v + 1);
}
var zo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function gi(e) {
  var t;
  return ((t = q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Vs(e) {
  var t, n = Nt && e.wv <= si ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).v;
}
function kt(e) {
  if (typeof e != "object" || e === null || $r in e || Al in e) return e;
  const t = rs(e);
  if (t !== Tl && t !== Ha) return e;
  var n = /* @__PURE__ */ new Map(), r = ns(e), i = /* @__PURE__ */ ae(0), s = null, l = fn, a = (h) => {
    if (fn === l) return h();
    var g = Q, _ = fn;
    ot(null), el(l);
    var w = h();
    return ot(g), el(_), w;
  };
  r && n.set("length", /* @__PURE__ */ ae(e.length, s));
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
    var _ = g != null && g.writable ? g.value : Ce, w = /* @__PURE__ */ ae(_, s);
    try {
      w.v = kt(_);
    } catch (u) {
    }
    return w;
  });
  return new Proxy(e, {
    defineProperty(h, g, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && fo(), Ir(i);
      var w = n.get(g);
      return w === void 0 ? a(() => {
        var u = /* @__PURE__ */ ae(_.value, s);
        return n.set(g, u), u;
      }) : Ut(w, _.value, !0), !0;
    },
    deleteProperty(h, g) {
      Ir(i);
      var _ = n.get(g);
      return _ === void 0 && g in h && (_ = p(g, sn(h, g)), n.set(g, _)), _ !== void 0 && (Ut(_, Ce), Fs(i)), !0;
    },
    get(h, g, _) {
      var w;
      if (g === $r) return e;
      var u = n.get(g), m = g in h;
      if (u === void 0 && (!m || !((w = sn(h, g)) === null || w === void 0) && w.writable) && (u = a(() => {
        var T = kt(m ? h[g] : Ce), $ = /* @__PURE__ */ ae(T, s);
        return $;
      }), n.set(g, u)), u !== void 0) {
        var b = d(u);
        return b === Ce ? void 0 : b;
      }
      return Reflect.get(h, g, _);
    },
    getOwnPropertyDescriptor(h, g) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, h, g);
      var w = Reflect.getOwnPropertyDescriptor(h, g), u = n.get(g);
      if (u !== void 0) {
        var m = d(u);
        if (m === Ce) return;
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
      if (g === $r) return !0;
      var w = n.get(g), u = w === void 0 && Reflect.has(h, g);
      return w !== void 0 || (ee !== null || Q !== null) && (!u || !((_ = sn(h, g)) === null || _ === void 0) && _.writable) ? (w === void 0 && (w = a(() => {
        var m = u ? kt(h[g]) : Ce, b = /* @__PURE__ */ ae(m, s);
        return b;
      }), n.set(g, w)), d(w) !== Ce) : u;
    },
    set(h, g, _, w) {
      Ir(i);
      var u = n.get(g), m = g in h;
      if (r && g === "length") for (var b = _; b < gi(u); b += 1) {
        var T = n.get(b + "");
        T === void 0 && b in h && (T = p(b + "", sn(h, b)), n.set(b + "", T)), T !== void 0 && Ut(T, Ce);
      }
      var $ = sn(h, g);
      if (u === void 0)
        (!m || $ != null && $.writable) && (u = p(g, $), Ut(u, kt(_)), n.set(g, u));
      else {
        m = gi(u) !== Ce;
        var j = a(() => kt(_));
        Ut(u, j);
      }
      if ($ != null && $.set && $.set.call(w, _), !m) {
        if (r && typeof g == "string") {
          var H = n.get("length"), F = Number(g);
          Number.isInteger(F) && F >= gi(H) && Ut(H, F + 1);
        }
        Fs(i);
      }
      return !0;
    },
    ownKeys(h) {
      d(i);
      var g = Reflect.ownKeys(h).filter((u) => {
        var m = n.get(u);
        return m === void 0 || Vs(m) !== Ce;
      });
      for (var [_, w] of n) Vs(w) !== Ce && !(_ in h) && g.push(_);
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
    Xl = sn(t, "firstChild").get, Yl = sn(t, "nextSibling").get, js(e) && (e[Li] = void 0, e[Oi] = null, e[eo] = void 0, e.__e = void 0), js(n) && (n[Tr] = void 0);
  }
}
function Gr() {
  return S ? S.createText("") : document.createTextNode("");
}
function _n() {
  return S ? S.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
  return S ? S.getFirstChild(e) : Xl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ct(e) {
  return S ? S.getNextSibling(e) : Yl.call(e);
}
function C(e, t) {
  if (!U) return /* @__PURE__ */ Gt(e);
  var n = /* @__PURE__ */ Gt(se);
  if (n === null) n = pt(se, Gr());
  else if (t && Pt(n) !== 3) {
    var r = Gr();
    return yn(n, r), Ye(r), r;
  }
  return t && _s(n), Ye(n), n;
}
function Qt(e, t = !1) {
  if (!U) {
    var n = /* @__PURE__ */ Gt(e);
    return Xo(n) && kn(n) === "" ? /* @__PURE__ */ Ct(n) : n;
  }
  if (t) {
    if (Pt(se) !== 3) {
      var r = Gr();
      return se && yn(se, r), Ye(r), r;
    }
    _s(se);
  }
  return se;
}
function ye(e, t = !1) {
  if (!U) return /* @__PURE__ */ Gt(e);
  var n = C(e, t);
  return A(e), n;
}
function y(e, t = 1, n = !1) {
  let r = U ? se : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ Ct(r);
  if (!U) return r;
  if (n) {
    if (Pt(r) !== 3) {
      var s = Gr();
      return r === null ? i && Yo(i, s) : yn(r, s), Ye(s), s;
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
function gn() {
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
  for (; t !== null && Pt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Xo(e) {
  return S ? !!e && Pt(e) === 8 : e instanceof Comment;
}
function Pt(e) {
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
function pt(e, t) {
  return S ? (S.insert(e, t, null), t) : e.appendChild(t);
}
function yn(e, t) {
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
function kn(e) {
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
function ri(e, t) {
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
function au(e) {
  ee === null && (Q === null && uo(e), oo()), Nt && ao(e);
}
function ou(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function It(e, t) {
  var n = ee;
  n !== null && (n.f & 8192) !== 0 && (e |= is);
  var r = {
    ctx: Me,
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
    r: S
  }, i = r;
  if ((e & 4) !== 0)
    cr !== null ? cr.push(r) : zt.ensure().schedule(r, Mt);
  else if (t !== null) {
    try {
      Wn(r);
    } catch (a) {
      throw ze(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Qr));
  }
  if (i !== null && (i.parent = n, n !== null && ou(i, n), Q !== null && (Q.f & 2) !== 0 && (e & 64) === 0)) {
    var s, l = Q;
    ((s = l.effects) !== null && s !== void 0 ? s : l.effects = []).push(i);
  }
  return r;
}
function uu() {
  return Q !== null && !vt;
}
function ys(e) {
  const t = It(8, null);
  return We(t, Et), t.teardown = e, t;
}
function Ge(e) {
  au("$effect");
  var t = ee.f;
  if (!Q && (t & 32) !== 0 && Me !== null && !Me.i) {
    var n, r = Me;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return ra(e);
}
function ra(e) {
  return It(4 | Xa, e);
}
var Xs = !1;
function cu(e) {
  zt.ensure();
  const t = It(64 | zn, e);
  return () => {
    ze(t);
  };
}
function vu(e) {
  zt.ensure();
  const t = It(64 | zn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Hn(t, () => {
      ze(t), r(void 0);
    }) : (ze(t), r(void 0));
  });
}
function fu(e) {
  return It(4, e);
}
function du(e) {
  return It(ls | zn, e);
}
function ks(e, t = 0) {
  return It(8 | t, e);
}
function be(e, t = [], n = [], r = []) {
  yo(r, t, n, (i) => {
    It(8, () => {
      e(...i.map(d));
    });
  });
}
function ii(e, t = 0) {
  var n = It(16 | t, e);
  return n;
}
function nt(e) {
  return It(32 | zn, e);
}
function ia(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Nt, r = si, i = Z, s = Q;
    Zs(!0), ot(null);
    try {
      t.call(null);
    } catch (l) {
      $t(l, e.parent);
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
    (n.f & 64) !== 0 ? n.parent = null : ze(n, t), n = r;
  }
}
function hu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && ze(t), t = n;
  }
}
function ze(e, t = !0) {
  var n = !1, r = ke ? Wt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (pu(e.nodes.start, e.nodes.end), n = !0), e.f |= Bi, Ss(e, t && !n), As(e);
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
function pu(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Ct(e);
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
    n && ze(e), t && t();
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
function Wr(e) {
  e.f &= -257, aa(e, !0);
}
function aa(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= is;
    var r = le && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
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
function xs(e, t) {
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
var mi = null;
function Ys(e) {
  U && /* @__PURE__ */ Gt(e) !== null && hs(e);
}
var Qs = !1;
function oa() {
  Qs || (Qs = !0, na(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[lr]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Jr(e) {
  var t = Q, n = ee;
  ot(null), At(null);
  try {
    return e();
  } finally {
    ot(t), At(n);
  }
}
function _u(e, t, n, r = n) {
  e.addEventListener(t, () => Jr(n));
  const i = e[lr];
  i ? e[lr] = () => {
    i(), r(!0);
  } : e[lr] = () => r(!0), oa();
}
var Nt = !1, si = 0;
function Zs(e, t = dr) {
  Nt = e, si = t;
}
var ua = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Q = null, vt = !1;
function ot(e) {
  Q = e;
}
var ee = null;
function At(e) {
  ee = e;
}
var ht = null;
function ca(e) {
  if (Q !== null && (!le && (Q.f & 2097152) !== 0 || (Q.f & 2) !== 0)) {
    var t;
    ((t = ht) !== null && t !== void 0 ? t : ht = /* @__PURE__ */ new Set()).add(e);
  }
}
var xe = null, tt = 0, Kt = null, it = null;
function gu(e) {
  it = e;
}
var dr = 1, on = 0, fn = on;
function el(e) {
  fn = e;
}
var Tt = 0, Pe = null, hr = 0;
function li() {
  Tt !== 0 && (Pe == null || Pe.clear(), hr++);
}
function mu() {
  Tt = 0, Pe = null;
}
function wu(e) {
  if (Pe !== null) {
    var t = Pe.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function bu(e, t, n) {
  Pe !== null && n === hr && Pe.set(e, {
    entry: t,
    wv: t.wv
  });
}
function $s(e = !1) {
  return e || li(), ++dr;
}
function va(e) {
  var t;
  return q === null ? (ur(e), e.wv) : (e.f & 2) !== 0 ? Lr(e).wv : ((t = q.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function zr(e, t) {
  if (e !== null) {
    if (Tt !== 0 && q !== null) {
      var n;
      Tt += t.length, Tt > 1e5 && ((n = Pe) !== null && n !== void 0 || (Pe = /* @__PURE__ */ new Map()));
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
    if (q === null ? ur(i) : s = Lr(i), s.wv > t) {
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
  return (e.f & 4194320) !== 0 && (oe == null ? void 0 : oe.get_record(e)) || e;
}
function ai(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ts(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = fa(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (q === null) {
      var s = Tt !== 0, l = hr;
      if (s && (Tt += i.length, Tt > 1e5)) {
        var a;
        if ((a = Pe) !== null && a !== void 0 || (Pe = /* @__PURE__ */ new Map()), (t & 512) === 0 && Pe.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var v = r[o];
        if (ur(v), v.wv !== i[o]) return !0;
      }
      s && (t & 514) === 2 && l === hr && (Pe == null || Pe.set(e, null));
    } else if (!zr(r, i)) return !0;
  }
  return (t & 512) !== 0 && We(e, Et), !1;
}
function da(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!le && ht !== null && ht.has(e)))
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if ((s.f & 2) !== 0) {
        var l, a = s;
        if ((l = n) !== null && l !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), da(a, t, n);
      } else t === s && O.schedule(t, n === void 0 ? Mt : Je);
    }
}
var Ie = null, _t = !1;
function Zt(e) {
  _t && e && Jr(() => e.abort(Ri));
}
function Hr(e, t, n = !1) {
  if (!(!_t || !(t != null && t.ac))) {
    for (var r = Re; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === oe || Es(O, r)))) return;
    }
    Zt(t.ac), t.ac = null;
  }
}
function yu(e, t) {
  var n, r = O, i = (t & 2) !== 0;
  if (!(i && Nt)) {
    var s = r === null || !r.is_fork;
    Hr(e, oe == null || (n = oe.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? q === null || s && Ji(e) : s) && Zt(e.ac);
    for (var l = Re; l !== null; l = l.next) {
      var a;
      Es(r, l) && Hr(e, (a = l.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function ha(e) {
  Zt(e.ac), e.ac = Ie;
}
function Ji({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Es(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (q === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ms(e) {
  if (!_t || (e.f & 134217728) === 0) return !1;
  e.f ^= Ya, Zt(e.ac), e.ac = null;
  for (var t = Re; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (Zt(r.ac), r.ac = null);
  }
  return !0;
}
function ku(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : oe !== null && oe === O;
}
function pa(e) {
  const t = O;
  var n = xe, r = tt, i = Kt, s = it, l = Q, a = ht, o = Me, c = vt, v = fn, p = e.f;
  xe = null, tt = 0, Kt = null, it = null, Q = (p & 96) === 0 ? e : null, ht = null, Gn(e.ctx), vt = !1, fn = ++on;
  var h = Ie;
  Ie = null, _t && (p & 134217728) !== 0 && yu(e, p);
  try {
    e.f |= Ds;
    var g = e.fn, _ = g();
    if (e.f |= ss, tl(e, p, _, !1), gr() && it !== null && !vt && (xe !== null || tt > 0) && (e.f & 6146) === 0) for (var w = 0; w < it.length; w++) da(it[w], e);
    if (l !== null && l !== e) {
      if (on++, l.deps !== null) for (let b = 0; b < r; b += 1) l.deps[b].rv = on;
      if (n !== null) for (const b of n) b.rv = on;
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
    var m = Ie == null ? void 0 : Ie.signal;
    _t && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (O !== null) {
        const b = lt(t);
        b !== O && b.linked && !b.is_fork && O.merge_requests.add(b);
      }
    }), e.f ^= Ds, xe = n, tt = r, Kt = i, it = s, Q = l, ht = a, Gn(o), vt = c, fn = v, Ie = h;
  }
}
function tl(e, t, n, r) {
  var i = e.deps, s = tt + (xe === null ? 0 : xe.length), l = e.dv;
  if ((e.f & 16384) !== 0) {
    Zt(Ie);
    return;
  }
  if (_t && Ie !== null && (e.f & 134217728) === 0 && (Zt(Ie), Ie = null), (t & 2) !== 0 && Nt) {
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
  if ((t & 2) !== 0 && q === null && Re !== null && Re.next !== null && ga(e, t), xe === null && q === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < s; v++) l[v] = i[v].wv;
    l.length !== s && (l.length = s), (t & 2) !== 0 && _a(e, n, r), _t && (e.ac || Ie) && ha(e);
    return;
  }
  Su(e, t, s, n, r);
}
function _a(e, t, n) {
  var r = e.f & ~mn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = $s(!0), r = n ? r | hn : r & ~hn), e.f = r, _r(e);
}
function Su(e, t, n, r, i) {
  var s = ku(t);
  if (q !== null && (t & 2) !== 0) {
    var l = q.get(e);
    l !== void 0 && l.wv !== e.wv && (s = !0);
  }
  var a = e.deps, o = a;
  if (xe !== null || tt !== (a == null ? void 0 : a.length)) {
    var c;
    o = tt === 0 ? xe : a.slice(0, tt).concat((c = xe) !== null && c !== void 0 ? c : []);
  }
  for (var v = !s && q === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    v[p] = xu(h), q !== null && (t & 2) !== 0 && (v[p] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  v.length !== n && (v.length = n), !s && q !== null && (t & 2) !== 0 && ga(e, t);
  var g = s || wa(e), _ = uu() && (e.f & 512) !== 0, w = e.edges;
  if (s && w !== null) {
    if (xe !== null) {
      e.edges = w = w.slice();
      for (h of xe) if (!Jn.call(w, h)) {
        var u, m;
        w.push(h), _ && ((m = (u = h).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!g && w === a) {
    if (w !== null) for (p = tt; p < w.length; p++) Fr(e, w[p]);
    if (_ && xe !== null) {
      var b, T;
      for (h of xe) ((T = (b = h).reactions) !== null && T !== void 0 ? T : b.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var $, j = new Set(o);
    if (g) for (var H = Re; H !== null; H = H.next) {
      var F, V;
      for (h of (F = (V = H.records) === null || V === void 0 || (V = V.get(e)) === null || V === void 0 ? void 0 : V.deps) !== null && F !== void 0 ? F : []) j.add(h);
    }
    var fe = g ? Array.from(j) : o;
    for (h of ($ = w) !== null && $ !== void 0 ? $ : []) j.delete(h) || Fr(e, h);
    if (_) {
      var _e, ce;
      for (h of j) ((ce = (_e = h).reactions) !== null && ce !== void 0 ? ce : _e.reactions = []).push(e);
    }
    e.edges = fe;
  }
  if (s) {
    var he, X = oe;
    ((he = X.records) !== null && he !== void 0 ? he : X.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: $u(e, X, r, i),
      ac: Ie
    } : {
      deps: o,
      dv: v,
      ac: Ie
    });
  } else if (e.deps = o, e.dv = v, _t && (e.ac || Ie) && ha(e), (t & 2) !== 0) {
    var k;
    _a(e, r, i), oe == null || (k = oe.records) === null || k === void 0 || k.delete(e);
  }
}
function ga(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = _t ? e.ac : null, s = i !== null && O !== null && O.is_fork && !i.signal.aborted, l = Re; l !== null; l = l.next) {
      var a;
      if (l !== oe && !(!((a = l.records) === null || a === void 0) && a.has(e)) && (i === null || s || Es(O, l))) {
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
    var n, r = Se.get(e);
    return r !== void 0 ? r.wv : (n = Kt == null ? void 0 : Kt.get(e)) !== null && n !== void 0 ? n : -1;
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
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | hn : r.f & ~hn) & ~mn, _r(r);
  }
  _t && Zt(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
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
    for (var r of t) (n === null || !Jn.call(n, r)) && Fr(e, r);
    e.edges = n;
  }
}
function ba(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  Jn.call(r, t) || r.push(t);
}
function Fr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Ja.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (xe === null || !Jn.call(xe, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Se == null || Se.delete(s)), s.v !== Ce && _r(s), _t && Ms(s)) {
      var l;
      li(), We(s, Mt), s.dv = null;
      for (var a = Re; a !== null; a = a.next) (l = a.records) === null || l === void 0 || l.delete(s);
      Se == null || Se.delete(s);
    }
    Mo(s), As(s);
  }
}
function As(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Fr(e, t[n]);
}
function Wn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    We(e, Et);
    var n = ee;
    ee = e;
    var r = ke ? Wt(e.r) : null;
    if (0)
      var i, s, l;
    try {
      (t & 16777232) !== 0 ? hu(e) : Ss(e), ia(e);
      var a = pa(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = dr, 0)
        for (var o of e.edges) ;
    } finally {
      ee = n, ke && Jt(r);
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
  if (Q !== null && !vt && !(ee !== null && (ee.f & 16384) !== 0) && (ht === null || !ht.has(e))) {
    r = n && (e.f & 512) === 0 && (Q.f & 512) !== 0;
    var s = Q.deps;
    if ((Q.f & 2097152) !== 0)
      e.rv < on && (e.rv = on, xe === null && s !== null && s[tt] === e ? tt++ : xe === null ? xe = [e] : xe.push(e));
    else {
      i = Q;
      var l = Q.edges;
      (l === null || !Jn.call(l, e)) && (Q.edges = l === null ? [e] : [...l, e]), ba(e, Q);
    }
  }
  if (0) {
    if (!vt && oe === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !vt && tracing_expressions !== null && Q !== null && tracing_expressions.reaction === Q && !e.trace) {
      if (a)
        var o, c;
    }
  }
  if (Nt) {
    var v = ka(e);
    if (v !== void 0) {
      if (v.e) throw v.v;
      return v.v;
    }
  }
  var p;
  if (n) {
    var h = e, g = (h.f & ss) === 0;
    if (r && (h.f |= 512), (t & 512) === 0 && !g && Tt === 0) {
      Tt = 1;
      try {
        q === null ? ur(h) : p = Lr(h);
      } finally {
        mu();
      }
    } else q === null ? ur(h) : p = Lr(h);
    if (p !== void 0 && (h.f & 512) === 0 && Q !== null && !vt && (Q.f & 2097152) !== 0) {
      var _, w = ((_ = Kt) !== null && _ !== void 0 ? _ : Kt = /* @__PURE__ */ new Map()).get(h);
      Kt.set(h, w === void 0 || w === p.wv ? p.wv : -1);
    }
    r && !g && (Dl(h), ya(h));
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
      ba(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Dl(t), ya(t));
}
function ka(e) {
  var t, n, r, i = e.wv > si || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var s = e, l = (Z != null ? Z : ni()).derived_cache, a = l.get(s);
  if (a !== void 0) return a;
  var o = i != null ? i : q == null ? void 0 : q.get(s), c = o === void 0 ? (s.f & mn) !== 0 : o.assigned, v = o === void 0 && !c ? s.dv : null, p = (t = s.deps) !== null && t !== void 0 ? t : [], h = c || v !== null, g = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : p.length;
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
  return h ? a = o : (ti(s), a = ua, o.wv < a.wv && !o.e && !a.e && s.equals.call(o, a.v) && (a.wv = o.wv)), l.set(s, a), a;
}
function Sa(e) {
  var t, n;
  return ((t = (n = ka(e)) !== null && n !== void 0 ? n : q == null ? void 0 : q.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function oi(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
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
], Cv = [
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
], Pv = [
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
], jn = /* @__PURE__ */ Symbol("events"), Nr = /* @__PURE__ */ Symbol("propagation stopped at"), xa = /* @__PURE__ */ new Set(), zi = /* @__PURE__ */ new Set();
function Nu(e, t, n, r = {}) {
  var i = S != null;
  function s(...l) {
    if (i) return Jr(() => n == null ? void 0 : n.apply(this, l));
    var a = l[0];
    if (r.capture || Hi.call(t, a), r.capture || a[Nr] !== t) return Jr(() => n == null ? void 0 : n.call(this, a));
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
var kr = /* @__PURE__ */ new Map();
function Ou(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if (!t.has(s)) {
        t.add(s);
        var l = Pu(s);
        for (const c of [e, document]) {
          var a = kr.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), kr.set(c, a));
          var o = a.get(s);
          o === void 0 ? (c.addEventListener(s, Hi, { passive: l }), a.set(s, 1)) : a.set(s, o + 1);
        }
      }
    }
  };
  return n(Xr(xa)), zi.add(n), () => {
    for (var r of t) for (const l of [e, document]) {
      var i = kr.get(l), s = i.get(r);
      --s == 0 ? (l.removeEventListener(r, Hi), i.delete(r), i.size === 0 && kr.delete(l)) : i.set(r, s);
    }
    zi.delete(n);
  };
}
var wi = null, bi = !1;
function Hi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Nr] === n)) {
    r || delete e[Nr];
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
      Yr(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || i;
        }
      });
      var h = Q, g = ee;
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
var Nn, yi = ((Nn = globalThis) === null || Nn === void 0 || (Nn = Nn.window) === null || Nn === void 0 ? void 0 : Nn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Lu(e) {
  var t;
  return (t = yi == null ? void 0 : yi.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Ru(e) {
  var t = Zl("template");
  return nu(t, Lu(e.replaceAll("<!>", "<!---->"))), t.content;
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
function ne(e, t) {
  var n = (t & 1) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (U)
      return Kn(se, null), se;
    r === void 0 && (r = Ru(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Gt(r)));
    var s = ru(r, !0);
    return n ? Kn(/* @__PURE__ */ Gt(s), ea(s)) : Kn(s, s), s;
  };
}
function ui() {
  if (U)
    return Kn(se, null), se;
  var e = gn(), t = Uo(""), n = _n();
  return pt(e, t), pt(e, n), Kn(t, n), e;
}
function z(e, t) {
  if (U) {
    var n = ee;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = se), ei();
    return;
  }
  e !== null && yn(e, t);
}
var qu = Qr | zn, $a = !1, xt = /* @__PURE__ */ new WeakMap(), Fi = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), Le = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), Dn = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Ee = /* @__PURE__ */ new WeakSet(), ju = class {
  constructor(e, t, n, r) {
    var i, s;
    cs(this, Ee), te(this, "parent", void 0), te(this, "is_pending", !1), te(this, "transform_error", void 0), Y(this, xt, void 0), Y(this, Fi, U ? se : null), Y(this, jt, void 0), Y(this, pr, void 0), Y(this, Le, void 0), Y(this, ft, null), Y(this, ct, null), Y(this, dt, null), Y(this, Dn, null), te(this, "local_pending_count", 0), Y(this, Sr, !1), Y(this, xr, []), te(this, "effect_pending", null), te(this, "effect_pending_subscriber", null), ie(xt, this, e), ie(jt, this, t), ie(pr, this, (l) => {
      var a = ee;
      a.b = this, a.f |= 128, n(l);
    }), this.parent = ee.b, this.transform_error = (i = r != null ? r : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && i !== void 0 ? i : ((l) => l), ie(Le, this, ii(() => {
      if (U) {
        const l = as(f(Fi, this));
        ei();
        const a = le && l === "[!";
        if (l.startsWith("[?")) {
          const o = JSON.parse(l.slice(2));
          P(Ee, this, Ku).call(this, o);
        } else a ? P(Ee, this, Gu).call(this) : P(Ee, this, Du).call(this);
      } else P(Ee, this, Ea).call(this);
      if (le && t.pending) return () => {
        pn.delete(this);
      };
    }, qu)), U && ie(xt, this, se);
  }
  defer_effect(e) {
    f(xr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(ft, this));
  }
  reveal() {
    if (this.is_pending = !1, le && pn.delete(this), f(ct, this) && Hn(f(ct, this), () => {
      ie(ct, this, null);
    }), f(Dn, this)) {
      var e = ke ? Wt(f(Le, this).r) : null;
      try {
        yn(f(xt, this), f(Dn, this)), ie(Dn, this, null);
      } finally {
        ke && Jt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f(xr, this))
      We(t, Mt), e.push(t);
    f(xr, this).length = 0;
  }
  update_effect_pending(e) {
    le && (this.local_pending_count += e, !(!this.effect_pending || f(Sr, this)) && (ie(Sr, this, !0), Yt(() => {
      ie(Sr, this, !1), this.effect_pending && Kr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Xt || !$a || !f(jt, this).onerror && !f(jt, this).failed) throw e;
    le && (O != null && O.is_fork) ? (f(ft, this) && O.skip_effect(f(ft, this)), f(ct, this) && O.skip_effect(f(ct, this)), f(dt, this) && O.skip_effect(f(dt, this)), O.oncommit(() => {
      P(Ee, this, dn).call(this) || P(Ee, this, nl).call(this, e);
    })) : P(Ee, this, nl).call(this, e);
  }
};
function Du() {
  var e = U;
  try {
    ie(ft, this, nt(() => f(pr, this).call(this, f(xt, this))));
  } catch (t) {
    e && at(!0), this.error(t);
  }
}
function Ku(e) {
  const t = f(jt, this).failed, { reset: n, invoke_onerror: r } = P(Ee, this, Ta).call(this, e);
  Yt(r), t && ie(dt, this, nt(() => {
    t(f(xt, this), () => e, () => n);
  }));
}
function Ta(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!P(Ee, this, dn).call(this)) {
      if (t) {
        so();
        return;
      }
      t = !0, n && _o(), f(dt, this) !== null && Hn(f(dt, this), () => {
        ie(dt, this, null);
      }), P(Ee, this, Cs).call(this, () => {
        P(Ee, this, Ea).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!P(Ee, this, dn).call(this))
        try {
          var s, l;
          n = !0, (s = (l = f(jt, this)).onerror) === null || s === void 0 || s.call(l, e, r), n = !1;
        } catch (a) {
          $t(a, f(Le, this) && f(Le, this).parent);
        }
    }
  };
}
function dn() {
  return (f(Le, this).f & (Ml | Bi)) !== 0;
}
function Gu() {
  const e = f(jt, this).pending;
  !le || !e || (this.is_pending = !0, ie(ct, this, nt(() => e(f(xt, this)))), Yt(() => {
    if (!P(Ee, this, dn).call(this)) {
      var t = ke ? Wt(f(Le, this).r) : null, n = ie(Dn, this, gn()), r = _n();
      pt(n, r);
      try {
        ie(ft, this, P(Ee, this, Cs).call(this, () => nt(() => f(pr, this).call(this, r))));
        var i = zt.ensure();
        !le || this.is_ready(i) ? this.reveal() : pn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (l) {
          $t(l, f(Le, this).parent);
        }
      } finally {
        ke && Jt(t);
      }
    }
  }));
}
function Ea() {
  try {
    this.local_pending_count = 0, ie(ft, this, nt(() => {
      f(pr, this).call(this, f(xt, this));
    }));
    const n = le ? f(jt, this).pending : void 0;
    var e = zt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ie(Dn, this, gn());
      xs(f(ft, this), t), ie(ct, this, nt(() => n(f(xt, this)))), pn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Cs(e) {
  var t = ee, n = Q, r = Me;
  At(f(Le, this)), ot(f(Le, this)), Gn(f(Le, this).ctx);
  var i = ke ? Wt(f(Le, this).r) : null;
  try {
    return zt.ensure(), e();
  } finally {
    At(t), ot(n), Gn(r), ke && Jt(i);
  }
}
function nl(e) {
  if (!$a) return;
  le && this.is_pending && (this.is_pending = !1, pn.delete(this)), f(ft, this) && (ze(f(ft, this)), ie(ft, this, null)), f(ct, this) && (ze(f(ct, this)), ie(ct, this, null)), f(dt, this) && (ze(f(dt, this)), ie(dt, this, null)), U && (Ye(f(Fi, this)), et(), Ye(Br()));
  let t = f(jt, this).failed;
  const n = (r) => {
    if (P(Ee, this, dn).call(this)) return;
    const { reset: i, invoke_onerror: s } = P(Ee, this, Ta).call(this, r);
    s(), t && !P(Ee, this, dn).call(this) && ie(dt, this, P(Ee, this, Cs).call(this, () => {
      try {
        return nt(() => {
          var l = ee;
          l.b = this, l.f |= 128, t(f(xt, this), () => r, () => i);
        });
      } catch (l) {
        return $t(l, f(Le, this).parent), null;
      }
    }));
  };
  Yt(() => {
    if (!P(Ee, this, dn).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        $t(i, f(Le, this) && f(Le, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => $t(i, f(Le, this) && f(Le, this).parent)) : n(r);
    }
  });
}
var rl = !0;
function de(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Tr]) !== null && n !== void 0 ? n : e[Tr] = kn(e)) && (e[Tr] = r, Zo(e, `${r}`));
}
function Sn(e, t) {
  return Ma(e, t);
}
function Wu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = U, s = se;
  try {
    for (var l = /* @__PURE__ */ Gt(r); l && (Pt(l) !== 8 || kn(l) !== "["); ) l = /* @__PURE__ */ Ct(l);
    if (!l) throw Xt;
    at(!0), Ye(l);
    const a = Ma(e, {
      ...t,
      anchor: l
    });
    return le && O !== null && O.commit_writes(), at(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Xt && console.warn("Failed to hydrate: ", a), t.recover === !1 && vo(), hs(r), at(!1), Sn(e, t);
  } finally {
    at(i), Ye(s);
  }
}
function Ma(e, t) {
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
  var c = void 0, v = vu(() => {
    var p = n != null ? n : pt(t, _n());
    new ju(p, { pending: () => {
    } }, (g) => {
      wn({});
      var _ = Me;
      if (s && (_.c = s), i && (r.$$events = i), U && Kn(g, null), rl = l, c = e(g, r) || us(), rl = !0, U && (ee.nodes.end = se, se === null || Pt(se) !== 8 || kn(se) !== "]"))
        throw Zr(), Xt;
      bn();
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
var Ft = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), $i = /* @__PURE__ */ new WeakMap(), zu = class {
  constructor(e, t = !0) {
    te(this, "anchor", void 0), Y(this, Ft, /* @__PURE__ */ new Map()), Y(this, Vt, /* @__PURE__ */ new Map()), Y(this, Ot, /* @__PURE__ */ new Map()), Y(this, tr, /* @__PURE__ */ new Set()), Y(this, ki, !0), Y(this, Si, null), Y(this, xi, (n) => {
      if (f(Ft, this).has(n)) {
        var r = ke ? Wt(f(Si, this)) : null;
        try {
          var i = f(Ft, this).get(n), s = f(Vt, this).get(i);
          if (s)
            Wr(s), f(tr, this).delete(i);
          else {
            var l = f(Ot, this).get(i);
            l && (Wr(l.effect), f(Vt, this).set(i, l.effect), f(Ot, this).delete(i), ms(ea(l.fragment)), yn(this.anchor, l.fragment), s = l.effect, s.f &= ~vn);
          }
          f($i, this).call(this, n);
          for (const [a, o] of f(Vt, this)) {
            if (a === i || f(tr, this).has(a)) continue;
            const c = () => {
              if (Array.from(f(Ft, this).values()).includes(a)) {
                var v = gn();
                xs(o, v), pt(v, _n()), f(Ot, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else ze(o);
              f(tr, this).delete(a), f(Vt, this).delete(a);
            };
            f(ki, this) || !s ? (f(tr, this).add(a), Hn(o, c, !1)) : c();
          }
        } finally {
          ke && Jt(r);
        }
      }
    }), Y(this, $i, (n) => {
      for (const i of f(Ft, this).keys()) (i === n || !i.linked) && f(Ft, this).delete(i);
      const r = Array.from(f(Ft, this).values());
      for (const [i, s] of f(Ot, this)) r.includes(i) || (ze(s.effect), f(Ot, this).delete(i));
    }), this.anchor = e, ie(ki, this, t), ie(Si, this, S);
  }
  ensure(e, t) {
    var n = O, r = Ql();
    if (t && !f(Vt, this).has(e) && !f(Ot, this).has(e))
      if (r) {
        var i = gn(), s = _n();
        pt(i, s);
        var l = nt(() => t(s));
        l.f |= vn, n.unskip_new_effect(l), f(Ot, this).set(e, {
          effect: l,
          fragment: i
        });
      } else f(Vt, this).set(e, nt(() => t(this.anchor)));
    if (f(Ft, this).set(n, e), r) {
      for (const [a, o] of f(Vt, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of f(Ot, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(xi, this)), n.ondiscard(f($i, this));
    } else
      U && (this.anchor = se), f(xi, this).call(this, n);
  }
};
function Oe(e, t, n = !1) {
  var r;
  U && (r = se, ei());
  var i = new zu(e), s = n ? Qr : 0;
  function l(a, o) {
    if (U) {
      var c = as(r);
      if (a !== parseInt(c.substring(1))) {
        var v = Br();
        Ye(v), i.anchor = v, at(!1), i.ensure(a, o), at(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  ii(() => {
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
          Ui(e, Xr(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, c = ta(o);
      hs(c), pt(c, o), e.items.clear();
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
      s.f |= vn;
      const l = gn();
      xs(s, l), s !== e.effect.last && (ut(e, s.prev, s.next), ut(e, e.effect.last, s), ut(e, s, null));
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
  var e = ll.get(S != null ? S : al);
  if (e) return e;
  var t = _n();
  if (S) {
    var n = gn();
    pt(n, t);
  }
  return ll.set(S != null ? S : al, t), t;
}
function un(e, t, n, r, i, s = null) {
  var l = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = S;
  if (o) {
    var v = e;
    l = U ? Ye(/* @__PURE__ */ Gt(v)) : pt(v, _n());
  }
  U && ei();
  var p = null, h = /* @__PURE__ */ jl(() => {
    var T = n();
    return ns(T) ? T : T == null ? [] : Xr(T);
  }), g = /* @__PURE__ */ new Map(), _ = !0;
  function w(T) {
    if ((b.effect.f & 16384) === 0) {
      var $ = ke ? Wt(c) : null;
      try {
        b.pending.delete(T);
        var j = d(h);
        b.fallback = p, Xu(b, j, l, t, r), p !== null && (j.length === 0 ? (p.f & 33554432) === 0 ? Wr(p) : (p.f ^= vn, sr(p, null, l)) : Hn(p, () => {
          p = null;
        }));
      } finally {
        ke && Jt($);
      }
      m();
    }
  }
  function u(T) {
    b.pending.delete(T), (b.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var T, $ = b.effect.last; $ !== null; ) {
      var j = $.prev;
      if (($.f & 32) !== 0 && $ !== p) {
        var H;
        if (($.f & 33554432) === 0) break;
        (H = T) !== null && H !== void 0 || (T = Aa(b)), !T.has($) && !Uu(b, $) && ze($);
      }
      $ = j;
    }
  }
  var b = {
    effect: ii(() => {
      var T = d(h), $ = T.length;
      let j = !1;
      U && as(l) === "[!" != ($ === 0) && (l = Br(), Ye(l), at(!1), j = !0);
      for (var H = /* @__PURE__ */ new Set(), F = O, V = Ql(), fe = 0; fe < $; fe += 1) {
        U && Pt(se) === 8 && kn(se) === "]" && (l = se, j = !0, at(!1));
        var _e = T[fe], ce = r(_e, fe);
        if (0)
          var he;
        var X = _ ? null : a.get(ce);
        X ? (X.v && Kr(X.v, _e), X.i && Kr(X.i, fe), V && F.unskip_effect(X.e)) : (X = Yu(a, _ ? l : ol(), _e, ce, fe, i, t, n), _ || (X.e.f |= vn, V && F.unskip_new_effect(X.e)), a.set(ce, X)), H.add(ce);
      }
      if ($ === 0 && s && !p && (_ ? p = nt(() => s(l)) : (p = nt(() => s(ol())), p.f |= vn, V && F.unskip_new_effect(p))), V && p !== null && ($ === 0 ? F.unskip_effect(p) : F.skip_effect(p)), $ > H.size && lo("", "", ""), U && $ > 0 && Ye(Br()), !_)
        if (g.set(F, H), V) {
          for (const [k, B] of a) H.has(k) || F.skip_effect(B.e);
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
  _ = !1, U && (l = se);
}
function nr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Xu(e, t, n, r, i) {
  var s = (r & 8) !== 0, l = t.length, a = e.items, o = nr(e.effect.first), c, v = null, p, h = [], g = [], _, w, u, m;
  if (s) {
    for (m = 0; m < l; m += 1)
      if (_ = t[m], w = i(_, m), u = a.get(w).e, (u.f & 33554432) === 0) {
        var b, T;
        (b = u.nodes) === null || b === void 0 || (b = b.a) === null || b === void 0 || b.measure(), ((T = p) !== null && T !== void 0 ? T : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (m = 0; m < l; m += 1) {
    if (_ = t[m], w = i(_, m), u = a.get(w).e, e.outrogroups !== null) for (const ge of e.outrogroups)
      ge.pending.delete(u), ge.done.delete(u);
    if ((u.f & 8192) !== 0 && (Wr(u), s)) {
      var $, j;
      ($ = u.nodes) === null || $ === void 0 || ($ = $.a) === null || $ === void 0 || $.unfix(), ((j = p) !== null && j !== void 0 ? j : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= vn, u === o) sr(u, null, n);
      else {
        var H = v ? v.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ut(e, v, u), ut(e, u, H), sr(u, H, n), v = u, h = [], g = [], o = nr(v.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (h.length < g.length) {
          var F = g[0], V;
          v = F.prev;
          var fe = h[0], _e = h[h.length - 1];
          for (V = 0; V < h.length; V += 1) sr(h[V], F, n);
          for (V = 0; V < g.length; V += 1) c.delete(g[V]);
          ut(e, fe.prev, _e.next), ut(e, v, fe), ut(e, _e, F), o = F, v = _e, m -= 1, h = [], g = [];
        } else
          c.delete(u), sr(u, o, n), ut(e, u.prev, u.next), ut(e, u, v === null ? e.effect.first : v.next), ut(e, v, u), v = u;
        continue;
      }
      for (h = [], g = []; o !== null && o !== u; ) {
        var ce;
        ((ce = c) !== null && ce !== void 0 ? ce : c = /* @__PURE__ */ new Set()).add(o), g.push(o), o = nr(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && h.push(u), v = u, o = nr(u.next);
  }
  if (e.outrogroups !== null) {
    for (const ge of e.outrogroups) if (ge.pending.size === 0) {
      var he;
      Ui(e, Xr(ge.done)), (he = e.outrogroups) === null || he === void 0 || he.delete(ge);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var X = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && X.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && X.push(o), o = nr(o.next);
    var k = X.length;
    if (k > 0) {
      var B = (r & 4) !== 0 && l === 0 ? n : null;
      if (s) {
        var qe, gt;
        for (m = 0; m < k; m += 1) {
          var en, Ne = (en = X[m].nodes) === null || en === void 0 ? void 0 : en.a;
          Ne == null || Ne.measure(), Ne == null || Ne.capture_size();
        }
        for (m = 0; m < k; m += 1) (qe = X[m].nodes) === null || qe === void 0 || (qe = qe.a) === null || qe === void 0 || qe.set_position();
        for (m = 0; m < k; m += 1) (gt = X[m].nodes) === null || gt === void 0 || (gt = gt.a) === null || gt === void 0 || gt.set_transform();
      }
      Vu(e, X, B);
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
  var o = (l & 1) !== 0 ? (l & 16) === 0 ? /* @__PURE__ */ ds(n, !1, !1) : fr(n) : null, c = (l & 2) !== 0 ? fr(i) : null;
  return {
    v: o,
    i: c,
    e: nt(() => (s(t, o != null ? o : n, c != null ? c : i, a), () => {
      e.delete(r);
    }))
  };
}
function sr(e, t, n) {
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
  var l = e[Li];
  if (U || l !== n || l === void 0 || ke && S !== null) {
    var a = Hu(n, r, s);
    (!U || a !== ri(e, "class")) && (a == null ? bs(e, "class") : t ? e.className = a : ps(e, "class", a)), e[Li] = n;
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
function Vr(e) {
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
    e[lr] = n, Yt(n), oa();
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
  if (U && (i[t] = ri(e, t), t === "src" || t === "srcset" || t === "href" && gs(e) === tc)) {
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
  var t = ri(e, "is"), n = t || gs(e), r = ul.get(n);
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
    if (s = Ei(e) ? Mi(s) : s, n(s), O !== null && r.add(O), await Eu(), s !== (s = t())) {
      var l, a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (l = s) !== null && l !== void 0 ? l : "", o !== null) {
        var v = e.value.length;
        a === o && o === c && v > c ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (U && e.defaultValue !== e.value || oi(t) == null && e.value) && (n(Ei(e) ? Mi(e.value) : e.value), O !== null && r.add(O)), ks(() => {
    var i = t();
    e === document.activeElement && r.has(oe) || Ei(e) && i === Mi(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function Ei(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Mi(e) {
  return e === "" ? null : +e;
}
var Pa, Ln = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap(), vl = /* @__PURE__ */ new WeakSet(), Ia = class {
  constructor(e) {
    cs(this, vl), Y(this, Ln, /* @__PURE__ */ new WeakMap()), Y(this, Ur, void 0), Y(this, Ai, void 0), ie(Ai, this, e);
  }
  observe(e, t) {
    var n = f(Ln, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Ln, this).set(e, n), P(vl, this, ac).call(this).observe(e, f(Ai, this)), () => {
      var r = f(Ln, this).get(e);
      r.delete(t), r.size === 0 && (f(Ln, this).delete(e), f(Ur, this).unobserve(e));
    };
  }
};
Pa = Ia;
function ac() {
  var e;
  return (e = f(Ur, this)) !== null && e !== void 0 ? e : ie(Ur, this, new ResizeObserver((t) => {
    for (var n of t) {
      Pa.entries.set(n.target, n);
      for (var r of f(Ln, this).get(n.target) || []) r(n);
    }
  }));
}
te(Ia, "entries", /* @__PURE__ */ new WeakMap());
function Ci(e, t) {
  return e === t || (e == null ? void 0 : e[$r]) === t;
}
function ci(e = us(), t, n, r) {
  var i = Me.r, s = ee;
  return fu(() => {
    var l, a;
    return ks(() => {
      l = a, a = (r == null ? void 0 : r()) || [], oi(() => {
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
    return t(void 0), n && n(void 0), cn;
  const r = oi(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Bn = [];
function oc(e, t = cn) {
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
  function l(a, o = cn) {
    const c = [a, o];
    return r.add(c), r.size === 1 && (n = t(i, s) || cn), a(e), () => {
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
    unsubscribe: cn
  };
  if (i.store !== e && !(Yi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = cn;
    else {
      var s = !0;
      i.unsubscribe = Na(e, (l) => {
        s ? i.source.v = l : L(i.source, l);
      }), s = !1;
    }
  return e && Yi in n ? uc(e) : d(i.source);
}
function vc() {
  const e = {};
  function t() {
    ys(() => {
      for (var n in e) e[n].unsubscribe();
      Yr(e, Yi, {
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
var rn = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), dc = class {
  constructor(e) {
    var t, n;
    Y(this, rn, void 0), Y(this, wt, void 0);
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
    ie(wt, this, e.hydrate ? Wu(e.component, l) : Sn(e.component, l)), !le && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && fs(), ie(rn, this, s.$$events);
    for (const a of Object.keys(f(wt, this)))
      a === "$set" || a === "$destroy" || a === "$on" || Yr(this, a, {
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
    f(rn, this)[e] = f(rn, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(rn, this)[e].push(n), () => {
      f(rn, this)[e] = f(rn, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(wt, this).$destroy();
  }
}, hc;
typeof HTMLElement == "function" && (hc = class extends HTMLElement {
  constructor(e, t, n) {
    super(), te(this, "$$ctor", void 0), te(this, "$$s", void 0), te(this, "$$c", void 0), te(this, "$$cn", !1), te(this, "$$d", {}), te(this, "$$r", !1), te(this, "$$p_d", {}), te(this, "$$l", {}), te(this, "$$l_u", /* @__PURE__ */ new Map()), te(this, "$$me", void 0), te(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
var mc = /* @__PURE__ */ ne('<span class="cp-hint svelte-43etrz"> </span>'), wc = /* @__PURE__ */ ne('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), bc = /* @__PURE__ */ ne('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), yc = /* @__PURE__ */ ne('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function kc(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ ae(!1), r = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(0), s = /* @__PURE__ */ ae(void 0);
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
  Ge(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var p = ui(), h = Qt(p), g = (_) => {
    var w = yc(), u = C(w), m = y(u, 2), b = C(m);
    Vr(b), ci(b, ($) => L(s, $), () => d(s));
    var T = y(b, 2);
    un(T, 23, () => d(l), ($) => $.id, ($, j, H) => {
      var F = wc(), V = C(F);
      let fe;
      var _e = C(V), ce = ye(_e, !0), he = y(_e, 2), X = (k) => {
        var B = mc(), qe = ye(B, !0);
        be(() => de(qe, d(j).keywords)), z(k, B);
      };
      Oe(he, (k) => {
        d(j).keywords && k(X);
      }), A(V), A(F), be(() => {
        fe = yt(V, 1, "cp-item svelte-43etrz", null, fe, { active: d(H) === d(i) }), Ue(V, "aria-selected", d(H) === d(i)), de(ce, d(j).title);
      }), Bu("mouseenter", V, () => L(i, d(H), !0)), R("click", V, () => c(d(H))), z($, F);
    }, ($) => {
      var j = bc();
      z($, j);
    }), A(T), et(2), A(m), A(w), R("click", u, o), R("input", b, () => L(i, 0)), Ca(b, () => d(r), ($) => L(r, $)), z(_, w);
  };
  Oe(h, (_) => {
    d(n) && _(g);
  }), z(e, p), bn();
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
var $c = /* @__PURE__ */ ne('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Tc = /* @__PURE__ */ ne('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Ec(e, t) {
  wn(t, !0);
  const n = () => cc(Is, "$confirmQueue", r), [r, i] = vc();
  let s = /* @__PURE__ */ ae(""), l = /* @__PURE__ */ ae(void 0);
  const a = /* @__PURE__ */ St(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ St(() => {
    var u;
    return ((u = d(a)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  Ge(() => {
    if (d(a) && d(a).type === "prompt") {
      var u;
      L(s, (u = d(a).defaultValue) !== null && u !== void 0 ? u : "", !0), queueMicrotask(() => {
        var m, b;
        (m = d(l)) === null || m === void 0 || m.focus(), (b = d(l)) === null || b === void 0 || b.select();
      });
    }
  });
  function c(u) {
    xc(u), L(s, "");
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
  var g = ui(), _ = Qt(g), w = (u) => {
    var m = Tc(), b = C(m), T = y(b, 2), $ = C(T), j = ye($, !0), H = y($, 2), F = (ce) => {
      var he = $c();
      Vr(he), ci(he, (X) => L(l, X), () => d(l)), Ca(he, () => d(s), (X) => L(s, X)), z(ce, he);
    };
    Oe(H, (ce) => {
      d(o) && ce(F);
    });
    var V = y(H, 2), fe = C(V), _e = y(fe, 2);
    A(V), A(T), A(m), be(() => {
      Ue(m, "aria-label", d(a).message), de(j, d(a).message);
    }), R("click", b, p), R("keydown", T, h), R("click", fe, p), R("click", _e, v), z(u, m);
  };
  Oe(_, (u) => {
    d(a) && u(w);
  }), z(e, g), bn(), i();
}
Fn(["click", "keydown"]);
var Mc = /* @__PURE__ */ ne("<!> <!> <!>", 1);
function Ac(e) {
  var t = Mc(), n = Qt(t);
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
function Dc(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Kc() {
  const e = kt({
    rightPanelOpen: Dc(ml, !1),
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
var ve = Kc();
function La(e) {
  return ts.add(e), () => ts.delete(e);
}
function Gc() {
  return { ...ve.state };
}
var Wc = {
  min: Zi,
  max: es,
  default: Oa
}, Jc = /* @__PURE__ */ ne("<span>Dừng</span> 🛑", 1), zc = /* @__PURE__ */ ne('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Hc = /* @__PURE__ */ ne('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Fc(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ St(() => ve.state.composerSending);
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
      } catch (T) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }
  function l(u) {
    const m = d(n);
    if (m && u.key === "Enter") {
      var b, T;
      const H = m.value.trim();
      if (H.startsWith("/") && (!((b = (T = window).executeChatSlashCommand) === null || b === void 0) && b.call(T, H))) {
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
        } catch (T) {
        }
        (m = (b = window).updateTokenCount) === null || m === void 0 || m.call(b);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = Hc(), v = C(c);
  ci(v, (u) => L(n, u), () => d(n));
  var p = y(v, 2);
  let h;
  var g = C(p), _ = (u) => {
    var m = Jc();
    et(), z(u, m);
  }, w = (u) => {
    var m = zc();
    et(2), z(u, m);
  };
  Oe(g, (u) => {
    d(r) ? u(_) : u(w, -1);
  }), A(p), A(c), be(() => h = yt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": d(r) })), R("input", v, s), R("keydown", v, l), R("click", p, a), z(e, c), bn();
}
Fn([
  "input",
  "keydown",
  "click"
]);
var Vc = /* @__PURE__ */ ne('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Uc = /* @__PURE__ */ ne('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Xc = /* @__PURE__ */ ne('<div class="citation-source-meta"> </div>'), Yc = /* @__PURE__ */ ne('<pre class="citation-source-passage"> </pre>'), Qc = /* @__PURE__ */ ne('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), Zc = /* @__PURE__ */ ne('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), ev = /* @__PURE__ */ ne('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), tv = /* @__PURE__ */ ne('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), nv = /* @__PURE__ */ ne(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), rv = /* @__PURE__ */ ne('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), wl = /* @__PURE__ */ ne("<li><code> </code> </li>"), iv = /* @__PURE__ */ ne('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), sv = /* @__PURE__ */ ne('<div class="agent-result"> </div>'), lv = /* @__PURE__ */ ne('<button class="link-btn">xoá</button>'), av = /* @__PURE__ */ ne('<li class="muted">Chưa có bước nào.</li>'), ov = /* @__PURE__ */ ne(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), uv = /* @__PURE__ */ ne('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function cv(e, t) {
  wn(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(null), a = /* @__PURE__ */ ae(kt([])), o = /* @__PURE__ */ ae("(12*8+5)/2"), c = /* @__PURE__ */ ae(0), v = /* @__PURE__ */ ae(""), p = /* @__PURE__ */ ae(!1), h = /* @__PURE__ */ ae(""), g = /* @__PURE__ */ ae(""), _ = /* @__PURE__ */ ae(""), w = /* @__PURE__ */ ae(null);
  const u = /* @__PURE__ */ St(() => ve.state.panelTab), m = /* @__PURE__ */ St(() => ve.state.agentTrace), b = /* @__PURE__ */ St(() => T(d(g)));
  function T(M) {
    const D = String(M || "").trim();
    return D ? /^<!doctype\s+html/i.test(D) || /^<html[\s>]/i.test(D) ? D : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + D.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Ge(() => {
    const M = () => {
      try {
        var D, K;
        L(p, !!(!((D = window.JarvisAgentChat) === null || D === void 0 || (K = D.isEnabled) === null || K === void 0) && K.call(D)));
      } catch (me) {
        L(p, !1);
      }
    };
    return M(), window.addEventListener("jarvis:agent-mode", M), () => window.removeEventListener("jarvis:agent-mode", M);
  });
  function $(M) {
    var D, K, me, je;
    const Be = M.currentTarget.checked;
    (D = window.JarvisAgentChat) === null || D === void 0 || (K = D.setEnabled) === null || K === void 0 || K.call(D, Be), L(p, !!(!((me = window.JarvisAgentChat) === null || me === void 0 || (je = me.isEnabled) === null || je === void 0) && je.call(me)));
  }
  Ge(() => {
    try {
      L(i, localStorage.getItem(n) || "", !0);
    } catch (M) {
    }
  });
  const j = /* @__PURE__ */ St(() => d(i).trim() ? d(i).trim().split(/\s+/).length : 0);
  function H(M) {
    L(i, M.currentTarget.value, !0);
    try {
      localStorage.setItem(n, d(i));
    } catch (D) {
    }
  }
  function F() {
    const M = d(i).trim();
    M && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: M }));
  }
  function V() {
    L(i, "");
    try {
      localStorage.removeItem(n);
    } catch (M) {
    }
  }
  Ge(() => {
    try {
      const M = localStorage.getItem(r) || "";
      M && (L(h, M, !0), L(g, M, !0));
    } catch (M) {
    }
  }), Ge(() => {
    const M = (D) => {
      const K = D.detail, me = typeof K == "string" ? K : K && typeof K == "object" && (K.html || K.code) || "";
      if (!(typeof me != "string" || !me.trim())) {
        L(w, null), L(h, me, !0), L(g, me, !0), L(_, typeof K == "object" && K && K.title ? String(K.title) : "", !0);
        try {
          localStorage.setItem(r, me);
        } catch (je) {
        }
        ve.setPanelTab("preview"), ve.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", M), () => window.removeEventListener("jarvis:artifact-open", M);
  }), Ge(() => {
    const M = (D) => {
      const K = D.detail;
      !K || typeof K != "object" || (L(w, {
        index: Number(K.index) || 1,
        kind: K.kind === "web" ? "web" : "rag",
        title: String(K.title || "Nguồn"),
        url: String(K.url || ""),
        passage: String(K.passage || ""),
        source: String(K.source || "")
      }, !0), ve.setPanelTab("preview"), ve.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", M), () => window.removeEventListener("jarvis:citation-open", M);
  });
  function fe() {
    L(w, null);
  }
  function _e(M) {
    L(h, M.currentTarget.value, !0);
    try {
      d(h) ? localStorage.setItem(r, d(h)) : localStorage.removeItem(r);
    } catch (D) {
    }
  }
  function ce() {
    L(g, d(h).trim(), !0);
    try {
      d(g) ? localStorage.setItem(r, d(g)) : localStorage.removeItem(r);
    } catch (M) {
    }
  }
  function he() {
    L(h, ""), L(g, ""), L(_, "");
    try {
      localStorage.removeItem(r);
    } catch (M) {
    }
  }
  function X() {
    const M = window.JarvisAgent;
    if (!M) {
      L(a, [], !0), L(c, 0);
      return;
    }
    try {
      var D, K;
      L(a, ((D = M.listTools) === null || D === void 0 ? void 0 : D.call(M)) || [], !0), L(c, (((K = M.mcpServers) === null || K === void 0 ? void 0 : K.call(M)) || []).length, !0);
    } catch (me) {
      L(a, [], !0), L(c, 0);
    }
  }
  Ge(() => {
    d(u) === "agent" && X();
  });
  async function k() {
    const M = window.JarvisAgent;
    if (!M) {
      L(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    L(v, "…");
    const D = await M.runTool("calculate", { expression: d(o) });
    L(v, D.ok ? `= ${D.result.value}` : `Lỗi: ${D.error}`, !0), ve.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: d(o) },
      result: d(v),
      ok: !!D.ok
    });
  }
  function B() {
    ve.clearAgentTrace();
  }
  function qe(M) {
    M.preventDefault(), L(s, !0), M.currentTarget.setPointerCapture(M.pointerId);
  }
  function gt(M) {
    if (!d(s) || !d(l)) return;
    const D = d(l).parentElement;
    D && ve.setRightPanelWidth(D.getBoundingClientRect().right - M.clientX);
  }
  function en(M) {
    var D, K;
    L(s, !1), (D = (K = M.currentTarget).releasePointerCapture) === null || D === void 0 || D.call(K, M.pointerId);
  }
  var Ne = uv();
  yt(Ne, 1, "side-panel", null, {}, { open });
  var ge = C(Ne);
  let xn;
  var $n = y(ge, 2), Vn = C($n), Tn = C(Vn);
  let mr;
  var tn = y(Tn, 2);
  let En;
  var Mn = y(tn, 2);
  let An;
  A(Vn);
  var wr = y(Vn, 2);
  A($n);
  var Un = y($n, 2), br = (M) => {
    var D = Vc(), K = Qt(D);
    Ys(K);
    var me = y(K, 2), je = C(me), Be = ye(je), De = y(je, 2), He = C(De), Qe = y(He, 2);
    A(De), A(me), be(() => {
      var Fe;
      Ti(K, d(i)), de(Be, `${(Fe = d(j)) !== null && Fe !== void 0 ? Fe : ""} từ`);
    }), R("input", K, H), R("click", He, F), R("click", Qe, V), z(M, D);
  }, Xn = (M) => {
    var D = ui(), K = Qt(D), me = (Be) => {
      var De = ev(), He = C(De), Qe = C(He), Fe = ye(Qe), Ht = y(Qe, 2), x = C(Ht), E = (ue) => {
        var pe = Uc();
        be(() => Ue(pe, "href", d(w).url)), z(ue, pe);
      };
      Oe(x, (ue) => {
        d(w).url && ue(E);
      });
      var J = y(x, 2);
      A(Ht), A(He);
      var I = y(He, 2), N = C(I), G = ye(N, !0), $e = y(N, 2), rt = (ue) => {
        var pe = Xc(), mt = ye(pe, !0);
        be(() => de(mt, d(w).source)), z(ue, pe);
      };
      Oe($e, (ue) => {
        d(w).source && ue(rt);
      });
      var Te = y($e, 2), Ve = (ue) => {
        var pe = Yc(), mt = ye(pe, !0);
        be(() => de(mt, d(w).passage)), z(ue, pe);
      }, Bt = (ue) => {
        var pe = Qc();
        z(ue, pe);
      };
      Oe(Te, (ue) => {
        d(w).passage ? ue(Ve) : d(w).url || ue(Bt, 1);
      });
      var Cn = y(Te, 2), Pn = (ue) => {
        var pe = Zc(), mt = ye(pe, !0);
        be(() => {
          Ue(pe, "href", d(w).url), de(mt, d(w).url);
        }), z(ue, pe);
      };
      Oe(Cn, (ue) => {
        d(w).url && ue(Pn);
      }), A(I), A(De), be(() => {
        var ue;
        de(Fe, `🔗 Nguồn [${(ue = d(w).index) !== null && ue !== void 0 ? ue : ""}]`), de(G, d(w).title);
      }), R("click", J, fe), z(Be, De);
    }, je = (Be) => {
      var De = rv(), He = C(De), Qe = y(C(He), 2), Fe = C(Qe), Ht = y(Fe, 2);
      A(Qe), A(He);
      var x = y(He, 2);
      Ys(x);
      var E = y(x, 2), J = (N) => {
        var G = tv(), $e = ye(G);
        be(() => {
          Ue($e, "title", d(_) || "Xem trước artifact"), Ue($e, "srcdoc", d(b));
        }), z(N, G);
      }, I = (N) => {
        var G = nv();
        z(N, G);
      };
      Oe(E, (N) => {
        d(g) ? N(J) : N(I, -1);
      }), A(De), be(() => Ti(x, d(h))), R("click", Fe, ce), R("click", Ht, he), R("input", x, _e), R("keydown", x, (N) => {
        (N.ctrlKey || N.metaKey) && N.key === "Enter" && (N.preventDefault(), ce());
      }), z(Be, De);
    };
    Oe(K, (Be) => {
      d(w) ? Be(me) : Be(je, -1);
    }), z(M, D);
  }, Yn = (M) => {
    var D = ov(), K = C(D), me = C(K), je = C(me);
    Vr(je), et(2), A(me), et(2), A(K);
    var Be = y(K, 2), De = C(Be), He = ye(De), Qe = y(De, 2), Fe = C(Qe);
    un(Fe, 17, () => d(a), (re) => re.name, (re, we) => {
      var Ae = wl(), Qn = C(Ae), yr = ye(Qn, !0), vi = y(Qn);
      A(Ae), be(() => {
        var Zn;
        de(yr, d(we).name), de(vi, ` — ${(Zn = d(we).description) !== null && Zn !== void 0 ? Zn : ""}`);
      }), z(re, Ae);
    });
    var Ht = y(Fe, 2), x = (re) => {
      var we = iv();
      z(re, we);
    };
    Oe(Ht, (re) => {
      d(a).length === 0 && re(x);
    }), A(Qe), A(Be);
    var E = y(Be, 2), J = y(C(E), 2), I = C(J);
    Vr(I);
    var N = y(I, 2);
    A(J);
    var G = y(J, 2), $e = (re) => {
      var we = sv(), Ae = ye(we, !0);
      be(() => de(Ae, d(v))), z(re, we);
    };
    Oe(G, (re) => {
      d(v) && re($e);
    }), A(E);
    var rt = y(E, 2), Te = C(rt), Ve = C(Te), Bt = y(Ve), Cn = (re) => {
      var we = lv();
      R("click", we, B), z(re, we);
    };
    Oe(Bt, (re) => {
      d(m).length && re(Cn);
    }), A(Te);
    var Pn = y(Te, 2), ue = C(Pn);
    un(ue, 17, () => d(m), Fu, (re, we) => {
      var Ae = wl();
      let Qn;
      var yr = C(Ae), vi = ye(yr, !0), Zn = y(yr);
      A(Ae), be((fi) => {
        Qn = yt(Ae, 1, "", null, Qn, { err: d(we).ok === !1 }), de(vi, d(we).tool || d(we).step), de(Zn, ` → ${fi != null ? fi : ""}`);
      }, [() => String(d(we).result).slice(0, 120)]), z(re, Ae);
    });
    var pe = y(ue, 2), mt = (re) => {
      var we = av();
      z(re, we);
    };
    Oe(pe, (re) => {
      d(m).length === 0 && re(mt);
    }), A(Pn), A(rt), A(D), be(() => {
      var re, we, Ae;
      nc(je, d(p)), de(He, `Tool đã đăng ký (${(re = d(a).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(we = d(c)) !== null && we !== void 0 ? we : ""}`), Ti(I, d(o)), de(Ve, `Trace (${(Ae = d(m).length) !== null && Ae !== void 0 ? Ae : ""}) `);
    }), R("change", je, $), R("input", I, (re) => L(o, re.currentTarget.value, !0)), R("keydown", I, (re) => re.key === "Enter" && k()), R("click", N, k), z(M, D);
  };
  Oe(Un, (M) => {
    d(u) === "notes" ? M(br) : d(u) === "preview" ? M(Xn, 1) : M(Yn, -1);
  }), A(Ne), ci(Ne, (M) => L(l, M), () => d(l)), be(() => {
    var M;
    xn = yt(ge, 1, "panel-resize-handle", null, xn, { dragging: d(s) }), Ue(ge, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(M = Wc.min) !== null && M !== void 0 ? M : ""}px)`), mr = yt(Tn, 1, "panel-tab", null, mr, { active: d(u) === "notes" }), Ue(Tn, "aria-selected", d(u) === "notes"), En = yt(tn, 1, "panel-tab", null, En, { active: d(u) === "agent" }), Ue(tn, "aria-selected", d(u) === "agent"), An = yt(Mn, 1, "panel-tab", null, An, { active: d(u) === "preview" }), Ue(Mn, "aria-selected", d(u) === "preview");
  }), R("pointerdown", ge, qe), R("pointermove", ge, gt), R("pointerup", ge, en), R("click", Tn, () => ve.setPanelTab("notes")), R("click", tn, () => ve.setPanelTab("agent")), R("click", Mn, () => ve.setPanelTab("preview")), R("click", wr, () => ve.setRightPanelOpen(!1)), z(e, Ne), bn();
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
  return kt({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var Ke = fv();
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
  e === "sessions" ? Ke.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? Ke.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? Ke.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? Ke.activeId = t != null ? t : null : e === "sessionFilter" && (Ke.sessionFilter = t == null ? "" : String(t));
}
function hv() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of vv) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => Ke[t],
        set: (n) => bl(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: Ke,
      snapshot: dv,
      get: (t) => Ke[t],
      set: (t, n) => bl(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var pv = /* @__PURE__ */ ne("<option>(Không có phiên khớp)</option>"), _v = /* @__PURE__ */ ne("<option> </option>"), gv = /* @__PURE__ */ ne("<span> </span>"), mv = /* @__PURE__ */ ne('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), wv = /* @__PURE__ */ ne('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), bv = /* @__PURE__ */ ne('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search"></use></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions"><button id="sidebar-search-btn" class="btn sidebar-search-btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg> Tìm sâu</button> <span id="sidebar-search-count" class="sidebar-search-count"></span></div></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function yv(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae(!1), i = /* @__PURE__ */ ae(kt([])), s = /* @__PURE__ */ ae("Đang tải…");
  function l(x) {
    const E = [], J = window;
    let I = null;
    try {
      var N;
      I = ((N = J.getModelMeta) === null || N === void 0 || (N = N.call(J, x)) === null || N === void 0 ? void 0 : N.model) || null;
    } catch (Te) {
      I = null;
    }
    const G = String(x || "").toLowerCase();
    ((Array.isArray(I == null ? void 0 : I.inputModalities) ? I.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(G)) && E.push({
      text: "Vision",
      cls: "b-vision"
    });
    const $e = !!I && (Array.isArray(I.thinkingLevels) || !!I.reasoning || !!I.reasoningBudgets || Array.isArray(I.levels) && I.noReasoning !== !0 || !!I.nvThinking), rt = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(G);
    return ($e || rt) && E.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(G) && E.push({
      text: "Fast",
      cls: "b-fast"
    }), E.slice(0, 3);
  }
  function a() {
    try {
      let E = 0;
      for (let J = 1; J <= 10; J++) {
        var x;
        (((x = window.localStorage) === null || x === void 0 ? void 0 : x.getItem(`jarvis_api_${J}`)) || "").trim() && E++;
      }
      return E;
    } catch (E) {
      return 0;
    }
  }
  function o() {
    const x = d(n);
    if (!x) return;
    const E = x.options[x.selectedIndex];
    L(s, E ? E.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const x = d(n);
    if (!x) return;
    const E = [], J = (I, N) => ({
      value: I.value,
      label: I.textContent.trim(),
      provider: N,
      badges: l(I.value)
    });
    Array.from(x.children).forEach((I) => {
      if (I.tagName === "OPTGROUP") {
        const N = I, G = Array.from(N.querySelectorAll("option")).map(($e) => J($e, $e.dataset.provider || ""));
        E.push({
          label: N.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || N.label,
          count: G.length,
          items: G
        });
      } else if (I.tagName === "OPTION") {
        const N = I;
        let G = E.find(($e) => $e.label === "Khác");
        G || (G = {
          label: "Khác",
          count: 0,
          items: []
        }, E.push(G)), G.items.push(J(N, N.dataset.provider || "")), G.count = G.items.length;
      }
    }), L(i, E, !0), o();
  }
  function v(x, E) {
    return x ? String(x.name || "").toLowerCase().includes(E) ? !0 : (x.his || []).some((J) => String(J.model || "").toLowerCase().includes(E) ? !0 : String(J.text || "").toLowerCase().includes(E)) : !1;
  }
  const p = /* @__PURE__ */ St(() => {
    const x = (Ke.sessionFilter || "").trim().toLowerCase(), E = Ke.sessions || [];
    let J = E;
    if (x) {
      const I = E.filter((G) => v(G, x)), N = E.find((G) => G.id === Ke.activeId);
      J = N && !I.includes(N) ? [N, ...I] : I;
    }
    return J.map((I) => {
      var N, G;
      const $e = I.pinned ? "📌 " : I.color ? "● " : "";
      return {
        id: String((N = I.id) !== null && N !== void 0 ? N : ""),
        label: `${$e}${(G = I.name) !== null && G !== void 0 ? G : ""}`
      };
    });
  }), h = /* @__PURE__ */ St(() => {
    const x = Ke.sessions.find((I) => I.id === Ke.activeId), E = window.apiKeys, J = (x == null ? void 0 : x.engine) === "interactions" && (x != null && x.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(E) ? E.indexOf(x.assignedApiKey) : -1) + 1}` : "";
    return `${Ke.chatHistory.length} tin nhắn${J}`;
  });
  Ge(() => {
    const x = Ke.activeId, E = document.getElementById("session-select");
    E && x && E.value !== x && (E.value = x);
  }), Ge(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function g(x, E) {
    const J = d(n);
    if (!J) return;
    const I = Array.from(J.options), N = I.find((G) => G.value === x && (!E || G.dataset.provider === E)) || I.find((G) => G.value === x);
    N && (J.selectedIndex = I.indexOf(N), J.dispatchEvent(new Event("change", { bubbles: !0 })), o(), w(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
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
  function m(x) {
    x.key === "Escape" && (x.preventDefault(), w());
  }
  Ge(() => {
    let x = null, E = 0, J = !1;
    const I = () => {
      if (J) return;
      const N = document.getElementById("model-select");
      if (!N) {
        E++ < 50 && setTimeout(I, 100);
        return;
      }
      L(n, N, !0), c(), x = new MutationObserver(() => c()), x.observe(N, {
        childList: !0,
        subtree: !0
      }), N.addEventListener("change", o);
    };
    return I(), () => {
      J = !0, x && x.disconnect();
      const N = document.getElementById("model-select");
      N && N.removeEventListener("change", o);
    };
  }), Ge(() => {
    if (!d(r)) return;
    const x = (E) => {
      const J = document.getElementById("model-picker");
      J && !J.contains(E.target) && w();
    };
    return document.addEventListener("click", x, !0), () => document.removeEventListener("click", x, !0);
  });
  var b = bv(), T = y(C(b), 2), $ = y(C(T), 2), j = y(C($), 2), H = C(j), F = (x) => {
    var E = pv();
    E.value = E.__value = "", z(x, E);
  }, V = (x) => {
    var E = ui(), J = Qt(E);
    un(J, 17, () => d(p), (I) => I.id, (I, N) => {
      var G = _v(), $e = ye(G, !0), rt = {};
      be(() => {
        if (Qu(G, d(N).id === Ke.activeId), de($e, d(N).label), rt !== (rt = d(N).id)) {
          var Te;
          G.value = (Te = G.__value = rt) !== null && Te !== void 0 ? Te : "";
        }
      }), z(I, G);
    }), z(x, E);
  };
  Oe(H, (x) => {
    d(p).length === 0 ? x(F) : x(V, -1);
  }), A(j);
  var fe = y(j, 4), _e = y(C(fe), 4), ce = C(_e), he = C(ce);
  he.value = he.__value = "tavily";
  var X = y(he);
  X.value = X.__value = "serper", A(ce), A(_e), et(12), A(fe);
  var k = y(fe, 2), B = y(k, 2), qe = y(C(B), 4), gt = C(qe), en = ye(gt, !0);
  et(2), A(qe);
  var Ne = y(qe, 2);
  let ge;
  var xn = C(Ne), $n = C(xn), Vn = ye($n), Tn = y($n, 2), mr = ye(Tn);
  A(xn);
  var tn = y(xn, 2);
  un(tn, 21, () => d(i), (x) => x.label, (x, E) => {
    var J = wv(), I = Qt(J), N = C(I), G = y(N), $e = ye(G);
    A(I);
    var rt = y(I, 2);
    un(rt, 17, () => d(E).items, (Te) => Te.provider + "::" + Te.value, (Te, Ve) => {
      var Bt = mv(), Cn = C(Bt), Pn = ye(Cn, !0), ue = y(Cn, 2);
      un(ue, 21, () => d(Ve).badges, (pe) => pe.text, (pe, mt) => {
        var re = gv(), we = ye(re, !0);
        be(() => {
          var Ae;
          yt(re, 1, `mbadge ${(Ae = d(mt).cls) !== null && Ae !== void 0 ? Ae : ""}`), de(we, d(mt).text);
        }), z(pe, re);
      }), A(ue), A(Bt), be(() => {
        var pe;
        Ue(Bt, "aria-selected", d(Ve).value === ((pe = d(n)) === null || pe === void 0 ? void 0 : pe.value)), de(Pn, d(Ve).label);
      }), R("click", Bt, () => g(d(Ve).value, d(Ve).provider)), z(Te, Bt);
    }), be(() => {
      var Te, Ve;
      de(N, `${(Te = d(E).label) !== null && Te !== void 0 ? Te : ""} `), de($e, `(${(Ve = d(E).items.length) !== null && Ve !== void 0 ? Ve : ""})`);
    }), z(x, J);
  }), A(tn), A(Ne), A(B);
  var En = y(B, 2), Mn = y(C(En), 2), An = C(Mn);
  An.value = An.__value = "stream";
  var wr = y(An);
  wr.value = wr.__value = "interactions", A(Mn), A(En);
  var Un = y(En, 2), br = y(C(Un), 2), Xn = C(br);
  Xn.value = Xn.__value = "minimal";
  var Yn = y(Xn);
  Yn.value = Yn.__value = "low";
  var M = y(Yn);
  M.value = M.__value = "medium";
  var D = y(M);
  D.value = D.__value = "high", A(br), A(Un);
  var K = y(Un, 2), me = y(C(K), 2), je = C(me);
  je.value = je.__value = "auto", A(me), et(2), A(K), et(6), A($), A(T);
  var Be = y(T, 2), De = C(Be), He = ye(De, !0), Qe = y(De, 2), Fe = C(Qe), Ht = y(Fe, 2);
  et(2), A(Qe), A(Be), A(b), be((x, E) => {
    Ue(qe, "aria-expanded", d(r)), de(en, d(s)), ge = yt(Ne, 1, "model-picker-popover", null, ge, { open: d(r) }), de(Vn, `Google: ${x != null ? x : ""} key`), de(mr, `${E != null ? E : ""} model`), de(He, d(h));
  }, [() => a(), () => d(i).reduce((x, E) => x + E.items.length, 0)]), R("click", k, () => {
    var x, E;
    return (x = (E = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(E);
  }), R("click", qe, u), R("keydown", Ne, m), R("click", Fe, () => {
    var x, E;
    return (x = (E = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call(E);
  }), R("click", Ht, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), z(e, b), bn();
}
Fn(["click", "keydown"]);
var kv = /* @__PURE__ */ ne('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Sv(e, t) {
  wn(t, !0);
  let n = /* @__PURE__ */ ae("…");
  Ge(() => {
    const k = document.querySelector('meta[name="jarvis-app-version"]');
    k && L(n, k.getAttribute("content") || "…", !0);
  });
  var r = kv(), i = Qt(r), s = C(i), l = y(C(s), 2), a = y(C(l), 4), o = ye(a);
  A(l), A(s);
  var c = y(s, 2), v = C(c), p = y(v, 2), h = y(p, 2), g = y(h, 6), _ = C(g), w = y(_, 2), u = C(w), m = y(u, 2), b = y(m, 2);
  et(6), A(w), A(g), A(c), A(i);
  var T = y(i, 10), $ = y(C(T), 2), j = y(C($), 10), H = y(j, 2), F = y(H, 2);
  A($);
  var V = y($, 2), fe = C(V), _e = y(fe, 2), ce = y(_e, 2), he = y(ce, 2), X = y(he, 2);
  A(V), et(6), A(T), be(() => {
    var k;
    return de(o, `v${(k = d(n)) !== null && k !== void 0 ? k : ""}`);
  }), R("click", v, () => {
    var k, B;
    return (k = (B = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", p, () => {
    var k, B;
    return (k = (B = window).startLiveVoiceCall) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", h, () => {
    var k, B;
    return (k = (B = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", _, () => {
    var k, B;
    return (k = (B = window).toggleHeaderMore) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", u, () => {
    var k, B;
    return (k = (B = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", m, () => {
    var k, B;
    return (k = (B = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", b, () => {
    var k, B;
    return (k = (B = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", j, () => {
    var k, B;
    return (k = (B = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", H, () => {
    var k, B;
    return (k = (B = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", F, () => {
    var k, B;
    return (k = (B = window).toggleComposerMore) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", fe, () => {
    var k, B;
    return (k = (B = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", _e, () => {
    var k, B;
    return (k = (B = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", ce, () => {
    var k, B;
    return (k = (B = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", he, () => {
    var k, B;
    return (k = (B = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(B);
  }), R("click", X, () => {
    var k, B;
    return (k = (B = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(B);
  }), z(e, r), bn();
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
function xv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function qa(e) {
  const t = xv(String(e));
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
function Da(e) {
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
async function Ka(e = {}) {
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
    const m = Da(u);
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
    const T = await r.execute(b, m.arguments || {});
    h = T.ok ? 0 : h + 1;
    const $ = {
      step: _,
      tool: b,
      args: m.arguments || {},
      ok: !!T.ok,
      result: T.ok ? T.result : T.error
    };
    if (v.push($), s == null || s($, { goal: t }), p += `
Kết quả công cụ [${b}]: ${JSON.stringify(T).slice(0, 4e3)}`, h >= 3) return {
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
  extractJsonAction: Da,
  runAgent: Ka,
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
function $v(e = {}) {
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
  createMcpHandlers: $v
});
function yl(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Sn(Ac, { target: t }) : null;
}
function kl(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Sn(Fc, { target: t }) : null;
}
function Sl(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Sn(yv, { target: t }) : null;
}
function xl(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Sn(Sv, { target: t }) : null;
}
function $l(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Sn(cv, { target: t });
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
  return i(!1), La(() => i(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const s = ve.state.rightPanelOpen;
      r.setAttribute("aria-pressed", s ? "true" : "false"), r.classList.toggle("active", s);
    };
    r.addEventListener("click", () => ve.toggleRightPanel()), La(i), i();
  };
  hv(), window.__jarvisIslandReady = !1, window.appConfirm = (r) => _l("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => _l("prompt", String(r != null ? r : ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => ve.toggleRightPanel(),
    setRightPanelOpen: (r) => ve.setRightPanelOpen(r),
    setRightPanelWidth: (r) => ve.setRightPanelWidth(r),
    setPanelTab: (r) => ve.setPanelTab(r),
    setComposerSending: (r) => ve.setComposerSending(r),
    pushAgentTrace: (r) => ve.pushAgentTrace(r),
    clearAgentTrace: () => ve.clearAgentTrace(),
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
    runAgent: (r) => Ka({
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
