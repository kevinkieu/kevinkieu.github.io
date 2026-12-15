var _s = Array.isArray, qa = Array.prototype.indexOf, In = Array.prototype.includes, Jr = Array.from, Ml = Object.keys, Hr = Object.defineProperty, en = Object.getOwnPropertyDescriptor, ja = Object.getOwnPropertyDescriptors, Da = Object.prototype, Ka = Array.prototype, gs = Object.getPrototypeOf, Al = Object.isExtensible, ln = () => {
};
function Ga(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function ms() {
  var e, t;
  return {
    promise: new Promise((n, r) => {
      e = n, t = r;
    }),
    resolve: e,
    reject: t
  };
}
function nr(e) {
  "@babel/helpers - typeof";
  return nr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, nr(e);
}
function Wa(e, t) {
  if (nr(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (nr(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function za(e) {
  var t = Wa(e, "string");
  return nr(t) == "symbol" ? t : t + "";
}
function Q(e, t, n) {
  return (t = za(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var oi, av = 1 << 24, bt = 1024, yt = 2048, Ie = 4096, Xi = 8192, ws = 16384, Yi = 32768, Ai = 1 << 25, Fr = 65536, ov = 1 << 17, uv = 1 << 18, Nn = 1 << 19, Ja = 1 << 20, sn = 1 << 25, Cl = 1 << 21, Qi = 1 << 22, un = 1 << 23, Ha = 1 << 27, dn = 1 << 26, kr = /* @__PURE__ */ Symbol("$state"), bs = /* @__PURE__ */ Symbol("component"), Fa = /* @__PURE__ */ Symbol("legacy props"), Va = /* @__PURE__ */ Symbol("proxy path"), Ci = /* @__PURE__ */ Symbol("attributes"), Pi = /* @__PURE__ */ Symbol("class"), Ua = /* @__PURE__ */ Symbol("style"), Sr = /* @__PURE__ */ Symbol("text"), er = /* @__PURE__ */ Symbol("form reset");
var Bi = new class extends Error {
  constructor(...t) {
    super(...t), Q(this, "name", "StaleReactionError"), Q(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Xa = !!(!((oi = globalThis.document) === null || oi === void 0) && oi.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Ya = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Ht = {}, Se = /* @__PURE__ */ Symbol("uninitialized");
function Qa() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Za(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function Vr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function eo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var J = !1;
function et(e) {
  J = e;
}
var te;
function je(e) {
  if (e === null)
    throw Vr(), Ht;
  return te = e;
}
function Ur() {
  return je(/* @__PURE__ */ St(te));
}
function A(e) {
  if (J) {
    if (/* @__PURE__ */ St(te) !== null)
      throw Vr(), Ht;
    te = e;
  }
}
function Ge(e = 1) {
  if (J) {
    for (var t = e, n = te; t--; ) n = /* @__PURE__ */ St(n);
    te = n;
  }
}
function Cr(e = !0) {
  for (var t = 0, n = te; ; ) {
    if (xt(n) === 8) {
      var r, i = (r = gn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var l = /* @__PURE__ */ St(n);
    e && ul(n), n = l;
  }
}
function Zi(e) {
  var t;
  if (!e || xt(e) !== 8)
    throw Vr(), Ht;
  return (t = gn(e)) !== null && t !== void 0 ? t : "";
}
function ys(e) {
  return e === this.v;
}
function ks(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ss(e) {
  return !ks(e, this.v);
}
function xs(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function to(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function no(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ro() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function io(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function lo() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function so() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ts() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function ao() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function oo() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function uo() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function co() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ne = !1, el = !1;
var _e = !1, nn = [];
function $s() {
  var e = nn;
  nn = [], Ga(e);
}
function Ft(e) {
  if (nn.length === 0 && !tr) {
    var t = nn;
    queueMicrotask(() => {
      t === nn && $s();
    });
  }
  nn.push(e);
}
function vo() {
  for (; nn.length > 0; ) $s();
}
var fo = ~(yt | Ie | bt);
function Pe(e, t) {
  e.f = e.f & fo | t;
}
function vr(e) {
  (e.f & 512) !== 0 || e.edges === null ? Pe(e, bt) : Pe(e, Ie);
}
var be = null;
function Pn(e) {
  be = e;
}
function hn(e, t = !1, n) {
  be = {
    p: be,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: X,
    l: el && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function pn(e) {
  var t = be, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) Ys(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, be = t.p, 0)
    var i;
  return tl(e);
}
function tl(e = {}) {
  return Hr(e, bs, { value: !0 }), e;
}
function fr() {
  return !el || be !== null && be.l === null;
}
var k = null;
function Es(e) {
  k = e;
}
var Pr = 0, xr = [];
function jt(e) {
  var t = k;
  return k = e, Pr += 1, J && e !== null && (et(!1), xr.push(Pr)), t;
}
function Dt(e) {
  xr[xr.length - 1] === Pr && (xr.pop(), et(!0)), Pr -= 1, k = e;
}
function Ms(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function nl(e, t) {
  Ms(e, t), t.add(e);
}
function F(e, t, n) {
  Ms(e, t), t.set(e, n);
}
function M(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function ee(e, t, n) {
  return e.set(M(e, t), n), n;
}
function f(e, t) {
  return e.get(M(e, t));
}
function ho(e, t, n, r) {
  var i = X, l = t.map(fr() ? rl : Cs);
  if (!ne) {
    r(l);
    return;
  }
  var s = e.filter((v) => !v.settled);
  if (s.length > 0) {
    var a = po(), o = As();
    (s.length === 1 ? s[0].promise : Promise.all(s.map((v) => v.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(s[0].run.get_batch());
        try {
          c();
        } catch (v) {
          mt(v, i);
        }
        Ii();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((d) => d.failed)) {
      if (n.length === 0) {
        r(l);
        return;
      }
      var v = n.map((d) => /* @__PURE__ */ mo(d)), h = null;
      Zr(() => {
        for (var d of v) if (wo(d)) {
          p(d);
          return;
        }
        h !== null ? P.revalidate_branch(h) : h = Je(() => {
          try {
            r([...l, ...v]);
          } catch (g) {
            mt(g, i);
          }
        });
      }, Fr);
    }
  }
}
function po() {
  var e = X, t = V, n = be, r = P, i = _e ? k : null;
  if (0) var l;
  return function(a = r) {
    kt(e), tt(t), Pn(n), _e && Es(i), a !== null && (e.f & 16384) === 0 && Ye(a).activate();
  };
}
var _o = !1;
function Ii(e = !0) {
  _o = !1, kt(null), tt(null), Pn(null), _e && Es(null), e && (P == null || P.deactivate());
}
var go = null;
function As() {
  var e = X, t = e.b, n = Ye(P);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), Ye(n).decrement(e);
  };
}
function Ye(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function rl(e) {
  var t = 2 | yt;
  return X !== null && (X.f |= Nn), {
    ctx: be,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: ys,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Se,
    wv: 0,
    parent: X,
    ac: null
  };
}
var pt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function mo(e, t, n, r) {
  var i = sr(Se);
  i.f |= Qi;
  var l = /* @__PURE__ */ new Set(), s = go, a = s && P, o = s && [];
  function c(v = !1) {
    var h = o;
    if (h !== null) {
      o = v ? null : [], v && (a = null);
      for (const d of h) d();
    }
  }
  return su(() => {
    var v, h = X, d = ms();
    try {
      var g = e();
      if (g === Se) return;
      var _ = Promise.resolve(g), w = Te == null ? void 0 : Te.signal;
      _.then((T) => {
        Ii(), w != null && w.aborted || d.resolve(T);
      }, (T) => {
        Ii(), !(w != null && w.aborted || T === Bi && s === null) && d.reject(T === Bi ? pt : T);
      });
    } catch (T) {
      d.reject(T);
    }
    var u = P, m = As();
    (v = u.async_deriveds.get(h)) === null || v === void 0 || v.reject(pt), l.add(d), u.async_deriveds.set(h, d);
    const b = (T, x = void 0) => {
      if (o !== null && x !== pt) {
        var q;
        if ((q = a) !== null && q !== void 0 || (a = u), Ye(u) !== Ye(a)) {
          o.push(() => {
            var K = (h.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(h) !== d : !Ye(u).linked);
            b(T, K ? pt : x);
          });
          return;
        }
      }
      if (m(), l.delete(d), x) {
        if (o !== null && a !== null && (l.size > 0 || x === pt) && Ye(a) === Ye(u) && Ye(u).async_deriveds.get(h) === d) {
          a = null, c();
          return;
        } else if (x === pt) return;
      }
      var G = i.equals(T) && !x && (i.f & 8388608) === 0;
      Ye(u).capture(i, x != null ? x : T, G, !!x), s !== null && (s.switch(u), s.continued.push(() => c(!0)), s = null), r == null || r(x), r = void 0;
    };
    d.promise.then(b, (T) => b(null, T || "unknown"));
  }), cl(() => {
    r == null || r(pt), r = void 0;
    for (const v of l) v.reject(pt);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function wo(e) {
  var t;
  return ((t = L == null ? void 0 : L.get(e)) !== null && t !== void 0 ? t : e).v === Se;
}
// @__NO_SIDE_EFFECTS__
function It(e) {
  const t = /* @__PURE__ */ rl(e);
  return ne || ia(t), t;
}
// @__NO_SIDE_EFFECTS__
function Cs(e) {
  const t = /* @__PURE__ */ rl(e);
  return t.equals = Ss, t;
}
function bo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Ne(t[n]);
  }
}
function Xr(e) {
  var t = X, n = e.parent;
  if (!$t && n !== null && e.v !== Se && (n.f & 24576) !== 0)
    return Qa(), vr(e), e.v;
  kt(n);
  var r = lr;
  try {
    return bo(e), ua(e);
  } finally {
    kt(t);
  }
}
function rr(e) {
  var t = e;
  if (ni(t)) {
    var n = ae == null ? void 0 : ae.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && Kr(r.deps, r.dv) ? (n.delete(t), fa(t, r)) : Xr(t);
  }
}
function Br(e) {
  var t = ge, n = t.get(e);
  if (n !== void 0 || xe !== null && (e.f & 512) === 0 && (n = fu(e), n !== void 0))
    return n;
  var r = or, i = ae, l = L.get(e), s = l != null ? l : e, a = l === void 0 ? (e.f & dn) !== 0 : l.assigned, o = i.get_record(e);
  if (a && !pl((o != null ? o : e).deps, s.wv)) n = s;
  else if (o !== void 0 && Kr(o.deps, o.dv)) n = o;
  else if (l === void 0 && !a && e.dv !== null && Kr(e.deps, e.dv)) n = e;
  else {
    var c, v;
    Xr(e), n = (c = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : xe !== null && du(e, n, r), n;
}
function yo(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), gl(n), n.fn !== null && (n.teardown = ln), ml(n), fl(n);
    }
  }
}
function Ps(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Bn(t);
}
var Bs, Ae = null, tn = null, P = null, Tr = null, U = null;
function Ni(e) {
  U = e;
}
function Yr(e) {
  var t = U = {
    reverted_values: new Map(U == null ? void 0 : U.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: U
  };
  for (const [n, r] of e != null ? e : []) t.reverted_values.set(n, r);
  return t;
}
function Is(e) {
  for (var t = U; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var L = null, ge = null, ae = null, Li = null, $r = /* @__PURE__ */ new Set(), cn = /* @__PURE__ */ new Set(), tr = !1, ir = null, Ir = null, Ns = 0;
var Qt = null, ui = 0, ko = 1, Nr = null, Oi = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), Yn = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), Ct = /* @__PURE__ */ new WeakMap(), $n = /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ new WeakMap(), vi = /* @__PURE__ */ new WeakMap(), Vn = /* @__PURE__ */ new WeakMap(), j = /* @__PURE__ */ new WeakSet(), Kt = class Ls {
  constructor() {
    nl(this, j), Q(this, "id", ko++), Q(this, "started", !1), Q(this, "linked", !0), Q(this, "prev", null), Q(this, "next", null), Q(this, "async_deriveds", /* @__PURE__ */ new Map()), Q(this, "current", /* @__PURE__ */ new Map()), Q(this, "previous", /* @__PURE__ */ new Map()), Q(this, "records", null), Q(this, "folded", []), F(this, Oi, /* @__PURE__ */ new Map()), F(this, ci, /* @__PURE__ */ new Map()), F(this, qe, /* @__PURE__ */ new Map()), F(this, Nt, []), F(this, Yn, null), F(this, Ot, /* @__PURE__ */ new Map()), F(this, Ct, []), F(this, $n, /* @__PURE__ */ new Set()), F(this, Sn, /* @__PURE__ */ new Set()), Q(this, "is_fork", !1), Q(this, "merged", null), Q(this, "merge_requests", /* @__PURE__ */ new Set()), F(this, vi, !1), F(this, Vn, !1), tn === null ? Ae = tn = this : (tn.next = this, this.prev = tn), tn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (M(j, this, Qn).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ne) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (M(j, this, Qn).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!ne) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || M(j, this, Qn).call(this, n)) return !1;
    for (var r = Ae; r !== null; r = r.next)
      if (!(r !== this && !f(vi, r))) {
        for (const i of f(qe, r).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    f($n, this).add(t), f(Sn, this).delete(t);
  }
  unskip_effect(t) {
    (f($n, this).delete(t) || !f(Sn, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => f($n, n).has(t)))) && this.revalidate_branch(t), f(Sn, this).add(t);
  }
  unskip_new_effect(t) {
    f(Sn, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & 24576) === 0 && !M(j, this, Qn).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, Ie), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, l = null) {
    var s = this.previous.get(t), a = Po(this, t);
    s === void 0 && (s = a == null ? void 0 : a.previous.get(t), s === void 0 && (t.v !== Se || (t.f & 4194306) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & un) !== 0,
      assigned: (t.f & dn) !== 0
    }), s !== void 0 && this.previous.set(t, s)), $t ? Is(t) : s !== void 0 && (U == null || U.reverted_values.set(t, s), U == null || U.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : hl(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & Qi) !== 0
    };
    if (this.current.set(t, o), Er) {
      var c;
      ((c = Pt) !== null && c !== void 0 ? c : Pt = /* @__PURE__ */ new Set()).add(t);
    }
    L == null || L.set(t, o), r && ti(), ge == null || ge.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && Bo(t, o), r || (Qt = null, ui = 0, this.mark(t, yt, l), Qt = null, Kl && lr.size > 0 && Lo === 0 && Oo());
  }
  deactivate() {
    P = Tr = L = ge = ae = null;
  }
  flush() {
    var t = Yr(this.previous);
    try {
      if (M(j, this, Bl).call(this), $r.size > 0) for (const n of $r)
        $r.delete(n), n.linked && !f(Vn, n) && M(j, n, Bl).call(n);
    } finally {
      Ns = 0, Li = null, ir = null, Ir = null, U = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    M(j, this, qs).call(this, f(ci, this));
    for (const n of this.async_deriveds.values()) n.reject(pt);
    M(j, this, Or).call(this), (t = f(Yn, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ne && (ee(vi, this, !0), M(j, this, Eo).call(this), this.linked && this.prev !== null && M(j, this, Mo).call(this));
  }
  increment(t) {
    var n;
    if (ne) {
      var r = (n = f(qe, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(qe, this).set(t, r + 1);
    }
  }
  decrement(t) {
    ne && (f(Nt, this).push(t), !f(Vn, this) && (ee(Vn, this, !0), Ft(() => {
      ee(Vn, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Oi, this).set(t, Xe != null && Xe.size ? Xe : null);
  }
  ondiscard(t) {
    f(ci, this).set(t, Xe != null && Xe.size ? Xe : null);
  }
  settled() {
    var t;
    return ((t = f(Yn, this)) !== null && t !== void 0 ? t : ee(Yn, this, ms())).promise;
  }
  static ensure() {
    if (P === null) {
      const t = P = new Ls();
      Tr === null && !tr && Ft(() => {
        t.started || t.flush();
      });
    }
    return P;
  }
  activate() {
    if (P = this, ae = this, Nr !== this.id && (Nr = null), !ne) {
      L = ge = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      L = ge = null;
      return;
    }
    L = new Map(this.current), ge = /* @__PURE__ */ new Map();
    for (let t = Ae; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && M(j, t, Rs).call(t, this)) this.folded.push(t);
        else for (const [n, r] of t.previous) !L.has(n) && ((n.f & 2) !== 0 || !n.equals(r.v)) && L.set(n, r);
  }
  get_record(t) {
    for (var n, r = (n = this.records) === null || n === void 0 ? void 0 : n.get(t), i = this.folded.length; r === void 0 && i--; ) {
      var l;
      r = (l = this.folded[i].records) === null || l === void 0 ? void 0 : l.get(t);
    }
    return r;
  }
  mark(t, n, r = null) {
    var i = t.reactions;
    if (i !== null) {
      var l = fr(), s = i.length;
      if (ui += s, ui > 1e5 && Qt === null && (Qt = /* @__PURE__ */ new Set()), Qt !== null) {
        if (Qt.has(t)) return;
        Qt.add(t);
      }
      for (var a = 0; a < s; a++) {
        var o = i[a], c = o.f;
        if (!(!l && o === X)) {
          var v = (c & yt) === 0;
          if (Kl && (c & 131072) !== 0)
            this.is_fork || (v && Pe(o, n), lr.add(o));
          else if ((c & 2) !== 0) {
            v && Pe(o, n);
            var h = o;
            ge == null || ge.delete(h), this.mark(h, Ie, r);
          } else if (v) {
            var d = o;
            (c & 16) !== 0 && Ke !== null && (Pe(d, n), Ke.add(d)), r !== null ? (Pe(d, n), r.push(d)) : this.schedule(d, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Li = t, ae !== null && ae !== this && t !== V) {
      M(j, this, Lr).call(this, t, (t.f & 2097152) !== 0 ? n : Ie);
      return;
    }
    if (Tr !== this && V === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        M(j, this, Lr).call(this, t, Ie);
        return;
      }
      n = Ie;
    }
    M(j, this, js).call(this, t, n);
  }
};
Bs = Kt;
function Pl() {
  if (!ne) return !1;
  if (this.is_fork) return !0;
  for (const e of f(qe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function Qn(e) {
  return f($n, this).has(e) || (e.f & 33554432) !== 0 && !f(Sn, this).has(e);
}
function So() {
  var e = [];
  for (const i of f(Ct, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, n = !1; t.parent !== null; ) {
        t = t.parent;
        var r = t.f;
        if ((r & 96) !== 0) {
          if ((r & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= bt;
        }
      }
      n || e.push(t);
    }
  return ee(Ct, this, []), e;
}
function Bl() {
  for (var e = this; e !== null; ) e = M(j, e, xo).call(e);
}
function xo() {
  var e;
  if (P = Tr = this, f(Nt, this).length > 0) {
    for (const u of f(Nt, this)) {
      var t, n = (t = f(qe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(qe, this).delete(u) : f(qe, this).set(u, n - 1);
    }
    f(Nt, this).length = 0;
  }
  if (U == null || U.derived_cache.clear(), ne && this.started && Nr !== this.id && M(j, this, Os).call(this, this.current.keys()), this.started = !0, Nr = this.id, f(Ot, this).size > 0) {
    for (const [u, m] of f(Ot, this)) M(j, this, js).call(this, u, m);
    f(Ot, this).clear();
  }
  this.activate();
  for (var r = ir = [], i = [], l = Ir = []; f(Ct, this).length > 0; ) {
    Ns++ > 1e3 && (M(j, this, Or).call(this), Ao());
    for (const u of M(j, this, So).call(this)) try {
      M(j, this, To).call(this, u, r, i);
    } catch (m) {
      throw Ri(u, !0), M(j, this, Pl).call(this) || this.discard(), m;
    }
    if (f(Ct, this).length > 0) {
      for (const u of i) f(Ct, this).push(u);
      for (const u of r) f(Ct, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (P = null, l.length > 0) {
    var s = Bs.ensure();
    for (const u of l) (u.f & 1024) === 0 && s.schedule(u, Ie);
  }
  if (ir = null, Ir = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, Ye).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, b) => m.id - b.id);
    if (this.merge_requests.clear(), u.length > 0) {
      M(j, this, bn).call(this, i), M(j, this, bn).call(this, r);
      for (var a = this, o = u.length; o--; ) {
        var c = u[o];
        c !== a && (M(j, c, Il).call(c, a), a = c);
      }
      return a;
    }
  }
  if (M(j, this, Pl).call(this)) {
    M(j, this, bn).call(this, i), M(j, this, bn).call(this, r);
    for (const u of f($n, this)) Ri(u);
    return l.length > 0 ? P : null;
  }
  const v = M(j, this, $o).call(this);
  if (v)
    return M(j, this, bn).call(this, i), M(j, this, bn).call(this, r), M(j, v, Il).call(v, this), v;
  if (ne && cn.size > 0)
    for (const u of cn) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  M(j, this, Ds).call(this, !0), M(j, this, qs).call(this, f(Oi, this));
  var h = Er, d = Pt;
  try {
    Er = !0;
    var g = Ll(i);
    _e && Nl !== null && Nl(), Ll(r, g);
  } finally {
    Er = h, Pt = d;
  }
  (e = f(Yn, this)) === null || e === void 0 || e.resolve();
  var _ = P;
  if (f(qe, this).size === 0 && (f(Ct, this).length === 0 || _ !== null) && M(j, this, Or).call(this), ne && this.commit_writes(), _ !== null && U !== null)
    for (const [u, m] of U.reverted_values) {
      var w;
      ((w = _.previous.get(u)) === null || w === void 0 ? void 0 : w.wv) !== m.wv && U.reverted_values.delete(u);
    }
  return _;
}
function Os(e) {
  if (ne) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const s of t) {
      var r = s.reactions;
      if (r !== null)
        for (const a of r) {
          var i = a.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && Pe(a, Ie), t.add(a);
            continue;
          }
          var l = a;
          n.has(l) || (n.add(l), (i & 155648) === 0 && !this.is_skipped(l) && this.schedule(l, Ie));
        }
    }
  }
}
function To(e, t, n) {
  e.f ^= bt;
  for (var r = e.first; r !== null; ) {
    var i = r.f, l = (i & 96) !== 0;
    if (!(l && (i & 1024) !== 0 || (i & 139264) !== 0 || M(j, this, Qn).call(this, r)) && r.fn !== null) {
      l ? r.f ^= bt : (i & 4) !== 0 ? t.push(r) : ne && (i & 16777224) !== 0 ? n.push(r) : ni(r) && Bn(r);
      var s = r.first;
      if (s !== null) {
        r = s;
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
function $o() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && M(j, this, Rs).call(this, e)) return e;
  return null;
}
function Rs(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Il(e) {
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
    var n, r, i, l = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, c), (i = e.records) === null || i === void 0 || i.delete(o), Gr(o, l);
  }
  if (e.async_deriveds.clear(), f(qe, e).size > 0) {
    for (const [o, c] of f(qe, e)) {
      var s;
      f(qe, this).set(o, ((s = f(qe, this).get(o)) !== null && s !== void 0 ? s : 0) + c);
    }
    f(qe, e).clear();
  }
  if (f(Nt, e).length > 0) {
    for (const o of f(Nt, e)) f(Nt, this).push(o);
    f(Nt, e).length = 0;
  }
  if (f(Ot, e).size > 0) {
    for (const [o, c] of f(Ot, e)) M(j, this, Lr).call(this, o, c);
    f(Ot, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, M(j, e, Or).call(e);
}
function Lr(e, t) {
  (t === 2048 || f(Ot, this).get(e) !== 2048) && f(Ot, this).set(e, t);
}
function bn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (yt | Ie);
    r !== 0 && (M(j, this, Lr).call(this, n, n.dv === null ? Ie : r), Pe(n, bt));
  }
}
function Eo() {
  if (ne) {
    for (let i = Ae; i !== null; i = i.next)
      if (i !== this) {
        var e = i.id < this.id, t = [];
        for (const [l, s] of this.current) {
          var n = i.current.get(l);
          if (n !== void 0)
            if (e && s.v !== n.v && !n.async) i.current.set(l, s);
            else continue;
          t.push(l);
        }
        if (!(!i.started || i.current.size === 0)) {
          var r = !0;
          for (const l of i.current.keys()) if (!this.current.has(l)) {
            r = !1;
            break;
          }
          r && e ? i.discard() : t.length > 0 && (M(j, i, Os).call(i, t), $r.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function qs(e) {
  ri(() => {
    for (const [n, r] of e) {
      if (r === null) {
        n(this);
        continue;
      }
      var t = Yr();
      for (const [i, l] of r) t.reverted_values.has(i) && t.reverted_values.set(i, l);
      try {
        n(this);
      } finally {
        U = t.parent;
      }
    }
  }), e.clear();
}
function js(e, t) {
  (e.f & 2048) === 0 && Pe(e, t), f(Ct, this).push(e);
}
function Ds(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [l, s] of t) {
      if ((l.f & 16386) === 0) {
        var n = (l.f & 4194304) !== 0 && qi(s) && !qi(l);
        if (e && !n && (fa(l, s), (l.f & 4194304) !== 0))
          for (let a = Ae; a !== null; a = a.next) {
            var r;
            if (a !== this && !(!((r = a.records) === null || r === void 0) && r.has(l))) {
              var i;
              (i = a.async_deriveds.get(l)) === null || i === void 0 || i.reject(pt);
            }
          }
        wu(l);
      }
      Gr(l, s);
    }
  }
}
function Mo() {
  if (ne) {
    var e = this.prev, t = Ae;
    e.next = this.next, this.next === null ? tn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Ae = this, this.id = t.id - 1;
  }
}
function Or() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Ae = t : e.next = t, t === null ? tn = e : t.prev = e, this.linked = !1, M(j, this, Ds).call(this);
  }
}
var Nl = null;
function il(e) {
  var t = tr, n = ae !== P ? ae : null;
  tr = !0;
  try {
    var r;
    for (e && (il(), r = e()); ; ) {
      if (vo(), P === null) return r;
      P.flush();
    }
  } finally {
    tr = t, ae = n;
  }
}
function Ao() {
  if (0) {
    var e;
    for (const r of P.current.keys()) {
      var t;
      for (const [i, l] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    lo();
  } catch (r) {
    mt(r, Li);
  }
}
var Er = !1, Pt = null, Ke = null, Xe = null;
function Co(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Ll(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && !(P != null && P.is_skipped(i)) && !Co(i) && ni(i)) {
      Ke = /* @__PURE__ */ new Set();
      var l = ar;
      if (Bn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Zs(i), (Ke == null ? void 0 : Ke.size) > 0) {
        var s = U;
        t !== null && Yr(t);
        var a = Xe;
        Xe = new Map(t);
        try {
          for (const v of Ke) {
            if ((v.f & 24576) !== 0 || P != null && P.is_skipped(v)) continue;
            const h = [v];
            let d = v.parent;
            for (; d !== null; )
              Ke.has(d) && (Ke.delete(d), h.push(d)), d = d.parent;
            for (let g = h.length - 1; g >= 0; g--) {
              const _ = h[g];
              (_.f & 24576) !== 0 || P != null && P.is_skipped(_) || Bn(_);
            }
          }
        } finally {
          Xe = a, Ke == null || Ke.clear(), U = s;
        }
      }
      if (ar !== l && P !== null && Pt !== null) for (const v of Pt) {
        var o = P.current.get(v);
        if (o !== void 0 && o.wv > l) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(v, o);
        }
      }
    }
    Pt == null || Pt.clear();
  }
  return Ke = null, t;
}
function Po(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Bo(e, t) {
  ti(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | un : e.f & ~un, (e.f & 2) !== 0 && (e.f |= dn, vr(e));
}
function Io(e) {
  var t = L, n = ge, r = ae;
  L = ge = ae = null;
  try {
    e();
  } finally {
    L = t, ge = n, ae = r;
  }
}
function Ri(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    Pe(e, bt);
    for (var n = e.first; n !== null; )
      Ri(n, t), n = n.next;
  }
}
function Ol(e, t) {
  return e.label = t, No(e.v, t), e;
}
function No(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Va];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var lr = /* @__PURE__ */ new Set();
var Lo = 0;
function sr(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: ys,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const n = sr(e, t);
  return ia(n), n;
}
// @__NO_SIDE_EFFECTS__
function ll(e, t = !1, n = !0) {
  const r = sr(e);
  if (t || (r.equals = Ss), el && n && be !== null && be.l !== null) {
    var i, l;
    ((l = (i = be.l).s) !== null && l !== void 0 ? l : i.s = []).push(r);
  }
  return r;
}
function Mr(e) {
  V !== null && (!lt || (V.f & 131072) !== 0) && fr() && (V.f & 4325394) !== 0 && (ot === null || !ot.has(e)) && uo();
}
function I(e, t, n = !1) {
  return Mr(e), Jt(e, t, n);
}
function Jt(e, t, n = !1) {
  let r = n ? Bt(t) : t;
  return Rr(e, r, Ir);
}
function Rr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = L == null ? void 0 : L.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var l = Kt.ensure();
    if ((e.f & 67110914) === 2050 && Xr(e), l.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || X !== null))
      var s, a, o;
    fr() && X !== null && (X.f & 1024) !== 0 && (X.f & 96) === 0 && (Ue === null ? cu([e]) : Ue.push(e));
  } else $t && Is(e);
  return t;
}
function Oo() {
  Io(Ro);
}
function Ro() {
  for (const e of lr) {
    (e.f & 1024) !== 0 && Pe(e, Ie);
    let t;
    try {
      t = ni(e);
    } catch (n) {
      t = !0;
    }
    t && Bn(e);
  }
  lr.clear();
}
function Rl(e) {
  Jt(e, e.v + 1);
}
var qo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function fi(e) {
  var t;
  return ((t = L == null ? void 0 : L.get(e)) !== null && t !== void 0 ? t : e).v;
}
function ql(e) {
  var t, n = $t && e.wv <= ei ? U == null ? void 0 : U.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : L == null ? void 0 : L.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Bt(e) {
  if (typeof e != "object" || e === null || kr in e || bs in e) return e;
  const t = gs(e);
  if (t !== Da && t !== Ka) return e;
  var n = /* @__PURE__ */ new Map(), r = _s(e), i = /* @__PURE__ */ le(0), l = null, s = an, a = (d) => {
    if (an === s) return d();
    var g = V, _ = an;
    tt(null), Jl(s);
    var w = d();
    return tt(g), Jl(_), w;
  };
  r && n.set("length", /* @__PURE__ */ le(e.length, l));
  var o = "";
  let c = !1;
  function v(d) {
    if (!c) {
      c = !0, o = d, Ol(i, `${o} version`);
      for (const [g, _] of n) Ol(_, jo(o, g));
      c = !1;
    }
  }
  var h = (d, g) => a(() => {
    var _ = g != null && g.writable ? g.value : Se, w = /* @__PURE__ */ le(_, l);
    try {
      w.v = Bt(_);
    } catch (u) {
    }
    return w;
  });
  return new Proxy(e, {
    defineProperty(d, g, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && ao(), Mr(i);
      var w = n.get(g);
      return w === void 0 ? a(() => {
        var u = /* @__PURE__ */ le(_.value, l);
        return n.set(g, u), u;
      }) : Jt(w, _.value, !0), !0;
    },
    deleteProperty(d, g) {
      Mr(i);
      var _ = n.get(g);
      return _ === void 0 && g in d && (_ = h(g, en(d, g)), n.set(g, _)), _ !== void 0 && (Jt(_, Se), Rl(i)), !0;
    },
    get(d, g, _) {
      var w;
      if (g === kr) return e;
      var u = n.get(g), m = g in d;
      if (u === void 0 && (!m || !((w = en(d, g)) === null || w === void 0) && w.writable) && (u = a(() => {
        var T = Bt(m ? d[g] : Se), x = /* @__PURE__ */ le(T, l);
        return x;
      }), n.set(g, u)), u !== void 0) {
        var b = p(u);
        return b === Se ? void 0 : b;
      }
      return Reflect.get(d, g, _);
    },
    getOwnPropertyDescriptor(d, g) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, d, g);
      var w = Reflect.getOwnPropertyDescriptor(d, g), u = n.get(g);
      if (u !== void 0) {
        var m = p(u);
        if (m === Se) return;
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
    has(d, g) {
      var _;
      if (g === kr) return !0;
      var w = n.get(g), u = w === void 0 && Reflect.has(d, g);
      return w !== void 0 || (X !== null || V !== null) && (!u || !((_ = en(d, g)) === null || _ === void 0) && _.writable) ? (w === void 0 && (w = a(() => {
        var m = u ? Bt(d[g]) : Se, b = /* @__PURE__ */ le(m, l);
        return b;
      }), n.set(g, w)), p(w) !== Se) : u;
    },
    set(d, g, _, w) {
      Mr(i);
      var u = n.get(g), m = g in d;
      if (r && g === "length") for (var b = _; b < fi(u); b += 1) {
        var T = n.get(b + "");
        T === void 0 && b in d && (T = h(b + "", en(d, b)), n.set(b + "", T)), T !== void 0 && Jt(T, Se);
      }
      var x = en(d, g);
      if (u === void 0)
        (!m || x != null && x.writable) && (u = h(g, x), Jt(u, Bt(_)), n.set(g, u));
      else {
        m = fi(u) !== Se;
        var q = a(() => Bt(_));
        Jt(u, q);
      }
      if (x != null && x.set && x.set.call(w, _), !m) {
        if (r && typeof g == "string") {
          var G = n.get("length"), K = Number(g);
          Number.isInteger(K) && K >= fi(G) && Jt(G, K + 1);
        }
        Rl(i);
      }
      return !0;
    },
    ownKeys(d) {
      p(i);
      var g = Reflect.ownKeys(d).filter((u) => {
        var m = n.get(u);
        return m === void 0 || ql(m) !== Se;
      });
      for (var [_, w] of n) ql(w) !== Se && !(_ in d) && g.push(_);
      return g;
    },
    setPrototypeOf() {
      oo();
    }
  });
}
function jo(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : qo.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var jl, Do;
var Ks = Ts, Gs = Ts;
function Ko() {
  if (jl === void 0) {
    jl = window, Do = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ks = en(t, "firstChild").get, Gs = en(t, "nextSibling").get, Al(e) && (e[Pi] = void 0, e[Ci] = null, e[Ua] = void 0, e.__e = void 0), Al(n) && (n[Sr] = void 0);
  }
}
function qr() {
  return k ? k.createText("") : document.createTextNode("");
}
function vn() {
  return k ? k.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
  return k ? k.getFirstChild(e) : Ks.call(e);
}
// @__NO_SIDE_EFFECTS__
function St(e) {
  return k ? k.getNextSibling(e) : Gs.call(e);
}
function C(e, t) {
  if (!J) return /* @__PURE__ */ qt(e);
  var n = /* @__PURE__ */ qt(te);
  if (n === null) n = ut(te, qr());
  else if (t && xt(n) !== 3) {
    var r = qr();
    return _n(n, r), je(r), r;
  }
  return t && al(n), je(n), n;
}
function Ln(e, t = !1) {
  if (!J) {
    var n = /* @__PURE__ */ qt(e);
    return Wo(n) && gn(n) === "" ? /* @__PURE__ */ St(n) : n;
  }
  if (t) {
    if (xt(te) !== 3) {
      var r = qr();
      return te && _n(te, r), je(r), r;
    }
    al(te);
  }
  return te;
}
function Ce(e, t = !1) {
  if (!J) return /* @__PURE__ */ qt(e);
  var n = C(e, t);
  return A(e), n;
}
function S(e, t = 1, n = !1) {
  let r = J ? te : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ St(r);
  if (!J) return r;
  if (n) {
    if (xt(r) !== 3) {
      var l = qr();
      return r === null ? i && zo(i, l) : _n(r, l), je(l), l;
    }
    al(r);
  }
  return je(r), r;
}
function sl(e) {
  if (k) {
    for (var t = k.getFirstChild(e); t !== null; ) {
      var n = k.getNextSibling(t);
      k.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function Ws() {
  return !ne && Xe === null ? !1 : (X.f & Yi) !== 0;
}
function zs(e, t, n) {
  return k ? k.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function fn() {
  return k ? k.createFragment() : document.createDocumentFragment();
}
function Go(e = "") {
  return k ? k.createComment(e) : document.createComment(e);
}
function Js(e, t, n = "") {
  if (k) {
    k.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function al(e) {
  if (k || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && xt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Wo(e) {
  return k ? !!e && xt(e) === 8 : e instanceof Comment;
}
function xt(e) {
  if (e != null) {
    if (k) {
      const t = k.getNodeType(e);
      return Ya[t];
    }
    return e.nodeType;
  }
}
function ol(e) {
  return k ? "" : e.nodeName;
}
function Hs(e) {
  return k ? k.getLastChild(e) : e.lastChild;
}
function Fs(e) {
  return k ? k.getParent(e) : e.parentNode;
}
function ut(e, t) {
  return k ? (k.insert(e, t, null), t) : e.appendChild(t);
}
function _n(e, t) {
  if (k) {
    var n = k.getParent(e);
    k.insert(n, t, e);
    return;
  }
  e.before(t);
}
function zo(e, t) {
  if (k) {
    var n = k.getParent(e), r = k.getNextSibling(e);
    k.insert(n, t, r);
    return;
  }
  e.after(t);
}
function ul(e) {
  if (k) {
    k.remove(e);
    return;
  }
  e.remove();
}
function Jo(e, t) {
  return k ? (k.remove(t), t) : e.removeChild(t);
}
function Ho(e, t) {
  if (k) {
    k.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function gn(e) {
  return k ? k.getText(e) : e.nodeValue;
}
function Vs(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function Fo(e, t) {
  if (k) {
    Vs(k, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function Vo(e, t) {
  if (k) {
    Vs(k, e, "checked", t);
    return;
  }
  e.checked = t;
}
function Qr(e, t) {
  return k ? k.getAttribute(e, t) : e.getAttribute(t);
}
function Us(e, t) {
  if (k) {
    k.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Dl(e, t) {
  return k ? k.hasAttribute(e, t) : e.hasAttribute(t);
}
function Uo(e, t) {
  k && xs("innerHTML"), e.innerHTML = t;
}
function Xo(e, t) {
  return k && xs("importNode"), document.importNode(e, t);
}
function Xs(e, t, n, r) {
  if (k) {
    k.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function Yo(e, t, n, r) {
  if (k) {
    k.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function Qo(e, t, n) {
  e.classList.toggle(t, n);
}
function Zo(e) {
  var t = X;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  mt(e, t);
}
function mt(e, t) {
  if (e === Ht) throw e;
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
function eu(e) {
  X === null && (V === null && io(e), ro()), $t && no(e);
}
function tu(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Tt(e, t) {
  var n = X;
  n !== null && (n.f & 8192) !== 0 && (e |= Xi);
  var r = {
    ctx: be,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | yt | 512,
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
    r: k
  }, i = r;
  if ((e & 4) !== 0)
    ir !== null ? ir.push(r) : Kt.ensure().schedule(r, yt);
  else if (t !== null) {
    try {
      Bn(r);
    } catch (a) {
      throw Ne(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Fr));
  }
  if (i !== null && (i.parent = n, n !== null && tu(i, n), V !== null && (V.f & 2) !== 0 && (e & 64) === 0)) {
    var l, s = V;
    ((l = s.effects) !== null && l !== void 0 ? l : s.effects = []).push(i);
  }
  return r;
}
function nu() {
  return V !== null && !lt;
}
function cl(e) {
  const t = Tt(8, null);
  return Pe(t, bt), t.teardown = e, t;
}
function We(e) {
  eu("$effect");
  var t = X.f;
  if (!V && (t & 32) !== 0 && be !== null && !be.i) {
    var n, r = be;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return Ys(e);
}
function Ys(e) {
  return Tt(4 | Ja, e);
}
var Kl = !1;
function ru(e) {
  Kt.ensure();
  const t = Tt(64 | Nn, e);
  return () => {
    Ne(t);
  };
}
function iu(e) {
  Kt.ensure();
  const t = Tt(64 | Nn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? On(t, () => {
      Ne(t), r(void 0);
    }) : (Ne(t), r(void 0));
  });
}
function lu(e) {
  return Tt(4, e);
}
function su(e) {
  return Tt(Qi | Nn, e);
}
function vl(e, t = 0) {
  return Tt(8 | t, e);
}
function Ee(e, t = [], n = [], r = []) {
  ho(r, t, n, (i) => {
    Tt(8, () => {
      e(...i.map(p));
    });
  });
}
function Zr(e, t = 0) {
  var n = Tt(16 | t, e);
  return n;
}
function Je(e) {
  return Tt(32 | Nn, e);
}
function Qs(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = $t, r = ei, i = U, l = V;
    zl(!0), tt(null);
    try {
      t.call(null);
    } catch (s) {
      mt(s, e.parent);
    } finally {
      zl(n, r), Ni(i), tt(l);
    }
  }
}
function fl(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    gl(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Ne(n, t), n = r;
  }
}
function au(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Ne(t), t = n;
  }
}
function Ne(e, t = !0) {
  var n = !1, r = _e ? jt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (ou(e.nodes.start, e.nodes.end), n = !0), e.f |= Ai, fl(e, t && !n), ml(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const s of i) s.stop();
    Qs(e);
  } finally {
    _e && Dt(r);
  }
  e.f ^= Ai, e.f |= ws;
  var l = e.parent;
  l !== null && l.first !== null && Zs(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ou(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ St(e);
    ul(e), e = n;
  }
}
function Zs(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function On(e, t, n = !0) {
  var r = [];
  e.f |= 256, ea(e, r, !0);
  var i = () => {
    n && Ne(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var s = U, a = () => {
      if (!--l) {
        var c = U;
        try {
          s && (s.derived_cache.clear(), Ni(s)), i();
        } finally {
          s && Ni(c);
        }
      }
    };
    for (var o of r) o.out(a);
  } else i();
}
function ea(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= Xi;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r) (a.is_global || n) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var l = i.next;
      if ((i.f & 64) === 0) {
        var s = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        ea(i, t, s ? n : !1);
      }
      i = l;
    }
  }
}
function jr(e) {
  e.f &= -257, ta(e, !0);
}
function ta(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= Xi;
    var r = ne && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && Kt.ensure().schedule(e, Ie);
    for (var i = e.first; i !== null; ) {
      var l = i.next, s = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      ta(i, s ? t : !1), i = l;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a) (o.is_global || t) && o.in();
  }
}
function dl(e, t) {
  if (e.nodes) {
    var n = _e ? jt(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var l = r === i ? null : /* @__PURE__ */ St(r);
        ut(t, r), r = l;
      }
    } finally {
      _e && Dt(n);
    }
  }
}
var di = null;
function Gl(e) {
  J && /* @__PURE__ */ qt(e) !== null && sl(e);
}
var Wl = !1;
function na() {
  Wl || (Wl = !0, Xs(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[er]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Dr(e) {
  var t = V, n = X;
  tt(null), kt(null);
  try {
    return e();
  } finally {
    tt(t), kt(n);
  }
}
function uu(e, t, n, r = n) {
  e.addEventListener(t, () => Dr(n));
  const i = e[er];
  i ? e[er] = () => {
    i(), r(!0);
  } : e[er] = () => r(!0), na();
}
var $t = !1, ei = 0;
function zl(e, t = ar) {
  $t = e, ei = t;
}
var ra = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, V = null, lt = !1;
function tt(e) {
  V = e;
}
var X = null;
function kt(e) {
  X = e;
}
var ot = null;
function ia(e) {
  if (V !== null && (!ne && (V.f & 2097152) !== 0 || (V.f & 2) !== 0)) {
    var t;
    ((t = ot) !== null && t !== void 0 ? t : ot = /* @__PURE__ */ new Set()).add(e);
  }
}
var me = null, ze = 0, Rt = null, Ue = null;
function cu(e) {
  Ue = e;
}
var ar = 1, rn = 0, an = rn;
function Jl(e) {
  an = e;
}
var wt = 0, xe = null, or = 0;
function ti() {
  wt !== 0 && (xe == null || xe.clear(), or++);
}
function vu() {
  wt = 0, xe = null;
}
function fu(e) {
  if (xe !== null) {
    var t = xe.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function du(e, t, n) {
  xe !== null && n === or && xe.set(e, {
    entry: t,
    wv: t.wv
  });
}
function hl(e = !1) {
  return e || ti(), ++ar;
}
function la(e) {
  var t;
  return L === null ? (rr(e), e.wv) : (e.f & 2) !== 0 ? Br(e).wv : ((t = L.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Kr(e, t) {
  if (e !== null) {
    if (wt !== 0 && L !== null) {
      var n;
      wt += t.length, wt > 1e5 && ((n = xe) !== null && n !== void 0 || (xe = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (la(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function pl(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (la(i) > t) return !0;
      continue;
    }
    var l = i;
    if (L === null ? rr(i) : l = Br(i), l.wv > t) {
      if (l === i ? (i.f & 67108864) !== 0 : !("dv" in l)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(l)) continue;
      if (pl(l.deps, t, n)) return !0;
      n.add(l);
    }
  }
  return !1;
}
function sa(e) {
  return (e.f & 4194320) !== 0 && (ae == null ? void 0 : ae.get_record(e)) || e;
}
function ni(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (pl(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = sa(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (L === null) {
      var l = wt !== 0, s = or;
      if (l && (wt += i.length, wt > 1e5)) {
        var a;
        if ((a = xe) !== null && a !== void 0 || (xe = /* @__PURE__ */ new Map()), (t & 512) === 0 && xe.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var v = r[o];
        if (rr(v), v.wv !== i[o]) return !0;
      }
      l && (t & 514) === 2 && s === or && (xe == null || xe.set(e, null));
    } else if (!Kr(r, i)) return !0;
  }
  return (t & 512) !== 0 && Pe(e, bt), !1;
}
function aa(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!ne && ot !== null && ot.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if ((l.f & 2) !== 0) {
        var s, a = l;
        if ((s = n) !== null && s !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), aa(a, t, n);
      } else t === l && P.schedule(t, n === void 0 ? yt : Ie);
    }
}
var Te = null, ct = !1;
function Vt(e) {
  ct && e && Dr(() => e.abort(Bi));
}
function Gr(e, t, n = !1) {
  if (!(!ct || !(t != null && t.ac))) {
    for (var r = Ae; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === ae || _l(P, r)))) return;
    }
    Vt(t.ac), t.ac = null;
  }
}
function hu(e, t) {
  var n, r = P, i = (t & 2) !== 0;
  if (!(i && $t)) {
    var l = r === null || !r.is_fork;
    Gr(e, ae == null || (n = ae.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? L === null || l && qi(e) : l) && Vt(e.ac);
    for (var s = Ae; s !== null; s = s.next) {
      var a;
      _l(r, s) && Gr(e, (a = s.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function oa(e) {
  Vt(e.ac), e.ac = Te;
}
function qi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function _l(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (L === null || t.previous.size === 0 || e.folded.includes(t));
}
function gl(e) {
  if (!ct || (e.f & 134217728) === 0) return !1;
  e.f ^= Ha, Vt(e.ac), e.ac = null;
  for (var t = Ae; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (Vt(r.ac), r.ac = null);
  }
  return !0;
}
function pu(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ae !== null && ae === P;
}
function ua(e) {
  const t = P;
  var n = me, r = ze, i = Rt, l = Ue, s = V, a = ot, o = be, c = lt, v = an, h = e.f;
  me = null, ze = 0, Rt = null, Ue = null, V = (h & 96) === 0 ? e : null, ot = null, Pn(e.ctx), lt = !1, an = ++rn;
  var d = Te;
  Te = null, ct && (h & 134217728) !== 0 && hu(e, h);
  try {
    e.f |= Cl;
    var g = e.fn, _ = g();
    if (e.f |= Yi, Hl(e, h, _, !1), fr() && Ue !== null && !lt && (me !== null || ze > 0) && (e.f & 6146) === 0) for (var w = 0; w < Ue.length; w++) aa(Ue[w], e);
    if (s !== null && s !== e) {
      if (rn++, s.deps !== null) for (let b = 0; b < r; b += 1) s.deps[b].rv = rn;
      if (n !== null) for (const b of n) b.rv = rn;
      Ue !== null && (l === null ? l = Ue : l.push(...Ue));
    }
    return _;
  } catch (b) {
    var u = b;
    try {
      u = Zo(b);
    } finally {
      Hl(e, h, u, u === b);
    }
    return u;
  } finally {
    var m = Te == null ? void 0 : Te.signal;
    ct && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (P !== null) {
        const b = Ye(t);
        b !== P && b.linked && !b.is_fork && P.merge_requests.add(b);
      }
    }), e.f ^= Cl, me = n, ze = r, Rt = i, Ue = l, V = s, ot = a, Pn(o), lt = c, an = v, Te = d;
  }
}
function Hl(e, t, n, r) {
  var i = e.deps, l = ze + (me === null ? 0 : me.length), s = e.dv;
  if ((e.f & 16384) !== 0) {
    Vt(Te);
    return;
  }
  if (ct && Te !== null && (e.f & 134217728) === 0 && (Vt(Te), Te = null), (t & 2) !== 0 && $t) {
    for (var a = 0, o = 0; o < l; o++) {
      var c = o < ze ? i[o] : me[o - ze];
      a = Math.max(a, ga(c));
    }
    ra = {
      v: n,
      wv: a,
      e: r,
      assigned: (t & dn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && L === null && Ae !== null && Ae.next !== null && va(e, t), me === null && L === null && s !== null && l === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < l; v++) s[v] = i[v].wv;
    s.length !== l && (s.length = l), (t & 2) !== 0 && ca(e, n, r), ct && (e.ac || Te) && oa(e);
    return;
  }
  _u(e, t, l, n, r);
}
function ca(e, t, n) {
  var r = e.f & ~dn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = hl(!0), r = n ? r | un : r & ~un), e.f = r, vr(e);
}
function _u(e, t, n, r, i) {
  var l = pu(t);
  if (L !== null && (t & 2) !== 0) {
    var s = L.get(e);
    s !== void 0 && s.wv !== e.wv && (l = !0);
  }
  var a = e.deps, o = a;
  if (me !== null || ze !== (a == null ? void 0 : a.length)) {
    var c;
    o = ze === 0 ? me : a.slice(0, ze).concat((c = me) !== null && c !== void 0 ? c : []);
  }
  for (var v = !l && L === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var d = o[h];
    v[h] = gu(d), L !== null && (t & 2) !== 0 && (v[h] !== d.wv || (d.f & 1026) === 2) && (l = !0);
  }
  v.length !== n && (v.length = n), !l && L !== null && (t & 2) !== 0 && va(e, t);
  var g = l || da(e), _ = nu() && (e.f & 512) !== 0, w = e.edges;
  if (l && w !== null) {
    if (me !== null) {
      e.edges = w = w.slice();
      for (d of me) if (!In.call(w, d)) {
        var u, m;
        w.push(d), _ && ((m = (u = d).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!g && w === a) {
    if (w !== null) for (h = ze; h < w.length; h++) Wr(e, w[h]);
    if (_ && me !== null) {
      var b, T;
      for (d of me) ((T = (b = d).reactions) !== null && T !== void 0 ? T : b.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var x, q = new Set(o);
    if (g) for (var G = Ae; G !== null; G = G.next) {
      var K, W;
      for (d of (K = (W = G.records) === null || W === void 0 || (W = W.get(e)) === null || W === void 0 ? void 0 : W.deps) !== null && K !== void 0 ? K : []) q.add(d);
    }
    var ue = g ? Array.from(q) : o;
    for (d of (x = w) !== null && x !== void 0 ? x : []) q.delete(d) || Wr(e, d);
    if (_) {
      var fe, se;
      for (d of q) ((se = (fe = d).reactions) !== null && se !== void 0 ? se : fe.reactions = []).push(e);
    }
    e.edges = ue;
  }
  if (l) {
    var he, Y = ae;
    ((he = Y.records) !== null && he !== void 0 ? he : Y.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: mu(e, Y, r, i),
      ac: Te
    } : {
      deps: o,
      dv: v,
      ac: Te
    });
  } else if (e.deps = o, e.dv = v, ct && (e.ac || Te) && oa(e), (t & 2) !== 0) {
    var y;
    ca(e, r, i), ae == null || (y = ae.records) === null || y === void 0 || y.delete(e);
  }
}
function va(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = ct ? e.ac : null, l = i !== null && P !== null && P.is_fork && !i.signal.aborted, s = Ae; s !== null; s = s.next) {
      var a;
      if (s !== ae && !(!((a = s.records) === null || a === void 0) && a.has(e)) && (i === null || l || _l(P, s))) {
        var o, c, v;
        (o = r) !== null && o !== void 0 || (r = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((v = (c = s).records) !== null && v !== void 0 ? v : c.records = /* @__PURE__ */ new Map()).set(e, r);
      }
    }
    l && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function gu(e) {
  var t;
  if (L === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = ge.get(e);
    return r !== void 0 ? r.wv : (n = Rt == null ? void 0 : Rt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = L.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function mu(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return hl(!0);
}
function fa(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | un : r.f & ~un) & ~dn, vr(r);
  }
  ct && Vt(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function da(e) {
  for (var t = Ae; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function wu(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || da(e))) {
    for (var r of t) (n === null || !In.call(n, r)) && Wr(e, r);
    e.edges = n;
  }
}
function ha(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  In.call(r, t) || r.push(t);
}
function Wr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = qa.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (me === null || !In.call(me, t))) {
    var l = t;
    if ((l.f & 512) !== 0 && (l.f ^= 512, ge == null || ge.delete(l)), l.v !== Se && vr(l), ct && gl(l)) {
      var s;
      ti(), Pe(l, yt), l.dv = null;
      for (var a = Ae; a !== null; a = a.next) (s = a.records) === null || s === void 0 || s.delete(l);
      ge == null || ge.delete(l);
    }
    yo(l), ml(l);
  }
}
function ml(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Wr(e, t[n]);
}
function Bn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Pe(e, bt);
    var n = X;
    X = e;
    var r = _e ? jt(e.r) : null;
    if (0)
      var i, l, s;
    try {
      (t & 16777232) !== 0 ? au(e) : fl(e), Qs(e);
      var a = ua(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = ar, 0)
        for (var o of e.edges) ;
    } finally {
      X = n, _e && Dt(r);
    }
  }
}
async function bu() {
  if (ne) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), il();
}
function p(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  di == null || di.add(e);
  var i = null;
  if (V !== null && !lt && !(X !== null && (X.f & 16384) !== 0) && (ot === null || !ot.has(e))) {
    r = n && (e.f & 512) === 0 && (V.f & 512) !== 0;
    var l = V.deps;
    if ((V.f & 2097152) !== 0)
      e.rv < rn && (e.rv = rn, me === null && l !== null && l[ze] === e ? ze++ : me === null ? me = [e] : me.push(e));
    else {
      i = V;
      var s = V.edges;
      (s === null || !In.call(s, e)) && (V.edges = s === null ? [e] : [...s, e]), ha(e, V);
    }
  }
  if (0) {
    if (!lt && ae === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !lt && tracing_expressions !== null && V !== null && tracing_expressions.reaction === V && !e.trace) {
      if (a)
        var o, c;
    }
  }
  if ($t) {
    var v = _a(e);
    if (v !== void 0) {
      if (v.e) throw v.v;
      return v.v;
    }
  }
  var h;
  if (n) {
    var d = e, g = (d.f & Yi) === 0;
    if (r && (d.f |= 512), (t & 512) === 0 && !g && wt === 0) {
      wt = 1;
      try {
        L === null ? rr(d) : h = Br(d);
      } finally {
        vu();
      }
    } else L === null ? rr(d) : h = Br(d);
    if (h !== void 0 && (d.f & 512) === 0 && V !== null && !lt && (V.f & 2097152) !== 0) {
      var _, w = ((_ = Rt) !== null && _ !== void 0 ? _ : Rt = /* @__PURE__ */ new Map()).get(d);
      Rt.set(d, w === void 0 || w === h.wv ? h.wv : -1);
    }
    r && !g && (Ps(d), pa(d));
  } else L !== null && (h = L.get(e));
  if (i !== null && yu(i, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function yu(e, t, n) {
  var r = sa(e), i = r.deps;
  r.dv !== null && (i === null || !In.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function pa(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ha(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ps(t), pa(t));
}
function _a(e) {
  var t, n, r, i = e.wv > ei || U == null ? void 0 : U.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var l = e, s = (U != null ? U : Yr()).derived_cache, a = s.get(l);
  if (a !== void 0) return a;
  var o = i != null ? i : L == null ? void 0 : L.get(l), c = o === void 0 ? (l.f & dn) !== 0 : o.assigned, v = o === void 0 && !c ? l.dv : null, h = (t = l.deps) !== null && t !== void 0 ? t : [], d = c || v !== null, g = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : h.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: l.v,
    wv: l.wv,
    e: (l.f & 8388608) !== 0,
    assigned: (l.f & 67108864) !== 0
  });
  for (var _ = 0; d && _ < g; _++) {
    var w = ga(h[_]);
    d = v === null ? w <= o.wv : w === v[_];
  }
  return d ? a = o : (Xr(l), a = ra, o.wv < a.wv && !o.e && !a.e && l.equals.call(o, a.v) && (a.wv = o.wv)), s.set(l, a), a;
}
function ga(e) {
  var t, n;
  return ((t = (n = _a(e)) !== null && n !== void 0 ? n : L == null ? void 0 : L.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function ri(e) {
  var t = lt;
  try {
    return lt = !0, e();
  } finally {
    lt = t;
  }
}
var ku = [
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
], vv = [
  ...ku,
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
], Su = ["touchstart", "touchmove"];
function xu(e) {
  return Su.includes(e);
}
var Tu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], fv = [
  ...Tu,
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
], En = /* @__PURE__ */ Symbol("events"), Ar = /* @__PURE__ */ Symbol("propagation stopped at"), ma = /* @__PURE__ */ new Set(), ji = /* @__PURE__ */ new Set();
function $u(e, t, n, r = {}) {
  var i = k != null;
  function l(...s) {
    if (i) return Dr(() => n == null ? void 0 : n.apply(this, s));
    var a = s[0];
    if (r.capture || Di.call(t, a), r.capture || a[Ar] !== t) return Dr(() => n == null ? void 0 : n.call(this, a));
  }
  return Xs(t, e, l, r), l;
}
function Eu(e, t, n, r, i) {
  var l = {
    capture: r,
    passive: i
  }, s = $u(e, t, n, l);
  k == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && cl(() => {
    Yo(t, e, s, l);
  });
}
function R(e, t, n) {
  var r;
  ((r = t[En]) !== null && r !== void 0 ? r : t[En] = {})[e] = n;
}
function Rn(e) {
  for (var t = 0; t < e.length; t++) ma.add(e[t]);
  for (var n of ji) n(e);
}
var wr = /* @__PURE__ */ new Map();
function Mu(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var s = xu(l);
        for (const c of [e, document]) {
          var a = wr.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), wr.set(c, a));
          var o = a.get(l);
          o === void 0 ? (c.addEventListener(l, Di, { passive: s }), a.set(l, 1)) : a.set(l, o + 1);
        }
      }
    }
  };
  return n(Jr(ma)), ji.add(n), () => {
    for (var r of t) for (const s of [e, document]) {
      var i = wr.get(s), l = i.get(r);
      --l == 0 ? (s.removeEventListener(r, Di), i.delete(r), i.size === 0 && wr.delete(s)) : i.set(r, l);
    }
    ji.delete(n);
  };
}
var hi = null, pi = !1;
function Di(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Ar] === n)) {
    r || delete e[Ar];
    var i = n.ownerDocument, l = e.type, s = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], a = s[0] || e.target;
    hi = e, pi || (pi = !0, setTimeout(() => {
      pi = !1, hi = null;
    }));
    var o = 0, c = hi === e && e[En];
    if (c) {
      var v = s.indexOf(c);
      if (v !== -1 && (n === document || n === window)) {
        e[En] = n;
        return;
      }
      var h = s.indexOf(n);
      if (h === -1) return;
      v <= h && (o = v);
    }
    if (a = s[o] || e.target, a !== n) {
      Hr(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || i;
        }
      });
      var d = V, g = X;
      tt(null), kt(null);
      try {
        for (var _, w = []; a !== null && a !== n; ) {
          try {
            var u, m = (u = a[En]) === null || u === void 0 ? void 0 : u[l];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (b) {
            _ ? w.push(b) : _ = b;
          }
          if (e.cancelBubble) {
            r || (e[Ar] = n);
            break;
          }
          o++, a = o < s.length ? s[o] : null;
        }
        if (_) {
          for (let b of w) queueMicrotask(() => {
            throw b;
          });
          throw _;
        }
      } finally {
        a = null, e[En] = n, delete e.currentTarget, tt(d), kt(g);
      }
    }
  }
}
var yn, _i = ((yn = globalThis) === null || yn === void 0 || (yn = yn.window) === null || yn === void 0 ? void 0 : yn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Au(e) {
  var t;
  return (t = _i == null ? void 0 : _i.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Cu(e) {
  var t = zs("template");
  return Uo(t, Au(e.replaceAll("<!>", "<!---->"))), t.content;
}
function An(e, t) {
  var n = X;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function oe(e, t) {
  var n = (t & 1) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (J)
      return An(te, null), te;
    r === void 0 && (r = Cu(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ qt(r)));
    var l = Xo(r, !0);
    return n ? An(/* @__PURE__ */ qt(l), Hs(l)) : An(l, l), l;
  };
}
function wa() {
  if (J)
    return An(te, null), te;
  var e = fn(), t = Go(""), n = vn();
  return ut(e, t), ut(e, n), An(t, n), e;
}
function ie(e, t) {
  if (J) {
    var n = X;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = te), Ur();
    return;
  }
  e !== null && _n(e, t);
}
var Pu = Fr | Nn, ba = !1, gt = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new WeakMap(), ur = /* @__PURE__ */ new WeakMap(), Me = /* @__PURE__ */ new WeakMap(), st = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ new WeakMap(), at = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), br = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakMap(), we = /* @__PURE__ */ new WeakSet(), Bu = class {
  constructor(e, t, n, r) {
    var i, l;
    nl(this, we), Q(this, "parent", void 0), Q(this, "is_pending", !1), Q(this, "transform_error", void 0), F(this, gt, void 0), F(this, Ki, J ? te : null), F(this, Lt, void 0), F(this, ur, void 0), F(this, Me, void 0), F(this, st, null), F(this, it, null), F(this, at, null), F(this, Mn, null), Q(this, "local_pending_count", 0), F(this, br, !1), F(this, yr, []), Q(this, "effect_pending", null), Q(this, "effect_pending_subscriber", null), ee(gt, this, e), ee(Lt, this, t), ee(ur, this, (s) => {
      var a = X;
      a.b = this, a.f |= 128, n(s);
    }), this.parent = X.b, this.transform_error = (i = r != null ? r : (l = this.parent) === null || l === void 0 ? void 0 : l.transform_error) !== null && i !== void 0 ? i : ((s) => s), ee(Me, this, Zr(() => {
      if (J) {
        const s = Zi(f(Ki, this));
        Ur();
        const a = ne && s === "[!";
        if (s.startsWith("[?")) {
          const o = JSON.parse(s.slice(2));
          M(we, this, Nu).call(this, o);
        } else a ? M(we, this, Lu).call(this) : M(we, this, Iu).call(this);
      } else M(we, this, ka).call(this);
      if (ne && t.pending) return () => {
        cn.delete(this);
      };
    }, Pu)), J && ee(gt, this, te);
  }
  defer_effect(e) {
    f(yr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(st, this));
  }
  reveal() {
    if (this.is_pending = !1, ne && cn.delete(this), f(it, this) && On(f(it, this), () => {
      ee(it, this, null);
    }), f(Mn, this)) {
      var e = _e ? jt(f(Me, this).r) : null;
      try {
        _n(f(gt, this), f(Mn, this)), ee(Mn, this, null);
      } finally {
        _e && Dt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f(yr, this))
      Pe(t, yt), e.push(t);
    f(yr, this).length = 0;
  }
  update_effect_pending(e) {
    ne && (this.local_pending_count += e, !(!this.effect_pending || f(br, this)) && (ee(br, this, !0), Ft(() => {
      ee(br, this, !1), this.effect_pending && Rr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Ht || !ba || !f(Lt, this).onerror && !f(Lt, this).failed) throw e;
    ne && (P != null && P.is_fork) ? (f(st, this) && P.skip_effect(f(st, this)), f(it, this) && P.skip_effect(f(it, this)), f(at, this) && P.skip_effect(f(at, this)), P.oncommit(() => {
      M(we, this, on).call(this) || M(we, this, Fl).call(this, e);
    })) : M(we, this, Fl).call(this, e);
  }
};
function Iu() {
  var e = J;
  try {
    ee(st, this, Je(() => f(ur, this).call(this, f(gt, this))));
  } catch (t) {
    e && et(!0), this.error(t);
  }
}
function Nu(e) {
  const t = f(Lt, this).failed, { reset: n, invoke_onerror: r } = M(we, this, ya).call(this, e);
  Ft(r), t && ee(at, this, Je(() => {
    t(f(gt, this), () => e, () => n);
  }));
}
function ya(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!M(we, this, on).call(this)) {
      if (t) {
        eo();
        return;
      }
      t = !0, n && co(), f(at, this) !== null && On(f(at, this), () => {
        ee(at, this, null);
      }), M(we, this, wl).call(this, () => {
        M(we, this, ka).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!M(we, this, on).call(this))
        try {
          var l, s;
          n = !0, (l = (s = f(Lt, this)).onerror) === null || l === void 0 || l.call(s, e, r), n = !1;
        } catch (a) {
          mt(a, f(Me, this) && f(Me, this).parent);
        }
    }
  };
}
function on() {
  return (f(Me, this).f & (ws | Ai)) !== 0;
}
function Lu() {
  const e = f(Lt, this).pending;
  !ne || !e || (this.is_pending = !0, ee(it, this, Je(() => e(f(gt, this)))), Ft(() => {
    if (!M(we, this, on).call(this)) {
      var t = _e ? jt(f(Me, this).r) : null, n = ee(Mn, this, fn()), r = vn();
      ut(n, r);
      try {
        ee(st, this, M(we, this, wl).call(this, () => Je(() => f(ur, this).call(this, r))));
        var i = Kt.ensure();
        !ne || this.is_ready(i) ? this.reveal() : cn.add(this);
      } catch (l) {
        try {
          this.error(l);
        } catch (s) {
          mt(s, f(Me, this).parent);
        }
      } finally {
        _e && Dt(t);
      }
    }
  }));
}
function ka() {
  try {
    this.local_pending_count = 0, ee(st, this, Je(() => {
      f(ur, this).call(this, f(gt, this));
    }));
    const n = ne ? f(Lt, this).pending : void 0;
    var e = Kt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ee(Mn, this, fn());
      dl(f(st, this), t), ee(it, this, Je(() => n(f(gt, this)))), cn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function wl(e) {
  var t = X, n = V, r = be;
  kt(f(Me, this)), tt(f(Me, this)), Pn(f(Me, this).ctx);
  var i = _e ? jt(f(Me, this).r) : null;
  try {
    return Kt.ensure(), e();
  } finally {
    kt(t), tt(n), Pn(r), _e && Dt(i);
  }
}
function Fl(e) {
  if (!ba) return;
  ne && this.is_pending && (this.is_pending = !1, cn.delete(this)), f(st, this) && (Ne(f(st, this)), ee(st, this, null)), f(it, this) && (Ne(f(it, this)), ee(it, this, null)), f(at, this) && (Ne(f(at, this)), ee(at, this, null)), J && (je(f(Ki, this)), Ge(), je(Cr()));
  let t = f(Lt, this).failed;
  const n = (r) => {
    if (M(we, this, on).call(this)) return;
    const { reset: i, invoke_onerror: l } = M(we, this, ya).call(this, r);
    l(), t && !M(we, this, on).call(this) && ee(at, this, M(we, this, wl).call(this, () => {
      try {
        return Je(() => {
          var s = X;
          s.b = this, s.f |= 128, t(f(gt, this), () => r, () => i);
        });
      } catch (s) {
        return mt(s, f(Me, this).parent), null;
      }
    }));
  };
  Ft(() => {
    if (!M(we, this, on).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        mt(i, f(Me, this) && f(Me, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => mt(i, f(Me, this) && f(Me, this).parent)) : n(r);
    }
  });
}
var Vl = !0;
function ke(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Sr]) !== null && n !== void 0 ? n : e[Sr] = gn(e)) && (e[Sr] = r, Ho(e, `${r}`));
}
function mn(e, t) {
  return Sa(e, t);
}
function Ou(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = J, l = te;
  try {
    for (var s = /* @__PURE__ */ qt(r); s && (xt(s) !== 8 || gn(s) !== "["); ) s = /* @__PURE__ */ St(s);
    if (!s) throw Ht;
    et(!0), je(s);
    const a = Sa(e, {
      ...t,
      anchor: s
    });
    return ne && P !== null && P.commit_writes(), et(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Ht && console.warn("Failed to hydrate: ", a), t.recover === !1 && so(), sl(r), et(!1), mn(e, t);
  } finally {
    et(i), je(l);
  }
}
function Sa(e, t) {
  if (_e && t.renderer) {
    var n = jt(t.renderer);
    try {
      return Ul(e, t);
    } finally {
      Dt(n);
    }
  }
  return Ul(e, t);
}
function Ul(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: s = !0, transformError: a, renderer: o }) {
  var c = void 0, v = iu(() => {
    var h = n != null ? n : ut(t, vn());
    new Bu(h, { pending: () => {
    } }, (g) => {
      hn({});
      var _ = be;
      if (l && (_.c = l), i && (r.$$events = i), J && An(g, null), Vl = s, c = e(g, r) || tl(), Vl = !0, J && (X.nodes.end = te, te === null || xt(te) !== 8 || gn(te) !== "]"))
        throw Vr(), Ht;
      pn();
    }, a);
    var d = o ? null : Mu(t);
    return () => {
      if (d == null || d(), h !== n) {
        var g = Fs(h);
        g && Jo(g, h);
      }
    };
  });
  return Gi.set(c, v), c;
}
var Gi = /* @__PURE__ */ new WeakMap();
function Ru(e, t) {
  const n = Gi.get(e);
  return n ? (Gi.delete(e), n(t)) : Promise.resolve();
}
var Wt = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap(), Un = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakMap(), mi = /* @__PURE__ */ new WeakMap(), wi = /* @__PURE__ */ new WeakMap(), bi = /* @__PURE__ */ new WeakMap(), qu = class {
  constructor(e, t = !0) {
    Q(this, "anchor", void 0), F(this, Wt, /* @__PURE__ */ new Map()), F(this, zt, /* @__PURE__ */ new Map()), F(this, At, /* @__PURE__ */ new Map()), F(this, Un, /* @__PURE__ */ new Set()), F(this, gi, !0), F(this, mi, null), F(this, wi, (n) => {
      if (f(Wt, this).has(n)) {
        var r = _e ? jt(f(mi, this)) : null;
        try {
          var i = f(Wt, this).get(n), l = f(zt, this).get(i);
          if (l)
            jr(l), f(Un, this).delete(i);
          else {
            var s = f(At, this).get(i);
            s && (jr(s.effect), f(zt, this).set(i, s.effect), f(At, this).delete(i), ul(Hs(s.fragment)), _n(this.anchor, s.fragment), l = s.effect, l.f &= ~sn);
          }
          f(bi, this).call(this, n);
          for (const [a, o] of f(zt, this)) {
            if (a === i || f(Un, this).has(a)) continue;
            const c = () => {
              if (Array.from(f(Wt, this).values()).includes(a)) {
                var v = fn();
                dl(o, v), ut(v, vn()), f(At, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else Ne(o);
              f(Un, this).delete(a), f(zt, this).delete(a);
            };
            f(gi, this) || !l ? (f(Un, this).add(a), On(o, c, !1)) : c();
          }
        } finally {
          _e && Dt(r);
        }
      }
    }), F(this, bi, (n) => {
      for (const i of f(Wt, this).keys()) (i === n || !i.linked) && f(Wt, this).delete(i);
      const r = Array.from(f(Wt, this).values());
      for (const [i, l] of f(At, this)) r.includes(i) || (Ne(l.effect), f(At, this).delete(i));
    }), this.anchor = e, ee(gi, this, t), ee(mi, this, k);
  }
  ensure(e, t) {
    var n = P, r = Ws();
    if (t && !f(zt, this).has(e) && !f(At, this).has(e))
      if (r) {
        var i = fn(), l = vn();
        ut(i, l);
        var s = Je(() => t(l));
        s.f |= sn, n.unskip_new_effect(s), f(At, this).set(e, {
          effect: s,
          fragment: i
        });
      } else f(zt, this).set(e, Je(() => t(this.anchor)));
    if (f(Wt, this).set(n, e), r) {
      for (const [a, o] of f(zt, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of f(At, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(wi, this)), n.ondiscard(f(bi, this));
    } else
      J && (this.anchor = te), f(wi, this).call(this, n);
  }
};
function Qe(e, t, n = !1) {
  var r;
  J && (r = te, Ur());
  var i = new qu(e), l = n ? Fr : 0;
  function s(a, o) {
    if (J) {
      var c = Zi(r);
      if (a !== parseInt(c.substring(1))) {
        var v = Cr();
        je(v), i.anchor = v, et(!1), i.ensure(a, o), et(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  Zr(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, l);
}
var Xl = [...` 	
\r\f \v\uFEFF`];
function ju(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var l = i.length, s = 0; (s = r.indexOf(i, s)) >= 0; ) {
        var a = s + l;
        (s === 0 || Xl.includes(r[s - 1])) && (a === r.length || Xl.includes(r[a])) ? r = (s === 0 ? "" : r.substring(0, s)) + r.substring(a + 1) : s = a;
      }
  }
  return r === "" ? null : r;
}
function Du(e, t) {
  return t;
}
function Ku(e, t, n) {
  for (var r = [], i = t.length, l, s = 0; s < i; s++) {
    let h = t[s];
    On(h, () => {
      if (l) {
        if (l.pending.delete(h), l.done.add(h), l.pending.size === 0) {
          var d = e.outrogroups;
          Wi(e, Jr(l.done)), d.delete(l), d.size === 0 && (e.outrogroups = null);
        }
      } else r.push(h);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, c = Fs(o);
      sl(c), ut(c, o), e.items.clear();
    }
    Wi(e, t, !a);
  } else {
    var v;
    l = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const h of r) l.pending.delete(h);
    ((v = e.outrogroups) !== null && v !== void 0 ? v : e.outrogroups = /* @__PURE__ */ new Set()).add(l);
  }
}
function xa(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Wi(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? xa(e) : void 0, i = 0; i < t.length; i++) {
    var l = t[i];
    if (r != null && r.has(l)) {
      l.f |= sn;
      const s = fn();
      dl(l, s), l !== e.effect.last && (rt(e, l.prev, l.next), rt(e, e.effect.last, l), rt(e, l, null));
    } else Ne(t[i], n);
  }
}
function Gu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var Yl = /* @__PURE__ */ new WeakMap(), Ql = {};
function Zl() {
  var e = Yl.get(k != null ? k : Ql);
  if (e) return e;
  var t = vn();
  if (k) {
    var n = fn();
    ut(n, t);
  }
  return Yl.set(k != null ? k : Ql, t), t;
}
function Cn(e, t, n, r, i, l = null) {
  var s = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = k;
  if (o) {
    var v = e;
    s = J ? je(/* @__PURE__ */ qt(v)) : ut(v, vn());
  }
  J && Ur();
  var h = null, d = /* @__PURE__ */ Cs(() => {
    var T = n();
    return _s(T) ? T : T == null ? [] : Jr(T);
  }), g = /* @__PURE__ */ new Map(), _ = !0;
  function w(T) {
    if ((b.effect.f & 16384) === 0) {
      var x = _e ? jt(c) : null;
      try {
        b.pending.delete(T);
        var q = p(d);
        b.fallback = h, Wu(b, q, s, t, r), h !== null && (q.length === 0 ? (h.f & 33554432) === 0 ? jr(h) : (h.f ^= sn, Zn(h, null, s)) : On(h, () => {
          h = null;
        }));
      } finally {
        _e && Dt(x);
      }
      m();
    }
  }
  function u(T) {
    b.pending.delete(T), (b.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var T, x = b.effect.last; x !== null; ) {
      var q = x.prev;
      if ((x.f & 32) !== 0 && x !== h) {
        var G;
        if ((x.f & 33554432) === 0) break;
        (G = T) !== null && G !== void 0 || (T = xa(b)), !T.has(x) && !Gu(b, x) && Ne(x);
      }
      x = q;
    }
  }
  var b = {
    effect: Zr(() => {
      var T = p(d), x = T.length;
      let q = !1;
      J && Zi(s) === "[!" != (x === 0) && (s = Cr(), je(s), et(!1), q = !0);
      for (var G = /* @__PURE__ */ new Set(), K = P, W = Ws(), ue = 0; ue < x; ue += 1) {
        J && xt(te) === 8 && gn(te) === "]" && (s = te, q = !0, et(!1));
        var fe = T[ue], se = r(fe, ue);
        if (0)
          var he;
        var Y = _ ? null : a.get(se);
        Y ? (Y.v && Rr(Y.v, fe), Y.i && Rr(Y.i, ue), W && K.unskip_effect(Y.e)) : (Y = zu(a, _ ? s : Zl(), fe, se, ue, i, t, n), _ || (Y.e.f |= sn, W && K.unskip_new_effect(Y.e)), a.set(se, Y)), G.add(se);
      }
      if (x === 0 && l && !h && (_ ? h = Je(() => l(s)) : (h = Je(() => l(Zl())), h.f |= sn, W && K.unskip_new_effect(h))), W && h !== null && (x === 0 ? K.unskip_effect(h) : K.skip_effect(h)), x > G.size && to("", "", ""), J && x > 0 && je(Cr()), !_)
        if (g.set(K, G), W) {
          for (const [y, B] of a) G.has(y) || K.skip_effect(B.e);
          K.oncommit(w), K.ondiscard(u);
        } else w(K);
      q && et(!0), p(d);
    }),
    flags: t,
    items: a,
    pending: g,
    outrogroups: null,
    fallback: h
  };
  _ = !1, J && (s = te);
}
function Xn(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Wu(e, t, n, r, i) {
  var l = (r & 8) !== 0, s = t.length, a = e.items, o = Xn(e.effect.first), c, v = null, h, d = [], g = [], _, w, u, m;
  if (l) {
    for (m = 0; m < s; m += 1)
      if (_ = t[m], w = i(_, m), u = a.get(w).e, (u.f & 33554432) === 0) {
        var b, T;
        (b = u.nodes) === null || b === void 0 || (b = b.a) === null || b === void 0 || b.measure(), ((T = h) !== null && T !== void 0 ? T : h = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (m = 0; m < s; m += 1) {
    if (_ = t[m], w = i(_, m), u = a.get(w).e, e.outrogroups !== null) for (const ye of e.outrogroups)
      ye.pending.delete(u), ye.done.delete(u);
    if ((u.f & 8192) !== 0 && (jr(u), l)) {
      var x, q;
      (x = u.nodes) === null || x === void 0 || (x = x.a) === null || x === void 0 || x.unfix(), ((q = h) !== null && q !== void 0 ? q : h = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= sn, u === o) Zn(u, null, n);
      else {
        var G = v ? v.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), rt(e, v, u), rt(e, u, G), Zn(u, G, n), v = u, d = [], g = [], o = Xn(v.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (d.length < g.length) {
          var K = g[0], W;
          v = K.prev;
          var ue = d[0], fe = d[d.length - 1];
          for (W = 0; W < d.length; W += 1) Zn(d[W], K, n);
          for (W = 0; W < g.length; W += 1) c.delete(g[W]);
          rt(e, ue.prev, fe.next), rt(e, v, ue), rt(e, fe, K), o = K, v = fe, m -= 1, d = [], g = [];
        } else
          c.delete(u), Zn(u, o, n), rt(e, u.prev, u.next), rt(e, u, v === null ? e.effect.first : v.next), rt(e, v, u), v = u;
        continue;
      }
      for (d = [], g = []; o !== null && o !== u; ) {
        var se;
        ((se = c) !== null && se !== void 0 ? se : c = /* @__PURE__ */ new Set()).add(o), g.push(o), o = Xn(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && d.push(u), v = u, o = Xn(u.next);
  }
  if (e.outrogroups !== null) {
    for (const ye of e.outrogroups) if (ye.pending.size === 0) {
      var he;
      Wi(e, Jr(ye.done)), (he = e.outrogroups) === null || he === void 0 || he.delete(ye);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var Y = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && Y.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && Y.push(o), o = Xn(o.next);
    var y = Y.length;
    if (y > 0) {
      var B = (r & 4) !== 0 && s === 0 ? n : null;
      if (l) {
        var Le, Be;
        for (m = 0; m < y; m += 1) {
          var He, nt = (He = Y[m].nodes) === null || He === void 0 ? void 0 : He.a;
          nt == null || nt.measure(), nt == null || nt.capture_size();
        }
        for (m = 0; m < y; m += 1) (Le = Y[m].nodes) === null || Le === void 0 || (Le = Le.a) === null || Le === void 0 || Le.set_position();
        for (m = 0; m < y; m += 1) (Be = Y[m].nodes) === null || Be === void 0 || (Be = Be.a) === null || Be === void 0 || Be.set_transform();
      }
      Ku(e, Y, B);
    }
  }
  l && Ft(() => {
    if (h !== void 0)
      for (u of h) {
        var ye;
        (ye = u.nodes) === null || ye === void 0 || (ye = ye.a) === null || ye === void 0 || ye.apply();
      }
  });
}
function zu(e, t, n, r, i, l, s, a) {
  var o = (s & 1) !== 0 ? (s & 16) === 0 ? /* @__PURE__ */ ll(n, !1, !1) : sr(n) : null, c = (s & 2) !== 0 ? sr(i) : null;
  return {
    v: o,
    i: c,
    e: Je(() => (l(t, o != null ? o : n, c != null ? c : i, a), () => {
      e.delete(r);
    }))
  };
}
function Zn(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var s = /* @__PURE__ */ St(r);
      if (_n(l, r), r === i) return;
      r = s;
    }
}
function rt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function _t(e, t, n, r, i, l) {
  var s = e[Pi];
  if (J || s !== n || s === void 0 || _e && k !== null) {
    var a = ju(n, r, l);
    (!J || a !== Qr(e, "class")) && (a == null ? Us(e, "class") : t ? e.className = a : Js(e, "class", a)), e[Pi] = n;
  } else if (l && i !== l) for (var o in l) {
    var c = !!l[o];
    (i == null || c !== !!i[o]) && Qo(e, o, c);
  }
  return l;
}
var Ju = /* @__PURE__ */ Symbol("is custom element"), Hu = /* @__PURE__ */ Symbol("is html"), Fu = Xa ? "link" : "LINK";
function cr(e) {
  if (J) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Dl(e, "value")) {
          var r = e.value;
          Ze(e, "value", null), e.value = r;
        }
        if (Dl(e, "checked")) {
          var i = e.checked;
          Ze(e, "checked", null), e.checked = i;
        }
      }
    };
    e[er] = n, Ft(n), na();
  }
}
function yi(e, t) {
  var n = bl(e);
  n.value === (n.value = t != null ? t : void 0) || k == null && typeof t == "string" && e.value === t || Fo(e, t);
}
function Vu(e, t) {
  var n = bl(e);
  n.checked !== (n.checked = t != null ? t : void 0) && Vo(e, t);
}
function Ze(e, t, n, r) {
  var i = bl(e);
  if (J && (i[t] = Qr(e, t), t === "src" || t === "srcset" || t === "href" && ol(e) === Fu)) {
    r || Yu(e, t, n != null ? n : "");
    return;
  }
  var l = i[t];
  l !== (i[t] = n) && (n == null ? Us(e, t) : typeof n != "string" && Xu(e).has(t) ? e[t] = n : J && (typeof n == "number" || typeof n == "boolean") && l === String(n) || Js(e, t, n));
}
function bl(e) {
  var t;
  return (t = e[Ci]) !== null && t !== void 0 ? t : e[Ci] = {
    [Ju]: ol(e).includes("-"),
    [Hu]: k == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var es = /* @__PURE__ */ new Map(), Uu = /* @__PURE__ */ new Set();
function Xu(e) {
  if (k) return Uu;
  var t = Qr(e, "is"), n = t || ol(e), r = es.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && es.set(n, r);
  for (var i, l = e, s = Element.prototype; s !== l; ) {
    i = ja(l);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    l = gs(l);
  }
  return r;
}
function Yu(e, t, n) {
  var r;
}
function zi(e, t) {
  return e === t || k != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function ts(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function Qu(e, t) {
  if (k != null) return !0;
  var n = ts(e.srcset), r = ts(t);
  return r.length === n.length && r.every(([i, l], s) => l === n[s][1] && (zi(n[s][0], i) || zi(i, n[s][0])));
}
function yl(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  uu(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = ki(e) ? Si(l) : l, n(l), P !== null && r.add(P), await bu(), l !== (l = t())) {
      var s, a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (s = l) !== null && s !== void 0 ? s : "", o !== null) {
        var v = e.value.length;
        a === o && o === c && v > c ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (J && e.defaultValue !== e.value || ri(t) == null && e.value) && (n(ki(e) ? Si(e.value) : e.value), P !== null && r.add(P)), vl(() => {
    var i = t();
    e === document.activeElement && r.has(ae) || ki(e) && i === Si(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function ki(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Si(e) {
  return e === "" ? null : +e;
}
var Ta, xn = /* @__PURE__ */ new WeakMap(), zr = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), ns = /* @__PURE__ */ new WeakSet(), $a = class {
  constructor(e) {
    nl(this, ns), F(this, xn, /* @__PURE__ */ new WeakMap()), F(this, zr, void 0), F(this, xi, void 0), ee(xi, this, e);
  }
  observe(e, t) {
    var n = f(xn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(xn, this).set(e, n), M(ns, this, Zu).call(this).observe(e, f(xi, this)), () => {
      var r = f(xn, this).get(e);
      r.delete(t), r.size === 0 && (f(xn, this).delete(e), f(zr, this).unobserve(e));
    };
  }
};
Ta = $a;
function Zu() {
  var e;
  return (e = f(zr, this)) !== null && e !== void 0 ? e : ee(zr, this, new ResizeObserver((t) => {
    for (var n of t) {
      Ta.entries.set(n.target, n);
      for (var r of f(xn, this).get(n.target) || []) r(n);
    }
  }));
}
Q($a, "entries", /* @__PURE__ */ new WeakMap());
function Ti(e, t) {
  return e === t || (e == null ? void 0 : e[kr]) === t;
}
function ii(e = tl(), t, n, r) {
  var i = be.r, l = X;
  return lu(() => {
    var s, a;
    return vl(() => {
      s = a, a = (r == null ? void 0 : r()) || [], ri(() => {
        Ti(n(...a), e) || (t(e, ...a), s && Ti(n(...s), e) && t(null, ...s));
      });
    }), () => {
      let o = l;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        a && Ti(n(...a), e) && t(null, ...a);
      }, v = o.teardown;
      o.teardown = () => {
        c(), v == null || v();
      };
    };
  }), e;
}
function Ea(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), ln;
  const r = ri(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var kn = [];
function ec(e, t = ln) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (ks(e, a) && (e = a, n)) {
      const o = !kn.length;
      for (const c of r)
        c[1](), kn.push(c, e);
      if (o) {
        for (let c = 0; c < kn.length; c += 2) kn[c][0](kn[c + 1]);
        kn.length = 0;
      }
    }
  }
  function l(a) {
    i(a(e));
  }
  function s(a, o = ln) {
    const c = [a, o];
    return r.add(c), r.size === 1 && (n = t(i, l) || ln), a(e), () => {
      r.delete(c), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: l,
    subscribe: s
  };
}
function tc(e) {
  let t;
  return Ea(e, (n) => t = n)(), t;
}
var Ji = /* @__PURE__ */ Symbol("unmounted");
function nc(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ ll(void 0),
    unsubscribe: ln
  };
  if (i.store !== e && !(Ji in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = ln;
    else {
      var l = !0;
      i.unsubscribe = Ea(e, (s) => {
        l ? i.source.v = s : I(i.source, s);
      }), l = !1;
    }
  return e && Ji in n ? tc(e) : p(i.source);
}
function rc() {
  const e = {};
  function t() {
    cl(() => {
      for (var n in e) e[n].unsubscribe();
      Hr(e, Ji, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function ic(e) {
  return new lc(e);
}
var Zt = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), lc = class {
  constructor(e) {
    var t, n;
    F(this, Zt, void 0), F(this, ht, void 0);
    var r = /* @__PURE__ */ new Map(), i = (a, o) => {
      var c = /* @__PURE__ */ ll(o, !1, !1);
      return r.set(a, c), c;
    };
    const l = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(a, o) {
        var c;
        return p((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o)));
      },
      has(a, o) {
        var c;
        return o === Fa ? !0 : (p((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o))), Reflect.has(a, o));
      },
      set(a, o, c) {
        var v;
        return I((v = r.get(o)) !== null && v !== void 0 ? v : i(o, c), c), Reflect.set(a, o, c);
      }
    }), s = {
      target: e.target,
      anchor: e.anchor,
      props: l,
      context: e.context,
      intro: (t = e.intro) !== null && t !== void 0 ? t : !1,
      recover: e.recover,
      transformError: e.transformError
    };
    ee(ht, this, e.hydrate ? Ou(e.component, s) : mn(e.component, s)), !ne && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && il(), ee(Zt, this, l.$$events);
    for (const a of Object.keys(f(ht, this)))
      a === "$set" || a === "$destroy" || a === "$on" || Hr(this, a, {
        get() {
          return f(ht, this)[a];
        },
        set(o) {
          f(ht, this)[a] = o;
        },
        enumerable: !0
      });
    f(ht, this).$set = (a) => {
      Object.assign(l, a);
    }, f(ht, this).$destroy = () => {
      Ru(f(ht, this));
    };
  }
  $set(e) {
    f(ht, this).$set(e);
  }
  $on(e, t) {
    f(Zt, this)[e] = f(Zt, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(Zt, this)[e].push(n), () => {
      f(Zt, this)[e] = f(Zt, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(ht, this).$destroy();
  }
}, sc;
typeof HTMLElement == "function" && (sc = class extends HTMLElement {
  constructor(e, t, n) {
    super(), Q(this, "$$ctor", void 0), Q(this, "$$s", void 0), Q(this, "$$c", void 0), Q(this, "$$cn", !1), Q(this, "$$d", {}), Q(this, "$$r", !1), Q(this, "$$p_d", {}), Q(this, "$$l", {}), Q(this, "$$l_u", /* @__PURE__ */ new Map()), Q(this, "$$me", void 0), Q(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          const l = zs("slot");
          r !== "default" && (l.name = r), ie(i, l);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = ac(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = $i(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = ic({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = ru(() => {
        vl(() => {
          this.$$r = !0;
          for (const i of Ml(this.$$c)) {
            var r;
            if (!(!((r = this.$$p_d[i]) === null || r === void 0) && r.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const l = $i(i, this.$$d[i], this.$$p_d, "toAttribute");
            l == null ? this.removeAttribute(this.$$p_d[i].attribute || i) : this.setAttribute(this.$$p_d[i].attribute || i, l);
          }
          this.$$r = !1;
        });
      });
      for (const r in this.$$l) for (const i of this.$$l[r]) {
        const l = this.$$c.$on(r, i);
        this.$$l_u.set(i, l);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, n) {
    var r;
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = $i(e, n, this.$$p_d, "toProp"), (r = this.$$c) === null || r === void 0 || r.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Ml(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function $i(e, t, n, r) {
  var i;
  const l = (i = n[e]) === null || i === void 0 ? void 0 : i.type;
  if (t = l === "Boolean" && typeof t != "boolean" ? t != null : t, !r || !n[e]) return t;
  if (r === "toAttribute") switch (l) {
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
  else switch (l) {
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
function ac(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Ko();
if (typeof window != "undefined") {
  var rs, Ei, is, Mi;
  ((Ei = (rs = (Mi = (is = globalThis).__svelte) !== null && Mi !== void 0 ? Mi : is.__svelte = {}).v) !== null && Ei !== void 0 ? Ei : rs.v = /* @__PURE__ */ new Set()).add("5");
}
var ls = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, oc = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, ss = [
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
    run: () => oc("#toggle-search")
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
    run: () => ls("#btn-migrate-sqlite")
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
    run: () => ls("#tts-open-btn")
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
      const i = window.JarvisAgentChat, l = !!(!(i == null || (e = i.isEnabled) === null || e === void 0) && e.call(i));
      i == null || (t = i.setEnabled) === null || t === void 0 || t.call(i, !l), (n = (r = window).showToast) === null || n === void 0 || n.call(r, l ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function uc(e) {
  const t = e.trim().toLowerCase();
  return t ? ss.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : ss;
}
var cc = /* @__PURE__ */ oe('<span class="cp-hint svelte-43etrz"> </span>'), vc = /* @__PURE__ */ oe('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), fc = /* @__PURE__ */ oe('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), dc = /* @__PURE__ */ oe('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function hc(e, t) {
  hn(t, !0);
  let n = /* @__PURE__ */ le(!1), r = /* @__PURE__ */ le(""), i = /* @__PURE__ */ le(0), l = /* @__PURE__ */ le(void 0);
  const s = /* @__PURE__ */ It(() => uc(p(r)));
  function a() {
    I(n, !0), I(r, ""), I(i, 0), queueMicrotask(() => {
      var _;
      return (_ = p(l)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    I(n, !1);
  }
  function c(_) {
    const w = p(s)[_];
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
      _.preventDefault(), p(n) ? o() : a();
      return;
    }
    p(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), I(i, (p(i) + 1) % Math.max(p(s).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), I(i, (p(i) - 1 + Math.max(p(s).length, 1)) % Math.max(p(s).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(p(i))));
  }
  We(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var h = wa(), d = Ln(h), g = (_) => {
    var w = dc(), u = C(w), m = S(u, 2), b = C(m);
    cr(b), ii(b, (x) => I(l, x), () => p(l));
    var T = S(b, 2);
    Cn(T, 23, () => p(s), (x) => x.id, (x, q, G) => {
      var K = vc(), W = C(K);
      let ue;
      var fe = C(W), se = Ce(fe, !0), he = S(fe, 2), Y = (y) => {
        var B = cc(), Le = Ce(B, !0);
        Ee(() => ke(Le, p(q).keywords)), ie(y, B);
      };
      Qe(he, (y) => {
        p(q).keywords && y(Y);
      }), A(W), A(K), Ee(() => {
        ue = _t(W, 1, "cp-item svelte-43etrz", null, ue, { active: p(G) === p(i) }), Ze(W, "aria-selected", p(G) === p(i)), ke(se, p(q).title);
      }), Eu("mouseenter", W, () => I(i, p(G), !0)), R("click", W, () => c(p(G))), ie(x, K);
    }, (x) => {
      var q = fc();
      ie(x, q);
    }), A(T), Ge(2), A(m), A(w), R("click", u, o), R("input", b, () => I(i, 0)), yl(b, () => p(r), (x) => I(r, x)), ie(_, w);
  };
  Qe(d, (_) => {
    p(n) && _(g);
  }), ie(e, h), pn();
}
Rn(["click", "input"]);
var kl = ec([]), pc = 0;
function as(e, t, n) {
  return new Promise((r) => {
    kl.update((i) => [...i, {
      id: ++pc,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function _c(e) {
  kl.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var gc = /* @__PURE__ */ oe('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), mc = /* @__PURE__ */ oe('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function wc(e, t) {
  hn(t, !0);
  const n = () => nc(kl, "$confirmQueue", r), [r, i] = rc();
  let l = /* @__PURE__ */ le(""), s = /* @__PURE__ */ le(void 0);
  const a = /* @__PURE__ */ It(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ It(() => {
    var u;
    return ((u = p(a)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  We(() => {
    if (p(a) && p(a).type === "prompt") {
      var u;
      I(l, (u = p(a).defaultValue) !== null && u !== void 0 ? u : "", !0), queueMicrotask(() => {
        var m, b;
        (m = p(s)) === null || m === void 0 || m.focus(), (b = p(s)) === null || b === void 0 || b.select();
      });
    }
  });
  function c(u) {
    _c(u), I(l, "");
  }
  function v() {
    p(a) && c(p(o) ? p(l) : !0);
  }
  function h() {
    p(a) && c(p(o) ? null : !1);
  }
  function d(u) {
    u.key === "Enter" ? (u.preventDefault(), v()) : u.key === "Escape" && (u.preventDefault(), h());
  }
  var g = wa(), _ = Ln(g), w = (u) => {
    var m = mc(), b = C(m), T = S(b, 2), x = C(T), q = Ce(x, !0), G = S(x, 2), K = (se) => {
      var he = gc();
      cr(he), ii(he, (Y) => I(s, Y), () => p(s)), yl(he, () => p(l), (Y) => I(l, Y)), ie(se, he);
    };
    Qe(G, (se) => {
      p(o) && se(K);
    });
    var W = S(G, 2), ue = C(W), fe = S(ue, 2);
    A(W), A(T), A(m), Ee(() => {
      Ze(m, "aria-label", p(a).message), ke(q, p(a).message);
    }), R("click", b, h), R("keydown", T, d), R("click", ue, h), R("click", fe, v), ie(u, m);
  };
  Qe(_, (u) => {
    p(a) && u(w);
  }), ie(e, g), pn(), i();
}
Rn(["click", "keydown"]);
var bc = /* @__PURE__ */ oe("<!> <!> <!>", 1);
function yc(e) {
  var t = bc(), n = Ln(t);
  var r = S(n, 2);
  hc(r, {});
  var i = S(r, 2);
  wc(i, {}), ie(e, t);
}
var Sl = "jarvis_agent_traces", xl = [
  Sl,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var kc = 2592e6, Sc = /* @__PURE__ */ new Set([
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
]), xc = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Tn(e) {
  let t = String(e == null ? "" : e);
  for (const n of xc)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Tl() {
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
function Tc(e) {
  return Sc.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Hi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Tn(e);
  if (Array.isArray(e)) return e.map((n) => Hi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      Tc(r) || (n[r] = Hi(i, t + 1));
    return n;
  }
  return e;
}
function $c(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Tn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Tn(String(e.tool))), e.result != null && (t.result = Tn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Hi(e.args)), e.model != null && (t.model = Tn(String(e.model))), e.sessionId != null && (t.sessionId = Tn(String(e.sessionId))), t;
}
function Ec(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ma(e, t = Date.now()) {
  const n = t - kc, r = e.filter(Ec).map($c).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function Mc() {
  const e = Tl();
  if (!e) return [];
  for (const t of xl) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (l) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = Ma(r);
    try {
      e.setItem(Sl, JSON.stringify(i));
    } catch (l) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function Ac(e) {
  const t = Tl(), n = Ma(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(Sl, r);
    for (const i of xl) try {
      t.setItem(i, r);
    } catch (l) {
    }
  } catch (r) {
  }
  return n;
}
function Cc() {
  const e = Tl();
  if (e) for (const t of xl) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var Fi = 280, Vi = 560, Aa = 360, os = "jarvis_side_panel_width", us = "jarvis_side_panel_open", Ui = /* @__PURE__ */ new Set();
function Pc(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function Bc(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Ic() {
  const e = Bt({
    rightPanelOpen: Bc(us, !1),
    rightPanelWidth: Pc(os, Aa, Fi, Vi),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Mc()
  }), t = () => {
    const r = { ...e };
    Ui.forEach((i) => {
      try {
        i(r);
      } catch (l) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: r }));
  }, n = () => {
    try {
      localStorage.setItem(os, String(e.rightPanelWidth)), localStorage.setItem(us, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(Vi, Math.max(Fi, Math.round(r))), n(), t();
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
        Ac(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Cc();
      } catch (r) {
      }
      t();
    }
  };
}
var ve = Ic();
function Ca(e) {
  return Ui.add(e), () => Ui.delete(e);
}
function Nc() {
  return { ...ve.state };
}
var Lc = {
  min: Fi,
  max: Vi,
  default: Aa
}, Oc = /* @__PURE__ */ oe("<span>Dừng</span> 🛑", 1), Rc = /* @__PURE__ */ oe('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), qc = /* @__PURE__ */ oe('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function jc(e, t) {
  hn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ It(() => ve.state.composerSending);
  function i() {
    const u = p(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function l() {
    var u, m;
    const b = p(n);
    if (b) {
      try {
        localStorage.setItem("jarvis_draft", b.value);
      } catch (T) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }
  function s(u) {
    const m = p(n);
    if (m && u.key === "Enter") {
      var b, T;
      const G = m.value.trim();
      if (G.startsWith("/") && (!((b = (T = window).executeChatSlashCommand) === null || b === void 0) && b.call(T, G))) {
        var x, q;
        u.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (K) {
        }
        (x = (q = window).updateTokenCount) === null || x === void 0 || x.call(q);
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
  We(() => {
    var u, m;
    if (p(n)) {
      try {
        p(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (b) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }), We(() => {
    const u = (m) => {
      const b = m.detail;
      typeof b != "string" || !p(n) || (p(n).value = b, p(n).focus(), l());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), We(() => {
    const u = () => {
      var m, b;
      if (p(n)) {
        p(n).value = "", p(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (T) {
        }
        (m = (b = window).updateTokenCount) === null || m === void 0 || m.call(b);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = qc(), v = C(c);
  ii(v, (u) => I(n, u), () => p(n));
  var h = S(v, 2);
  let d;
  var g = C(h), _ = (u) => {
    var m = Oc();
    Ge(), ie(u, m);
  }, w = (u) => {
    var m = Rc();
    Ge(2), ie(u, m);
  };
  Qe(g, (u) => {
    p(r) ? u(_) : u(w, -1);
  }), A(h), A(c), Ee(() => d = _t(h, 1, "svelte-1wgvafh", null, d, { "send-danger": p(r) })), R("input", v, l), R("keydown", v, s), R("click", h, a), ie(e, c), pn();
}
Rn([
  "input",
  "keydown",
  "click"
]);
var Dc = /* @__PURE__ */ oe('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Kc = /* @__PURE__ */ oe('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), Gc = /* @__PURE__ */ oe(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối code
          HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), Wc = /* @__PURE__ */ oe('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), cs = /* @__PURE__ */ oe("<li><code> </code> </li>"), zc = /* @__PURE__ */ oe('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Jc = /* @__PURE__ */ oe('<div class="agent-result"> </div>'), Hc = /* @__PURE__ */ oe('<button class="link-btn">xoá</button>'), Fc = /* @__PURE__ */ oe('<li class="muted">Chưa có bước nào.</li>'), Vc = /* @__PURE__ */ oe(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Uc = /* @__PURE__ */ oe('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function Xc(e, t) {
  hn(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ le(""), l = /* @__PURE__ */ le(!1), s = /* @__PURE__ */ le(null), a = /* @__PURE__ */ le(Bt([])), o = /* @__PURE__ */ le("(12*8+5)/2"), c = /* @__PURE__ */ le(0), v = /* @__PURE__ */ le(""), h = /* @__PURE__ */ le(!1), d = /* @__PURE__ */ le(""), g = /* @__PURE__ */ le(""), _ = /* @__PURE__ */ le("");
  const w = /* @__PURE__ */ It(() => ve.state.panelTab), u = /* @__PURE__ */ It(() => ve.state.agentTrace), m = /* @__PURE__ */ It(() => b(p(g)));
  function b(E) {
    const O = String(E || "").trim();
    return O ? /^<!doctype\s+html/i.test(O) || /^<html[\s>]/i.test(O) ? O : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + O.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  We(() => {
    const E = () => {
      try {
        var O, D;
        I(h, !!(!((O = window.JarvisAgentChat) === null || O === void 0 || (D = O.isEnabled) === null || D === void 0) && D.call(O)));
      } catch (de) {
        I(h, !1);
      }
    };
    return E(), window.addEventListener("jarvis:agent-mode", E), () => window.removeEventListener("jarvis:agent-mode", E);
  });
  function T(E) {
    var O, D, de, $e;
    const Fe = E.currentTarget.checked;
    (O = window.JarvisAgentChat) === null || O === void 0 || (D = O.setEnabled) === null || D === void 0 || D.call(O, Fe), I(h, !!(!((de = window.JarvisAgentChat) === null || de === void 0 || ($e = de.isEnabled) === null || $e === void 0) && $e.call(de)));
  }
  We(() => {
    try {
      I(i, localStorage.getItem(n) || "", !0);
    } catch (E) {
    }
  });
  const x = /* @__PURE__ */ It(() => p(i).trim() ? p(i).trim().split(/\s+/).length : 0);
  function q(E) {
    I(i, E.currentTarget.value, !0);
    try {
      localStorage.setItem(n, p(i));
    } catch (O) {
    }
  }
  function G() {
    const E = p(i).trim();
    E && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: E }));
  }
  function K() {
    I(i, "");
    try {
      localStorage.removeItem(n);
    } catch (E) {
    }
  }
  We(() => {
    try {
      const E = localStorage.getItem(r) || "";
      E && (I(d, E, !0), I(g, E, !0));
    } catch (E) {
    }
  }), We(() => {
    const E = (O) => {
      const D = O.detail, de = typeof D == "string" ? D : D && typeof D == "object" && (D.html || D.code) || "";
      if (!(typeof de != "string" || !de.trim())) {
        I(d, de, !0), I(g, de, !0), I(_, typeof D == "object" && D && D.title ? String(D.title) : "", !0);
        try {
          localStorage.setItem(r, de);
        } catch ($e) {
        }
        ve.setPanelTab("preview"), ve.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", E), () => window.removeEventListener("jarvis:artifact-open", E);
  });
  function W(E) {
    I(d, E.currentTarget.value, !0);
    try {
      p(d) ? localStorage.setItem(r, p(d)) : localStorage.removeItem(r);
    } catch (O) {
    }
  }
  function ue() {
    I(g, p(d).trim(), !0);
    try {
      p(g) ? localStorage.setItem(r, p(g)) : localStorage.removeItem(r);
    } catch (E) {
    }
  }
  function fe() {
    I(d, ""), I(g, ""), I(_, "");
    try {
      localStorage.removeItem(r);
    } catch (E) {
    }
  }
  function se() {
    const E = window.JarvisAgent;
    if (!E) {
      I(a, [], !0), I(c, 0);
      return;
    }
    try {
      var O, D;
      I(a, ((O = E.listTools) === null || O === void 0 ? void 0 : O.call(E)) || [], !0), I(c, (((D = E.mcpServers) === null || D === void 0 ? void 0 : D.call(E)) || []).length, !0);
    } catch (de) {
      I(a, [], !0), I(c, 0);
    }
  }
  We(() => {
    p(w) === "agent" && se();
  });
  async function he() {
    const E = window.JarvisAgent;
    if (!E) {
      I(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    I(v, "…");
    const O = await E.runTool("calculate", { expression: p(o) });
    I(v, O.ok ? `= ${O.result.value}` : `Lỗi: ${O.error}`, !0), ve.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: p(o) },
      result: p(v),
      ok: !!O.ok
    });
  }
  function Y() {
    ve.clearAgentTrace();
  }
  function y(E) {
    E.preventDefault(), I(l, !0), E.currentTarget.setPointerCapture(E.pointerId);
  }
  function B(E) {
    if (!p(l) || !p(s)) return;
    const O = p(s).parentElement;
    O && ve.setRightPanelWidth(O.getBoundingClientRect().right - E.clientX);
  }
  function Le(E) {
    var O, D;
    I(l, !1), (O = (D = E.currentTarget).releasePointerCapture) === null || O === void 0 || O.call(D, E.pointerId);
  }
  var Be = Uc();
  _t(Be, 1, "side-panel", null, {}, { open });
  var He = C(Be);
  let nt;
  var ye = S(He, 2), Ut = C(ye), Xt = C(Ut);
  let qn;
  var wn = S(Xt, 2);
  let dr;
  var Yt = S(wn, 2);
  let jn;
  A(Ut);
  var Dn = S(Ut, 2);
  A(ye);
  var hr = S(ye, 2), Kn = (E) => {
    var O = Dc(), D = Ln(O);
    Gl(D);
    var de = S(D, 2), $e = C(de), Fe = Ce($e), Oe = S($e, 2), Et = C(Oe), Mt = S(Et, 2);
    A(Oe), A(de), Ee(() => {
      var vt;
      yi(D, p(i)), ke(Fe, `${(vt = p(x)) !== null && vt !== void 0 ? vt : ""} từ`);
    }), R("input", D, q), R("click", Et, G), R("click", Mt, K), ie(E, O);
  }, pr = (E) => {
    var O = Wc(), D = C(O), de = S(C(D), 2), $e = C(de), Fe = S($e, 2);
    A(de), A(D);
    var Oe = S(D, 2);
    Gl(Oe);
    var Et = S(Oe, 2), Mt = ($) => {
      var N = Kc(), Z = Ce(N);
      Ee(() => {
        Ze(Z, "title", p(_) || "Xem trước artifact"), Ze(Z, "srcdoc", p(m));
      }), ie($, N);
    }, vt = ($) => {
      var N = Gc();
      ie($, N);
    };
    Qe(Et, ($) => {
      p(g) ? $(Mt) : $(vt, -1);
    }), A(O), Ee(() => yi(Oe, p(d))), R("click", $e, ue), R("click", Fe, fe), R("input", Oe, W), R("keydown", Oe, ($) => {
      ($.ctrlKey || $.metaKey) && $.key === "Enter" && ($.preventDefault(), ue());
    }), ie(E, O);
  }, Gn = (E) => {
    var O = Vc(), D = C(O), de = C(D), $e = C(de);
    cr($e), Ge(2), A(de), Ge(2), A(D);
    var Fe = S(D, 2), Oe = C(Fe), Et = Ce(Oe), Mt = S(Oe, 2), vt = C(Mt);
    Cn(vt, 17, () => p(a), (re) => re.name, (re, ce) => {
      var Re = cs(), Hn = C(Re), mr = Ce(Hn, !0), si = S(Hn);
      A(Re), Ee(() => {
        var Fn;
        ke(mr, p(ce).name), ke(si, ` — ${(Fn = p(ce).description) !== null && Fn !== void 0 ? Fn : ""}`);
      }), ie(re, Re);
    });
    var $ = S(vt, 2), N = (re) => {
      var ce = zc();
      ie(re, ce);
    };
    Qe($, (re) => {
      p(a).length === 0 && re(N);
    }), A(Mt), A(Fe);
    var Z = S(Fe, 2), z = S(C(Z), 2), H = C(z);
    cr(H);
    var pe = S(H, 2);
    A(z);
    var ft = S(z, 2), Wn = (re) => {
      var ce = Jc(), Re = Ce(ce, !0);
      Ee(() => ke(Re, p(v))), ie(re, ce);
    };
    Qe(ft, (re) => {
      p(v) && re(Wn);
    }), A(Z);
    var Ve = S(Z, 2), De = C(Ve), Gt = C(De), _r = S(Gt), li = (re) => {
      var ce = Hc();
      R("click", ce, Y), ie(re, ce);
    };
    Qe(_r, (re) => {
      p(u).length && re(li);
    }), A(De);
    var zn = S(De, 2), dt = C(zn);
    Cn(dt, 17, () => p(u), Du, (re, ce) => {
      var Re = cs();
      let Hn;
      var mr = C(Re), si = Ce(mr, !0), Fn = S(mr);
      A(Re), Ee((ai) => {
        Hn = _t(Re, 1, "", null, Hn, { err: p(ce).ok === !1 }), ke(si, p(ce).tool || p(ce).step), ke(Fn, ` → ${ai != null ? ai : ""}`);
      }, [() => String(p(ce).result).slice(0, 120)]), ie(re, Re);
    });
    var gr = S(dt, 2), Jn = (re) => {
      var ce = Fc();
      ie(re, ce);
    };
    Qe(gr, (re) => {
      p(u).length === 0 && re(Jn);
    }), A(zn), A(Ve), A(O), Ee(() => {
      var re, ce, Re;
      Vu($e, p(h)), ke(Et, `Tool đã đăng ký (${(re = p(a).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(ce = p(c)) !== null && ce !== void 0 ? ce : ""}`), yi(H, p(o)), ke(Gt, `Trace (${(Re = p(u).length) !== null && Re !== void 0 ? Re : ""}) `);
    }), R("change", $e, T), R("input", H, (re) => I(o, re.currentTarget.value, !0)), R("keydown", H, (re) => re.key === "Enter" && he()), R("click", pe, he), ie(E, O);
  };
  Qe(hr, (E) => {
    p(w) === "notes" ? E(Kn) : p(w) === "preview" ? E(pr, 1) : E(Gn, -1);
  }), A(Be), ii(Be, (E) => I(s, E), () => p(s)), Ee(() => {
    var E;
    nt = _t(He, 1, "panel-resize-handle", null, nt, { dragging: p(l) }), Ze(He, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(E = Lc.min) !== null && E !== void 0 ? E : ""}px)`), qn = _t(Xt, 1, "panel-tab", null, qn, { active: p(w) === "notes" }), Ze(Xt, "aria-selected", p(w) === "notes"), dr = _t(wn, 1, "panel-tab", null, dr, { active: p(w) === "agent" }), Ze(wn, "aria-selected", p(w) === "agent"), jn = _t(Yt, 1, "panel-tab", null, jn, { active: p(w) === "preview" }), Ze(Yt, "aria-selected", p(w) === "preview");
  }), R("pointerdown", He, y), R("pointermove", He, B), R("pointerup", He, Le), R("click", Xt, () => ve.setPanelTab("notes")), R("click", wn, () => ve.setPanelTab("agent")), R("click", Yt, () => ve.setPanelTab("preview")), R("click", Dn, () => ve.setRightPanelOpen(!1)), ie(e, Be), pn();
}
Rn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var Yc = /* @__PURE__ */ oe("<span> </span>"), Qc = /* @__PURE__ */ oe('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Zc = /* @__PURE__ */ oe('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), ev = /* @__PURE__ */ oe('<div class="mp-empty">Không có model khớp.</div>'), tv = /* @__PURE__ */ oe('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search"></use></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions"><button id="sidebar-search-btn" class="btn sidebar-search-btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg> Tìm sâu</button> <span id="sidebar-search-count" class="sidebar-search-count"></span></div></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <input type="text" id="model-picker-filter" class="model-picker-filter" placeholder="Lọc model… (tên hoặc id)" aria-label="Lọc model"/> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"><!> <!></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count">0 tin nhắn</div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function nv(e, t) {
  hn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ le(!1), i = /* @__PURE__ */ le(""), l = /* @__PURE__ */ le(Bt([])), s = /* @__PURE__ */ le("Đang tải…");
  function a($) {
    const N = [], Z = window;
    let z = null;
    try {
      var H;
      z = ((H = Z.getModelMeta) === null || H === void 0 || (H = H.call(Z, $)) === null || H === void 0 ? void 0 : H.model) || null;
    } catch (Ve) {
      z = null;
    }
    const pe = String($ || "").toLowerCase();
    ((Array.isArray(z == null ? void 0 : z.inputModalities) ? z.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(pe)) && N.push({
      text: "Vision",
      cls: "b-vision"
    });
    const ft = !!z && (Array.isArray(z.thinkingLevels) || !!z.reasoning || !!z.reasoningBudgets || Array.isArray(z.levels) && z.noReasoning !== !0 || !!z.nvThinking), Wn = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(pe);
    return (ft || Wn) && N.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(pe) && N.push({
      text: "Fast",
      cls: "b-fast"
    }), N.slice(0, 3);
  }
  function o() {
    const $ = window.apiKeys;
    if (Array.isArray($)) return $.length;
    try {
      let N = 0;
      for (let Z = 1; Z <= 10; Z++) (localStorage.getItem(`jarvis_api_${Z}`) || "").trim() && N++;
      return N;
    } catch (N) {
      return 0;
    }
  }
  function c() {
    const $ = p(n);
    if (!$) return;
    const N = $.options[$.selectedIndex];
    I(s, N ? N.textContent.trim() : "Chọn model", !0);
  }
  function v() {
    const $ = p(n);
    if (!$) return;
    const N = [], Z = (z, H) => ({
      value: z.value,
      label: z.textContent.trim(),
      provider: H,
      badges: a(z.value)
    });
    Array.from($.children).forEach((z) => {
      if (z.tagName === "OPTGROUP") {
        const H = z, pe = Array.from(H.querySelectorAll("option")).map((ft) => Z(ft, ft.dataset.provider || ""));
        N.push({
          label: H.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || H.label,
          count: pe.length,
          items: pe
        });
      } else if (z.tagName === "OPTION") {
        const H = z;
        let pe = N.find((ft) => ft.label === "Khác");
        pe || (pe = {
          label: "Khác",
          count: 0,
          items: []
        }, N.push(pe)), pe.items.push(Z(H, H.dataset.provider || "")), pe.count = pe.items.length;
      }
    }), I(l, N, !0), c();
  }
  const h = /* @__PURE__ */ It(() => {
    const $ = p(i).trim().toLowerCase();
    return $ ? p(l).map((N) => ({
      ...N,
      items: N.items.filter((Z) => Z.label.toLowerCase().includes($) || Z.value.toLowerCase().includes($))
    })).filter((N) => N.items.length > 0) : p(l);
  });
  function d($, N) {
    const Z = p(n);
    if (!Z) return;
    const z = Array.from(Z.options), H = z.find((pe) => pe.value === $ && (!N || pe.dataset.provider === N)) || z.find((pe) => pe.value === $);
    H && (Z.selectedIndex = z.indexOf(H), Z.dispatchEvent(new Event("change", { bubbles: !0 })), c(), _(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    I(r, !0), I(i, ""), v(), setTimeout(() => {
      const $ = document.getElementById("model-picker-filter");
      $ == null || $.focus();
    }, 0);
  }
  function _() {
    I(r, !1);
  }
  function w() {
    p(r) ? _() : g();
  }
  function u($) {
    $.key === "Escape" && ($.preventDefault(), _());
  }
  We(() => {
    let $ = null, N = 0, Z = !1;
    const z = () => {
      if (Z) return;
      const H = document.getElementById("model-select");
      if (!H) {
        N++ < 50 && setTimeout(z, 100);
        return;
      }
      I(n, H, !0), v(), $ = new MutationObserver(() => v()), $.observe(H, {
        childList: !0,
        subtree: !0
      }), H.addEventListener("change", c);
    };
    return z(), () => {
      Z = !0, $ && $.disconnect();
      const H = document.getElementById("model-select");
      H && H.removeEventListener("change", c);
    };
  }), We(() => {
    if (!p(r)) return;
    const $ = (N) => {
      const Z = document.getElementById("model-picker");
      Z && !Z.contains(N.target) && _();
    };
    return document.addEventListener("click", $, !0), () => document.removeEventListener("click", $, !0);
  });
  var m = tv(), b = S(C(m), 2), T = S(C(b), 2), x = S(C(T), 6), q = S(C(x), 4), G = C(q), K = C(G);
  K.value = K.__value = "tavily";
  var W = S(K);
  W.value = W.__value = "serper", A(G), A(q), Ge(12), A(x);
  var ue = S(x, 2), fe = S(ue, 2), se = S(C(fe), 4), he = C(se), Y = Ce(he, !0);
  Ge(2), A(se);
  var y = S(se, 2);
  let B;
  var Le = C(y), Be = C(Le), He = Ce(Be), nt = S(Be, 2), ye = Ce(nt);
  A(Le);
  var Ut = S(Le, 2);
  cr(Ut);
  var Xt = S(Ut, 2), qn = C(Xt);
  Cn(qn, 17, () => p(h), ($) => $.label, ($, N) => {
    var Z = Zc(), z = Ln(Z), H = C(z), pe = S(H), ft = Ce(pe);
    A(z);
    var Wn = S(z, 2);
    Cn(Wn, 17, () => p(N).items, (Ve) => Ve.provider + "::" + Ve.value, (Ve, De) => {
      var Gt = Qc(), _r = C(Gt), li = Ce(_r, !0), zn = S(_r, 2);
      Cn(zn, 21, () => p(De).badges, (dt) => dt.text, (dt, gr) => {
        var Jn = Yc(), re = Ce(Jn, !0);
        Ee(() => {
          var ce;
          _t(Jn, 1, `mbadge ${(ce = p(gr).cls) !== null && ce !== void 0 ? ce : ""}`), ke(re, p(gr).text);
        }), ie(dt, Jn);
      }), A(zn), A(Gt), Ee(() => {
        var dt;
        Ze(Gt, "aria-selected", p(De).value === ((dt = p(n)) === null || dt === void 0 ? void 0 : dt.value)), ke(li, p(De).label);
      }), R("click", Gt, () => d(p(De).value, p(De).provider)), ie(Ve, Gt);
    }), Ee(() => {
      var Ve, De;
      ke(H, `${(Ve = p(N).label) !== null && Ve !== void 0 ? Ve : ""} `), ke(ft, `(${(De = p(N).items.length) !== null && De !== void 0 ? De : ""})`);
    }), ie($, Z);
  });
  var wn = S(qn, 2), dr = ($) => {
    var N = ev();
    ie($, N);
  };
  Qe(wn, ($) => {
    p(h).length === 0 && $(dr);
  }), A(Xt), A(y), A(fe);
  var Yt = S(fe, 2), jn = S(C(Yt), 2), Dn = C(jn);
  Dn.value = Dn.__value = "stream";
  var hr = S(Dn);
  hr.value = hr.__value = "interactions", A(jn), A(Yt);
  var Kn = S(Yt, 2), pr = S(C(Kn), 2), Gn = C(pr);
  Gn.value = Gn.__value = "minimal";
  var E = S(Gn);
  E.value = E.__value = "low";
  var O = S(E);
  O.value = O.__value = "medium";
  var D = S(O);
  D.value = D.__value = "high", A(pr), A(Kn);
  var de = S(Kn, 2), $e = S(C(de), 2), Fe = C($e);
  Fe.value = Fe.__value = "auto", A($e), Ge(2), A(de), Ge(6), A(T), A(b);
  var Oe = S(b, 2), Et = S(C(Oe), 2), Mt = C(Et), vt = S(Mt, 2);
  Ge(2), A(Et), A(Oe), A(m), Ee(($, N) => {
    Ze(se, "aria-expanded", p(r)), ke(Y, p(s)), B = _t(y, 1, "model-picker-popover", null, B, { open: p(r) }), ke(He, `Google: ${$ != null ? $ : ""} key`), ke(ye, `${N != null ? N : ""} model`);
  }, [() => o(), () => p(h).reduce(($, N) => $ + N.items.length, 0)]), R("click", ue, () => {
    var $, N;
    return ($ = (N = window).openKnowledgeModal) === null || $ === void 0 ? void 0 : $.call(N);
  }), R("click", se, w), R("keydown", y, u), yl(Ut, () => p(i), ($) => I(i, $)), R("click", Mt, () => {
    var $, N;
    return ($ = (N = window).openCloudSyncModal) === null || $ === void 0 ? void 0 : $.call(N);
  }), R("click", vt, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), ie(e, m), pn();
}
Rn(["click", "keydown"]);
var rv = /* @__PURE__ */ oe('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function iv(e, t) {
  hn(t, !0);
  let n = /* @__PURE__ */ le("…");
  We(() => {
    const y = document.querySelector('meta[name="jarvis-app-version"]');
    y && I(n, y.getAttribute("content") || "…", !0);
  });
  var r = rv(), i = Ln(r), l = C(i), s = S(C(l), 2), a = S(C(s), 4), o = Ce(a);
  A(s), A(l);
  var c = S(l, 2), v = C(c), h = S(v, 2), d = S(h, 2), g = S(d, 6), _ = C(g), w = S(_, 2), u = C(w), m = S(u, 2), b = S(m, 2);
  Ge(6), A(w), A(g), A(c), A(i);
  var T = S(i, 10), x = S(C(T), 2), q = S(C(x), 10), G = S(q, 2), K = S(G, 2);
  A(x);
  var W = S(x, 2), ue = C(W), fe = S(ue, 2), se = S(fe, 2), he = S(se, 2), Y = S(he, 2);
  A(W), Ge(6), A(T), Ee(() => {
    var y;
    return ke(o, `v${(y = p(n)) !== null && y !== void 0 ? y : ""}`);
  }), R("click", v, () => {
    var y, B;
    return (y = (B = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", h, () => {
    var y, B;
    return (y = (B = window).startLiveVoiceCall) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", d, () => {
    var y, B;
    return (y = (B = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", _, () => {
    var y, B;
    return (y = (B = window).toggleHeaderMore) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", u, () => {
    var y, B;
    return (y = (B = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", m, () => {
    var y, B;
    return (y = (B = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", b, () => {
    var y, B;
    return (y = (B = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", q, () => {
    var y, B;
    return (y = (B = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", G, () => {
    var y, B;
    return (y = (B = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", K, () => {
    var y, B;
    return (y = (B = window).toggleComposerMore) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", ue, () => {
    var y, B;
    return (y = (B = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", fe, () => {
    var y, B;
    return (y = (B = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", se, () => {
    var y, B;
    return (y = (B = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", he, () => {
    var y, B;
    return (y = (B = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(B);
  }), R("click", Y, () => {
    var y, B;
    return (y = (B = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(B);
  }), ie(e, r), pn();
}
Rn(["click"]);
var Pa = class {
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
    const l = Array.isArray((r = i.parameters) === null || r === void 0 ? void 0 : r.required) ? i.parameters.required : [];
    for (const c of l) if (t == null || t[c] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${c}'`
    };
    const s = Promise.resolve().then(() => i.handler(t)).then((c) => ({
      ok: !0,
      result: c
    })).catch((c) => ({
      ok: !1,
      error: String((c == null ? void 0 : c.message) || c)
    }));
    if (!n) return s;
    let a;
    const o = new Promise((c) => {
      a = setTimeout(() => c({
        ok: !1,
        error: `Tool ${e}: timeout ${n}ms`
      }), n);
    });
    try {
      return await Promise.race([s, o]);
    } finally {
      clearTimeout(a);
    }
  }
};
function lv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Ba(e) {
  const t = lv(String(e));
  let n = 0;
  const r = () => t[n], i = () => t[n++];
  function l() {
    const h = r();
    if (h === "(") {
      i();
      const g = c();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return g;
    }
    if (h === void 0 || !/^[0-9.]+$/.test(h)) throw new Error(`Token lạ: ${h}`);
    i();
    const d = Number(h);
    if (!Number.isFinite(d)) throw new Error("Số không hợp lệ");
    return d;
  }
  function s() {
    return r() === "-" ? (i(), -s()) : r() === "+" ? (i(), s()) : a();
  }
  function a() {
    const h = l();
    return r() === "^" ? (i(), Math.pow(h, s())) : h;
  }
  function o() {
    let h = s();
    for (; r() === "*" || r() === "/" || r() === "%"; ) {
      const d = i(), g = s();
      d === "*" ? h *= g : d === "/" ? h /= g : h %= g;
    }
    return h;
  }
  function c() {
    let h = o();
    for (; r() === "+" || r() === "-"; ) {
      const d = i(), g = o();
      h = d === "+" ? h + g : h - g;
    }
    return h;
  }
  const v = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return v;
}
function Ia(e = {}) {
  const t = new Pa();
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
      value: Ba(n)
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
      var l, s, a, o;
      return {
        text: ((l = i.item) === null || l === void 0 ? void 0 : l.text) || "",
        title: ((s = i.item) === null || s === void 0 ? void 0 : s.title) || ((a = i.item) === null || a === void 0 ? void 0 : a.docName) || "",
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
  ToolRegistry: Pa,
  createDefaultRegistry: Ia,
  safeCalc: Ba
});
function $l(e = []) {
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
function Na(e) {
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
  let l = i(n);
  if (!l) {
    const o = n.indexOf("{"), c = n.lastIndexOf("}");
    o >= 0 && c > o && (l = i(n.slice(o, c + 1)));
  }
  if (!l || typeof l != "object") return null;
  const s = l.action === "final" || l.action === "tool" ? l.action : void 0, a = l.name || l.tool;
  return !s && !a && !l.answer ? null : {
    action: s,
    name: a,
    arguments: l.arguments || l.args || l.input || {},
    answer: (t = l.answer) !== null && t !== void 0 ? t : l.response
  };
}
async function La(e = {}) {
  const { goal: t, llm: n, registry: r, maxSteps: i = 5, onStep: l, systemPrompt: s, history: a = [] } = e;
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
  const o = typeof r.list == "function" ? r.list() : [], c = s || $l(o), v = [];
  let h = [
    ...a,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), d = 0;
  for (let _ = 1; _ <= Math.max(1, i); _++) {
    const w = `${c}

${h}`;
    let u;
    try {
      u = await n(w);
    } catch (q) {
      return v.push({
        step: _,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(q == null ? void 0 : q.message) || q}`
      }), l == null || l(v[v.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: v
      };
    }
    const m = Na(u);
    if (!m) {
      if (d++, h += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, d >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: v,
        rawReply: u
      };
      continue;
    }
    if (m.action === "final" || m.action !== "tool" && m.answer) {
      var g;
      const q = (g = m.answer) !== null && g !== void 0 ? g : "";
      return v.push({
        step: _,
        tool: null,
        ok: !0,
        result: q,
        final: !0
      }), l == null || l(v[v.length - 1], { goal: t }), {
        done: !0,
        answer: q,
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
    d = T.ok ? 0 : d + 1;
    const x = {
      step: _,
      tool: b,
      args: m.arguments || {},
      ok: !!T.ok,
      result: T.ok ? T.result : T.error
    };
    if (v.push(x), l == null || l(x, { goal: t }), h += `
Kết quả công cụ [${b}]: ${JSON.stringify(T).slice(0, 4e3)}`, d >= 3) return {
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
  buildSystemPrompt: $l,
  extractJsonAction: Na,
  runAgent: La,
  ...window.JarvisAgent || {}
});
var Oa = "jarvis_mcp_servers";
function El() {
  try {
    const e = localStorage.getItem(Oa), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Ra(e) {
  try {
    return localStorage.setItem(Oa, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function sv(e = {}) {
  const { getClient: t } = e, n = El();
  if (!n.length) return null;
  const r = n.map((i) => {
    const l = t ? t(i) : new window.McpClient(i);
    return {
      name: i.name || i.url,
      client: l
    };
  });
  return {
    list: async () => {
      const i = [];
      for (const { name: l, client: s } of r) try {
        (await s.listTools() || []).forEach((a) => i.push({
          server: l,
          ...a
        }));
      } catch (a) {
        i.push({
          server: l,
          error: String((a == null ? void 0 : a.message) || a)
        });
      }
      return i;
    },
    call: async (i, l) => {
      let s;
      for (const { client: a } of r) try {
        return await a.callTool(i, l);
      } catch (o) {
        s = o;
      }
      throw s || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${i}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: El,
  saveMcpServers: Ra,
  createMcpHandlers: sv
});
function vs(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? mn(yc, { target: t }) : null;
}
function fs(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? mn(jc, { target: t }) : null;
}
function ds(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? mn(nv, { target: t }) : null;
}
function hs(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? mn(iv, { target: t }) : null;
}
function ps(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = mn(Xc, { target: t }), r = () => {
    t.style.setProperty("--panel-width", ve.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", ve.state.rightPanelOpen), t.setAttribute("aria-hidden", ve.state.rightPanelOpen ? "false" : "true");
  };
  return r(), Ca(r), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const l = ve.state.rightPanelOpen;
      r.setAttribute("aria-pressed", l ? "true" : "false"), r.classList.toggle("active", l);
    };
    r.addEventListener("click", () => ve.toggleRightPanel()), Ca(i), i();
  };
  window.__jarvisIslandReady = !1, window.appConfirm = (r) => as("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => as("prompt", String(r != null ? r : ""), i).then((l) => typeof l == "string" ? l : null), window.JarvisUI = {
    toggleRightPanel: () => ve.toggleRightPanel(),
    setRightPanelOpen: (r) => ve.setRightPanelOpen(r),
    setRightPanelWidth: (r) => ve.setRightPanelWidth(r),
    setPanelTab: (r) => ve.setPanelTab(r),
    setComposerSending: (r) => ve.setComposerSending(r),
    pushAgentTrace: (r) => ve.pushAgentTrace(r),
    clearAgentTrace: () => ve.clearAgentTrace(),
    getSnapshot: () => Nc()
  }, window.mountJarvisIsland = vs, window.mountJarvisComposer = fs, window.mountJarvisSidePanel = ps, window.mountJarvisSidebar = ds, window.mountJarvisChatView = hs;
  const e = Ia({
    ragSearch: (r, i) => {
      var l, s, a;
      return (l = (s = window.JarvisRAG) === null || s === void 0 || (a = s.searchSimilar) === null || a === void 0 ? void 0 : a.call(s, r, i)) !== null && l !== void 0 ? l : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var r;
        const i = (r = window.JarvisMcpTools) === null || r === void 0 ? void 0 : r.createMcpHandlers();
        return i ? i.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (r, i) => {
        var l;
        const s = (l = window.JarvisMcpTools) === null || l === void 0 ? void 0 : l.createMcpHandlers();
        return s ? s.call(r, i) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (r, i) => e.execute(r, i),
    runAgent: (r) => La({
      registry: e,
      ...r
    }),
    systemPrompt: () => $l(e.list()),
    mcpServers: () => El(),
    setMcpServers: (r) => Ra(r)
  };
  const t = () => {
    const r = [
      ["Island", () => {
        document.getElementById("svelte-root") && vs();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && ds();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && hs();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && fs();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && ps();
      }],
      ["PanelToggle", () => n()]
    ];
    for (const [i, l] of r) try {
      l();
    } catch (s) {
      console.error("[SvelteIsland] mount failed:", i, s);
    }
    try {
      window.__jarvisIslandReady = !0, window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (i) {
    }
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  hs as mountJarvisChatView,
  fs as mountJarvisComposer,
  vs as mountJarvisIsland,
  ps as mountJarvisSidePanel,
  ds as mountJarvisSidebar
};
