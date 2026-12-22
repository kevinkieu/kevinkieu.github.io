var rs = Array.isArray, Fa = Array.prototype.indexOf, zn = Array.prototype.includes, Yr = Array.from, Ds = Object.keys, Qr = Object.defineProperty, cn = Object.getOwnPropertyDescriptor, Va = Object.getOwnPropertyDescriptors, Ml = Object.prototype, Ua = Array.prototype, is = Object.getPrototypeOf, Ks = Object.isExtensible, hn = () => {
};
function Xa(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Al() {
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
function Ya(e, t) {
  if (ur(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (ur(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Qa(e) {
  var t = Ya(e, "string");
  return ur(t) == "symbol" ? t : t + "";
}
function ne(e, t, n) {
  return (t = Qa(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var di, Rv = 1 << 24, Et = 1024, Mt = 2048, ze = 4096, ss = 8192, Cl = 16384, ls = 32768, Bi = 1 << 25, Zr = 65536, qv = 1 << 17, jv = 1 << 18, Fn = 1 << 19, Za = 1 << 20, pn = 1 << 25, Gs = 1 << 21, as = 1 << 22, mn = 1 << 23, eo = 1 << 27, kn = 1 << 26, $r = /* @__PURE__ */ Symbol("$state"), Pl = /* @__PURE__ */ Symbol("component"), to = /* @__PURE__ */ Symbol("legacy props"), no = /* @__PURE__ */ Symbol("proxy path"), Oi = /* @__PURE__ */ Symbol("attributes"), Ri = /* @__PURE__ */ Symbol("class"), ro = /* @__PURE__ */ Symbol("style"), Er = /* @__PURE__ */ Symbol("text"), ar = /* @__PURE__ */ Symbol("form reset");
var qi = new class extends Error {
  constructor(...t) {
    super(...t), ne(this, "name", "StaleReactionError"), ne(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), io = !!(!((di = globalThis.document) === null || di === void 0) && di.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var so = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Qt = {}, Pe = /* @__PURE__ */ Symbol("uninitialized");
function lo() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ao(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function ei(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function oo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var X = !1;
function at(e) {
  X = e;
}
var se;
function Qe(e) {
  if (e === null)
    throw ei(), Qt;
  return se = e;
}
function ti() {
  return Qe(/* @__PURE__ */ Ct(se));
}
function E(e) {
  if (X) {
    if (/* @__PURE__ */ Ct(se) !== null)
      throw ei(), Qt;
    se = e;
  }
}
function qe(e = 1) {
  if (X) {
    for (var t = e, n = se; t--; ) n = /* @__PURE__ */ Ct(n);
    se = n;
  }
}
function Br(e = !0) {
  for (var t = 0, n = se; ; ) {
    if (Pt(n) === 8) {
      var r, i = (r = xn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Ct(n);
    e && bs(n), n = s;
  }
}
function os(e) {
  var t;
  if (!e || Pt(e) !== 8)
    throw ei(), Qt;
  return (t = xn(e)) !== null && t !== void 0 ? t : "";
}
function Il(e) {
  return e === this.v;
}
function Ll(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Nl(e) {
  return !Ll(e, this.v);
}
function Bl(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function uo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function co(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function vo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function fo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ho() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function po() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ol() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function go() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function _o() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function mo() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function bo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ae = !1, us = !1;
var ke = !1;
var wo = [];
function yo(e, t = !1, n = !1) {
  return Mr(e, /* @__PURE__ */ new Map(), "", wo, null, n);
}
function Mr(e, t, n, r, i = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var l = t.get(e);
    if (l !== void 0) return l;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (rs(e)) {
      var a = Array(e.length);
      t.set(e, a), i !== null && t.set(i, a);
      for (var o = 0; o < e.length; o += 1) {
        var u = e[o];
        o in e && (a[o] = Mr(u, t, n, r, null, s));
      }
      return a;
    }
    if (is(e) === Ml) {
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
var dn = [];
function Rl() {
  var e = dn;
  dn = [], Xa(e);
}
function Zt(e) {
  if (dn.length === 0 && !or) {
    var t = dn;
    queueMicrotask(() => {
      t === dn && Rl();
    });
  }
  dn.push(e);
}
function ko() {
  for (; dn.length > 0; ) Rl();
}
var So = ~(Mt | ze | Et);
function We(e, t) {
  e.f = e.f & So | t;
}
function _r(e) {
  (e.f & 512) !== 0 || e.edges === null ? We(e, Et) : We(e, ze);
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
    l: us && !t ? {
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
    for (var r of n) sa(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ae = t.p, 0)
    var i;
  return cs(e);
}
function cs(e = {}) {
  return Qr(e, Pl, { value: !0 }), e;
}
function mr() {
  return !us || Ae !== null && Ae.l === null;
}
var x = null;
function ql(e) {
  x = e;
}
var Or = 0, Ar = [];
function Ht(e) {
  var t = x;
  return x = e, Or += 1, X && e !== null && (at(!1), Ar.push(Or)), t;
}
function Wt(e) {
  Ar[Ar.length - 1] === Or && (Ar.pop(), at(!0)), Or -= 1, x = e;
}
function jl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function vs(e, t) {
  jl(e, t), t.add(e);
}
function Y(e, t, n) {
  jl(e, t), t.set(e, n);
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
function xo(e, t, n, r) {
  var i = ee, s = t.map(mr() ? ds : Kl);
  if (!ae) {
    r(s);
    return;
  }
  var l = e.filter((v) => !v.settled);
  if (l.length > 0) {
    var a = To(), o = Dl();
    (l.length === 1 ? l[0].promise : Promise.all(l.map((v) => v.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(l[0].run.get_batch());
        try {
          u();
        } catch (v) {
          Tt(v, i);
        }
        ji();
      }
    }).finally(o);
  } else u();
  function u() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        r(s);
        return;
      }
      var v = n.map((h) => /* @__PURE__ */ Mo(h)), p = null;
      si(() => {
        for (var h of v) if (Ao(h)) {
          d(h);
          return;
        }
        p !== null ? R.revalidate_branch(p) : p = nt(() => {
          try {
            r([...s, ...v]);
          } catch (_) {
            Tt(_, i);
          }
        });
      }, Zr);
    }
  }
}
function To() {
  var e = ee, t = Q, n = Ae, r = R, i = ke ? x : null;
  if (0) var s;
  return function(a = r) {
    At(e), ot(t), Hn(n), ke && ql(i), a !== null && (e.f & 16384) === 0 && lt(a).activate();
  };
}
var $o = !1;
function ji(e = !0) {
  $o = !1, At(null), ot(null), Hn(null), ke && ql(null), e && (R == null || R.deactivate());
}
var Eo = null;
function Dl() {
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
function ds(e) {
  var t = 2 | Mt;
  return ee !== null && (ee.f |= Fn), {
    ctx: Ae,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Il,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Pe,
    wv: 0,
    parent: ee,
    ac: null
  };
}
var wt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Mo(e, t, n, r) {
  var i = fr(Pe);
  i.f |= as;
  var s = /* @__PURE__ */ new Set(), l = Eo, a = l && R, o = l && [];
  function u(v = !1) {
    var p = o;
    if (p !== null) {
      o = v ? null : [], v && (a = null);
      for (const h of p) h();
    }
  }
  return gu(() => {
    var v, p = ee, h = Al();
    try {
      var _ = e();
      if (_ === Pe) return;
      var g = Promise.resolve(_), b = Le == null ? void 0 : Le.signal;
      g.then((M) => {
        ji(), b != null && b.aborted || h.resolve(M);
      }, (M) => {
        ji(), !(b != null && b.aborted || M === qi && l === null) && h.reject(M === qi ? wt : M);
      });
    } catch (M) {
      h.reject(M);
    }
    var c = R, m = Dl();
    (v = c.async_deriveds.get(p)) === null || v === void 0 || v.reject(wt), s.add(h), c.async_deriveds.set(p, h);
    const w = (M, $ = void 0) => {
      if (o !== null && $ !== wt) {
        var S;
        if ((S = a) !== null && S !== void 0 || (a = c), lt(c) !== lt(a)) {
          o.push(() => {
            var W = (p.f & 16384) !== 0 || (c.linked ? c.async_deriveds.get(p) !== h : !lt(c).linked);
            w(M, W ? wt : $);
          });
          return;
        }
      }
      if (m(), s.delete(h), $) {
        if (o !== null && a !== null && (s.size > 0 || $ === wt) && lt(a) === lt(c) && lt(c).async_deriveds.get(p) === h) {
          a = null, u();
          return;
        } else if ($ === wt) return;
      }
      var G = i.equals(M) && !$ && (i.f & 8388608) === 0;
      lt(c).capture(i, $ != null ? $ : M, G, !!$), l !== null && (l.switch(c), l.continued.push(() => u(!0)), l = null), r == null || r($), r = void 0;
    };
    h.promise.then(w, (M) => w(null, M || "unknown"));
  }), ks(() => {
    r == null || r(wt), r = void 0;
    for (const v of s) v.reject(wt);
    o !== null && queueMicrotask(() => u(!0));
  }), i;
}
function Ao(e) {
  var t;
  return ((t = D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v === Pe;
}
// @__NO_SIDE_EFFECTS__
function St(e) {
  const t = /* @__PURE__ */ ds(e);
  return ae || da(t), t;
}
// @__NO_SIDE_EFFECTS__
function Kl(e) {
  const t = /* @__PURE__ */ ds(e);
  return t.equals = Nl, t;
}
function Co(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Fe(t[n]);
  }
}
function ni(e) {
  var t = ee, n = e.parent;
  if (!Lt && n !== null && e.v !== Pe && (n.f & 24576) !== 0)
    return lo(), _r(e), e.v;
  At(n);
  var r = dr;
  try {
    return Co(e), _a(e);
  } finally {
    At(t);
  }
}
function cr(e) {
  var t = e;
  if (oi(t)) {
    var n = ce == null ? void 0 : ce.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && zr(r.deps, r.dv) ? (n.delete(t), wa(t, r)) : ni(t);
  }
}
function Rr(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Ie !== null && (e.f & 512) === 0 && (n = ku(e), n !== void 0))
    return n;
  var r = pr, i = ce, s = D.get(e), l = s != null ? s : e, a = s === void 0 ? (e.f & kn) !== 0 : s.assigned, o = i.get_record(e);
  if (a && !Es((o != null ? o : e).deps, l.wv)) n = l;
  else if (o !== void 0 && zr(o.deps, o.dv)) n = o;
  else if (s === void 0 && !a && e.dv !== null && zr(e.deps, e.dv)) n = e;
  else {
    var u, v;
    ni(e), n = (u = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && u !== void 0 ? u : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Ie !== null && Su(e, n, r), n;
}
function Po(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), As(n), n.fn !== null && (n.teardown = hn), Cs(n), xs(n);
    }
  }
}
function Gl(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Wn(t);
}
var Jl, De = null, vn = null, R = null, Cr = null, Z = null;
function Di(e) {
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
function Hl(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var D = null, Se = null, ce = null, Ki = null, Pr = /* @__PURE__ */ new Set(), bn = /* @__PURE__ */ new Set(), or = !1, vr = null, qr = null, Wl = 0;
var on = null, fi = 0, Io = 1, jr = null, Gi = /* @__PURE__ */ new WeakMap(), hi = /* @__PURE__ */ new WeakMap(), Ye = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new WeakSet(), zt = class zl {
  constructor() {
    vs(this, F), ne(this, "id", Io++), ne(this, "started", !1), ne(this, "linked", !0), ne(this, "prev", null), ne(this, "next", null), ne(this, "async_deriveds", /* @__PURE__ */ new Map()), ne(this, "current", /* @__PURE__ */ new Map()), ne(this, "previous", /* @__PURE__ */ new Map()), ne(this, "records", null), ne(this, "folded", []), Y(this, Gi, /* @__PURE__ */ new Map()), Y(this, hi, /* @__PURE__ */ new Map()), Y(this, Ye, /* @__PURE__ */ new Map()), Y(this, jt, []), Y(this, ir, null), Y(this, Kt, /* @__PURE__ */ new Map()), Y(this, Rt, []), Y(this, jn, /* @__PURE__ */ new Set()), Y(this, On, /* @__PURE__ */ new Set()), ne(this, "is_fork", !1), ne(this, "merged", null), ne(this, "merge_requests", /* @__PURE__ */ new Set()), Y(this, pi, !1), Y(this, tr, !1), vn === null ? De = vn = this : (vn.next = this, this.prev = vn), vn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (I(F, this, sr).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ae) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (I(F, this, sr).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!ae) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || I(F, this, sr).call(this, n)) return !1;
    for (var r = De; r !== null; r = r.next)
      if (!(r !== this && !f(pi, r))) {
        for (const i of f(Ye, r).keys()) if (this.is_blocked_by(i, t)) return !1;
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
      var r = n.f;
      (r & 24576) === 0 && !I(F, this, sr).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, ze), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, s = null) {
    var l = this.previous.get(t), a = Ko(this, t);
    l === void 0 && (l = a == null ? void 0 : a.previous.get(t), l === void 0 && (t.v !== Pe || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & kn) !== 0
    }), l !== void 0 && this.previous.set(t, l)), Lt ? Hl(t) : l !== void 0 && (Z == null || Z.reverted_values.set(t, l), Z == null || Z.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : $s(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & as) !== 0
    };
    if (this.current.set(t, o), Ir) {
      var u;
      ((u = qt) !== null && u !== void 0 ? u : qt = /* @__PURE__ */ new Set()).add(t);
    }
    D == null || D.set(t, o), r && ai(), Se == null || Se.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && Go(t, o), r || (on = null, fi = 0, this.mark(t, Mt, s), on = null, Qs && dr.size > 0 && Wo === 0 && zo());
  }
  deactivate() {
    R = Cr = D = Se = ce = null;
  }
  flush() {
    var t = ri(this.previous);
    try {
      if (I(F, this, Hs).call(this), Pr.size > 0) for (const n of Pr)
        Pr.delete(n), n.linked && !f(tr, n) && I(F, n, Hs).call(n);
    } finally {
      Wl = 0, Ki = null, vr = null, qr = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    I(F, this, Ul).call(this, f(hi, this));
    for (const n of this.async_deriveds.values()) n.reject(wt);
    I(F, this, Kr).call(this), (t = f(ir, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ae && (ie(pi, this, !0), I(F, this, Ro).call(this), this.linked && this.prev !== null && I(F, this, qo).call(this));
  }
  increment(t) {
    var n;
    if (ae) {
      var r = (n = f(Ye, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Ye, this).set(t, r + 1);
    }
  }
  decrement(t) {
    ae && (f(jt, this).push(t), !f(tr, this) && (ie(tr, this, !0), Zt(() => {
      ie(tr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Gi, this).set(t, st != null && st.size ? st : null);
  }
  ondiscard(t) {
    f(hi, this).set(t, st != null && st.size ? st : null);
  }
  settled() {
    var t;
    return ((t = f(ir, this)) !== null && t !== void 0 ? t : ie(ir, this, Al())).promise;
  }
  static ensure() {
    if (R === null) {
      const t = R = new zl();
      Cr === null && !or && Zt(() => {
        t.started || t.flush();
      });
    }
    return R;
  }
  activate() {
    if (R = this, ce = this, jr !== this.id && (jr = null), !ae) {
      D = Se = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      D = Se = null;
      return;
    }
    D = new Map(this.current), Se = /* @__PURE__ */ new Map();
    for (let t = De; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && I(F, t, Vl).call(t, this)) this.folded.push(t);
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
      if (fi += l, fi > 1e5 && on === null && (on = /* @__PURE__ */ new Set()), on !== null) {
        if (on.has(t)) return;
        on.add(t);
      }
      for (var a = 0; a < l; a++) {
        var o = i[a], u = o.f;
        if (!(!s && o === ee)) {
          var v = (u & Mt) === 0;
          if (Qs && (u & 131072) !== 0)
            this.is_fork || (v && We(o, n), dr.add(o));
          else if ((u & 2) !== 0) {
            v && We(o, n);
            var p = o;
            Se == null || Se.delete(p), this.mark(p, ze, r);
          } else if (v) {
            var h = o;
            (u & 16) !== 0 && et !== null && (We(h, n), et.add(h)), r !== null ? (We(h, n), r.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Ki = t, ce !== null && ce !== this && t !== Q) {
      I(F, this, Dr).call(this, t, (t.f & 2097152) !== 0 ? n : ze);
      return;
    }
    if (Cr !== this && Q === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        I(F, this, Dr).call(this, t, ze);
        return;
      }
      n = ze;
    }
    I(F, this, Xl).call(this, t, n);
  }
};
Jl = zt;
function Js() {
  if (!ae) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Ye, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function sr(e) {
  return f(jn, this).has(e) || (e.f & 33554432) !== 0 && !f(On, this).has(e);
}
function Lo() {
  var e = [];
  for (const i of f(Rt, this))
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
  return ie(Rt, this, []), e;
}
function Hs() {
  for (var e = this; e !== null; ) e = I(F, e, No).call(e);
}
function No() {
  var e;
  if (R = Cr = this, f(jt, this).length > 0) {
    for (const c of f(jt, this)) {
      var t, n = (t = f(Ye, this).get(c)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Ye, this).delete(c) : f(Ye, this).set(c, n - 1);
    }
    f(jt, this).length = 0;
  }
  if (Z == null || Z.derived_cache.clear(), ae && this.started && jr !== this.id && I(F, this, Fl).call(this, this.current.keys()), this.started = !0, jr = this.id, f(Kt, this).size > 0) {
    for (const [c, m] of f(Kt, this)) I(F, this, Xl).call(this, c, m);
    f(Kt, this).clear();
  }
  this.activate();
  for (var r = vr = [], i = [], s = qr = []; f(Rt, this).length > 0; ) {
    Wl++ > 1e3 && (I(F, this, Kr).call(this), jo());
    for (const c of I(F, this, Lo).call(this)) try {
      I(F, this, Bo).call(this, c, r, i);
    } catch (m) {
      throw Ji(c, !0), I(F, this, Js).call(this) || this.discard(), m;
    }
    if (f(Rt, this).length > 0) {
      for (const c of i) f(Rt, this).push(c);
      for (const c of r) f(Rt, this).push(c);
      i.length = 0, r.length = 0;
    }
  }
  if (R = null, s.length > 0) {
    var l = Jl.ensure();
    for (const c of s) (c.f & 1024) === 0 && l.schedule(c, ze);
  }
  if (vr = null, qr = null, this.merge_requests.size > 0) {
    const c = Array.from(this.merge_requests, lt).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, w) => m.id - w.id);
    if (this.merge_requests.clear(), c.length > 0) {
      I(F, this, Ln).call(this, i), I(F, this, Ln).call(this, r);
      for (var a = this, o = c.length; o--; ) {
        var u = c[o];
        u !== a && (I(F, u, Ws).call(u, a), a = u);
      }
      return a;
    }
  }
  if (I(F, this, Js).call(this)) {
    I(F, this, Ln).call(this, i), I(F, this, Ln).call(this, r);
    for (const c of f(jn, this)) Ji(c);
    return s.length > 0 ? R : null;
  }
  const v = I(F, this, Oo).call(this);
  if (v)
    return I(F, this, Ln).call(this, i), I(F, this, Ln).call(this, r), I(F, v, Ws).call(v, this), v;
  if (ae && bn.size > 0)
    for (const c of bn) c.is_ready(this) && (c.reveal(), c.queue_effects(r));
  I(F, this, Yl).call(this, !0), I(F, this, Ul).call(this, f(Gi, this));
  var p = Ir, h = qt;
  try {
    Ir = !0;
    var _ = Fs(i);
    ke && zs !== null && zs(), Fs(r, _);
  } finally {
    Ir = p, qt = h;
  }
  (e = f(ir, this)) === null || e === void 0 || e.resolve();
  var g = R;
  if (f(Ye, this).size === 0 && (f(Rt, this).length === 0 || g !== null) && I(F, this, Kr).call(this), ae && this.commit_writes(), g !== null && Z !== null)
    for (const [c, m] of Z.reverted_values) {
      var b;
      ((b = g.previous.get(c)) === null || b === void 0 ? void 0 : b.wv) !== m.wv && Z.reverted_values.delete(c);
    }
  return g;
}
function Fl(e) {
  if (ae) {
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
function Bo(e, t, n) {
  e.f ^= Et;
  for (var r = e.first; r !== null; ) {
    var i = r.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || I(F, this, sr).call(this, r)) && r.fn !== null) {
      s ? r.f ^= Et : (i & 4) !== 0 ? t.push(r) : ae && (i & 16777224) !== 0 ? n.push(r) : oi(r) && Wn(r);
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
function Oo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && I(F, this, Vl).call(this, e)) return e;
  return null;
}
function Vl(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Ws(e) {
  var t;
  for (const o of e.merge_requests) this.merge_requests.add(o);
  e.merge_requests.clear();
  for (const [o, u] of e.current) {
    if (!this.previous.has(o)) {
      const v = e.previous.get(o);
      v && this.previous.set(o, v);
    }
    this.current.set(o, u);
  }
  for (const [o, u] of e.async_deriveds) {
    const v = this.async_deriveds.get(o);
    v && v !== u && u.promise.then(v.resolve, v.reject), this.async_deriveds.set(o, u);
  }
  for (const [o, u] of (t = e.records) !== null && t !== void 0 ? t : []) if ((o.f & 16) === 0) {
    var n, r, i, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, u), (i = e.records) === null || i === void 0 || i.delete(o), Fr(o, s);
  }
  if (e.async_deriveds.clear(), f(Ye, e).size > 0) {
    for (const [o, u] of f(Ye, e)) {
      var l;
      f(Ye, this).set(o, ((l = f(Ye, this).get(o)) !== null && l !== void 0 ? l : 0) + u);
    }
    f(Ye, e).clear();
  }
  if (f(jt, e).length > 0) {
    for (const o of f(jt, e)) f(jt, this).push(o);
    f(jt, e).length = 0;
  }
  if (f(Kt, e).size > 0) {
    for (const [o, u] of f(Kt, e)) I(F, this, Dr).call(this, o, u);
    f(Kt, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, I(F, e, Kr).call(e);
}
function Dr(e, t) {
  (t === 2048 || f(Kt, this).get(e) !== 2048) && f(Kt, this).set(e, t);
}
function Ln(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (Mt | ze);
    r !== 0 && (I(F, this, Dr).call(this, n, n.dv === null ? ze : r), We(n, Et));
  }
}
function Ro() {
  if (ae) {
    for (let i = De; i !== null; i = i.next)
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
          r && e ? i.discard() : t.length > 0 && (I(F, i, Fl).call(i, t), Pr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Ul(e) {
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
function Xl(e, t) {
  (e.f & 2048) === 0 && We(e, t), f(Rt, this).push(e);
}
function Yl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, l] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && Wi(l) && !Wi(s);
        if (e && !n && (wa(s, l), (s.f & 4194304) !== 0))
          for (let a = De; a !== null; a = a.next) {
            var r;
            if (a !== this && !(!((r = a.records) === null || r === void 0) && r.has(s))) {
              var i;
              (i = a.async_deriveds.get(s)) === null || i === void 0 || i.reject(wt);
            }
          }
        Au(s);
      }
      Fr(s, l);
    }
  }
}
function qo() {
  if (ae) {
    var e = this.prev, t = De;
    e.next = this.next, this.next === null ? vn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = De = this, this.id = t.id - 1;
  }
}
function Kr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? De = t : e.next = t, t === null ? vn = e : t.prev = e, this.linked = !1, I(F, this, Yl).call(this);
  }
}
var zs = null;
function fs(e) {
  var t = or, n = ce !== R ? ce : null;
  or = !0;
  try {
    var r;
    for (e && (fs(), r = e()); ; ) {
      if (ko(), R === null) return r;
      R.flush();
    }
  } finally {
    or = t, ce = n;
  }
}
function jo() {
  if (0) {
    var e;
    for (const r of R.current.keys()) {
      var t;
      for (const [i, s] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    ho();
  } catch (r) {
    Tt(r, Ki);
  }
}
var Ir = !1, qt = null, et = null, st = null;
function Do(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Fs(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && !(R != null && R.is_skipped(i)) && !Do(i) && oi(i)) {
      et = /* @__PURE__ */ new Set();
      var s = hr;
      if (Wn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && aa(i), (et == null ? void 0 : et.size) > 0) {
        var l = Z;
        t !== null && ri(t);
        var a = st;
        st = new Map(t);
        try {
          for (const v of et) {
            if ((v.f & 24576) !== 0 || R != null && R.is_skipped(v)) continue;
            const p = [v];
            let h = v.parent;
            for (; h !== null; )
              et.has(h) && (et.delete(h), p.push(h)), h = h.parent;
            for (let _ = p.length - 1; _ >= 0; _--) {
              const g = p[_];
              (g.f & 24576) !== 0 || R != null && R.is_skipped(g) || Wn(g);
            }
          }
        } finally {
          st = a, et == null || et.clear(), Z = l;
        }
      }
      if (hr !== s && R !== null && qt !== null) for (const v of qt) {
        var o = R.current.get(v);
        if (o !== void 0 && o.wv > s) {
          var u;
          ((u = t) !== null && u !== void 0 ? u : t = /* @__PURE__ */ new Map()).set(v, o);
        }
      }
    }
    qt == null || qt.clear();
  }
  return et = null, t;
}
function Ko(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Go(e, t) {
  ai(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= kn, _r(e));
}
function Jo(e) {
  var t = D, n = Se, r = ce;
  D = Se = ce = null;
  try {
    e();
  } finally {
    D = t, Se = n, ce = r;
  }
}
function Ji(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    We(e, Et);
    for (var n = e.first; n !== null; )
      Ji(n, t), n = n.next;
  }
}
function Vs(e, t) {
  return e.label = t, Ho(e.v, t), e;
}
function Ho(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[no];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var dr = /* @__PURE__ */ new Set();
var Wo = 0;
function fr(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Il,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const n = fr(e, t);
  return da(n), n;
}
// @__NO_SIDE_EFFECTS__
function hs(e, t = !1, n = !0) {
  const r = fr(e);
  if (t || (r.equals = Nl), us && n && Ae !== null && Ae.l !== null) {
    var i, s;
    ((s = (i = Ae.l).s) !== null && s !== void 0 ? s : i.s = []).push(r);
  }
  return r;
}
function Lr(e) {
  Q !== null && (!vt || (Q.f & 131072) !== 0) && mr() && (Q.f & 4325394) !== 0 && (ht === null || !ht.has(e)) && mo();
}
function O(e, t, n = !1) {
  return Lr(e), Xt(e, t, n);
}
function Xt(e, t, n = !1) {
  let r = n ? kt(t) : t;
  return Gr(e, r, qr);
}
function Gr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = D == null ? void 0 : D.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = zt.ensure();
    if ((e.f & 67110914) === 2050 && ni(e), s.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || ee !== null))
      var l, a, o;
    mr() && ee !== null && (ee.f & 1024) !== 0 && (ee.f & 96) === 0 && (it === null ? wu([e]) : it.push(e));
  } else Lt && Hl(e);
  return t;
}
function zo() {
  Jo(Fo);
}
function Fo() {
  for (const e of dr) {
    (e.f & 1024) !== 0 && We(e, ze);
    let t;
    try {
      t = oi(e);
    } catch (n) {
      t = !0;
    }
    t && Wn(e);
  }
  dr.clear();
}
function Us(e) {
  Xt(e, e.v + 1);
}
var Vo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function gi(e) {
  var t;
  return ((t = D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Xs(e) {
  var t, n = Lt && e.wv <= li ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v;
}
function kt(e) {
  if (typeof e != "object" || e === null || $r in e || Pl in e) return e;
  const t = is(e);
  if (t !== Ml && t !== Ua) return e;
  var n = /* @__PURE__ */ new Map(), r = rs(e), i = /* @__PURE__ */ le(0), s = null, l = gn, a = (h) => {
    if (gn === l) return h();
    var _ = Q, g = gn;
    ot(null), nl(l);
    var b = h();
    return ot(_), nl(g), b;
  };
  r && n.set("length", /* @__PURE__ */ le(e.length, s));
  var o = "";
  let u = !1;
  function v(h) {
    if (!u) {
      u = !0, o = h, Vs(i, `${o} version`);
      for (const [_, g] of n) Vs(g, Uo(o, _));
      u = !1;
    }
  }
  var p = (h, _) => a(() => {
    var g = _ != null && _.writable ? _.value : Pe, b = /* @__PURE__ */ le(g, s);
    try {
      b.v = kt(g);
    } catch (c) {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(h, _, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && go(), Lr(i);
      var b = n.get(_);
      return b === void 0 ? a(() => {
        var c = /* @__PURE__ */ le(g.value, s);
        return n.set(_, c), c;
      }) : Xt(b, g.value, !0), !0;
    },
    deleteProperty(h, _) {
      Lr(i);
      var g = n.get(_);
      return g === void 0 && _ in h && (g = p(_, cn(h, _)), n.set(_, g)), g !== void 0 && (Xt(g, Pe), Us(i)), !0;
    },
    get(h, _, g) {
      var b;
      if (_ === $r) return e;
      var c = n.get(_), m = _ in h;
      if (c === void 0 && (!m || !((b = cn(h, _)) === null || b === void 0) && b.writable) && (c = a(() => {
        var M = kt(m ? h[_] : Pe), $ = /* @__PURE__ */ le(M, s);
        return $;
      }), n.set(_, c)), c !== void 0) {
        var w = d(c);
        return w === Pe ? void 0 : w;
      }
      return Reflect.get(h, _, g);
    },
    getOwnPropertyDescriptor(h, _) {
      var g;
      (g = this.has) === null || g === void 0 || g.call(this, h, _);
      var b = Reflect.getOwnPropertyDescriptor(h, _), c = n.get(_);
      if (c !== void 0) {
        var m = d(c);
        if (m === Pe) return;
        if (b && "value" in b) b.value = m;
        else return {
          enumerable: !0,
          configurable: !0,
          value: m,
          writable: !0
        };
      }
      return b;
    },
    has(h, _) {
      var g;
      if (_ === $r) return !0;
      var b = n.get(_), c = b === void 0 && Reflect.has(h, _);
      return b !== void 0 || (ee !== null || Q !== null) && (!c || !((g = cn(h, _)) === null || g === void 0) && g.writable) ? (b === void 0 && (b = a(() => {
        var m = c ? kt(h[_]) : Pe, w = /* @__PURE__ */ le(m, s);
        return w;
      }), n.set(_, b)), d(b) !== Pe) : c;
    },
    set(h, _, g, b) {
      Lr(i);
      var c = n.get(_), m = _ in h;
      if (r && _ === "length") for (var w = g; w < gi(c); w += 1) {
        var M = n.get(w + "");
        M === void 0 && w in h && (M = p(w + "", cn(h, w)), n.set(w + "", M)), M !== void 0 && Xt(M, Pe);
      }
      var $ = cn(h, _);
      if (c === void 0)
        (!m || $ != null && $.writable) && (c = p(_, $), Xt(c, kt(g)), n.set(_, c));
      else {
        m = gi(c) !== Pe;
        var S = a(() => kt(g));
        Xt(c, S);
      }
      if ($ != null && $.set && $.set.call(b, g), !m) {
        if (r && typeof _ == "string") {
          var G = n.get("length"), W = Number(_);
          Number.isInteger(W) && W >= gi(G) && Xt(G, W + 1);
        }
        Us(i);
      }
      return !0;
    },
    ownKeys(h) {
      d(i);
      var _ = Reflect.ownKeys(h).filter((c) => {
        var m = n.get(c);
        return m === void 0 || Xs(m) !== Pe;
      });
      for (var [g, b] of n) Xs(b) !== Pe && !(g in h) && _.push(g);
      return _;
    },
    setPrototypeOf() {
      _o();
    }
  });
}
function Uo(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Vo.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Ys, Xo;
var Ql = Ol, Zl = Ol;
function Yo() {
  if (Ys === void 0) {
    Ys = window, Xo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ql = cn(t, "firstChild").get, Zl = cn(t, "nextSibling").get, Ks(e) && (e[Ri] = void 0, e[Oi] = null, e[ro] = void 0, e.__e = void 0), Ks(n) && (n[Er] = void 0);
  }
}
function Jr() {
  return x ? x.createText("") : document.createTextNode("");
}
function wn() {
  return x ? x.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
  return x ? x.getFirstChild(e) : Ql.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ct(e) {
  return x ? x.getNextSibling(e) : Zl.call(e);
}
function A(e, t) {
  if (!X) return /* @__PURE__ */ Jt(e);
  var n = /* @__PURE__ */ Jt(se);
  if (n === null) n = pt(se, Jr());
  else if (t && Pt(n) !== 3) {
    var r = Jr();
    return Sn(n, r), Qe(r), r;
  }
  return t && _s(n), Qe(n), n;
}
function en(e, t = !1) {
  if (!X) {
    var n = /* @__PURE__ */ Jt(e);
    return Zo(n) && xn(n) === "" ? /* @__PURE__ */ Ct(n) : n;
  }
  if (t) {
    if (Pt(se) !== 3) {
      var r = Jr();
      return se && Sn(se, r), Qe(r), r;
    }
    _s(se);
  }
  return se;
}
function he(e, t = !1) {
  if (!X) return /* @__PURE__ */ Jt(e);
  var n = A(e, t);
  return E(e), n;
}
function y(e, t = 1, n = !1) {
  let r = X ? se : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ Ct(r);
  if (!X) return r;
  if (n) {
    if (Pt(r) !== 3) {
      var s = Jr();
      return r === null ? i && eu(i, s) : Sn(r, s), Qe(s), s;
    }
    _s(r);
  }
  return Qe(r), r;
}
function ps(e) {
  if (x) {
    for (var t = x.getFirstChild(e); t !== null; ) {
      var n = x.getNextSibling(t);
      x.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function ea() {
  return !ae && st === null ? !1 : (ee.f & ls) !== 0;
}
function ta(e, t, n) {
  return x ? x.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function yn() {
  return x ? x.createFragment() : document.createDocumentFragment();
}
function Qo(e = "") {
  return x ? x.createComment(e) : document.createComment(e);
}
function gs(e, t, n = "") {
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
function _s(e) {
  if (x || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Pt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Zo(e) {
  return x ? !!e && Pt(e) === 8 : e instanceof Comment;
}
function Pt(e) {
  if (e != null) {
    if (x) {
      const t = x.getNodeType(e);
      return so[t];
    }
    return e.nodeType;
  }
}
function ms(e) {
  return x ? "" : e.nodeName;
}
function na(e) {
  return x ? x.getLastChild(e) : e.lastChild;
}
function ra(e) {
  return x ? x.getParent(e) : e.parentNode;
}
function pt(e, t) {
  return x ? (x.insert(e, t, null), t) : e.appendChild(t);
}
function Sn(e, t) {
  if (x) {
    var n = x.getParent(e);
    x.insert(n, t, e);
    return;
  }
  e.before(t);
}
function eu(e, t) {
  if (x) {
    var n = x.getParent(e), r = x.getNextSibling(e);
    x.insert(n, t, r);
    return;
  }
  e.after(t);
}
function bs(e) {
  if (x) {
    x.remove(e);
    return;
  }
  e.remove();
}
function tu(e, t) {
  return x ? (x.remove(t), t) : e.removeChild(t);
}
function nu(e, t) {
  if (x) {
    x.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function xn(e) {
  return x ? x.getText(e) : e.nodeValue;
}
function ws(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function ru(e, t) {
  if (x) {
    ws(x, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function iu(e, t) {
  if (x) {
    ws(x, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ii(e, t) {
  return x ? x.getAttribute(e, t) : e.getAttribute(t);
}
function ys(e, t) {
  if (x) {
    x.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Hi(e, t) {
  return x ? x.hasAttribute(e, t) : e.hasAttribute(t);
}
function su(e, t) {
  x && Bl("innerHTML"), e.innerHTML = t;
}
function lu(e, t) {
  return x && Bl("importNode"), document.importNode(e, t);
}
function ia(e, t, n, r) {
  if (x) {
    x.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function au(e, t, n, r) {
  if (x) {
    x.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function ou(e, t, n) {
  e.classList.toggle(t, n);
}
function uu(e) {
  var t = ee;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Tt(e, t);
}
function Tt(e, t) {
  if (e === Qt) throw e;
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
function cu(e) {
  ee === null && (Q === null && fo(e), vo()), Lt && co(e);
}
function vu(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function It(e, t) {
  var n = ee;
  n !== null && (n.f & 8192) !== 0 && (e |= ss);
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
      Wn(r);
    } catch (a) {
      throw Fe(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Zr));
  }
  if (i !== null && (i.parent = n, n !== null && vu(i, n), Q !== null && (Q.f & 2) !== 0 && (e & 64) === 0)) {
    var s, l = Q;
    ((s = l.effects) !== null && s !== void 0 ? s : l.effects = []).push(i);
  }
  return r;
}
function du() {
  return Q !== null && !vt;
}
function ks(e) {
  const t = It(8, null);
  return We(t, Et), t.teardown = e, t;
}
function Re(e) {
  cu("$effect");
  var t = ee.f;
  if (!Q && (t & 32) !== 0 && Ae !== null && !Ae.i) {
    var n, r = Ae;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return sa(e);
}
function sa(e) {
  return It(4 | Za, e);
}
var Qs = !1;
function fu(e) {
  zt.ensure();
  const t = It(64 | Fn, e);
  return () => {
    Fe(t);
  };
}
function hu(e) {
  zt.ensure();
  const t = It(64 | Fn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Vn(t, () => {
      Fe(t), r(void 0);
    }) : (Fe(t), r(void 0));
  });
}
function pu(e) {
  return It(4, e);
}
function gu(e) {
  return It(as | Fn, e);
}
function Ss(e, t = 0) {
  return It(8 | t, e);
}
function pe(e, t = [], n = [], r = []) {
  xo(r, t, n, (i) => {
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
  return It(32 | Fn, e);
}
function la(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Lt, r = li, i = Z, s = Q;
    tl(!0), ot(null);
    try {
      t.call(null);
    } catch (l) {
      Tt(l, e.parent);
    } finally {
      tl(n, r), Di(i), ot(s);
    }
  }
}
function xs(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    As(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Fe(n, t), n = r;
  }
}
function _u(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Fe(t), t = n;
  }
}
function Fe(e, t = !0) {
  var n = !1, r = ke ? Ht(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (mu(e.nodes.start, e.nodes.end), n = !0), e.f |= Bi, xs(e, t && !n), Cs(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const l of i) l.stop();
    la(e);
  } finally {
    ke && Wt(r);
  }
  e.f ^= Bi, e.f |= Cl;
  var s = e.parent;
  s !== null && s.first !== null && aa(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function mu(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Ct(e);
    bs(e), e = n;
  }
}
function aa(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Vn(e, t, n = !0) {
  var r = [];
  e.f |= 256, oa(e, r, !0);
  var i = () => {
    n && Fe(e), t && t();
  }, s = r.length;
  if (s > 0) {
    var l = Z, a = () => {
      if (!--s) {
        var u = Z;
        try {
          l && (l.derived_cache.clear(), Di(l)), i();
        } finally {
          l && Di(u);
        }
      }
    };
    for (var o of r) o.out(a);
  } else i();
}
function oa(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ss;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r) (a.is_global || n) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var l = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        oa(i, t, l ? n : !1);
      }
      i = s;
    }
  }
}
function Hr(e) {
  e.f &= -257, ua(e, !0);
}
function ua(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ss;
    var r = ae && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && zt.ensure().schedule(e, ze);
    for (var i = e.first; i !== null; ) {
      var s = i.next, l = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      ua(i, l ? t : !1), i = s;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a) (o.is_global || t) && o.in();
  }
}
function Ts(e, t) {
  if (e.nodes) {
    var n = ke ? Ht(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var s = r === i ? null : /* @__PURE__ */ Ct(r);
        pt(t, r), r = s;
      }
    } finally {
      ke && Wt(n);
    }
  }
}
var _i = null;
function Zs(e) {
  X && /* @__PURE__ */ Jt(e) !== null && ps(e);
}
var el = !1;
function ca() {
  el || (el = !0, ia(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[ar]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Wr(e) {
  var t = Q, n = ee;
  ot(null), At(null);
  try {
    return e();
  } finally {
    ot(t), At(n);
  }
}
function bu(e, t, n, r = n) {
  e.addEventListener(t, () => Wr(n));
  const i = e[ar];
  i ? e[ar] = () => {
    i(), r(!0);
  } : e[ar] = () => r(!0), ca();
}
var Lt = !1, li = 0;
function tl(e, t = hr) {
  Lt = e, li = t;
}
var va = {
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
function da(e) {
  if (Q !== null && (!ae && (Q.f & 2097152) !== 0 || (Q.f & 2) !== 0)) {
    var t;
    ((t = ht) !== null && t !== void 0 ? t : ht = /* @__PURE__ */ new Set()).add(e);
  }
}
var xe = null, tt = 0, Gt = null, it = null;
function wu(e) {
  it = e;
}
var hr = 1, fn = 0, gn = fn;
function nl(e) {
  gn = e;
}
var $t = 0, Ie = null, pr = 0;
function ai() {
  $t !== 0 && (Ie == null || Ie.clear(), pr++);
}
function yu() {
  $t = 0, Ie = null;
}
function ku(e) {
  if (Ie !== null) {
    var t = Ie.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Su(e, t, n) {
  Ie !== null && n === pr && Ie.set(e, {
    entry: t,
    wv: t.wv
  });
}
function $s(e = !1) {
  return e || ai(), ++hr;
}
function fa(e) {
  var t;
  return D === null ? (cr(e), e.wv) : (e.f & 2) !== 0 ? Rr(e).wv : ((t = D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function zr(e, t) {
  if (e !== null) {
    if ($t !== 0 && D !== null) {
      var n;
      $t += t.length, $t > 1e5 && ((n = Ie) !== null && n !== void 0 || (Ie = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (fa(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Es(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (fa(i) > t) return !0;
      continue;
    }
    var s = i;
    if (D === null ? cr(i) : s = Rr(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Es(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function ha(e) {
  return (e.f & 4194320) !== 0 && (ce == null ? void 0 : ce.get_record(e)) || e;
}
function oi(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Es(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = ha(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (D === null) {
      var s = $t !== 0, l = pr;
      if (s && ($t += i.length, $t > 1e5)) {
        var a;
        if ((a = Ie) !== null && a !== void 0 || (Ie = /* @__PURE__ */ new Map()), (t & 512) === 0 && Ie.get(e) === null) return !1;
      }
      for (var o = 0, u = i.length; o < u; o++) {
        var v = r[o];
        if (cr(v), v.wv !== i[o]) return !0;
      }
      s && (t & 514) === 2 && l === pr && (Ie == null || Ie.set(e, null));
    } else if (!zr(r, i)) return !0;
  }
  return (t & 512) !== 0 && We(e, Et), !1;
}
function pa(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!ae && ht !== null && ht.has(e)))
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if ((s.f & 2) !== 0) {
        var l, a = s;
        if ((l = n) !== null && l !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), pa(a, t, n);
      } else t === s && R.schedule(t, n === void 0 ? Mt : ze);
    }
}
var Le = null, gt = !1;
function tn(e) {
  gt && e && Wr(() => e.abort(qi));
}
function Fr(e, t, n = !1) {
  if (!(!gt || !(t != null && t.ac))) {
    for (var r = De; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === ce || Ms(R, r)))) return;
    }
    tn(t.ac), t.ac = null;
  }
}
function xu(e, t) {
  var n, r = R, i = (t & 2) !== 0;
  if (!(i && Lt)) {
    var s = r === null || !r.is_fork;
    Fr(e, ce == null || (n = ce.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? D === null || s && Wi(e) : s) && tn(e.ac);
    for (var l = De; l !== null; l = l.next) {
      var a;
      Ms(r, l) && Fr(e, (a = l.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function ga(e) {
  tn(e.ac), e.ac = Le;
}
function Wi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Ms(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (D === null || t.previous.size === 0 || e.folded.includes(t));
}
function As(e) {
  if (!gt || (e.f & 134217728) === 0) return !1;
  e.f ^= eo, tn(e.ac), e.ac = null;
  for (var t = De; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (tn(r.ac), r.ac = null);
  }
  return !0;
}
function Tu(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ce !== null && ce === R;
}
function _a(e) {
  const t = R;
  var n = xe, r = tt, i = Gt, s = it, l = Q, a = ht, o = Ae, u = vt, v = gn, p = e.f;
  xe = null, tt = 0, Gt = null, it = null, Q = (p & 96) === 0 ? e : null, ht = null, Hn(e.ctx), vt = !1, gn = ++fn;
  var h = Le;
  Le = null, gt && (p & 134217728) !== 0 && xu(e, p);
  try {
    e.f |= Gs;
    var _ = e.fn, g = _();
    if (e.f |= ls, rl(e, p, g, !1), mr() && it !== null && !vt && (xe !== null || tt > 0) && (e.f & 6146) === 0) for (var b = 0; b < it.length; b++) pa(it[b], e);
    if (l !== null && l !== e) {
      if (fn++, l.deps !== null) for (let w = 0; w < r; w += 1) l.deps[w].rv = fn;
      if (n !== null) for (const w of n) w.rv = fn;
      it !== null && (s === null ? s = it : s.push(...it));
    }
    return g;
  } catch (w) {
    var c = w;
    try {
      c = uu(w);
    } finally {
      rl(e, p, c, c === w);
    }
    return c;
  } finally {
    var m = Le == null ? void 0 : Le.signal;
    gt && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (R !== null) {
        const w = lt(t);
        w !== R && w.linked && !w.is_fork && R.merge_requests.add(w);
      }
    }), e.f ^= Gs, xe = n, tt = r, Gt = i, it = s, Q = l, ht = a, Hn(o), vt = u, gn = v, Le = h;
  }
}
function rl(e, t, n, r) {
  var i = e.deps, s = tt + (xe === null ? 0 : xe.length), l = e.dv;
  if ((e.f & 16384) !== 0) {
    tn(Le);
    return;
  }
  if (gt && Le !== null && (e.f & 134217728) === 0 && (tn(Le), Le = null), (t & 2) !== 0 && Lt) {
    for (var a = 0, o = 0; o < s; o++) {
      var u = o < tt ? i[o] : xe[o - tt];
      a = Math.max(a, Ta(u));
    }
    va = {
      v: n,
      wv: a,
      e: r,
      assigned: (t & kn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && D === null && De !== null && De.next !== null && ba(e, t), xe === null && D === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < s; v++) l[v] = i[v].wv;
    l.length !== s && (l.length = s), (t & 2) !== 0 && ma(e, n, r), gt && (e.ac || Le) && ga(e);
    return;
  }
  $u(e, t, s, n, r);
}
function ma(e, t, n) {
  var r = e.f & ~kn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = $s(!0), r = n ? r | mn : r & ~mn), e.f = r, _r(e);
}
function $u(e, t, n, r, i) {
  var s = Tu(t);
  if (D !== null && (t & 2) !== 0) {
    var l = D.get(e);
    l !== void 0 && l.wv !== e.wv && (s = !0);
  }
  var a = e.deps, o = a;
  if (xe !== null || tt !== (a == null ? void 0 : a.length)) {
    var u;
    o = tt === 0 ? xe : a.slice(0, tt).concat((u = xe) !== null && u !== void 0 ? u : []);
  }
  for (var v = !s && D === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    v[p] = Eu(h), D !== null && (t & 2) !== 0 && (v[p] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  v.length !== n && (v.length = n), !s && D !== null && (t & 2) !== 0 && ba(e, t);
  var _ = s || ya(e), g = du() && (e.f & 512) !== 0, b = e.edges;
  if (s && b !== null) {
    if (xe !== null) {
      e.edges = b = b.slice();
      for (h of xe) if (!zn.call(b, h)) {
        var c, m;
        b.push(h), g && ((m = (c = h).reactions) !== null && m !== void 0 ? m : c.reactions = []).push(e);
      }
    }
  } else if (!_ && b === a) {
    if (b !== null) for (p = tt; p < b.length; p++) Vr(e, b[p]);
    if (g && xe !== null) {
      var w, M;
      for (h of xe) ((M = (w = h).reactions) !== null && M !== void 0 ? M : w.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var $, S = new Set(o);
    if (_) for (var G = De; G !== null; G = G.next) {
      var W, j;
      for (h of (W = (j = G.records) === null || j === void 0 || (j = j.get(e)) === null || j === void 0 ? void 0 : j.deps) !== null && W !== void 0 ? W : []) S.add(h);
    }
    var oe = _ ? Array.from(S) : o;
    for (h of ($ = b) !== null && $ !== void 0 ? $ : []) S.delete(h) || Vr(e, h);
    if (g) {
      var _e, fe;
      for (h of S) ((fe = (_e = h).reactions) !== null && fe !== void 0 ? fe : _e.reactions = []).push(e);
    }
    e.edges = oe;
  }
  if (s) {
    var ye, te = ce;
    ((ye = te.records) !== null && ye !== void 0 ? ye : te.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: Mu(e, te, r, i),
      ac: Le
    } : {
      deps: o,
      dv: v,
      ac: Le
    });
  } else if (e.deps = o, e.dv = v, gt && (e.ac || Le) && ga(e), (t & 2) !== 0) {
    var k;
    ma(e, r, i), ce == null || (k = ce.records) === null || k === void 0 || k.delete(e);
  }
}
function ba(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = gt ? e.ac : null, s = i !== null && R !== null && R.is_fork && !i.signal.aborted, l = De; l !== null; l = l.next) {
      var a;
      if (l !== ce && !(!((a = l.records) === null || a === void 0) && a.has(e)) && (i === null || s || Ms(R, l))) {
        var o, u, v;
        (o = r) !== null && o !== void 0 || (r = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((v = (u = l).records) !== null && v !== void 0 ? v : u.records = /* @__PURE__ */ new Map()).set(e, r);
      }
    }
    s && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function Eu(e) {
  var t;
  if (D === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = Se.get(e);
    return r !== void 0 ? r.wv : (n = Gt == null ? void 0 : Gt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Mu(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return $s(!0);
}
function wa(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | mn : r.f & ~mn) & ~kn, _r(r);
  }
  gt && tn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function ya(e) {
  for (var t = De; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Au(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || ya(e))) {
    for (var r of t) (n === null || !zn.call(n, r)) && Vr(e, r);
    e.edges = n;
  }
}
function ka(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  zn.call(r, t) || r.push(t);
}
function Vr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Fa.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (xe === null || !zn.call(xe, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Se == null || Se.delete(s)), s.v !== Pe && _r(s), gt && As(s)) {
      var l;
      ai(), We(s, Mt), s.dv = null;
      for (var a = De; a !== null; a = a.next) (l = a.records) === null || l === void 0 || l.delete(s);
      Se == null || Se.delete(s);
    }
    Po(s), Cs(s);
  }
}
function Cs(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Vr(e, t[n]);
}
function Wn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    We(e, Et);
    var n = ee;
    ee = e;
    var r = ke ? Ht(e.r) : null;
    if (0)
      var i, s, l;
    try {
      (t & 16777232) !== 0 ? _u(e) : xs(e), la(e);
      var a = _a(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = hr, 0)
        for (var o of e.edges) ;
    } finally {
      ee = n, ke && Wt(r);
    }
  }
}
async function Cu() {
  if (ae) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), fs();
}
function d(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  _i == null || _i.add(e);
  var i = null;
  if (Q !== null && !vt && !(ee !== null && (ee.f & 16384) !== 0) && (ht === null || !ht.has(e))) {
    r = n && (e.f & 512) === 0 && (Q.f & 512) !== 0;
    var s = Q.deps;
    if ((Q.f & 2097152) !== 0)
      e.rv < fn && (e.rv = fn, xe === null && s !== null && s[tt] === e ? tt++ : xe === null ? xe = [e] : xe.push(e));
    else {
      i = Q;
      var l = Q.edges;
      (l === null || !zn.call(l, e)) && (Q.edges = l === null ? [e] : [...l, e]), ka(e, Q);
    }
  }
  if (0) {
    if (!vt && ce === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !vt && tracing_expressions !== null && Q !== null && tracing_expressions.reaction === Q && !e.trace) {
      if (a)
        var o, u;
    }
  }
  if (Lt) {
    var v = xa(e);
    if (v !== void 0) {
      if (v.e) throw v.v;
      return v.v;
    }
  }
  var p;
  if (n) {
    var h = e, _ = (h.f & ls) === 0;
    if (r && (h.f |= 512), (t & 512) === 0 && !_ && $t === 0) {
      $t = 1;
      try {
        D === null ? cr(h) : p = Rr(h);
      } finally {
        yu();
      }
    } else D === null ? cr(h) : p = Rr(h);
    if (p !== void 0 && (h.f & 512) === 0 && Q !== null && !vt && (Q.f & 2097152) !== 0) {
      var g, b = ((g = Gt) !== null && g !== void 0 ? g : Gt = /* @__PURE__ */ new Map()).get(h);
      Gt.set(h, b === void 0 || b === p.wv ? p.wv : -1);
    }
    r && !_ && (Gl(h), Sa(h));
  } else D !== null && (p = D.get(e));
  if (i !== null && Pu(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Pu(e, t, n) {
  var r = ha(e), i = r.deps;
  r.dv !== null && (i === null || !zn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function Sa(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ka(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Gl(t), Sa(t));
}
function xa(e) {
  var t, n, r, i = e.wv > li || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var s = e, l = (Z != null ? Z : ri()).derived_cache, a = l.get(s);
  if (a !== void 0) return a;
  var o = i != null ? i : D == null ? void 0 : D.get(s), u = o === void 0 ? (s.f & kn) !== 0 : o.assigned, v = o === void 0 && !u ? s.dv : null, p = (t = s.deps) !== null && t !== void 0 ? t : [], h = u || v !== null, _ = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : p.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var g = 0; h && g < _; g++) {
    var b = Ta(p[g]);
    h = v === null ? b <= o.wv : b === v[g];
  }
  return h ? a = o : (ni(s), a = va, o.wv < a.wv && !o.e && !a.e && s.equals.call(o, a.v) && (a.wv = o.wv)), l.set(s, a), a;
}
function Ta(e) {
  var t, n;
  return ((t = (n = xa(e)) !== null && n !== void 0 ? n : D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function ui(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
  }
}
var Iu = [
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
], Kv = [
  ...Iu,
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
], Lu = ["touchstart", "touchmove"];
function Nu(e) {
  return Lu.includes(e);
}
var Bu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Gv = [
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
], Dn = /* @__PURE__ */ Symbol("events"), Nr = /* @__PURE__ */ Symbol("propagation stopped at"), $a = /* @__PURE__ */ new Set(), zi = /* @__PURE__ */ new Set();
function Ou(e, t, n, r = {}) {
  var i = x != null;
  function s(...l) {
    if (i) return Wr(() => n == null ? void 0 : n.apply(this, l));
    var a = l[0];
    if (r.capture || Fi.call(t, a), r.capture || a[Nr] !== t) return Wr(() => n == null ? void 0 : n.call(this, a));
  }
  return ia(t, e, s, r), s;
}
function Ea(e, t, n, r, i) {
  var s = {
    capture: r,
    passive: i
  }, l = Ou(e, t, n, s);
  x == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ks(() => {
    au(t, e, l, s);
  });
}
function q(e, t, n) {
  var r;
  ((r = t[Dn]) !== null && r !== void 0 ? r : t[Dn] = {})[e] = n;
}
function sn(e) {
  for (var t = 0; t < e.length; t++) $a.add(e[t]);
  for (var n of zi) n(e);
}
var Sr = /* @__PURE__ */ new Map();
function Ru(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if (!t.has(s)) {
        t.add(s);
        var l = Nu(s);
        for (const u of [e, document]) {
          var a = Sr.get(u);
          a === void 0 && (a = /* @__PURE__ */ new Map(), Sr.set(u, a));
          var o = a.get(s);
          o === void 0 ? (u.addEventListener(s, Fi, { passive: l }), a.set(s, 1)) : a.set(s, o + 1);
        }
      }
    }
  };
  return n(Yr($a)), zi.add(n), () => {
    for (var r of t) for (const l of [e, document]) {
      var i = Sr.get(l), s = i.get(r);
      --s == 0 ? (l.removeEventListener(r, Fi), i.delete(r), i.size === 0 && Sr.delete(l)) : i.set(r, s);
    }
    zi.delete(n);
  };
}
var mi = null, bi = !1;
function Fi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Nr] === n)) {
    r || delete e[Nr];
    var i = n.ownerDocument, s = e.type, l = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], a = l[0] || e.target;
    mi = e, bi || (bi = !0, setTimeout(() => {
      bi = !1, mi = null;
    }));
    var o = 0, u = mi === e && e[Dn];
    if (u) {
      var v = l.indexOf(u);
      if (v !== -1 && (n === document || n === window)) {
        e[Dn] = n;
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
      var h = Q, _ = ee;
      ot(null), At(null);
      try {
        for (var g, b = []; a !== null && a !== n; ) {
          try {
            var c, m = (c = a[Dn]) === null || c === void 0 ? void 0 : c[s];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (w) {
            g ? b.push(w) : g = w;
          }
          if (e.cancelBubble) {
            r || (e[Nr] = n);
            break;
          }
          o++, a = o < l.length ? l[o] : null;
        }
        if (g) {
          for (let w of b) queueMicrotask(() => {
            throw w;
          });
          throw g;
        }
      } finally {
        a = null, e[Dn] = n, delete e.currentTarget, ot(h), At(_);
      }
    }
  }
}
var Nn, wi = ((Nn = globalThis) === null || Nn === void 0 || (Nn = Nn.window) === null || Nn === void 0 ? void 0 : Nn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function qu(e) {
  var t;
  return (t = wi == null ? void 0 : wi.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function ju(e) {
  var t = ta("template");
  return su(t, qu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Gn(e, t) {
  var n = ee;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function U(e, t) {
  var n = (t & 1) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (X)
      return Gn(se, null), se;
    r === void 0 && (r = ju(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Jt(r)));
    var s = lu(r, !0);
    return n ? Gn(/* @__PURE__ */ Jt(s), na(s)) : Gn(s, s), s;
  };
}
function Ps() {
  if (X)
    return Gn(se, null), se;
  var e = yn(), t = Qo(""), n = wn();
  return pt(e, t), pt(e, n), Gn(t, n), e;
}
function H(e, t) {
  if (X) {
    var n = ee;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = se), ti();
    return;
  }
  e !== null && Sn(e, t);
}
var Du = Zr | Fn, Ma = !1, xt = /* @__PURE__ */ new WeakMap(), Vi = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), gr = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Tr = /* @__PURE__ */ new WeakMap(), Me = /* @__PURE__ */ new WeakSet(), Ku = class {
  constructor(e, t, n, r) {
    var i, s;
    vs(this, Me), ne(this, "parent", void 0), ne(this, "is_pending", !1), ne(this, "transform_error", void 0), Y(this, xt, void 0), Y(this, Vi, X ? se : null), Y(this, Dt, void 0), Y(this, gr, void 0), Y(this, je, void 0), Y(this, dt, null), Y(this, ct, null), Y(this, ft, null), Y(this, Kn, null), ne(this, "local_pending_count", 0), Y(this, xr, !1), Y(this, Tr, []), ne(this, "effect_pending", null), ne(this, "effect_pending_subscriber", null), ie(xt, this, e), ie(Dt, this, t), ie(gr, this, (l) => {
      var a = ee;
      a.b = this, a.f |= 128, n(l);
    }), this.parent = ee.b, this.transform_error = (i = r != null ? r : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && i !== void 0 ? i : ((l) => l), ie(je, this, si(() => {
      if (X) {
        const l = os(f(Vi, this));
        ti();
        const a = ae && l === "[!";
        if (l.startsWith("[?")) {
          const o = JSON.parse(l.slice(2));
          I(Me, this, Ju).call(this, o);
        } else a ? I(Me, this, Hu).call(this) : I(Me, this, Gu).call(this);
      } else I(Me, this, Ca).call(this);
      if (ae && t.pending) return () => {
        bn.delete(this);
      };
    }, Du)), X && ie(xt, this, se);
  }
  defer_effect(e) {
    f(Tr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(dt, this));
  }
  reveal() {
    if (this.is_pending = !1, ae && bn.delete(this), f(ct, this) && Vn(f(ct, this), () => {
      ie(ct, this, null);
    }), f(Kn, this)) {
      var e = ke ? Ht(f(je, this).r) : null;
      try {
        Sn(f(xt, this), f(Kn, this)), ie(Kn, this, null);
      } finally {
        ke && Wt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f(Tr, this))
      We(t, Mt), e.push(t);
    f(Tr, this).length = 0;
  }
  update_effect_pending(e) {
    ae && (this.local_pending_count += e, !(!this.effect_pending || f(xr, this)) && (ie(xr, this, !0), Zt(() => {
      ie(xr, this, !1), this.effect_pending && Gr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Qt || !Ma || !f(Dt, this).onerror && !f(Dt, this).failed) throw e;
    ae && (R != null && R.is_fork) ? (f(dt, this) && R.skip_effect(f(dt, this)), f(ct, this) && R.skip_effect(f(ct, this)), f(ft, this) && R.skip_effect(f(ft, this)), R.oncommit(() => {
      I(Me, this, _n).call(this) || I(Me, this, il).call(this, e);
    })) : I(Me, this, il).call(this, e);
  }
};
function Gu() {
  var e = X;
  try {
    ie(dt, this, nt(() => f(gr, this).call(this, f(xt, this))));
  } catch (t) {
    e && at(!0), this.error(t);
  }
}
function Ju(e) {
  const t = f(Dt, this).failed, { reset: n, invoke_onerror: r } = I(Me, this, Aa).call(this, e);
  Zt(r), t && ie(ft, this, nt(() => {
    t(f(xt, this), () => e, () => n);
  }));
}
function Aa(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!I(Me, this, _n).call(this)) {
      if (t) {
        oo();
        return;
      }
      t = !0, n && bo(), f(ft, this) !== null && Vn(f(ft, this), () => {
        ie(ft, this, null);
      }), I(Me, this, Is).call(this, () => {
        I(Me, this, Ca).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!I(Me, this, _n).call(this))
        try {
          var s, l;
          n = !0, (s = (l = f(Dt, this)).onerror) === null || s === void 0 || s.call(l, e, r), n = !1;
        } catch (a) {
          Tt(a, f(je, this) && f(je, this).parent);
        }
    }
  };
}
function _n() {
  return (f(je, this).f & (Cl | Bi)) !== 0;
}
function Hu() {
  const e = f(Dt, this).pending;
  !ae || !e || (this.is_pending = !0, ie(ct, this, nt(() => e(f(xt, this)))), Zt(() => {
    if (!I(Me, this, _n).call(this)) {
      var t = ke ? Ht(f(je, this).r) : null, n = ie(Kn, this, yn()), r = wn();
      pt(n, r);
      try {
        ie(dt, this, I(Me, this, Is).call(this, () => nt(() => f(gr, this).call(this, r))));
        var i = zt.ensure();
        !ae || this.is_ready(i) ? this.reveal() : bn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (l) {
          Tt(l, f(je, this).parent);
        }
      } finally {
        ke && Wt(t);
      }
    }
  }));
}
function Ca() {
  try {
    this.local_pending_count = 0, ie(dt, this, nt(() => {
      f(gr, this).call(this, f(xt, this));
    }));
    const n = ae ? f(Dt, this).pending : void 0;
    var e = zt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ie(Kn, this, yn());
      Ts(f(dt, this), t), ie(ct, this, nt(() => n(f(xt, this)))), bn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Is(e) {
  var t = ee, n = Q, r = Ae;
  At(f(je, this)), ot(f(je, this)), Hn(f(je, this).ctx);
  var i = ke ? Ht(f(je, this).r) : null;
  try {
    return zt.ensure(), e();
  } finally {
    At(t), ot(n), Hn(r), ke && Wt(i);
  }
}
function il(e) {
  if (!Ma) return;
  ae && this.is_pending && (this.is_pending = !1, bn.delete(this)), f(dt, this) && (Fe(f(dt, this)), ie(dt, this, null)), f(ct, this) && (Fe(f(ct, this)), ie(ct, this, null)), f(ft, this) && (Fe(f(ft, this)), ie(ft, this, null)), X && (Qe(f(Vi, this)), qe(), Qe(Br()));
  let t = f(Dt, this).failed;
  const n = (r) => {
    if (I(Me, this, _n).call(this)) return;
    const { reset: i, invoke_onerror: s } = I(Me, this, Aa).call(this, r);
    s(), t && !I(Me, this, _n).call(this) && ie(ft, this, I(Me, this, Is).call(this, () => {
      try {
        return nt(() => {
          var l = ee;
          l.b = this, l.f |= 128, t(f(xt, this), () => r, () => i);
        });
      } catch (l) {
        return Tt(l, f(je, this).parent), null;
      }
    }));
  };
  Zt(() => {
    if (!I(Me, this, _n).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        Tt(i, f(je, this) && f(je, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => Tt(i, f(je, this) && f(je, this).parent)) : n(r);
    }
  });
}
var sl = !0;
function ue(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Er]) !== null && n !== void 0 ? n : e[Er] = xn(e)) && (e[Er] = r, nu(e, `${r}`));
}
function Nt(e, t) {
  return Pa(e, t);
}
function Wu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = X, s = se;
  try {
    for (var l = /* @__PURE__ */ Jt(r); l && (Pt(l) !== 8 || xn(l) !== "["); ) l = /* @__PURE__ */ Ct(l);
    if (!l) throw Qt;
    at(!0), Qe(l);
    const a = Pa(e, {
      ...t,
      anchor: l
    });
    return ae && R !== null && R.commit_writes(), at(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Qt && console.warn("Failed to hydrate: ", a), t.recover === !1 && po(), ps(r), at(!1), Nt(e, t);
  } finally {
    at(i), Qe(s);
  }
}
function Pa(e, t) {
  if (ke && t.renderer) {
    var n = Ht(t.renderer);
    try {
      return ll(e, t);
    } finally {
      Wt(n);
    }
  }
  return ll(e, t);
}
function ll(e, { target: t, anchor: n, props: r = {}, events: i, context: s, intro: l = !0, transformError: a, renderer: o }) {
  var u = void 0, v = hu(() => {
    var p = n != null ? n : pt(t, wn());
    new Ku(p, { pending: () => {
    } }, (_) => {
      nn({});
      var g = Ae;
      if (s && (g.c = s), i && (r.$$events = i), X && Gn(_, null), sl = l, u = e(_, r) || cs(), sl = !0, X && (ee.nodes.end = se, se === null || Pt(se) !== 8 || xn(se) !== "]"))
        throw ei(), Qt;
      rn();
    }, a);
    var h = o ? null : Ru(t);
    return () => {
      if (h == null || h(), p !== n) {
        var _ = ra(p);
        _ && tu(_, p);
      }
    };
  });
  return Ui.set(u, v), u;
}
var Ui = /* @__PURE__ */ new WeakMap();
function zu(e, t) {
  const n = Ui.get(e);
  return n ? (Ui.delete(e), n(t)) : Promise.resolve();
}
var Vt = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), yi = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), Fu = class {
  constructor(e, t = !0) {
    ne(this, "anchor", void 0), Y(this, Vt, /* @__PURE__ */ new Map()), Y(this, Ut, /* @__PURE__ */ new Map()), Y(this, Ot, /* @__PURE__ */ new Map()), Y(this, nr, /* @__PURE__ */ new Set()), Y(this, yi, !0), Y(this, ki, null), Y(this, Si, (n) => {
      if (f(Vt, this).has(n)) {
        var r = ke ? Ht(f(ki, this)) : null;
        try {
          var i = f(Vt, this).get(n), s = f(Ut, this).get(i);
          if (s)
            Hr(s), f(nr, this).delete(i);
          else {
            var l = f(Ot, this).get(i);
            l && (Hr(l.effect), f(Ut, this).set(i, l.effect), f(Ot, this).delete(i), bs(na(l.fragment)), Sn(this.anchor, l.fragment), s = l.effect, s.f &= ~pn);
          }
          f(xi, this).call(this, n);
          for (const [a, o] of f(Ut, this)) {
            if (a === i || f(nr, this).has(a)) continue;
            const u = () => {
              if (Array.from(f(Vt, this).values()).includes(a)) {
                var v = yn();
                Ts(o, v), pt(v, wn()), f(Ot, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else Fe(o);
              f(nr, this).delete(a), f(Ut, this).delete(a);
            };
            f(yi, this) || !s ? (f(nr, this).add(a), Vn(o, u, !1)) : u();
          }
        } finally {
          ke && Wt(r);
        }
      }
    }), Y(this, xi, (n) => {
      for (const i of f(Vt, this).keys()) (i === n || !i.linked) && f(Vt, this).delete(i);
      const r = Array.from(f(Vt, this).values());
      for (const [i, s] of f(Ot, this)) r.includes(i) || (Fe(s.effect), f(Ot, this).delete(i));
    }), this.anchor = e, ie(yi, this, t), ie(ki, this, x);
  }
  ensure(e, t) {
    var n = R, r = ea();
    if (t && !f(Ut, this).has(e) && !f(Ot, this).has(e))
      if (r) {
        var i = yn(), s = wn();
        pt(i, s);
        var l = nt(() => t(s));
        l.f |= pn, n.unskip_new_effect(l), f(Ot, this).set(e, {
          effect: l,
          fragment: i
        });
      } else f(Ut, this).set(e, nt(() => t(this.anchor)));
    if (f(Vt, this).set(n, e), r) {
      for (const [a, o] of f(Ut, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of f(Ot, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(Si, this)), n.ondiscard(f(xi, this));
    } else
      X && (this.anchor = se), f(Si, this).call(this, n);
  }
};
function Oe(e, t, n = !1) {
  var r;
  X && (r = se, ti());
  var i = new Fu(e), s = n ? Zr : 0;
  function l(a, o) {
    if (X) {
      var u = os(r);
      if (a !== parseInt(u.substring(1))) {
        var v = Br();
        Qe(v), i.anchor = v, at(!1), i.ensure(a, o), at(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  si(() => {
    var a = !1;
    t((o, u = 0) => {
      a = !0, l(u, o);
    }), a || l(-1, null);
  }, s);
}
var al = [...` 	
\r\f \v\uFEFF`];
function Vu(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var s = i.length, l = 0; (l = r.indexOf(i, l)) >= 0; ) {
        var a = l + s;
        (l === 0 || al.includes(r[l - 1])) && (a === r.length || al.includes(r[a])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(a + 1) : l = a;
      }
  }
  return r === "" ? null : r;
}
function Uu(e, t) {
  return t;
}
function Xu(e, t, n) {
  for (var r = [], i = t.length, s, l = 0; l < i; l++) {
    let p = t[l];
    Vn(p, () => {
      if (s) {
        if (s.pending.delete(p), s.done.add(p), s.pending.size === 0) {
          var h = e.outrogroups;
          Xi(e, Yr(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, u = ra(o);
      ps(u), pt(u, o), e.items.clear();
    }
    Xi(e, t, !a);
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
function Ia(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Xi(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? Ia(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (r != null && r.has(s)) {
      s.f |= pn;
      const l = yn();
      Ts(s, l), s !== e.effect.last && (ut(e, s.prev, s.next), ut(e, e.effect.last, s), ut(e, s, null));
    } else Fe(t[i], n);
  }
}
function Yu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ol = /* @__PURE__ */ new WeakMap(), ul = {};
function cl() {
  var e = ol.get(x != null ? x : ul);
  if (e) return e;
  var t = wn();
  if (x) {
    var n = yn();
    pt(n, t);
  }
  return ol.set(x != null ? x : ul, t), t;
}
function Yt(e, t, n, r, i, s = null) {
  var l = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, u = x;
  if (o) {
    var v = e;
    l = X ? Qe(/* @__PURE__ */ Jt(v)) : pt(v, wn());
  }
  X && ti();
  var p = null, h = /* @__PURE__ */ Kl(() => {
    var M = n();
    return rs(M) ? M : M == null ? [] : Yr(M);
  }), _ = /* @__PURE__ */ new Map(), g = !0;
  function b(M) {
    if ((w.effect.f & 16384) === 0) {
      var $ = ke ? Ht(u) : null;
      try {
        w.pending.delete(M);
        var S = d(h);
        w.fallback = p, Qu(w, S, l, t, r), p !== null && (S.length === 0 ? (p.f & 33554432) === 0 ? Hr(p) : (p.f ^= pn, lr(p, null, l)) : Vn(p, () => {
          p = null;
        }));
      } finally {
        ke && Wt($);
      }
      m();
    }
  }
  function c(M) {
    w.pending.delete(M), (w.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var M, $ = w.effect.last; $ !== null; ) {
      var S = $.prev;
      if (($.f & 32) !== 0 && $ !== p) {
        var G;
        if (($.f & 33554432) === 0) break;
        (G = M) !== null && G !== void 0 || (M = Ia(w)), !M.has($) && !Yu(w, $) && Fe($);
      }
      $ = S;
    }
  }
  var w = {
    effect: si(() => {
      var M = d(h), $ = M.length;
      let S = !1;
      X && os(l) === "[!" != ($ === 0) && (l = Br(), Qe(l), at(!1), S = !0);
      for (var G = /* @__PURE__ */ new Set(), W = R, j = ea(), oe = 0; oe < $; oe += 1) {
        X && Pt(se) === 8 && xn(se) === "]" && (l = se, S = !0, at(!1));
        var _e = M[oe], fe = r(_e, oe);
        if (0)
          var ye;
        var te = g ? null : a.get(fe);
        te ? (te.v && Gr(te.v, _e), te.i && Gr(te.i, oe), j && W.unskip_effect(te.e)) : (te = Zu(a, g ? l : cl(), _e, fe, oe, i, t, n), g || (te.e.f |= pn, j && W.unskip_new_effect(te.e)), a.set(fe, te)), G.add(fe);
      }
      if ($ === 0 && s && !p && (g ? p = nt(() => s(l)) : (p = nt(() => s(cl())), p.f |= pn, j && W.unskip_new_effect(p))), j && p !== null && ($ === 0 ? W.unskip_effect(p) : W.skip_effect(p)), $ > G.size && uo("", "", ""), X && $ > 0 && Qe(Br()), !g)
        if (_.set(W, G), j) {
          for (const [k, L] of a) G.has(k) || W.skip_effect(L.e);
          W.oncommit(b), W.ondiscard(c);
        } else b(W);
      S && at(!0), d(h);
    }),
    flags: t,
    items: a,
    pending: _,
    outrogroups: null,
    fallback: p
  };
  g = !1, X && (l = se);
}
function rr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Qu(e, t, n, r, i) {
  var s = (r & 8) !== 0, l = t.length, a = e.items, o = rr(e.effect.first), u, v = null, p, h = [], _ = [], g, b, c, m;
  if (s) {
    for (m = 0; m < l; m += 1)
      if (g = t[m], b = i(g, m), c = a.get(b).e, (c.f & 33554432) === 0) {
        var w, M;
        (w = c.nodes) === null || w === void 0 || (w = w.a) === null || w === void 0 || w.measure(), ((M = p) !== null && M !== void 0 ? M : p = /* @__PURE__ */ new Set()).add(c);
      }
  }
  for (m = 0; m < l; m += 1) {
    if (g = t[m], b = i(g, m), c = a.get(b).e, e.outrogroups !== null) for (const me of e.outrogroups)
      me.pending.delete(c), me.done.delete(c);
    if ((c.f & 8192) !== 0 && (Hr(c), s)) {
      var $, S;
      ($ = c.nodes) === null || $ === void 0 || ($ = $.a) === null || $ === void 0 || $.unfix(), ((S = p) !== null && S !== void 0 ? S : p = /* @__PURE__ */ new Set()).delete(c);
    }
    if ((c.f & 33554432) !== 0)
      if (c.f ^= pn, c === o) lr(c, null, n);
      else {
        var G = v ? v.next : o;
        c === e.effect.last && (e.effect.last = c.prev), c.prev && (c.prev.next = c.next), c.next && (c.next.prev = c.prev), ut(e, v, c), ut(e, c, G), lr(c, G, n), v = c, h = [], _ = [], o = rr(v.next);
        continue;
      }
    if (c !== o) {
      if (u !== void 0 && u.has(c)) {
        if (h.length < _.length) {
          var W = _[0], j;
          v = W.prev;
          var oe = h[0], _e = h[h.length - 1];
          for (j = 0; j < h.length; j += 1) lr(h[j], W, n);
          for (j = 0; j < _.length; j += 1) u.delete(_[j]);
          ut(e, oe.prev, _e.next), ut(e, v, oe), ut(e, _e, W), o = W, v = _e, m -= 1, h = [], _ = [];
        } else
          u.delete(c), lr(c, o, n), ut(e, c.prev, c.next), ut(e, c, v === null ? e.effect.first : v.next), ut(e, v, c), v = c;
        continue;
      }
      for (h = [], _ = []; o !== null && o !== c; ) {
        var fe;
        ((fe = u) !== null && fe !== void 0 ? fe : u = /* @__PURE__ */ new Set()).add(o), _.push(o), o = rr(o.next);
      }
      if (o === null) continue;
    }
    (c.f & 33554432) === 0 && h.push(c), v = c, o = rr(c.next);
  }
  if (e.outrogroups !== null) {
    for (const me of e.outrogroups) if (me.pending.size === 0) {
      var ye;
      Xi(e, Yr(me.done)), (ye = e.outrogroups) === null || ye === void 0 || ye.delete(me);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || u !== void 0) {
    var te = [];
    if (u !== void 0)
      for (c of u) (c.f & 8192) === 0 && te.push(c);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && te.push(o), o = rr(o.next);
    var k = te.length;
    if (k > 0) {
      var L = (r & 4) !== 0 && l === 0 ? n : null;
      if (s) {
        var Te, _t;
        for (m = 0; m < k; m += 1) {
          var ln, Ne = (ln = te[m].nodes) === null || ln === void 0 ? void 0 : ln.a;
          Ne == null || Ne.measure(), Ne == null || Ne.capture_size();
        }
        for (m = 0; m < k; m += 1) (Te = te[m].nodes) === null || Te === void 0 || (Te = Te.a) === null || Te === void 0 || Te.set_position();
        for (m = 0; m < k; m += 1) (_t = te[m].nodes) === null || _t === void 0 || (_t = _t.a) === null || _t === void 0 || _t.set_transform();
      }
      Xu(e, te, L);
    }
  }
  s && Zt(() => {
    if (p !== void 0)
      for (c of p) {
        var me;
        (me = c.nodes) === null || me === void 0 || (me = me.a) === null || me === void 0 || me.apply();
      }
  });
}
function Zu(e, t, n, r, i, s, l, a) {
  var o = (l & 1) !== 0 ? (l & 16) === 0 ? /* @__PURE__ */ hs(n, !1, !1) : fr(n) : null, u = (l & 2) !== 0 ? fr(i) : null;
  return {
    v: o,
    i: u,
    e: nt(() => (s(t, o != null ? o : n, u != null ? u : i, a), () => {
      e.delete(r);
    }))
  };
}
function lr(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var l = /* @__PURE__ */ Ct(r);
      if (Sn(s, r), r === i) return;
      r = l;
    }
}
function ut(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function yt(e, t, n, r, i, s) {
  var l = e[Ri];
  if (X || l !== n || l === void 0 || ke && x !== null) {
    var a = Vu(n, r, s);
    (!X || a !== ii(e, "class")) && (a == null ? ys(e, "class") : t ? e.className = a : gs(e, "class", a)), e[Ri] = n;
  } else if (s && i !== s) for (var o in s) {
    var u = !!s[o];
    (i == null || u !== !!i[o]) && ou(e, o, u);
  }
  return s;
}
function ec(e, t) {
  if (x) {
    ws(x, e, "selected", t);
    return;
  }
  t ? Hi(e, "selected") || gs(e, "selected", "") : ys(e, "selected");
}
var tc = /* @__PURE__ */ Symbol("is custom element"), nc = /* @__PURE__ */ Symbol("is html"), rc = io ? "link" : "LINK";
function Ur(e) {
  if (X) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Hi(e, "value")) {
          var r = e.value;
          Je(e, "value", null), e.value = r;
        }
        if (Hi(e, "checked")) {
          var i = e.checked;
          Je(e, "checked", null), e.checked = i;
        }
      }
    };
    e[ar] = n, Zt(n), ca();
  }
}
function Ti(e, t) {
  var n = Ls(e);
  n.value === (n.value = t != null ? t : void 0) || x == null && typeof t == "string" && e.value === t || ru(e, t);
}
function ic(e, t) {
  var n = Ls(e);
  n.checked !== (n.checked = t != null ? t : void 0) && iu(e, t);
}
function Je(e, t, n, r) {
  var i = Ls(e);
  if (X && (i[t] = ii(e, t), t === "src" || t === "srcset" || t === "href" && ms(e) === rc)) {
    r || ac(e, t, n != null ? n : "");
    return;
  }
  var s = i[t];
  s !== (i[t] = n) && (n == null ? ys(e, t) : typeof n != "string" && lc(e).has(t) ? e[t] = n : X && (typeof n == "number" || typeof n == "boolean") && s === String(n) || gs(e, t, n));
}
function Ls(e) {
  var t;
  return (t = e[Oi]) !== null && t !== void 0 ? t : e[Oi] = {
    [tc]: ms(e).includes("-"),
    [nc]: x == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var vl = /* @__PURE__ */ new Map(), sc = /* @__PURE__ */ new Set();
function lc(e) {
  if (x) return sc;
  var t = ii(e, "is"), n = t || ms(e), r = vl.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && vl.set(n, r);
  for (var i, s = e, l = Element.prototype; l !== s; ) {
    i = Va(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    s = is(s);
  }
  return r;
}
function ac(e, t, n) {
  var r;
}
function Yi(e, t) {
  return e === t || x != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function dl(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function oc(e, t) {
  if (x != null) return !0;
  var n = dl(e.srcset), r = dl(t);
  return r.length === n.length && r.every(([i, s], l) => s === n[l][1] && (Yi(n[l][0], i) || Yi(i, n[l][0])));
}
function La(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  bu(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = $i(e) ? Ei(s) : s, n(s), R !== null && r.add(R), await Cu(), s !== (s = t())) {
      var l, a = e.selectionStart, o = e.selectionEnd, u = e.value.length;
      if (e.value = (l = s) !== null && l !== void 0 ? l : "", o !== null) {
        var v = e.value.length;
        a === o && o === u && v > u ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (X && e.defaultValue !== e.value || ui(t) == null && e.value) && (n($i(e) ? Ei(e.value) : e.value), R !== null && r.add(R)), Ss(() => {
    var i = t();
    e === document.activeElement && r.has(ce) || $i(e) && i === Ei(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function $i(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ei(e) {
  return e === "" ? null : +e;
}
var Na, Rn = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap(), Mi = /* @__PURE__ */ new WeakMap(), fl = /* @__PURE__ */ new WeakSet(), Ba = class {
  constructor(e) {
    vs(this, fl), Y(this, Rn, /* @__PURE__ */ new WeakMap()), Y(this, Xr, void 0), Y(this, Mi, void 0), ie(Mi, this, e);
  }
  observe(e, t) {
    var n = f(Rn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Rn, this).set(e, n), I(fl, this, uc).call(this).observe(e, f(Mi, this)), () => {
      var r = f(Rn, this).get(e);
      r.delete(t), r.size === 0 && (f(Rn, this).delete(e), f(Xr, this).unobserve(e));
    };
  }
};
Na = Ba;
function uc() {
  var e;
  return (e = f(Xr, this)) !== null && e !== void 0 ? e : ie(Xr, this, new ResizeObserver((t) => {
    for (var n of t) {
      Na.entries.set(n.target, n);
      for (var r of f(Rn, this).get(n.target) || []) r(n);
    }
  }));
}
ne(Ba, "entries", /* @__PURE__ */ new WeakMap());
function Ai(e, t) {
  return e === t || (e == null ? void 0 : e[$r]) === t;
}
function Jn(e = cs(), t, n, r) {
  var i = Ae.r, s = ee;
  return pu(() => {
    var l, a;
    return Ss(() => {
      l = a, a = (r == null ? void 0 : r()) || [], ui(() => {
        Ai(n(...a), e) || (t(e, ...a), l && Ai(n(...l), e) && t(null, ...l));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const u = () => {
        a && Ai(n(...a), e) && t(null, ...a);
      }, v = o.teardown;
      o.teardown = () => {
        u(), v == null || v();
      };
    };
  }), e;
}
function Oa(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), hn;
  const r = ui(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Bn = [];
function cc(e, t = hn) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (Ll(e, a) && (e = a, n)) {
      const o = !Bn.length;
      for (const u of r)
        u[1](), Bn.push(u, e);
      if (o) {
        for (let u = 0; u < Bn.length; u += 2) Bn[u][0](Bn[u + 1]);
        Bn.length = 0;
      }
    }
  }
  function s(a) {
    i(a(e));
  }
  function l(a, o = hn) {
    const u = [a, o];
    return r.add(u), r.size === 1 && (n = t(i, s) || hn), a(e), () => {
      r.delete(u), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: l
  };
}
function vc(e) {
  let t;
  return Oa(e, (n) => t = n)(), t;
}
var Qi = /* @__PURE__ */ Symbol("unmounted");
function dc(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ hs(void 0),
    unsubscribe: hn
  };
  if (i.store !== e && !(Qi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = hn;
    else {
      var s = !0;
      i.unsubscribe = Oa(e, (l) => {
        s ? i.source.v = l : O(i.source, l);
      }), s = !1;
    }
  return e && Qi in n ? vc(e) : d(i.source);
}
function fc() {
  const e = {};
  function t() {
    ks(() => {
      for (var n in e) e[n].unsubscribe();
      Qr(e, Qi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function hc(e) {
  return new pc(e);
}
var un = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), pc = class {
  constructor(e) {
    var t, n;
    Y(this, un, void 0), Y(this, bt, void 0);
    var r = /* @__PURE__ */ new Map(), i = (a, o) => {
      var u = /* @__PURE__ */ hs(o, !1, !1);
      return r.set(a, u), u;
    };
    const s = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(a, o) {
        var u;
        return d((u = r.get(o)) !== null && u !== void 0 ? u : i(o, Reflect.get(a, o)));
      },
      has(a, o) {
        var u;
        return o === to ? !0 : (d((u = r.get(o)) !== null && u !== void 0 ? u : i(o, Reflect.get(a, o))), Reflect.has(a, o));
      },
      set(a, o, u) {
        var v;
        return O((v = r.get(o)) !== null && v !== void 0 ? v : i(o, u), u), Reflect.set(a, o, u);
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
    ie(bt, this, e.hydrate ? Wu(e.component, l) : Nt(e.component, l)), !ae && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && fs(), ie(un, this, s.$$events);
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
      zu(f(bt, this));
    };
  }
  $set(e) {
    f(bt, this).$set(e);
  }
  $on(e, t) {
    f(un, this)[e] = f(un, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(un, this)[e].push(n), () => {
      f(un, this)[e] = f(un, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(bt, this).$destroy();
  }
}, gc;
typeof HTMLElement == "function" && (gc = class extends HTMLElement {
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
          const s = ta("slot");
          r !== "default" && (s.name = r), H(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = _c(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = Ci(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = hc({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = fu(() => {
        Ss(() => {
          this.$$r = !0;
          for (const i of Ds(this.$$c)) {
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
    return Ds(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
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
function _c(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Yo();
if (typeof window != "undefined") {
  var hl, Pi, pl, Ii;
  ((Pi = (hl = (Ii = (pl = globalThis).__svelte) !== null && Ii !== void 0 ? Ii : pl.__svelte = {}).v) !== null && Pi !== void 0 ? Pi : hl.v = /* @__PURE__ */ new Set()).add("5");
}
var gl = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, mc = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, _l = [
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
    run: () => mc("#toggle-search")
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
    run: () => gl("#btn-migrate-sqlite")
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
    run: () => gl("#tts-open-btn")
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
function bc(e) {
  const t = e.trim().toLowerCase();
  return t ? _l.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : _l;
}
var wc = /* @__PURE__ */ U('<span class="cp-hint svelte-43etrz"> </span>'), yc = /* @__PURE__ */ U('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), kc = /* @__PURE__ */ U('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Sc = /* @__PURE__ */ U('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function xc(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(!1), r = /* @__PURE__ */ le(""), i = /* @__PURE__ */ le(0), s = /* @__PURE__ */ le(void 0);
  const l = /* @__PURE__ */ St(() => bc(d(r)));
  function a() {
    O(n, !0), O(r, ""), O(i, 0), queueMicrotask(() => {
      var g;
      return (g = d(s)) === null || g === void 0 ? void 0 : g.focus();
    });
  }
  function o() {
    O(n, !1);
  }
  function u(g) {
    const b = d(l)[g];
    if (b) {
      o();
      try {
        b.run();
      } catch (c) {
        console.warn("[CommandPalette] command failed:", c);
      }
    }
  }
  function v(g) {
    if ((g.ctrlKey || g.metaKey) && (g.key === "k" || g.key === "K")) {
      g.preventDefault(), d(n) ? o() : a();
      return;
    }
    d(n) && (g.key === "Escape" ? (g.preventDefault(), o()) : g.key === "ArrowDown" ? (g.preventDefault(), O(i, (d(i) + 1) % Math.max(d(l).length, 1))) : g.key === "ArrowUp" ? (g.preventDefault(), O(i, (d(i) - 1 + Math.max(d(l).length, 1)) % Math.max(d(l).length, 1))) : g.key === "Enter" && (g.preventDefault(), u(d(i))));
  }
  Re(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var p = Ps(), h = en(p), _ = (g) => {
    var b = Sc(), c = A(b), m = y(c, 2), w = A(m);
    Ur(w), Jn(w, ($) => O(s, $), () => d(s));
    var M = y(w, 2);
    Yt(M, 23, () => d(l), ($) => $.id, ($, S, G) => {
      var W = yc(), j = A(W);
      let oe;
      var _e = A(j), fe = he(_e, !0), ye = y(_e, 2), te = (k) => {
        var L = wc(), Te = he(L, !0);
        pe(() => ue(Te, d(S).keywords)), H(k, L);
      };
      Oe(ye, (k) => {
        d(S).keywords && k(te);
      }), E(j), E(W), pe(() => {
        oe = yt(j, 1, "cp-item svelte-43etrz", null, oe, { active: d(G) === d(i) }), Je(j, "aria-selected", d(G) === d(i)), ue(fe, d(S).title);
      }), Ea("mouseenter", j, () => O(i, d(G), !0)), q("click", j, () => u(d(G))), H($, W);
    }, ($) => {
      var S = kc();
      H($, S);
    }), E(M), qe(2), E(m), E(b), q("click", c, o), q("input", w, () => O(i, 0)), La(w, () => d(r), ($) => O(r, $)), H(g, b);
  };
  Oe(h, (g) => {
    d(n) && g(_);
  }), H(e, p), rn();
}
sn(["click", "input"]);
var Ns = cc([]), Tc = 0;
function ml(e, t, n) {
  return new Promise((r) => {
    Ns.update((i) => [...i, {
      id: ++Tc,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function $c(e) {
  Ns.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var Ec = /* @__PURE__ */ U('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Mc = /* @__PURE__ */ U('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Ac = /* @__PURE__ */ U('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Cc(e, t) {
  nn(t, !0);
  const n = () => dc(Ns, "$confirmQueue", r), [r, i] = fc();
  let s = /* @__PURE__ */ le(""), l = /* @__PURE__ */ le(void 0), a = /* @__PURE__ */ le(void 0), o = /* @__PURE__ */ le(void 0), u = null;
  const v = /* @__PURE__ */ St(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), p = /* @__PURE__ */ St(() => {
    var S;
    return ((S = d(v)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function h(S) {
    $c(S), O(s, "");
  }
  function _() {
    d(v) && h(d(p) ? d(s) : !0);
  }
  function g() {
    d(v) && h(d(p) ? null : !1);
  }
  Re(() => {
    const S = d(v), G = d(a);
    if (G) {
      if (!S) {
        if (u = null, G.open) {
          const j = window.__jarvisCloseModalDialog;
          typeof j == "function" ? j(G) : G.close();
        }
        return;
      }
      if (!G.open) {
        const j = window.__jarvisOpenModalDialog;
        typeof j == "function" ? j(G) : typeof G.showModal == "function" ? G.showModal() : G.setAttribute("open", "");
      }
      if (u !== S.id)
        if (u = S.id, S.type === "prompt") {
          var W;
          O(s, (W = S.defaultValue) !== null && W !== void 0 ? W : "", !0), queueMicrotask(() => {
            var j, oe;
            (j = d(l)) === null || j === void 0 || j.focus(), (oe = d(l)) === null || oe === void 0 || oe.select();
          });
        } else queueMicrotask(() => {
          var j;
          return (j = d(o)) === null || j === void 0 ? void 0 : j.focus();
        });
    }
  }), Re(() => {
    const S = d(a);
    if (!(!S || !d(v)))
      return S.__jarvisCloseHandler = g, () => {
        S.__jarvisCloseHandler === g && (S.__jarvisCloseHandler = null);
      };
  });
  function b(S) {
    S.preventDefault(), g();
  }
  function c(S) {
    S.target === d(a) && g();
  }
  function m(S) {
    S.key === "Enter" ? (S.preventDefault(), _()) : S.key === "Escape" && (S.preventDefault(), g());
  }
  var w = Ac(), M = A(w), $ = (S) => {
    var G = Mc(), W = A(G), j = he(W, !0), oe = y(W, 2), _e = (k) => {
      var L = Ec();
      Ur(L), Jn(L, (Te) => O(l, Te), () => d(l)), La(L, () => d(s), (Te) => O(s, Te)), H(k, L);
    };
    Oe(oe, (k) => {
      d(p) && k(_e);
    });
    var fe = y(oe, 2), ye = A(fe), te = y(ye, 2);
    Jn(te, (k) => O(o, k), () => d(o)), E(fe), E(G), pe(() => ue(j, d(v).message)), q("click", ye, g), q("click", te, _), H(S, G);
  };
  Oe(M, (S) => {
    d(v) && S($);
  }), E(w), Jn(w, (S) => O(a, S), () => d(a)), pe(() => {
    var S;
    return Je(w, "aria-label", ((S = d(v)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), Ea("cancel", w, b), q("click", w, c), q("keydown", w, m), H(e, w), rn(), i();
}
sn(["click", "keydown"]);
var Pc = /* @__PURE__ */ U("<!> <!> <!>", 1);
function Ic(e) {
  var t = Pc(), n = en(t);
  var r = y(n, 2);
  xc(r, {});
  var i = y(r, 2);
  Cc(i, {}), H(e, t);
}
var Bs = "jarvis_agent_traces", Os = [
  Bs,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Lc = 2592e6, Nc = /* @__PURE__ */ new Set([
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
function qn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Bc)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Rs() {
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
function Oc(e) {
  return Nc.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Zi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return qn(e);
  if (Array.isArray(e)) return e.map((n) => Zi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      Oc(r) || (n[r] = Zi(i, t + 1));
    return n;
  }
  return e;
}
function Rc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: qn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = qn(String(e.tool))), e.result != null && (t.result = qn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Zi(e.args)), e.model != null && (t.model = qn(String(e.model))), e.sessionId != null && (t.sessionId = qn(String(e.sessionId))), t;
}
function qc(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ra(e, t = Date.now()) {
  const n = t - Lc, r = e.filter(qc).map(Rc).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function jc() {
  const e = Rs();
  if (!e) return [];
  for (const t of Os) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = Ra(r);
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
function Dc(e) {
  const t = Rs(), n = Ra(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(Bs, r);
    for (const i of Os) try {
      t.setItem(i, r);
    } catch (s) {
    }
  } catch (r) {
  }
  return n;
}
function Kc() {
  const e = Rs();
  if (e) for (const t of Os) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var es = 280, ts = 560, qa = 360, bl = "jarvis_side_panel_width", wl = "jarvis_side_panel_open", ns = /* @__PURE__ */ new Set();
function Gc(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function Jc(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Hc() {
  const e = kt({
    rightPanelOpen: Jc(wl, !1),
    rightPanelWidth: Gc(bl, qa, es, ts),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: jc()
  }), t = () => {
    const r = { ...e };
    ns.forEach((i) => {
      try {
        i(r);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: r }));
  }, n = () => {
    try {
      localStorage.setItem(bl, String(e.rightPanelWidth)), localStorage.setItem(wl, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(ts, Math.max(es, Math.round(r))), n(), t();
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
        Dc(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Kc();
      } catch (r) {
      }
      t();
    }
  };
}
var de = Hc();
function ja(e) {
  return ns.add(e), () => ns.delete(e);
}
function Wc() {
  return { ...de.state };
}
var zc = {
  min: es,
  max: ts,
  default: qa
}, Fc = /* @__PURE__ */ U("<span>Dừng</span> 🛑", 1), Vc = /* @__PURE__ */ U('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Uc = /* @__PURE__ */ U('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Xc(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ St(() => de.state.composerSending);
  function i() {
    const c = d(n);
    c && (c.style.height = "auto", c.style.height = Math.min(c.scrollHeight, 150) + "px");
  }
  function s() {
    var c, m;
    const w = d(n);
    if (w) {
      try {
        localStorage.setItem("jarvis_draft", w.value);
      } catch (M) {
      }
      i(), (c = (m = window).updateTokenCount) === null || c === void 0 || c.call(m);
    }
  }
  function l(c) {
    const m = d(n);
    if (m && c.key === "Enter") {
      var w, M;
      const G = m.value.trim();
      if (G.startsWith("/") && (!((w = (M = window).executeChatSlashCommand) === null || w === void 0) && w.call(M, G))) {
        var $, S;
        c.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (W) {
        }
        ($ = (S = window).updateTokenCount) === null || $ === void 0 || $.call(S);
        return;
      }
      (c.ctrlKey || c.metaKey) && (c.preventDefault(), o());
    }
  }
  function a() {
    o();
  }
  function o() {
    window.dispatchEvent(new CustomEvent("jarvis:composer-send"));
  }
  Re(() => {
    var c, m;
    if (d(n)) {
      try {
        d(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (w) {
      }
      i(), (c = (m = window).updateTokenCount) === null || c === void 0 || c.call(m);
    }
  }), Re(() => {
    const c = (m) => {
      const w = m.detail;
      typeof w != "string" || !d(n) || (d(n).value = w, d(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", c), () => window.removeEventListener("jarvis:composer-set-text", c);
  }), Re(() => {
    const c = () => {
      var m, w;
      if (d(n)) {
        d(n).value = "", d(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (M) {
        }
        (m = (w = window).updateTokenCount) === null || m === void 0 || m.call(w);
      }
    };
    return window.addEventListener("jarvis:composer-clear", c), () => window.removeEventListener("jarvis:composer-clear", c);
  });
  var u = Uc(), v = A(u);
  Jn(v, (c) => O(n, c), () => d(n));
  var p = y(v, 2);
  let h;
  var _ = A(p), g = (c) => {
    var m = Fc();
    qe(), H(c, m);
  }, b = (c) => {
    var m = Vc();
    qe(2), H(c, m);
  };
  Oe(_, (c) => {
    d(r) ? c(g) : c(b, -1);
  }), E(p), E(u), pe(() => h = yt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": d(r) })), q("input", v, s), q("keydown", v, l), q("click", p, a), H(e, u), rn();
}
sn([
  "input",
  "keydown",
  "click"
]);
var Yc = /* @__PURE__ */ U('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Qc = /* @__PURE__ */ U('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Zc = /* @__PURE__ */ U('<div class="citation-source-meta"> </div>'), ev = /* @__PURE__ */ U('<pre class="citation-source-passage"> </pre>'), tv = /* @__PURE__ */ U('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), nv = /* @__PURE__ */ U('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), rv = /* @__PURE__ */ U('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), iv = /* @__PURE__ */ U('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), sv = /* @__PURE__ */ U(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), lv = /* @__PURE__ */ U('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), yl = /* @__PURE__ */ U("<li><code> </code> </li>"), av = /* @__PURE__ */ U('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), ov = /* @__PURE__ */ U('<div class="agent-result"> </div>'), uv = /* @__PURE__ */ U('<button class="link-btn">xoá</button>'), cv = /* @__PURE__ */ U('<li class="muted">Chưa có bước nào.</li>'), vv = /* @__PURE__ */ U(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), dv = /* @__PURE__ */ U('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function fv(e, t) {
  nn(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ le(""), s = /* @__PURE__ */ le(!1), l = /* @__PURE__ */ le(null), a = /* @__PURE__ */ le(kt([])), o = /* @__PURE__ */ le("(12*8+5)/2"), u = /* @__PURE__ */ le(0), v = /* @__PURE__ */ le(""), p = /* @__PURE__ */ le(!1), h = /* @__PURE__ */ le(""), _ = /* @__PURE__ */ le(""), g = /* @__PURE__ */ le(""), b = /* @__PURE__ */ le(null);
  const c = /* @__PURE__ */ St(() => de.state.panelTab), m = /* @__PURE__ */ St(() => de.state.agentTrace), w = /* @__PURE__ */ St(() => M(d(_)));
  function M(P) {
    const K = String(P || "").trim();
    return K ? /^<!doctype\s+html/i.test(K) || /^<html[\s>]/i.test(K) ? K : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + K.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Re(() => {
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
  function $(P) {
    var K, J, be, Ke;
    const Be = P.currentTarget.checked;
    (K = window.JarvisAgentChat) === null || K === void 0 || (J = K.setEnabled) === null || J === void 0 || J.call(K, Be), O(p, !!(!((be = window.JarvisAgentChat) === null || be === void 0 || (Ke = be.isEnabled) === null || Ke === void 0) && Ke.call(be)));
  }
  Re(() => {
    try {
      O(i, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const S = /* @__PURE__ */ St(() => d(i).trim() ? d(i).trim().split(/\s+/).length : 0);
  function G(P) {
    O(i, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, d(i));
    } catch (K) {
    }
  }
  function W() {
    const P = d(i).trim();
    P && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: P }));
  }
  function j() {
    O(i, "");
    try {
      localStorage.removeItem(n);
    } catch (P) {
    }
  }
  Re(() => {
    try {
      const P = localStorage.getItem(r) || "";
      P && (O(h, P, !0), O(_, P, !0));
    } catch (P) {
    }
  }), Re(() => {
    const P = (K) => {
      const J = K.detail, be = typeof J == "string" ? J : J && typeof J == "object" && (J.html || J.code) || "";
      if (!(typeof be != "string" || !be.trim())) {
        O(b, null), O(h, be, !0), O(_, be, !0), O(g, typeof J == "object" && J && J.title ? String(J.title) : "", !0);
        try {
          localStorage.setItem(r, be);
        } catch (Ke) {
        }
        de.setPanelTab("preview"), de.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", P), () => window.removeEventListener("jarvis:artifact-open", P);
  }), Re(() => {
    const P = (K) => {
      const J = K.detail;
      !J || typeof J != "object" || (O(b, {
        index: Number(J.index) || 1,
        kind: J.kind === "web" ? "web" : "rag",
        title: String(J.title || "Nguồn"),
        url: String(J.url || ""),
        passage: String(J.passage || ""),
        source: String(J.source || "")
      }, !0), de.setPanelTab("preview"), de.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", P), () => window.removeEventListener("jarvis:citation-open", P);
  });
  function oe() {
    O(b, null);
  }
  function _e(P) {
    O(h, P.currentTarget.value, !0);
    try {
      d(h) ? localStorage.setItem(r, d(h)) : localStorage.removeItem(r);
    } catch (K) {
    }
  }
  function fe() {
    O(_, d(h).trim(), !0);
    try {
      d(_) ? localStorage.setItem(r, d(_)) : localStorage.removeItem(r);
    } catch (P) {
    }
  }
  function ye() {
    O(h, ""), O(_, ""), O(g, "");
    try {
      localStorage.removeItem(r);
    } catch (P) {
    }
  }
  function te() {
    const P = window.JarvisAgent;
    if (!P) {
      O(a, [], !0), O(u, 0);
      return;
    }
    try {
      var K, J;
      O(a, ((K = P.listTools) === null || K === void 0 ? void 0 : K.call(P)) || [], !0), O(u, (((J = P.mcpServers) === null || J === void 0 ? void 0 : J.call(P)) || []).length, !0);
    } catch (be) {
      O(a, [], !0), O(u, 0);
    }
  }
  Re(() => {
    d(c) === "agent" && te();
  });
  async function k() {
    const P = window.JarvisAgent;
    if (!P) {
      O(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    O(v, "…");
    const K = await P.runTool("calculate", { expression: d(o) });
    O(v, K.ok ? `= ${K.result.value}` : `Lỗi: ${K.error}`, !0), de.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: d(o) },
      result: d(v),
      ok: !!K.ok
    });
  }
  function L() {
    de.clearAgentTrace();
  }
  function Te(P) {
    P.preventDefault(), O(s, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function _t(P) {
    if (!d(s) || !d(l)) return;
    const K = d(l).parentElement;
    K && de.setRightPanelWidth(K.getBoundingClientRect().right - P.clientX);
  }
  function ln(P) {
    var K, J;
    O(s, !1), (K = (J = P.currentTarget).releasePointerCapture) === null || K === void 0 || K.call(J, P.pointerId);
  }
  var Ne = dv();
  yt(Ne, 1, "side-panel", null, {}, { open });
  var me = A(Ne);
  let Tn;
  var $n = y(me, 2), Un = A($n), En = A(Un);
  let br;
  var an = y(En, 2);
  let Mn;
  var An = y(an, 2);
  let Cn;
  E(Un);
  var wr = y(Un, 2);
  E($n);
  var Xn = y($n, 2), yr = (P) => {
    var K = Yc(), J = en(K);
    Zs(J);
    var be = y(J, 2), Ke = A(be), Be = he(Ke), Ge = y(Ke, 2), Ve = A(Ge), Ze = y(Ve, 2);
    E(Ge), E(be), pe(() => {
      var Ue;
      Ti(J, d(i)), ue(Be, `${(Ue = d(S)) !== null && Ue !== void 0 ? Ue : ""} từ`);
    }), q("input", J, G), q("click", Ve, W), q("click", Ze, j), H(P, K);
  }, Yn = (P) => {
    var K = Ps(), J = en(K), be = (Be) => {
      var Ge = rv(), Ve = A(Ge), Ze = A(Ve), Ue = he(Ze), Ft = y(Ze, 2), T = A(Ft), C = (ve) => {
        var ge = Qc();
        pe(() => Je(ge, "href", d(b).url)), H(ve, ge);
      };
      Oe(T, (ve) => {
        d(b).url && ve(C);
      });
      var V = y(T, 2);
      E(Ft), E(Ve);
      var N = y(Ve, 2), B = A(N), z = he(B, !0), $e = y(B, 2), rt = (ve) => {
        var ge = Zc(), mt = he(ge, !0);
        pe(() => ue(mt, d(b).source)), H(ve, ge);
      };
      Oe($e, (ve) => {
        d(b).source && ve(rt);
      });
      var Ee = y($e, 2), Xe = (ve) => {
        var ge = ev(), mt = he(ge, !0);
        pe(() => ue(mt, d(b).passage)), H(ve, ge);
      }, Bt = (ve) => {
        var ge = tv();
        H(ve, ge);
      };
      Oe(Ee, (ve) => {
        d(b).passage ? ve(Xe) : d(b).url || ve(Bt, 1);
      });
      var Pn = y(Ee, 2), In = (ve) => {
        var ge = nv(), mt = he(ge, !0);
        pe(() => {
          Je(ge, "href", d(b).url), ue(mt, d(b).url);
        }), H(ve, ge);
      };
      Oe(Pn, (ve) => {
        d(b).url && ve(In);
      }), E(N), E(Ge), pe(() => {
        var ve;
        ue(Ue, `🔗 Nguồn [${(ve = d(b).index) !== null && ve !== void 0 ? ve : ""}]`), ue(z, d(b).title);
      }), q("click", V, oe), H(Be, Ge);
    }, Ke = (Be) => {
      var Ge = lv(), Ve = A(Ge), Ze = y(A(Ve), 2), Ue = A(Ze), Ft = y(Ue, 2);
      E(Ze), E(Ve);
      var T = y(Ve, 2);
      Zs(T);
      var C = y(T, 2), V = (B) => {
        var z = iv(), $e = he(z);
        pe(() => {
          Je($e, "title", d(g) || "Xem trước artifact"), Je($e, "srcdoc", d(w));
        }), H(B, z);
      }, N = (B) => {
        var z = sv();
        H(B, z);
      };
      Oe(C, (B) => {
        d(_) ? B(V) : B(N, -1);
      }), E(Ge), pe(() => Ti(T, d(h))), q("click", Ue, fe), q("click", Ft, ye), q("input", T, _e), q("keydown", T, (B) => {
        (B.ctrlKey || B.metaKey) && B.key === "Enter" && (B.preventDefault(), fe());
      }), H(Be, Ge);
    };
    Oe(J, (Be) => {
      d(b) ? Be(be) : Be(Ke, -1);
    }), H(P, K);
  }, Qn = (P) => {
    var K = vv(), J = A(K), be = A(J), Ke = A(be);
    Ur(Ke), qe(2), E(be), qe(2), E(J);
    var Be = y(J, 2), Ge = A(Be), Ve = he(Ge), Ze = y(Ge, 2), Ue = A(Ze);
    Yt(Ue, 17, () => d(a), (re) => re.name, (re, we) => {
      var Ce = yl(), Zn = A(Ce), kr = he(Zn, !0), ci = y(Zn);
      E(Ce), pe(() => {
        var er;
        ue(kr, d(we).name), ue(ci, ` — ${(er = d(we).description) !== null && er !== void 0 ? er : ""}`);
      }), H(re, Ce);
    });
    var Ft = y(Ue, 2), T = (re) => {
      var we = av();
      H(re, we);
    };
    Oe(Ft, (re) => {
      d(a).length === 0 && re(T);
    }), E(Ze), E(Be);
    var C = y(Be, 2), V = y(A(C), 2), N = A(V);
    Ur(N);
    var B = y(N, 2);
    E(V);
    var z = y(V, 2), $e = (re) => {
      var we = ov(), Ce = he(we, !0);
      pe(() => ue(Ce, d(v))), H(re, we);
    };
    Oe(z, (re) => {
      d(v) && re($e);
    }), E(C);
    var rt = y(C, 2), Ee = A(rt), Xe = A(Ee), Bt = y(Xe), Pn = (re) => {
      var we = uv();
      q("click", we, L), H(re, we);
    };
    Oe(Bt, (re) => {
      d(m).length && re(Pn);
    }), E(Ee);
    var In = y(Ee, 2), ve = A(In);
    Yt(ve, 17, () => d(m), Uu, (re, we) => {
      var Ce = yl();
      let Zn;
      var kr = A(Ce), ci = he(kr, !0), er = y(kr);
      E(Ce), pe((vi) => {
        Zn = yt(Ce, 1, "", null, Zn, { err: d(we).ok === !1 }), ue(ci, d(we).tool || d(we).step), ue(er, ` → ${vi != null ? vi : ""}`);
      }, [() => String(d(we).result).slice(0, 120)]), H(re, Ce);
    });
    var ge = y(ve, 2), mt = (re) => {
      var we = cv();
      H(re, we);
    };
    Oe(ge, (re) => {
      d(m).length === 0 && re(mt);
    }), E(In), E(rt), E(K), pe(() => {
      var re, we, Ce;
      ic(Ke, d(p)), ue(Ve, `Tool đã đăng ký (${(re = d(a).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(we = d(u)) !== null && we !== void 0 ? we : ""}`), Ti(N, d(o)), ue(Xe, `Trace (${(Ce = d(m).length) !== null && Ce !== void 0 ? Ce : ""}) `);
    }), q("change", Ke, $), q("input", N, (re) => O(o, re.currentTarget.value, !0)), q("keydown", N, (re) => re.key === "Enter" && k()), q("click", B, k), H(P, K);
  };
  Oe(Xn, (P) => {
    d(c) === "notes" ? P(yr) : d(c) === "preview" ? P(Yn, 1) : P(Qn, -1);
  }), E(Ne), Jn(Ne, (P) => O(l, P), () => d(l)), pe(() => {
    var P;
    Tn = yt(me, 1, "panel-resize-handle", null, Tn, { dragging: d(s) }), Je(me, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = zc.min) !== null && P !== void 0 ? P : ""}px)`), br = yt(En, 1, "panel-tab", null, br, { active: d(c) === "notes" }), Je(En, "aria-selected", d(c) === "notes"), Mn = yt(an, 1, "panel-tab", null, Mn, { active: d(c) === "agent" }), Je(an, "aria-selected", d(c) === "agent"), Cn = yt(An, 1, "panel-tab", null, Cn, { active: d(c) === "preview" }), Je(An, "aria-selected", d(c) === "preview");
  }), q("pointerdown", me, Te), q("pointermove", me, _t), q("pointerup", me, ln), q("click", En, () => de.setPanelTab("notes")), q("click", an, () => de.setPanelTab("agent")), q("click", An, () => de.setPanelTab("preview")), q("click", wr, () => de.setRightPanelOpen(!1)), H(e, Ne), rn();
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
var hv = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function pv() {
  return kt({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var He = pv();
function gv(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return yo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function kl(e, t) {
  e === "sessions" ? He.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? He.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? He.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? He.activeId = t != null ? t : null : e === "sessionFilter" && (He.sessionFilter = t == null ? "" : String(t));
}
function _v() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of hv) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => He[t],
        set: (n) => kl(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: He,
      snapshot: gv,
      get: (t) => He[t],
      set: (t, n) => kl(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var mv = /* @__PURE__ */ U("<option>(Không có phiên khớp)</option>"), bv = /* @__PURE__ */ U("<option> </option>"), wv = /* @__PURE__ */ U("<span> </span>"), yv = /* @__PURE__ */ U('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), kv = /* @__PURE__ */ U('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Sv = /* @__PURE__ */ U('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function xv(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ le(!1), i = /* @__PURE__ */ le(kt([])), s = /* @__PURE__ */ le("Đang tải…");
  function l(T) {
    const C = [], V = window;
    let N = null;
    try {
      var B;
      N = ((B = V.getModelMeta) === null || B === void 0 || (B = B.call(V, T)) === null || B === void 0 ? void 0 : B.model) || null;
    } catch (Ee) {
      N = null;
    }
    const z = String(T || "").toLowerCase();
    ((Array.isArray(N == null ? void 0 : N.inputModalities) ? N.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(z)) && C.push({
      text: "Vision",
      cls: "b-vision"
    });
    const $e = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), rt = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(z);
    return ($e || rt) && C.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(z) && C.push({
      text: "Fast",
      cls: "b-fast"
    }), C.slice(0, 3);
  }
  function a() {
    try {
      let C = 0;
      for (let V = 1; V <= 10; V++) {
        var T;
        (((T = window.localStorage) === null || T === void 0 ? void 0 : T.getItem(`jarvis_api_${V}`)) || "").trim() && C++;
      }
      return C;
    } catch (C) {
      return 0;
    }
  }
  function o() {
    const T = d(n);
    if (!T) return;
    const C = T.options[T.selectedIndex];
    O(s, C ? C.textContent.trim() : "Chọn model", !0);
  }
  function u() {
    const T = d(n);
    if (!T) return;
    const C = [], V = (N, B) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: B,
      badges: l(N.value)
    });
    Array.from(T.children).forEach((N) => {
      if (N.tagName === "OPTGROUP") {
        const B = N, z = Array.from(B.querySelectorAll("option")).map(($e) => V($e, $e.dataset.provider || ""));
        C.push({
          label: B.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || B.label,
          count: z.length,
          items: z
        });
      } else if (N.tagName === "OPTION") {
        const B = N;
        let z = C.find(($e) => $e.label === "Khác");
        z || (z = {
          label: "Khác",
          count: 0,
          items: []
        }, C.push(z)), z.items.push(V(B, B.dataset.provider || "")), z.count = z.items.length;
      }
    }), O(i, C, !0), o();
  }
  function v(T, C) {
    return T ? String(T.name || "").toLowerCase().includes(C) ? !0 : (T.his || []).some((V) => String(V.model || "").toLowerCase().includes(C) ? !0 : String(V.text || "").toLowerCase().includes(C)) : !1;
  }
  const p = /* @__PURE__ */ St(() => {
    const T = (He.sessionFilter || "").trim().toLowerCase(), C = He.sessions || [];
    let V = C;
    if (T) {
      const N = C.filter((z) => v(z, T)), B = C.find((z) => z.id === He.activeId);
      V = B && !N.includes(B) ? [B, ...N] : N;
    }
    return V.map((N) => {
      var B, z;
      const $e = N.pinned ? "📌 " : N.color ? "● " : "";
      return {
        id: String((B = N.id) !== null && B !== void 0 ? B : ""),
        label: `${$e}${(z = N.name) !== null && z !== void 0 ? z : ""}`
      };
    });
  }), h = /* @__PURE__ */ St(() => {
    const T = He.sessions.find((N) => N.id === He.activeId), C = window.apiKeys, V = (T == null ? void 0 : T.engine) === "interactions" && (T != null && T.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(C) ? C.indexOf(T.assignedApiKey) : -1) + 1}` : "";
    return `${He.chatHistory.length} tin nhắn${V}`;
  });
  Re(() => {
    const T = He.activeId, C = document.getElementById("session-select");
    C && T && C.value !== T && (C.value = T);
  }), Re(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function _(T, C) {
    const V = d(n);
    if (!V) return;
    const N = Array.from(V.options), B = N.find((z) => z.value === T && (!C || z.dataset.provider === C)) || N.find((z) => z.value === T);
    B && (V.selectedIndex = N.indexOf(B), V.dispatchEvent(new Event("change", { bubbles: !0 })), o(), b(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    O(r, !0), u();
  }
  function b() {
    O(r, !1);
  }
  function c() {
    d(r) ? b() : g();
  }
  function m(T) {
    T.key === "Escape" && (T.preventDefault(), b());
  }
  Re(() => {
    let T = null, C = 0, V = !1;
    const N = () => {
      if (V) return;
      const B = document.getElementById("model-select");
      if (!B) {
        C++ < 50 && setTimeout(N, 100);
        return;
      }
      O(n, B, !0), u(), T = new MutationObserver(() => u()), T.observe(B, {
        childList: !0,
        subtree: !0
      }), B.addEventListener("change", o);
    };
    return N(), () => {
      V = !0, T && T.disconnect();
      const B = document.getElementById("model-select");
      B && B.removeEventListener("change", o);
    };
  }), Re(() => {
    if (!d(r)) return;
    const T = (C) => {
      const V = document.getElementById("model-picker");
      V && !V.contains(C.target) && b();
    };
    return document.addEventListener("click", T, !0), () => document.removeEventListener("click", T, !0);
  });
  var w = Sv(), M = y(A(w), 2), $ = y(A(M), 2), S = y(A($), 2), G = A(S), W = (T) => {
    var C = mv();
    C.value = C.__value = "", H(T, C);
  }, j = (T) => {
    var C = Ps(), V = en(C);
    Yt(V, 17, () => d(p), (N) => N.id, (N, B) => {
      var z = bv(), $e = he(z, !0), rt = {};
      pe(() => {
        if (ec(z, d(B).id === He.activeId), ue($e, d(B).label), rt !== (rt = d(B).id)) {
          var Ee;
          z.value = (Ee = z.__value = rt) !== null && Ee !== void 0 ? Ee : "";
        }
      }), H(N, z);
    }), H(T, C);
  };
  Oe(G, (T) => {
    d(p).length === 0 ? T(W) : T(j, -1);
  }), E(S);
  var oe = y(S, 4), _e = y(A(oe), 4), fe = A(_e), ye = A(fe);
  ye.value = ye.__value = "tavily";
  var te = y(ye);
  te.value = te.__value = "serper", E(fe), E(_e), qe(12), E(oe);
  var k = y(oe, 2), L = y(k, 2), Te = y(A(L), 4), _t = A(Te), ln = he(_t, !0);
  qe(2), E(Te);
  var Ne = y(Te, 2);
  let me;
  var Tn = A(Ne), $n = A(Tn), Un = he($n), En = y($n, 2), br = he(En);
  E(Tn);
  var an = y(Tn, 2);
  Yt(an, 21, () => d(i), (T) => T.label, (T, C) => {
    var V = kv(), N = en(V), B = A(N), z = y(B), $e = he(z);
    E(N);
    var rt = y(N, 2);
    Yt(rt, 17, () => d(C).items, (Ee) => Ee.provider + "::" + Ee.value, (Ee, Xe) => {
      var Bt = yv(), Pn = A(Bt), In = he(Pn, !0), ve = y(Pn, 2);
      Yt(ve, 21, () => d(Xe).badges, (ge) => ge.text, (ge, mt) => {
        var re = wv(), we = he(re, !0);
        pe(() => {
          var Ce;
          yt(re, 1, `mbadge ${(Ce = d(mt).cls) !== null && Ce !== void 0 ? Ce : ""}`), ue(we, d(mt).text);
        }), H(ge, re);
      }), E(ve), E(Bt), pe(() => {
        var ge;
        Je(Bt, "aria-selected", d(Xe).value === ((ge = d(n)) === null || ge === void 0 ? void 0 : ge.value)), ue(In, d(Xe).label);
      }), q("click", Bt, () => _(d(Xe).value, d(Xe).provider)), H(Ee, Bt);
    }), pe(() => {
      var Ee, Xe;
      ue(B, `${(Ee = d(C).label) !== null && Ee !== void 0 ? Ee : ""} `), ue($e, `(${(Xe = d(C).items.length) !== null && Xe !== void 0 ? Xe : ""})`);
    }), H(T, V);
  }), E(an), E(Ne), E(L);
  var Mn = y(L, 2), An = y(A(Mn), 2), Cn = A(An);
  Cn.value = Cn.__value = "stream";
  var wr = y(Cn);
  wr.value = wr.__value = "interactions", E(An), E(Mn);
  var Xn = y(Mn, 2), yr = y(A(Xn), 2), Yn = A(yr);
  Yn.value = Yn.__value = "minimal";
  var Qn = y(Yn);
  Qn.value = Qn.__value = "low";
  var P = y(Qn);
  P.value = P.__value = "medium";
  var K = y(P);
  K.value = K.__value = "high", E(yr), E(Xn);
  var J = y(Xn, 2), be = y(A(J), 2), Ke = A(be);
  Ke.value = Ke.__value = "auto", E(be), qe(2), E(J), qe(6), E($), E(M);
  var Be = y(M, 2), Ge = A(Be), Ve = he(Ge, !0), Ze = y(Ge, 2), Ue = A(Ze), Ft = y(Ue, 2);
  qe(2), E(Ze), E(Be), E(w), pe((T, C) => {
    Je(Te, "aria-expanded", d(r)), ue(ln, d(s)), me = yt(Ne, 1, "model-picker-popover", null, me, { open: d(r) }), ue(Un, `Google: ${T != null ? T : ""} key`), ue(br, `${C != null ? C : ""} model`), ue(Ve, d(h));
  }, [() => a(), () => d(i).reduce((T, C) => T + C.items.length, 0)]), q("click", k, () => {
    var T, C;
    return (T = (C = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(C);
  }), q("click", Te, c), q("keydown", Ne, m), q("click", Ue, () => {
    var T, C;
    return (T = (C = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(C);
  }), q("click", Ft, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), H(e, w), rn();
}
sn(["click", "keydown"]);
var Tv = /* @__PURE__ */ U('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function $v(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le("…");
  Re(() => {
    const k = document.querySelector('meta[name="jarvis-app-version"]');
    k && O(n, k.getAttribute("content") || "…", !0);
  });
  var r = Tv(), i = en(r), s = A(i), l = y(A(s), 2), a = y(A(l), 4), o = he(a);
  E(l), E(s);
  var u = y(s, 2), v = A(u), p = y(v, 2), h = y(p, 2), _ = y(h, 6), g = A(_), b = y(g, 2), c = A(b), m = y(c, 2), w = y(m, 2);
  qe(6), E(b), E(_), E(u), E(i);
  var M = y(i, 10), $ = y(A(M), 2), S = y(A($), 10), G = y(S, 2), W = y(G, 2);
  E($);
  var j = y($, 2), oe = A(j), _e = y(oe, 2), fe = y(_e, 2), ye = y(fe, 2), te = y(ye, 2);
  E(j), qe(6), E(M), pe(() => {
    var k;
    return ue(o, `v${(k = d(n)) !== null && k !== void 0 ? k : ""}`);
  }), q("click", v, () => {
    var k, L;
    return (k = (L = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", p, () => {
    var k, L;
    return (k = (L = window).startLiveVoiceCall) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", h, () => {
    var k, L;
    return (k = (L = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", g, () => {
    var k, L;
    return (k = (L = window).toggleHeaderMore) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", c, () => {
    var k, L;
    return (k = (L = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", m, () => {
    var k, L;
    return (k = (L = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", w, () => {
    var k, L;
    return (k = (L = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", S, () => {
    var k, L;
    return (k = (L = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", G, () => {
    var k, L;
    return (k = (L = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", W, () => {
    var k, L;
    return (k = (L = window).toggleComposerMore) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", oe, () => {
    var k, L;
    return (k = (L = window).openKnowledgeModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", _e, () => {
    var k, L;
    return (k = (L = window).openTTSStudioModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", fe, () => {
    var k, L;
    return (k = (L = window).openDailyBriefing) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", ye, () => {
    var k, L;
    return (k = (L = window).openLiveTranslateModal) === null || k === void 0 ? void 0 : k.call(L);
  }), q("click", te, () => {
    var k, L;
    return (k = (L = window).openCloudSyncModal) === null || k === void 0 ? void 0 : k.call(L);
  }), H(e, r), rn();
}
sn(["click"]);
var Ev = /* @__PURE__ */ U('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), Mv = /* @__PURE__ */ U('<div class="settings-nav-root" style="display: contents"></div>');
function Av(e, t) {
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
  function r(s) {
    try {
      window.dispatchEvent(new CustomEvent("jarvis:settings-nav", { detail: {
        action: "open",
        category: s
      } }));
    } catch (l) {
    }
  }
  var i = Mv();
  Yt(i, 21, () => n, (s) => s.id, (s, l) => {
    var a = Ev(), o = A(a), u = he(o, !0), v = y(o, 2), p = A(v), h = he(p, !0), _ = y(p, 2), g = he(_, !0);
    E(v), qe(2), E(a), pe(() => {
      Je(a, "data-category", d(l).id), Je(a, "aria-label", d(l).ariaLabel), ue(u, d(l).icon), ue(h, d(l).name), ue(g, d(l).subtitle);
    }), q("click", a, () => r(d(l).id)), H(s, a);
  }), E(i), H(e, i), rn();
}
sn(["click"]);
var Cv = /* @__PURE__ */ U(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function Pv(e) {
  function t() {
    var _;
    const g = window;
    (_ = g.openMcpServersModal) === null || _ === void 0 || _.call(g);
  }
  var n = Cv(), r = y(en(n), 2), i = A(r), s = y(A(i), 2), l = A(s), a = y(A(l), 2), o = A(a);
  o.value = o.__value = "tavily";
  var u = y(o);
  u.value = u.__value = "serper", E(a), E(l), qe(8), E(s), E(i);
  var v = y(i, 2), p = y(A(v), 2), h = A(p);
  qe(4), E(p), E(v), E(r), q("click", h, t), H(e, n);
}
sn(["click"]);
var Iv = /* @__PURE__ */ U('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Lv(e) {
  var t = Iv();
  qe(2), H(e, t);
}
var Da = class {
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
    for (const u of s) if (t == null || t[u] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${u}'`
    };
    const l = Promise.resolve().then(() => i.handler(t)).then((u) => ({
      ok: !0,
      result: u
    })).catch((u) => ({
      ok: !1,
      error: String((u == null ? void 0 : u.message) || u)
    }));
    if (!n) return l;
    let a;
    const o = new Promise((u) => {
      a = setTimeout(() => u({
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
function Nv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Ka(e) {
  const t = Nv(String(e));
  let n = 0;
  const r = () => t[n], i = () => t[n++];
  function s() {
    const p = r();
    if (p === "(") {
      i();
      const _ = u();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return _;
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
      const h = i(), _ = l();
      h === "*" ? p *= _ : h === "/" ? p /= _ : p %= _;
    }
    return p;
  }
  function u() {
    let p = o();
    for (; r() === "+" || r() === "-"; ) {
      const h = i(), _ = o();
      p = h === "+" ? p + _ : p - _;
    }
    return p;
  }
  const v = u();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return v;
}
function Ga(e = {}) {
  const t = new Da();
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
      value: Ka(n)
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
  ToolRegistry: Da,
  createDefaultRegistry: Ga,
  safeCalc: Ka
});
function qs(e = []) {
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
function Ja(e) {
  var t;
  if (!e) return null;
  let n = String(e).trim();
  const r = n.match(/```(?:json)?\s*([\s\S]*?)```/i);
  r && (n = r[1].trim());
  const i = (o) => {
    try {
      return JSON.parse(o);
    } catch (u) {
      return null;
    }
  };
  let s = i(n);
  if (!s) {
    const o = n.indexOf("{"), u = n.lastIndexOf("}");
    o >= 0 && u > o && (s = i(n.slice(o, u + 1)));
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
async function Ha(e = {}) {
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
  const o = typeof r.list == "function" ? r.list() : [], u = l || qs(o), v = [];
  let p = [
    ...a,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), h = 0;
  for (let g = 1; g <= Math.max(1, i); g++) {
    const b = `${u}

${p}`;
    let c;
    try {
      c = await n(b);
    } catch (S) {
      return v.push({
        step: g,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(S == null ? void 0 : S.message) || S}`
      }), s == null || s(v[v.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: v
      };
    }
    const m = Ja(c);
    if (!m) {
      if (h++, p += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, h >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: v,
        rawReply: c
      };
      continue;
    }
    if (m.action === "final" || m.action !== "tool" && m.answer) {
      var _;
      const S = (_ = m.answer) !== null && _ !== void 0 ? _ : "";
      return v.push({
        step: g,
        tool: null,
        ok: !0,
        result: S,
        final: !0
      }), s == null || s(v[v.length - 1], { goal: t }), {
        done: !0,
        answer: S,
        steps: v
      };
    }
    const w = m.name;
    if (!w) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: v
    };
    const M = await r.execute(w, m.arguments || {});
    h = M.ok ? 0 : h + 1;
    const $ = {
      step: g,
      tool: w,
      args: m.arguments || {},
      ok: !!M.ok,
      result: M.ok ? M.result : M.error
    };
    if (v.push($), s == null || s($, { goal: t }), p += `
Kết quả công cụ [${w}]: ${JSON.stringify(M).slice(0, 4e3)}`, h >= 3) return {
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
  buildSystemPrompt: qs,
  extractJsonAction: Ja,
  runAgent: Ha,
  ...window.JarvisAgent || {}
});
var Wa = "jarvis_mcp_servers";
function js() {
  try {
    const e = localStorage.getItem(Wa), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function za(e) {
  try {
    return localStorage.setItem(Wa, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Bv(e = {}) {
  const { getClient: t } = e, n = js();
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
      } catch (u) {
        a = u;
      }
      throw a || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${s}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: js,
  saveMcpServers: za,
  createMcpHandlers: Bv
});
function Sl(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Nt(Ic, { target: t }) : null;
}
function xl(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Nt(Xc, { target: t }) : null;
}
function Tl(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Nt(xv, { target: t }) : null;
}
function $l(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Nt($v, { target: t }) : null;
}
function Li(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const r = Nt(Av, { target: t });
    return t.dataset.svelteSettingsNav = "1", r;
  } catch (r) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", r), null;
  }
}
function Ni(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Nt(Pv, { target: t });
    t.dataset.svelteSettingsTools = "1";
    try {
      var r, i;
      (r = (i = window).initCollapsibleSections) === null || r === void 0 || r.call(i);
    } catch (l) {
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
    const s = Nt(Lv, { target: t });
    t.dataset.svelteSettingsChatLive = "1";
    try {
      var r, i;
      (r = (i = window).initCollapsibleSections) === null || r === void 0 || r.call(i);
    } catch (l) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsChatLive, console.error("[SvelteIsland] SettingsChatLivePage mount failed:", s), null;
  }
}
function El(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Nt(fv, { target: t });
  let r = de.state.rightPanelOpen;
  const i = (s = !1) => {
    const l = de.state.rightPanelOpen, a = () => {
      t.style.setProperty("--panel-width", de.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", l), t.setAttribute("aria-hidden", l ? "false" : "true");
    }, o = l !== r;
    if (r = l, s && o) {
      const u = window.JarvisViewTransition;
      if (u && typeof u.run == "function") try {
        u.run(a);
        return;
      } catch (v) {
      }
    }
    a();
  };
  return i(!1), ja(() => i(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const s = de.state.rightPanelOpen;
      r.setAttribute("aria-pressed", s ? "true" : "false"), r.classList.toggle("active", s);
    };
    r.addEventListener("click", () => de.toggleRightPanel()), ja(i), i();
  };
  _v(), window.__jarvisIslandReady = !1, window.appConfirm = (r) => ml("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => ml("prompt", String(r != null ? r : ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => de.toggleRightPanel(),
    setRightPanelOpen: (r) => de.setRightPanelOpen(r),
    setRightPanelWidth: (r) => de.setRightPanelWidth(r),
    setPanelTab: (r) => de.setPanelTab(r),
    setComposerSending: (r) => de.setComposerSending(r),
    pushAgentTrace: (r) => de.pushAgentTrace(r),
    clearAgentTrace: () => de.clearAgentTrace(),
    getSnapshot: () => Wc()
  }, window.mountJarvisIsland = Sl, window.mountJarvisComposer = xl, window.mountJarvisSidePanel = El, window.mountJarvisSidebar = Tl, window.mountJarvisChatView = $l, window.mountJarvisSettingsNav = Li, window.mountJarvisSettingsTools = Ni, window.mountJarvisSettingsChatLive = Ov;
  const e = Ga({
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
    runAgent: (r) => Ha({
      registry: e,
      ...r
    }),
    systemPrompt: () => qs(e.list()),
    mcpServers: () => js(),
    setMcpServers: (r) => za(r)
  };
  const t = () => {
    const r = [
      ["Island", () => {
        document.getElementById("svelte-root") && Sl();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Tl();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && $l();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && xl();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && El();
      }],
      ["PanelToggle", () => n()],
      ["SettingsNav", () => {
        Li();
      }],
      ["SettingsToolsPage", () => {
        Ni();
      }]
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
  document.addEventListener("jarvis:partial-injected", (r) => {
    var i;
    if ((r == null || (i = r.detail) === null || i === void 0 ? void 0 : i.name) === "settings")
      try {
        Li(), Ni();
      } catch (s) {
        console.error("[SvelteIsland] Settings lazy mount failed:", s);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  $l as mountJarvisChatView,
  xl as mountJarvisComposer,
  Sl as mountJarvisIsland,
  Ov as mountJarvisSettingsChatLive,
  Li as mountJarvisSettingsNav,
  Ni as mountJarvisSettingsTools,
  El as mountJarvisSidePanel,
  Tl as mountJarvisSidebar
};
