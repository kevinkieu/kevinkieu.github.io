var ss = Array.isArray, Ul = Array.prototype.indexOf, zn = Array.prototype.includes, Yr = Array.from, Gs = Object.keys, Qr = Object.defineProperty, un = Object.getOwnPropertyDescriptor, Xl = Object.getOwnPropertyDescriptors, Ca = Object.prototype, Yl = Array.prototype, as = Object.getPrototypeOf, Js = Object.isExtensible, hn = () => {
};
function Ql(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Pa() {
  var e, t;
  return {
    promise: new Promise((n, r) => {
      e = n, t = r;
    }),
    resolve: e,
    reject: t
  };
}
function cr(e) {
  "@babel/helpers - typeof";
  return cr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, cr(e);
}
function Zl(e, t) {
  if (cr(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (cr(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function eo(e) {
  var t = Zl(e, "string");
  return cr(t) == "symbol" ? t : t + "";
}
function ne(e, t, n) {
  return (t = eo(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var vi, Jd = 1 << 24, Mt = 1024, At = 2048, ze = 4096, ls = 8192, Ia = 16384, os = 32768, Ri = 1 << 25, Zr = 65536, Hd = 1 << 17, Wd = 1 << 18, Fn = 1 << 19, to = 1 << 20, pn = 1 << 25, Hs = 1 << 21, cs = 1 << 22, mn = 1 << 23, no = 1 << 27, kn = 1 << 26, $r = /* @__PURE__ */ Symbol("$state"), La = /* @__PURE__ */ Symbol("component"), ro = /* @__PURE__ */ Symbol("legacy props"), io = /* @__PURE__ */ Symbol("proxy path"), qi = /* @__PURE__ */ Symbol("attributes"), ji = /* @__PURE__ */ Symbol("class"), so = /* @__PURE__ */ Symbol("style"), Er = /* @__PURE__ */ Symbol("text"), lr = /* @__PURE__ */ Symbol("form reset");
var Di = new class extends Error {
  constructor(...t) {
    super(...t), ne(this, "name", "StaleReactionError"), ne(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), ao = !!(!((vi = globalThis.document) === null || vi === void 0) && vi.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var lo = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Qt = {}, Ie = /* @__PURE__ */ Symbol("uninitialized");
function oo() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function co(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function ei(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function uo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var X = !1;
function lt(e) {
  X = e;
}
var se;
function Qe(e) {
  if (e === null)
    throw ei(), Qt;
  return se = e;
}
function ti() {
  return Qe(/* @__PURE__ */ Pt(se));
}
function E(e) {
  if (X) {
    if (/* @__PURE__ */ Pt(se) !== null)
      throw ei(), Qt;
    se = e;
  }
}
function Ce(e = 1) {
  if (X) {
    for (var t = e, n = se; t--; ) n = /* @__PURE__ */ Pt(n);
    se = n;
  }
}
function Br(e = !0) {
  for (var t = 0, n = se; ; ) {
    if (It(n) === 8) {
      var r, i = (r = xn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Pt(n);
    e && ys(n), n = s;
  }
}
function us(e) {
  var t;
  if (!e || It(e) !== 8)
    throw ei(), Qt;
  return (t = xn(e)) !== null && t !== void 0 ? t : "";
}
function Na(e) {
  return e === this.v;
}
function Ba(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Oa(e) {
  return !Ba(e, this.v);
}
function Ra(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function vo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function fo(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ho() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function po(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function go() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function _o() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function qa() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function mo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function bo() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function wo() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function yo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var le = !1, ds = !1;
var ke = !1;
var ko = [];
function So(e, t = !1, n = !1) {
  return Mr(e, /* @__PURE__ */ new Map(), "", ko, null, n);
}
function Mr(e, t, n, r, i = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var a = t.get(e);
    if (a !== void 0) return a;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (ss(e)) {
      var l = Array(e.length);
      t.set(e, l), i !== null && t.set(i, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Mr(c, t, n, r, null, s));
      }
      return l;
    }
    if (as(e) === Ca) {
      l = {}, t.set(e, l), i !== null && t.set(i, l);
      for (var d of Object.keys(e)) l[d] = Mr(e[d], t, n, r, null, s);
      return l;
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
function ja() {
  var e = vn;
  vn = [], Ql(e);
}
function Zt(e) {
  if (vn.length === 0 && !or) {
    var t = vn;
    queueMicrotask(() => {
      t === vn && ja();
    });
  }
  vn.push(e);
}
function xo() {
  for (; vn.length > 0; ) ja();
}
var To = ~(At | ze | Mt);
function We(e, t) {
  e.f = e.f & To | t;
}
function _r(e) {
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
    for (var r of n) ll(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ae = t.p, 0)
    var i;
  return vs(e);
}
function vs(e = {}) {
  return Qr(e, La, { value: !0 }), e;
}
function mr() {
  return !ds || Ae !== null && Ae.l === null;
}
var x = null;
function Da(e) {
  x = e;
}
var Or = 0, Ar = [];
function Ht(e) {
  var t = x;
  return x = e, Or += 1, X && e !== null && (lt(!1), Ar.push(Or)), t;
}
function Wt(e) {
  Ar[Ar.length - 1] === Or && (Ar.pop(), lt(!0)), Or -= 1, x = e;
}
function Ka(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function fs(e, t) {
  Ka(e, t), t.add(e);
}
function Y(e, t, n) {
  Ka(e, t), t.set(e, n);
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
function $o(e, t, n, r) {
  var i = ee, s = t.map(mr() ? hs : Ja);
  if (!le) {
    r(s);
    return;
  }
  var a = e.filter((d) => !d.settled);
  if (a.length > 0) {
    var l = Eo(), o = Ga();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((d) => d.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          c();
        } catch (d) {
          $t(d, i);
        }
        Ki();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        r(s);
        return;
      }
      var d = n.map((h) => /* @__PURE__ */ Co(h)), p = null;
      si(() => {
        for (var h of d) if (Po(h)) {
          v(h);
          return;
        }
        p !== null ? R.revalidate_branch(p) : p = nt(() => {
          try {
            r([...s, ...d]);
          } catch (_) {
            $t(_, i);
          }
        });
      }, Zr);
    }
  }
}
function Eo() {
  var e = ee, t = Q, n = Ae, r = R, i = ke ? x : null;
  if (0) var s;
  return function(l = r) {
    Ct(e), ot(t), Hn(n), ke && Da(i), l !== null && (e.f & 16384) === 0 && at(l).activate();
  };
}
var Mo = !1;
function Ki(e = !0) {
  Mo = !1, Ct(null), ot(null), Hn(null), ke && Da(null), e && (R == null || R.deactivate());
}
var Ao = null;
function Ga() {
  var e = ee, t = e.b, n = at(R);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), at(n).decrement(e);
  };
}
function at(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function hs(e) {
  var t = 2 | At;
  return ee !== null && (ee.f |= Fn), {
    ctx: Ae,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Na,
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
function Co(e, t, n, r) {
  var i = fr(Ie);
  i.f |= cs;
  var s = /* @__PURE__ */ new Set(), a = Ao, l = a && R, o = a && [];
  function c(d = !1) {
    var p = o;
    if (p !== null) {
      o = d ? null : [], d && (l = null);
      for (const h of p) h();
    }
  }
  return mc(() => {
    var d, p = ee, h = Pa();
    try {
      var _ = e();
      if (_ === Ie) return;
      var g = Promise.resolve(_), b = Ne == null ? void 0 : Ne.signal;
      g.then((M) => {
        Ki(), b != null && b.aborted || h.resolve(M);
      }, (M) => {
        Ki(), !(b != null && b.aborted || M === Di && a === null) && h.reject(M === Di ? yt : M);
      });
    } catch (M) {
      h.reject(M);
    }
    var u = R, m = Ga();
    (d = u.async_deriveds.get(p)) === null || d === void 0 || d.reject(yt), s.add(h), u.async_deriveds.set(p, h);
    const w = (M, $ = void 0) => {
      if (o !== null && $ !== yt) {
        var S;
        if ((S = l) !== null && S !== void 0 || (l = u), at(u) !== at(l)) {
          o.push(() => {
            var W = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== h : !at(u).linked);
            w(M, W ? yt : $);
          });
          return;
        }
      }
      if (m(), s.delete(h), $) {
        if (o !== null && l !== null && (s.size > 0 || $ === yt) && at(l) === at(u) && at(u).async_deriveds.get(p) === h) {
          l = null, c();
          return;
        } else if ($ === yt) return;
      }
      var G = i.equals(M) && !$ && (i.f & 8388608) === 0;
      at(u).capture(i, $ != null ? $ : M, G, !!$), a !== null && (a.switch(u), a.continued.push(() => c(!0)), a = null), r == null || r($), r = void 0;
    };
    h.promise.then(w, (M) => w(null, M || "unknown"));
  }), xs(() => {
    r == null || r(yt), r = void 0;
    for (const d of s) d.reject(yt);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function Po(e) {
  var t;
  return ((t = D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v === Ie;
}
// @__NO_SIDE_EFFECTS__
function xt(e) {
  const t = /* @__PURE__ */ hs(e);
  return le || hl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ja(e) {
  const t = /* @__PURE__ */ hs(e);
  return t.equals = Oa, t;
}
function Io(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Fe(t[n]);
  }
}
function ni(e) {
  var t = ee, n = e.parent;
  if (!Nt && n !== null && e.v !== Ie && (n.f & 24576) !== 0)
    return oo(), _r(e), e.v;
  Ct(n);
  var r = vr;
  try {
    return Io(e), bl(e);
  } finally {
    Ct(t);
  }
}
function ur(e) {
  var t = e;
  if (oi(t)) {
    var n = ue == null ? void 0 : ue.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && zr(r.deps, r.dv) ? (n.delete(t), kl(t, r)) : ni(t);
  }
}
function Rr(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Le !== null && (e.f & 512) === 0 && (n = xc(e), n !== void 0))
    return n;
  var r = pr, i = ue, s = D.get(e), a = s != null ? s : e, l = s === void 0 ? (e.f & kn) !== 0 : s.assigned, o = i.get_record(e);
  if (l && !As((o != null ? o : e).deps, a.wv)) n = a;
  else if (o !== void 0 && zr(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && zr(e.deps, e.dv)) n = e;
  else {
    var c, d;
    ni(e), n = (c = (d = i.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Le !== null && Tc(e, n, r), n;
}
function Lo(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ps(n), n.fn !== null && (n.teardown = hn), Is(n), $s(n);
    }
  }
}
function Ha(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Wn(t);
}
var Wa, De = null, dn = null, R = null, Cr = null, Z = null;
function Gi(e) {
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
function za(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var D = null, Se = null, ue = null, Ji = null, Pr = /* @__PURE__ */ new Set(), bn = /* @__PURE__ */ new Set(), or = !1, dr = null, qr = null, Fa = 0;
var on = null, fi = 0, No = 1, jr = null, Hi = /* @__PURE__ */ new WeakMap(), hi = /* @__PURE__ */ new WeakMap(), Ye = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new WeakSet(), zt = class Va {
  constructor() {
    fs(this, F), ne(this, "id", No++), ne(this, "started", !1), ne(this, "linked", !0), ne(this, "prev", null), ne(this, "next", null), ne(this, "async_deriveds", /* @__PURE__ */ new Map()), ne(this, "current", /* @__PURE__ */ new Map()), ne(this, "previous", /* @__PURE__ */ new Map()), ne(this, "records", null), ne(this, "folded", []), Y(this, Hi, /* @__PURE__ */ new Map()), Y(this, hi, /* @__PURE__ */ new Map()), Y(this, Ye, /* @__PURE__ */ new Map()), Y(this, jt, []), Y(this, ir, null), Y(this, Kt, /* @__PURE__ */ new Map()), Y(this, Rt, []), Y(this, jn, /* @__PURE__ */ new Set()), Y(this, On, /* @__PURE__ */ new Set()), ne(this, "is_fork", !1), ne(this, "merged", null), ne(this, "merge_requests", /* @__PURE__ */ new Set()), Y(this, pi, !1), Y(this, tr, !1), dn === null ? De = dn = this : (dn.next = this, this.prev = dn), dn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (I(F, this, sr).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!le) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (I(F, this, sr).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!le) return !0;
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
    var a = this.previous.get(t), l = Jo(this, t);
    a === void 0 && (a = l == null ? void 0 : l.previous.get(t), a === void 0 && (t.v !== Ie || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & kn) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Nt ? za(t) : a !== void 0 && (Z == null || Z.reverted_values.set(t, a), Z == null || Z.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : Ms(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & cs) !== 0
    };
    if (this.current.set(t, o), Ir) {
      var c;
      ((c = qt) !== null && c !== void 0 ? c : qt = /* @__PURE__ */ new Set()).add(t);
    }
    D == null || D.set(t, o), r && li(), Se == null || Se.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !r && l === null && Ho(t, o), r || (on = null, fi = 0, this.mark(t, At, s), on = null, ea && vr.size > 0 && Fo === 0 && Vo());
  }
  deactivate() {
    R = Cr = D = Se = ue = null;
  }
  flush() {
    var t = ri(this.previous);
    try {
      if (I(F, this, zs).call(this), Pr.size > 0) for (const n of Pr)
        Pr.delete(n), n.linked && !f(tr, n) && I(F, n, zs).call(n);
    } finally {
      Fa = 0, Ji = null, dr = null, qr = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    I(F, this, Ya).call(this, f(hi, this));
    for (const n of this.async_deriveds.values()) n.reject(yt);
    I(F, this, Kr).call(this), (t = f(ir, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    le && (ie(pi, this, !0), I(F, this, jo).call(this), this.linked && this.prev !== null && I(F, this, Do).call(this));
  }
  increment(t) {
    var n;
    if (le) {
      var r = (n = f(Ye, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Ye, this).set(t, r + 1);
    }
  }
  decrement(t) {
    le && (f(jt, this).push(t), !f(tr, this) && (ie(tr, this, !0), Zt(() => {
      ie(tr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Hi, this).set(t, st != null && st.size ? st : null);
  }
  ondiscard(t) {
    f(hi, this).set(t, st != null && st.size ? st : null);
  }
  settled() {
    var t;
    return ((t = f(ir, this)) !== null && t !== void 0 ? t : ie(ir, this, Pa())).promise;
  }
  static ensure() {
    if (R === null) {
      const t = R = new Va();
      Cr === null && !or && Zt(() => {
        t.started || t.flush();
      });
    }
    return R;
  }
  activate() {
    if (R = this, ue = this, jr !== this.id && (jr = null), !le) {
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
        if (t.id < this.id && I(F, t, Xa).call(t, this)) this.folded.push(t);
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
      var s = mr(), a = i.length;
      if (fi += a, fi > 1e5 && on === null && (on = /* @__PURE__ */ new Set()), on !== null) {
        if (on.has(t)) return;
        on.add(t);
      }
      for (var l = 0; l < a; l++) {
        var o = i[l], c = o.f;
        if (!(!s && o === ee)) {
          var d = (c & At) === 0;
          if (ea && (c & 131072) !== 0)
            this.is_fork || (d && We(o, n), vr.add(o));
          else if ((c & 2) !== 0) {
            d && We(o, n);
            var p = o;
            Se == null || Se.delete(p), this.mark(p, ze, r);
          } else if (d) {
            var h = o;
            (c & 16) !== 0 && et !== null && (We(h, n), et.add(h)), r !== null ? (We(h, n), r.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Ji = t, ue !== null && ue !== this && t !== Q) {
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
    I(F, this, Qa).call(this, t, n);
  }
};
Wa = zt;
function Ws() {
  if (!le) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Ye, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function sr(e) {
  return f(jn, this).has(e) || (e.f & 33554432) !== 0 && !f(On, this).has(e);
}
function Bo() {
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
          t.f ^= Mt;
        }
      }
      n || e.push(t);
    }
  return ie(Rt, this, []), e;
}
function zs() {
  for (var e = this; e !== null; ) e = I(F, e, Oo).call(e);
}
function Oo() {
  var e;
  if (R = Cr = this, f(jt, this).length > 0) {
    for (const u of f(jt, this)) {
      var t, n = (t = f(Ye, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Ye, this).delete(u) : f(Ye, this).set(u, n - 1);
    }
    f(jt, this).length = 0;
  }
  if (Z == null || Z.derived_cache.clear(), le && this.started && jr !== this.id && I(F, this, Ua).call(this, this.current.keys()), this.started = !0, jr = this.id, f(Kt, this).size > 0) {
    for (const [u, m] of f(Kt, this)) I(F, this, Qa).call(this, u, m);
    f(Kt, this).clear();
  }
  this.activate();
  for (var r = dr = [], i = [], s = qr = []; f(Rt, this).length > 0; ) {
    Fa++ > 1e3 && (I(F, this, Kr).call(this), Ko());
    for (const u of I(F, this, Bo).call(this)) try {
      I(F, this, Ro).call(this, u, r, i);
    } catch (m) {
      throw Wi(u, !0), I(F, this, Ws).call(this) || this.discard(), m;
    }
    if (f(Rt, this).length > 0) {
      for (const u of i) f(Rt, this).push(u);
      for (const u of r) f(Rt, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (R = null, s.length > 0) {
    var a = Wa.ensure();
    for (const u of s) (u.f & 1024) === 0 && a.schedule(u, ze);
  }
  if (dr = null, qr = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, at).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, w) => m.id - w.id);
    if (this.merge_requests.clear(), u.length > 0) {
      I(F, this, Ln).call(this, i), I(F, this, Ln).call(this, r);
      for (var l = this, o = u.length; o--; ) {
        var c = u[o];
        c !== l && (I(F, c, Fs).call(c, l), l = c);
      }
      return l;
    }
  }
  if (I(F, this, Ws).call(this)) {
    I(F, this, Ln).call(this, i), I(F, this, Ln).call(this, r);
    for (const u of f(jn, this)) Wi(u);
    return s.length > 0 ? R : null;
  }
  const d = I(F, this, qo).call(this);
  if (d)
    return I(F, this, Ln).call(this, i), I(F, this, Ln).call(this, r), I(F, d, Fs).call(d, this), d;
  if (le && bn.size > 0)
    for (const u of bn) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  I(F, this, Za).call(this, !0), I(F, this, Ya).call(this, f(Hi, this));
  var p = Ir, h = qt;
  try {
    Ir = !0;
    var _ = Us(i);
    ke && Vs !== null && Vs(), Us(r, _);
  } finally {
    Ir = p, qt = h;
  }
  (e = f(ir, this)) === null || e === void 0 || e.resolve();
  var g = R;
  if (f(Ye, this).size === 0 && (f(Rt, this).length === 0 || g !== null) && I(F, this, Kr).call(this), le && this.commit_writes(), g !== null && Z !== null)
    for (const [u, m] of Z.reverted_values) {
      var b;
      ((b = g.previous.get(u)) === null || b === void 0 ? void 0 : b.wv) !== m.wv && Z.reverted_values.delete(u);
    }
  return g;
}
function Ua(e) {
  if (le) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const a of t) {
      var r = a.reactions;
      if (r !== null)
        for (const l of r) {
          var i = l.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && We(l, ze), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ze));
        }
    }
  }
}
function Ro(e, t, n) {
  e.f ^= Mt;
  for (var r = e.first; r !== null; ) {
    var i = r.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || I(F, this, sr).call(this, r)) && r.fn !== null) {
      s ? r.f ^= Mt : (i & 4) !== 0 ? t.push(r) : le && (i & 16777224) !== 0 ? n.push(r) : oi(r) && Wn(r);
      var a = r.first;
      if (a !== null) {
        r = a;
        continue;
      }
    }
    for (; r !== null; ) {
      var l = r.next;
      if (l !== null) {
        r = l;
        break;
      }
      r = r.parent;
    }
  }
}
function qo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && I(F, this, Xa).call(this, e)) return e;
  return null;
}
function Xa(e) {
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
    var n, r, i, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, c), (i = e.records) === null || i === void 0 || i.delete(o), Fr(o, s);
  }
  if (e.async_deriveds.clear(), f(Ye, e).size > 0) {
    for (const [o, c] of f(Ye, e)) {
      var a;
      f(Ye, this).set(o, ((a = f(Ye, this).get(o)) !== null && a !== void 0 ? a : 0) + c);
    }
    f(Ye, e).clear();
  }
  if (f(jt, e).length > 0) {
    for (const o of f(jt, e)) f(jt, this).push(o);
    f(jt, e).length = 0;
  }
  if (f(Kt, e).size > 0) {
    for (const [o, c] of f(Kt, e)) I(F, this, Dr).call(this, o, c);
    f(Kt, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, I(F, e, Kr).call(e);
}
function Dr(e, t) {
  (t === 2048 || f(Kt, this).get(e) !== 2048) && f(Kt, this).set(e, t);
}
function Ln(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (At | ze);
    r !== 0 && (I(F, this, Dr).call(this, n, n.dv === null ? ze : r), We(n, Mt));
  }
}
function jo() {
  if (le) {
    for (let i = De; i !== null; i = i.next)
      if (i !== this) {
        var e = i.id < this.id, t = [];
        for (const [s, a] of this.current) {
          var n = i.current.get(s);
          if (n !== void 0)
            if (e && a.v !== n.v && !n.async) i.current.set(s, a);
            else continue;
          t.push(s);
        }
        if (!(!i.started || i.current.size === 0)) {
          var r = !0;
          for (const s of i.current.keys()) if (!this.current.has(s)) {
            r = !1;
            break;
          }
          r && e ? i.discard() : t.length > 0 && (I(F, i, Ua).call(i, t), Pr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Ya(e) {
  ci(() => {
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
function Qa(e, t) {
  (e.f & 2048) === 0 && We(e, t), f(Rt, this).push(e);
}
function Za(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, a] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && Fi(a) && !Fi(s);
        if (e && !n && (kl(s, a), (s.f & 4194304) !== 0))
          for (let l = De; l !== null; l = l.next) {
            var r;
            if (l !== this && !(!((r = l.records) === null || r === void 0) && r.has(s))) {
              var i;
              (i = l.async_deriveds.get(s)) === null || i === void 0 || i.reject(yt);
            }
          }
        Pc(s);
      }
      Fr(s, a);
    }
  }
}
function Do() {
  if (le) {
    var e = this.prev, t = De;
    e.next = this.next, this.next === null ? dn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = De = this, this.id = t.id - 1;
  }
}
function Kr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? De = t : e.next = t, t === null ? dn = e : t.prev = e, this.linked = !1, I(F, this, Za).call(this);
  }
}
var Vs = null;
function ps(e) {
  var t = or, n = ue !== R ? ue : null;
  or = !0;
  try {
    var r;
    for (e && (ps(), r = e()); ; ) {
      if (xo(), R === null) return r;
      R.flush();
    }
  } finally {
    or = t, ue = n;
  }
}
function Ko() {
  if (0) {
    var e;
    for (const r of R.current.keys()) {
      var t;
      for (const [i, s] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    go();
  } catch (r) {
    $t(r, Ji);
  }
}
var Ir = !1, qt = null, et = null, st = null;
function Go(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Us(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && !(R != null && R.is_skipped(i)) && !Go(i) && oi(i)) {
      et = /* @__PURE__ */ new Set();
      var s = hr;
      if (Wn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && cl(i), (et == null ? void 0 : et.size) > 0) {
        var a = Z;
        t !== null && ri(t);
        var l = st;
        st = new Map(t);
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
          st = l, et == null || et.clear(), Z = a;
        }
      }
      if (hr !== s && R !== null && qt !== null) for (const d of qt) {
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
function Jo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Ho(e, t) {
  li(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= kn, _r(e));
}
function Wo(e) {
  var t = D, n = Se, r = ue;
  D = Se = ue = null;
  try {
    e();
  } finally {
    D = t, Se = n, ue = r;
  }
}
function Wi(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    We(e, Mt);
    for (var n = e.first; n !== null; )
      Wi(n, t), n = n.next;
  }
}
function Xs(e, t) {
  return e.label = t, zo(e.v, t), e;
}
function zo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[io];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var vr = /* @__PURE__ */ new Set();
var Fo = 0;
function fr(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Na,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const n = fr(e, t);
  return hl(n), n;
}
// @__NO_SIDE_EFFECTS__
function gs(e, t = !1, n = !0) {
  const r = fr(e);
  if (t || (r.equals = Oa), ds && n && Ae !== null && Ae.l !== null) {
    var i, s;
    ((s = (i = Ae.l).s) !== null && s !== void 0 ? s : i.s = []).push(r);
  }
  return r;
}
function Lr(e) {
  Q !== null && (!vt || (Q.f & 131072) !== 0) && mr() && (Q.f & 4325394) !== 0 && (pt === null || !pt.has(e)) && wo();
}
function O(e, t, n = !1) {
  return Lr(e), Xt(e, t, n);
}
function Xt(e, t, n = !1) {
  let r = n ? St(t) : t;
  return Gr(e, r, qr);
}
function Gr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = D == null ? void 0 : D.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = zt.ensure();
    if ((e.f & 67110914) === 2050 && ni(e), s.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || ee !== null))
      var a, l, o;
    mr() && ee !== null && (ee.f & 1024) !== 0 && (ee.f & 96) === 0 && (it === null ? kc([e]) : it.push(e));
  } else Nt && za(e);
  return t;
}
function Vo() {
  Wo(Uo);
}
function Uo() {
  for (const e of vr) {
    (e.f & 1024) !== 0 && We(e, ze);
    let t;
    try {
      t = oi(e);
    } catch (n) {
      t = !0;
    }
    t && Wn(e);
  }
  vr.clear();
}
function Ys(e) {
  Xt(e, e.v + 1);
}
var Xo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function gi(e) {
  var t;
  return ((t = D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Qs(e) {
  var t, n = Nt && e.wv <= ai ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).v;
}
function St(e) {
  if (typeof e != "object" || e === null || $r in e || La in e) return e;
  const t = as(e);
  if (t !== Ca && t !== Yl) return e;
  var n = /* @__PURE__ */ new Map(), r = ss(e), i = /* @__PURE__ */ ae(0), s = null, a = gn, l = (h) => {
    if (gn === a) return h();
    var _ = Q, g = gn;
    ot(null), ia(a);
    var b = h();
    return ot(_), ia(g), b;
  };
  r && n.set("length", /* @__PURE__ */ ae(e.length, s));
  var o = "";
  let c = !1;
  function d(h) {
    if (!c) {
      c = !0, o = h, Xs(i, `${o} version`);
      for (const [_, g] of n) Xs(g, Yo(o, _));
      c = !1;
    }
  }
  var p = (h, _) => l(() => {
    var g = _ != null && _.writable ? _.value : Ie, b = /* @__PURE__ */ ae(g, s);
    try {
      b.v = St(g);
    } catch (u) {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(h, _, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && mo(), Lr(i);
      var b = n.get(_);
      return b === void 0 ? l(() => {
        var u = /* @__PURE__ */ ae(g.value, s);
        return n.set(_, u), u;
      }) : Xt(b, g.value, !0), !0;
    },
    deleteProperty(h, _) {
      Lr(i);
      var g = n.get(_);
      return g === void 0 && _ in h && (g = p(_, un(h, _)), n.set(_, g)), g !== void 0 && (Xt(g, Ie), Ys(i)), !0;
    },
    get(h, _, g) {
      var b;
      if (_ === $r) return e;
      var u = n.get(_), m = _ in h;
      if (u === void 0 && (!m || !((b = un(h, _)) === null || b === void 0) && b.writable) && (u = l(() => {
        var M = St(m ? h[_] : Ie), $ = /* @__PURE__ */ ae(M, s);
        return $;
      }), n.set(_, u)), u !== void 0) {
        var w = v(u);
        return w === Ie ? void 0 : w;
      }
      return Reflect.get(h, _, g);
    },
    getOwnPropertyDescriptor(h, _) {
      var g;
      (g = this.has) === null || g === void 0 || g.call(this, h, _);
      var b = Reflect.getOwnPropertyDescriptor(h, _), u = n.get(_);
      if (u !== void 0) {
        var m = v(u);
        if (m === Ie) return;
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
      var b = n.get(_), u = b === void 0 && Reflect.has(h, _);
      return b !== void 0 || (ee !== null || Q !== null) && (!u || !((g = un(h, _)) === null || g === void 0) && g.writable) ? (b === void 0 && (b = l(() => {
        var m = u ? St(h[_]) : Ie, w = /* @__PURE__ */ ae(m, s);
        return w;
      }), n.set(_, b)), v(b) !== Ie) : u;
    },
    set(h, _, g, b) {
      Lr(i);
      var u = n.get(_), m = _ in h;
      if (r && _ === "length") for (var w = g; w < gi(u); w += 1) {
        var M = n.get(w + "");
        M === void 0 && w in h && (M = p(w + "", un(h, w)), n.set(w + "", M)), M !== void 0 && Xt(M, Ie);
      }
      var $ = un(h, _);
      if (u === void 0)
        (!m || $ != null && $.writable) && (u = p(_, $), Xt(u, St(g)), n.set(_, u));
      else {
        m = gi(u) !== Ie;
        var S = l(() => St(g));
        Xt(u, S);
      }
      if ($ != null && $.set && $.set.call(b, g), !m) {
        if (r && typeof _ == "string") {
          var G = n.get("length"), W = Number(_);
          Number.isInteger(W) && W >= gi(G) && Xt(G, W + 1);
        }
        Ys(i);
      }
      return !0;
    },
    ownKeys(h) {
      v(i);
      var _ = Reflect.ownKeys(h).filter((u) => {
        var m = n.get(u);
        return m === void 0 || Qs(m) !== Ie;
      });
      for (var [g, b] of n) Qs(b) !== Ie && !(g in h) && _.push(g);
      return _;
    },
    setPrototypeOf() {
      bo();
    }
  });
}
function Yo(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Xo.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Zs, Qo;
var el = qa, tl = qa;
function Zo() {
  if (Zs === void 0) {
    Zs = window, Qo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    el = un(t, "firstChild").get, tl = un(t, "nextSibling").get, Js(e) && (e[ji] = void 0, e[qi] = null, e[so] = void 0, e.__e = void 0), Js(n) && (n[Er] = void 0);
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
  return x ? x.getFirstChild(e) : el.call(e);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  return x ? x.getNextSibling(e) : tl.call(e);
}
function A(e, t) {
  if (!X) return /* @__PURE__ */ Jt(e);
  var n = /* @__PURE__ */ Jt(se);
  if (n === null) n = gt(se, Jr());
  else if (t && It(n) !== 3) {
    var r = Jr();
    return Sn(n, r), Qe(r), r;
  }
  return t && bs(n), Qe(n), n;
}
function en(e, t = !1) {
  if (!X) {
    var n = /* @__PURE__ */ Jt(e);
    return tc(n) && xn(n) === "" ? /* @__PURE__ */ Pt(n) : n;
  }
  if (t) {
    if (It(se) !== 3) {
      var r = Jr();
      return se && Sn(se, r), Qe(r), r;
    }
    bs(se);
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
    i = r, r = /* @__PURE__ */ Pt(r);
  if (!X) return r;
  if (n) {
    if (It(r) !== 3) {
      var s = Jr();
      return r === null ? i && nc(i, s) : Sn(r, s), Qe(s), s;
    }
    bs(r);
  }
  return Qe(r), r;
}
function _s(e) {
  if (x) {
    for (var t = x.getFirstChild(e); t !== null; ) {
      var n = x.getNextSibling(t);
      x.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function nl() {
  return !le && st === null ? !1 : (ee.f & os) !== 0;
}
function rl(e, t, n) {
  return x ? x.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function yn() {
  return x ? x.createFragment() : document.createDocumentFragment();
}
function ec(e = "") {
  return x ? x.createComment(e) : document.createComment(e);
}
function ms(e, t, n = "") {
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
function bs(e) {
  if (x || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && It(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function tc(e) {
  return x ? !!e && It(e) === 8 : e instanceof Comment;
}
function It(e) {
  if (e != null) {
    if (x) {
      const t = x.getNodeType(e);
      return lo[t];
    }
    return e.nodeType;
  }
}
function ws(e) {
  return x ? "" : e.nodeName;
}
function il(e) {
  return x ? x.getLastChild(e) : e.lastChild;
}
function sl(e) {
  return x ? x.getParent(e) : e.parentNode;
}
function gt(e, t) {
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
function nc(e, t) {
  if (x) {
    var n = x.getParent(e), r = x.getNextSibling(e);
    x.insert(n, t, r);
    return;
  }
  e.after(t);
}
function ys(e) {
  if (x) {
    x.remove(e);
    return;
  }
  e.remove();
}
function rc(e, t) {
  return x ? (x.remove(t), t) : e.removeChild(t);
}
function ic(e, t) {
  if (x) {
    x.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function xn(e) {
  return x ? x.getText(e) : e.nodeValue;
}
function ks(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function sc(e, t) {
  if (x) {
    ks(x, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function ac(e, t) {
  if (x) {
    ks(x, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ii(e, t) {
  return x ? x.getAttribute(e, t) : e.getAttribute(t);
}
function Ss(e, t) {
  if (x) {
    x.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function zi(e, t) {
  return x ? x.hasAttribute(e, t) : e.hasAttribute(t);
}
function lc(e, t) {
  x && Ra("innerHTML"), e.innerHTML = t;
}
function oc(e, t) {
  return x && Ra("importNode"), document.importNode(e, t);
}
function al(e, t, n, r) {
  if (x) {
    x.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function cc(e, t, n, r) {
  if (x) {
    x.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function uc(e, t, n) {
  e.classList.toggle(t, n);
}
function dc(e) {
  var t = ee;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  $t(e, t);
}
function $t(e, t) {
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
function vc(e) {
  ee === null && (Q === null && po(e), ho()), Nt && fo(e);
}
function fc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Lt(e, t) {
  var n = ee;
  n !== null && (n.f & 8192) !== 0 && (e |= ls);
  var r = {
    ctx: Ae,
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
    r: x
  }, i = r;
  if ((e & 4) !== 0)
    dr !== null ? dr.push(r) : zt.ensure().schedule(r, At);
  else if (t !== null) {
    try {
      Wn(r);
    } catch (l) {
      throw Fe(r), l;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Zr));
  }
  if (i !== null && (i.parent = n, n !== null && fc(i, n), Q !== null && (Q.f & 2) !== 0 && (e & 64) === 0)) {
    var s, a = Q;
    ((s = a.effects) !== null && s !== void 0 ? s : a.effects = []).push(i);
  }
  return r;
}
function hc() {
  return Q !== null && !vt;
}
function xs(e) {
  const t = Lt(8, null);
  return We(t, Mt), t.teardown = e, t;
}
function qe(e) {
  vc("$effect");
  var t = ee.f;
  if (!Q && (t & 32) !== 0 && Ae !== null && !Ae.i) {
    var n, r = Ae;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return ll(e);
}
function ll(e) {
  return Lt(4 | to, e);
}
var ea = !1;
function pc(e) {
  zt.ensure();
  const t = Lt(64 | Fn, e);
  return () => {
    Fe(t);
  };
}
function gc(e) {
  zt.ensure();
  const t = Lt(64 | Fn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Vn(t, () => {
      Fe(t), r(void 0);
    }) : (Fe(t), r(void 0));
  });
}
function _c(e) {
  return Lt(4, e);
}
function mc(e) {
  return Lt(cs | Fn, e);
}
function Ts(e, t = 0) {
  return Lt(8 | t, e);
}
function pe(e, t = [], n = [], r = []) {
  $o(r, t, n, (i) => {
    Lt(8, () => {
      e(...i.map(v));
    });
  });
}
function si(e, t = 0) {
  var n = Lt(16 | t, e);
  return n;
}
function nt(e) {
  return Lt(32 | Fn, e);
}
function ol(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Nt, r = ai, i = Z, s = Q;
    ra(!0), ot(null);
    try {
      t.call(null);
    } catch (a) {
      $t(a, e.parent);
    } finally {
      ra(n, r), Gi(i), ot(s);
    }
  }
}
function $s(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ps(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Fe(n, t), n = r;
  }
}
function bc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Fe(t), t = n;
  }
}
function Fe(e, t = !0) {
  var n = !1, r = ke ? Ht(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (wc(e.nodes.start, e.nodes.end), n = !0), e.f |= Ri, $s(e, t && !n), Is(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    ol(e);
  } finally {
    ke && Wt(r);
  }
  e.f ^= Ri, e.f |= Ia;
  var s = e.parent;
  s !== null && s.first !== null && cl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function wc(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Pt(e);
    ys(e), e = n;
  }
}
function cl(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Vn(e, t, n = !0) {
  var r = [];
  e.f |= 256, ul(e, r, !0);
  var i = () => {
    n && Fe(e), t && t();
  }, s = r.length;
  if (s > 0) {
    var a = Z, l = () => {
      if (!--s) {
        var c = Z;
        try {
          a && (a.derived_cache.clear(), Gi(a)), i();
        } finally {
          a && Gi(c);
        }
      }
    };
    for (var o of r) o.out(l);
  } else i();
}
function ul(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ls;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const l of r) (l.is_global || n) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        ul(i, t, a ? n : !1);
      }
      i = s;
    }
  }
}
function Hr(e) {
  e.f &= -257, dl(e, !0);
}
function dl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ls;
    var r = le && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && zt.ensure().schedule(e, ze);
    for (var i = e.first; i !== null; ) {
      var s = i.next, a = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      dl(i, a ? t : !1), i = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Es(e, t) {
  if (e.nodes) {
    var n = ke ? Ht(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var s = r === i ? null : /* @__PURE__ */ Pt(r);
        gt(t, r), r = s;
      }
    } finally {
      ke && Wt(n);
    }
  }
}
var _i = null;
function ta(e) {
  X && /* @__PURE__ */ Jt(e) !== null && _s(e);
}
var na = !1;
function vl() {
  na || (na = !0, al(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[lr]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Wr(e) {
  var t = Q, n = ee;
  ot(null), Ct(null);
  try {
    return e();
  } finally {
    ot(t), Ct(n);
  }
}
function yc(e, t, n, r = n) {
  e.addEventListener(t, () => Wr(n));
  const i = e[lr];
  i ? e[lr] = () => {
    i(), r(!0);
  } : e[lr] = () => r(!0), vl();
}
var Nt = !1, ai = 0;
function ra(e, t = hr) {
  Nt = e, ai = t;
}
var fl = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Q = null, vt = !1;
function ot(e) {
  Q = e;
}
var ee = null;
function Ct(e) {
  ee = e;
}
var pt = null;
function hl(e) {
  if (Q !== null && (!le && (Q.f & 2097152) !== 0 || (Q.f & 2) !== 0)) {
    var t;
    ((t = pt) !== null && t !== void 0 ? t : pt = /* @__PURE__ */ new Set()).add(e);
  }
}
var xe = null, tt = 0, Gt = null, it = null;
function kc(e) {
  it = e;
}
var hr = 1, fn = 0, gn = fn;
function ia(e) {
  gn = e;
}
var Et = 0, Le = null, pr = 0;
function li() {
  Et !== 0 && (Le == null || Le.clear(), pr++);
}
function Sc() {
  Et = 0, Le = null;
}
function xc(e) {
  if (Le !== null) {
    var t = Le.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Tc(e, t, n) {
  Le !== null && n === pr && Le.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Ms(e = !1) {
  return e || li(), ++hr;
}
function pl(e) {
  var t;
  return D === null ? (ur(e), e.wv) : (e.f & 2) !== 0 ? Rr(e).wv : ((t = D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function zr(e, t) {
  if (e !== null) {
    if (Et !== 0 && D !== null) {
      var n;
      Et += t.length, Et > 1e5 && ((n = Le) !== null && n !== void 0 || (Le = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (pl(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function As(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (pl(i) > t) return !0;
      continue;
    }
    var s = i;
    if (D === null ? ur(i) : s = Rr(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (As(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function gl(e) {
  return (e.f & 4194320) !== 0 && (ue == null ? void 0 : ue.get_record(e)) || e;
}
function oi(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (As(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = gl(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (D === null) {
      var s = Et !== 0, a = pr;
      if (s && (Et += i.length, Et > 1e5)) {
        var l;
        if ((l = Le) !== null && l !== void 0 || (Le = /* @__PURE__ */ new Map()), (t & 512) === 0 && Le.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var d = r[o];
        if (ur(d), d.wv !== i[o]) return !0;
      }
      s && (t & 514) === 2 && a === pr && (Le == null || Le.set(e, null));
    } else if (!zr(r, i)) return !0;
  }
  return (t & 512) !== 0 && We(e, Mt), !1;
}
function _l(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!le && pt !== null && pt.has(e)))
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if ((s.f & 2) !== 0) {
        var a, l = s;
        if ((a = n) !== null && a !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), _l(l, t, n);
      } else t === s && R.schedule(t, n === void 0 ? At : ze);
    }
}
var Ne = null, _t = !1;
function tn(e) {
  _t && e && Wr(() => e.abort(Di));
}
function Fr(e, t, n = !1) {
  if (!(!_t || !(t != null && t.ac))) {
    for (var r = De; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === ue || Cs(R, r)))) return;
    }
    tn(t.ac), t.ac = null;
  }
}
function $c(e, t) {
  var n, r = R, i = (t & 2) !== 0;
  if (!(i && Nt)) {
    var s = r === null || !r.is_fork;
    Fr(e, ue == null || (n = ue.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? D === null || s && Fi(e) : s) && tn(e.ac);
    for (var a = De; a !== null; a = a.next) {
      var l;
      Cs(r, a) && Fr(e, (l = a.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function ml(e) {
  tn(e.ac), e.ac = Ne;
}
function Fi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Cs(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (D === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ps(e) {
  if (!_t || (e.f & 134217728) === 0) return !1;
  e.f ^= no, tn(e.ac), e.ac = null;
  for (var t = De; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (tn(r.ac), r.ac = null);
  }
  return !0;
}
function Ec(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ue !== null && ue === R;
}
function bl(e) {
  const t = R;
  var n = xe, r = tt, i = Gt, s = it, a = Q, l = pt, o = Ae, c = vt, d = gn, p = e.f;
  xe = null, tt = 0, Gt = null, it = null, Q = (p & 96) === 0 ? e : null, pt = null, Hn(e.ctx), vt = !1, gn = ++fn;
  var h = Ne;
  Ne = null, _t && (p & 134217728) !== 0 && $c(e, p);
  try {
    e.f |= Hs;
    var _ = e.fn, g = _();
    if (e.f |= os, sa(e, p, g, !1), mr() && it !== null && !vt && (xe !== null || tt > 0) && (e.f & 6146) === 0) for (var b = 0; b < it.length; b++) _l(it[b], e);
    if (a !== null && a !== e) {
      if (fn++, a.deps !== null) for (let w = 0; w < r; w += 1) a.deps[w].rv = fn;
      if (n !== null) for (const w of n) w.rv = fn;
      it !== null && (s === null ? s = it : s.push(...it));
    }
    return g;
  } catch (w) {
    var u = w;
    try {
      u = dc(w);
    } finally {
      sa(e, p, u, u === w);
    }
    return u;
  } finally {
    var m = Ne == null ? void 0 : Ne.signal;
    _t && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (R !== null) {
        const w = at(t);
        w !== R && w.linked && !w.is_fork && R.merge_requests.add(w);
      }
    }), e.f ^= Hs, xe = n, tt = r, Gt = i, it = s, Q = a, pt = l, Hn(o), vt = c, gn = d, Ne = h;
  }
}
function sa(e, t, n, r) {
  var i = e.deps, s = tt + (xe === null ? 0 : xe.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    tn(Ne);
    return;
  }
  if (_t && Ne !== null && (e.f & 134217728) === 0 && (tn(Ne), Ne = null), (t & 2) !== 0 && Nt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < tt ? i[o] : xe[o - tt];
      l = Math.max(l, El(c));
    }
    fl = {
      v: n,
      wv: l,
      e: r,
      assigned: (t & kn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && D === null && De !== null && De.next !== null && yl(e, t), xe === null && D === null && a !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) a[d] = i[d].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && wl(e, n, r), _t && (e.ac || Ne) && ml(e);
    return;
  }
  Mc(e, t, s, n, r);
}
function wl(e, t, n) {
  var r = e.f & ~kn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ms(!0), r = n ? r | mn : r & ~mn), e.f = r, _r(e);
}
function Mc(e, t, n, r, i) {
  var s = Ec(t);
  if (D !== null && (t & 2) !== 0) {
    var a = D.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (xe !== null || tt !== (l == null ? void 0 : l.length)) {
    var c;
    o = tt === 0 ? xe : l.slice(0, tt).concat((c = xe) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && D === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    d[p] = Ac(h), D !== null && (t & 2) !== 0 && (d[p] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && D !== null && (t & 2) !== 0 && yl(e, t);
  var _ = s || Sl(e), g = hc() && (e.f & 512) !== 0, b = e.edges;
  if (s && b !== null) {
    if (xe !== null) {
      e.edges = b = b.slice();
      for (h of xe) if (!zn.call(b, h)) {
        var u, m;
        b.push(h), g && ((m = (u = h).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!_ && b === l) {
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
    var ye, te = ue;
    ((ye = te.records) !== null && ye !== void 0 ? ye : te.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: r,
      e: i,
      wv: Cc(e, te, r, i),
      ac: Ne
    } : {
      deps: o,
      dv: d,
      ac: Ne
    });
  } else if (e.deps = o, e.dv = d, _t && (e.ac || Ne) && ml(e), (t & 2) !== 0) {
    var k;
    wl(e, r, i), ue == null || (k = ue.records) === null || k === void 0 || k.delete(e);
  }
}
function yl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = _t ? e.ac : null, s = i !== null && R !== null && R.is_fork && !i.signal.aborted, a = De; a !== null; a = a.next) {
      var l;
      if (a !== ue && !(!((l = a.records) === null || l === void 0) && l.has(e)) && (i === null || s || Cs(R, a))) {
        var o, c, d;
        (o = r) !== null && o !== void 0 || (r = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((d = (c = a).records) !== null && d !== void 0 ? d : c.records = /* @__PURE__ */ new Map()).set(e, r);
      }
    }
    s && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function Ac(e) {
  var t;
  if (D === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = Se.get(e);
    return r !== void 0 ? r.wv : (n = Gt == null ? void 0 : Gt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Cc(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Ms(!0);
}
function kl(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | mn : r.f & ~mn) & ~kn, _r(r);
  }
  _t && tn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Sl(e) {
  for (var t = De; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Pc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Sl(e))) {
    for (var r of t) (n === null || !zn.call(n, r)) && Vr(e, r);
    e.edges = n;
  }
}
function xl(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  zn.call(r, t) || r.push(t);
}
function Vr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Ul.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (xe === null || !zn.call(xe, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Se == null || Se.delete(s)), s.v !== Ie && _r(s), _t && Ps(s)) {
      var a;
      li(), We(s, At), s.dv = null;
      for (var l = De; l !== null; l = l.next) (a = l.records) === null || a === void 0 || a.delete(s);
      Se == null || Se.delete(s);
    }
    Lo(s), Is(s);
  }
}
function Is(e) {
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
    var r = ke ? Ht(e.r) : null;
    if (0)
      var i, s, a;
    try {
      (t & 16777232) !== 0 ? bc(e) : $s(e), ol(e);
      var l = bl(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = hr, 0)
        for (var o of e.edges) ;
    } finally {
      ee = n, ke && Wt(r);
    }
  }
}
async function Ic() {
  if (le) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), ps();
}
function v(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  _i == null || _i.add(e);
  var i = null;
  if (Q !== null && !vt && !(ee !== null && (ee.f & 16384) !== 0) && (pt === null || !pt.has(e))) {
    r = n && (e.f & 512) === 0 && (Q.f & 512) !== 0;
    var s = Q.deps;
    if ((Q.f & 2097152) !== 0)
      e.rv < fn && (e.rv = fn, xe === null && s !== null && s[tt] === e ? tt++ : xe === null ? xe = [e] : xe.push(e));
    else {
      i = Q;
      var a = Q.edges;
      (a === null || !zn.call(a, e)) && (Q.edges = a === null ? [e] : [...a, e]), xl(e, Q);
    }
  }
  if (0) {
    if (!vt && ue === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !vt && tracing_expressions !== null && Q !== null && tracing_expressions.reaction === Q && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Nt) {
    var d = $l(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var p;
  if (n) {
    var h = e, _ = (h.f & os) === 0;
    if (r && (h.f |= 512), (t & 512) === 0 && !_ && Et === 0) {
      Et = 1;
      try {
        D === null ? ur(h) : p = Rr(h);
      } finally {
        Sc();
      }
    } else D === null ? ur(h) : p = Rr(h);
    if (p !== void 0 && (h.f & 512) === 0 && Q !== null && !vt && (Q.f & 2097152) !== 0) {
      var g, b = ((g = Gt) !== null && g !== void 0 ? g : Gt = /* @__PURE__ */ new Map()).get(h);
      Gt.set(h, b === void 0 || b === p.wv ? p.wv : -1);
    }
    r && !_ && (Ha(h), Tl(h));
  } else D !== null && (p = D.get(e));
  if (i !== null && Lc(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Lc(e, t, n) {
  var r = gl(e), i = r.deps;
  r.dv !== null && (i === null || !zn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function Tl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      xl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ha(t), Tl(t));
}
function $l(e) {
  var t, n, r, i = e.wv > ai || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var s = e, a = (Z != null ? Z : ri()).derived_cache, l = a.get(s);
  if (l !== void 0) return l;
  var o = i != null ? i : D == null ? void 0 : D.get(s), c = o === void 0 ? (s.f & kn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, p = (t = s.deps) !== null && t !== void 0 ? t : [], h = c || d !== null, _ = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : p.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var g = 0; h && g < _; g++) {
    var b = El(p[g]);
    h = d === null ? b <= o.wv : b === d[g];
  }
  return h ? l = o : (ni(s), l = fl, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), a.set(s, l), l;
}
function El(e) {
  var t, n;
  return ((t = (n = $l(e)) !== null && n !== void 0 ? n : D == null ? void 0 : D.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function ci(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
  }
}
var Nc = [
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
], Fd = [
  ...Nc,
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
], Bc = ["touchstart", "touchmove"];
function Oc(e) {
  return Bc.includes(e);
}
var Rc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Vd = [
  ...Rc,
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
], Dn = /* @__PURE__ */ Symbol("events"), Nr = /* @__PURE__ */ Symbol("propagation stopped at"), Ml = /* @__PURE__ */ new Set(), Vi = /* @__PURE__ */ new Set();
function qc(e, t, n, r = {}) {
  var i = x != null;
  function s(...a) {
    if (i) return Wr(() => n == null ? void 0 : n.apply(this, a));
    var l = a[0];
    if (r.capture || Ui.call(t, l), r.capture || l[Nr] !== t) return Wr(() => n == null ? void 0 : n.call(this, l));
  }
  return al(t, e, s, r), s;
}
function Al(e, t, n, r, i) {
  var s = {
    capture: r,
    passive: i
  }, a = qc(e, t, n, s);
  x == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && xs(() => {
    cc(t, e, a, s);
  });
}
function q(e, t, n) {
  var r;
  ((r = t[Dn]) !== null && r !== void 0 ? r : t[Dn] = {})[e] = n;
}
function sn(e) {
  for (var t = 0; t < e.length; t++) Ml.add(e[t]);
  for (var n of Vi) n(e);
}
var Sr = /* @__PURE__ */ new Map();
function jc(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Oc(s);
        for (const c of [e, document]) {
          var l = Sr.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Sr.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, Ui, { passive: a }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(Yr(Ml)), Vi.add(n), () => {
    for (var r of t) for (const a of [e, document]) {
      var i = Sr.get(a), s = i.get(r);
      --s == 0 ? (a.removeEventListener(r, Ui), i.delete(r), i.size === 0 && Sr.delete(a)) : i.set(r, s);
    }
    Vi.delete(n);
  };
}
var mi = null, bi = !1;
function Ui(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Nr] === n)) {
    r || delete e[Nr];
    var i = n.ownerDocument, s = e.type, a = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = a[0] || e.target;
    mi = e, bi || (bi = !0, setTimeout(() => {
      bi = !1, mi = null;
    }));
    var o = 0, c = mi === e && e[Dn];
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
      Qr(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || i;
        }
      });
      var h = Q, _ = ee;
      ot(null), Ct(null);
      try {
        for (var g, b = []; l !== null && l !== n; ) {
          try {
            var u, m = (u = l[Dn]) === null || u === void 0 ? void 0 : u[s];
            m != null && (!l.disabled || e.target === l) && m.call(l, e);
          } catch (w) {
            g ? b.push(w) : g = w;
          }
          if (e.cancelBubble) {
            r || (e[Nr] = n);
            break;
          }
          o++, l = o < a.length ? a[o] : null;
        }
        if (g) {
          for (let w of b) queueMicrotask(() => {
            throw w;
          });
          throw g;
        }
      } finally {
        l = null, e[Dn] = n, delete e.currentTarget, ot(h), Ct(_);
      }
    }
  }
}
var Nn, wi = ((Nn = globalThis) === null || Nn === void 0 || (Nn = Nn.window) === null || Nn === void 0 ? void 0 : Nn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Dc(e) {
  var t;
  return (t = wi == null ? void 0 : wi.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Kc(e) {
  var t = rl("template");
  return lc(t, Dc(e.replaceAll("<!>", "<!---->"))), t.content;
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
    r === void 0 && (r = Kc(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Jt(r)));
    var s = oc(r, !0);
    return n ? Gn(/* @__PURE__ */ Jt(s), il(s)) : Gn(s, s), s;
  };
}
function Ls() {
  if (X)
    return Gn(se, null), se;
  var e = yn(), t = ec(""), n = wn();
  return gt(e, t), gt(e, n), Gn(t, n), e;
}
function H(e, t) {
  if (X) {
    var n = ee;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = se), ti();
    return;
  }
  e !== null && Sn(e, t);
}
var Gc = Zr | Fn, Cl = !1, Tt = /* @__PURE__ */ new WeakMap(), Xi = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), gr = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Tr = /* @__PURE__ */ new WeakMap(), Me = /* @__PURE__ */ new WeakSet(), Jc = class {
  constructor(e, t, n, r) {
    var i, s;
    fs(this, Me), ne(this, "parent", void 0), ne(this, "is_pending", !1), ne(this, "transform_error", void 0), Y(this, Tt, void 0), Y(this, Xi, X ? se : null), Y(this, Dt, void 0), Y(this, gr, void 0), Y(this, je, void 0), Y(this, ft, null), Y(this, dt, null), Y(this, ht, null), Y(this, Kn, null), ne(this, "local_pending_count", 0), Y(this, xr, !1), Y(this, Tr, []), ne(this, "effect_pending", null), ne(this, "effect_pending_subscriber", null), ie(Tt, this, e), ie(Dt, this, t), ie(gr, this, (a) => {
      var l = ee;
      l.b = this, l.f |= 128, n(a);
    }), this.parent = ee.b, this.transform_error = (i = r != null ? r : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && i !== void 0 ? i : ((a) => a), ie(je, this, si(() => {
      if (X) {
        const a = us(f(Xi, this));
        ti();
        const l = le && a === "[!";
        if (a.startsWith("[?")) {
          const o = JSON.parse(a.slice(2));
          I(Me, this, Wc).call(this, o);
        } else l ? I(Me, this, zc).call(this) : I(Me, this, Hc).call(this);
      } else I(Me, this, Il).call(this);
      if (le && t.pending) return () => {
        bn.delete(this);
      };
    }, Gc)), X && ie(Tt, this, se);
  }
  defer_effect(e) {
    f(Tr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(ft, this));
  }
  reveal() {
    if (this.is_pending = !1, le && bn.delete(this), f(dt, this) && Vn(f(dt, this), () => {
      ie(dt, this, null);
    }), f(Kn, this)) {
      var e = ke ? Ht(f(je, this).r) : null;
      try {
        Sn(f(Tt, this), f(Kn, this)), ie(Kn, this, null);
      } finally {
        ke && Wt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f(Tr, this))
      We(t, At), e.push(t);
    f(Tr, this).length = 0;
  }
  update_effect_pending(e) {
    le && (this.local_pending_count += e, !(!this.effect_pending || f(xr, this)) && (ie(xr, this, !0), Zt(() => {
      ie(xr, this, !1), this.effect_pending && Gr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Qt || !Cl || !f(Dt, this).onerror && !f(Dt, this).failed) throw e;
    le && (R != null && R.is_fork) ? (f(ft, this) && R.skip_effect(f(ft, this)), f(dt, this) && R.skip_effect(f(dt, this)), f(ht, this) && R.skip_effect(f(ht, this)), R.oncommit(() => {
      I(Me, this, _n).call(this) || I(Me, this, aa).call(this, e);
    })) : I(Me, this, aa).call(this, e);
  }
};
function Hc() {
  var e = X;
  try {
    ie(ft, this, nt(() => f(gr, this).call(this, f(Tt, this))));
  } catch (t) {
    e && lt(!0), this.error(t);
  }
}
function Wc(e) {
  const t = f(Dt, this).failed, { reset: n, invoke_onerror: r } = I(Me, this, Pl).call(this, e);
  Zt(r), t && ie(ht, this, nt(() => {
    t(f(Tt, this), () => e, () => n);
  }));
}
function Pl(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!I(Me, this, _n).call(this)) {
      if (t) {
        uo();
        return;
      }
      t = !0, n && yo(), f(ht, this) !== null && Vn(f(ht, this), () => {
        ie(ht, this, null);
      }), I(Me, this, Ns).call(this, () => {
        I(Me, this, Il).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!I(Me, this, _n).call(this))
        try {
          var s, a;
          n = !0, (s = (a = f(Dt, this)).onerror) === null || s === void 0 || s.call(a, e, r), n = !1;
        } catch (l) {
          $t(l, f(je, this) && f(je, this).parent);
        }
    }
  };
}
function _n() {
  return (f(je, this).f & (Ia | Ri)) !== 0;
}
function zc() {
  const e = f(Dt, this).pending;
  !le || !e || (this.is_pending = !0, ie(dt, this, nt(() => e(f(Tt, this)))), Zt(() => {
    if (!I(Me, this, _n).call(this)) {
      var t = ke ? Ht(f(je, this).r) : null, n = ie(Kn, this, yn()), r = wn();
      gt(n, r);
      try {
        ie(ft, this, I(Me, this, Ns).call(this, () => nt(() => f(gr, this).call(this, r))));
        var i = zt.ensure();
        !le || this.is_ready(i) ? this.reveal() : bn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          $t(a, f(je, this).parent);
        }
      } finally {
        ke && Wt(t);
      }
    }
  }));
}
function Il() {
  try {
    this.local_pending_count = 0, ie(ft, this, nt(() => {
      f(gr, this).call(this, f(Tt, this));
    }));
    const n = le ? f(Dt, this).pending : void 0;
    var e = zt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ie(Kn, this, yn());
      Es(f(ft, this), t), ie(dt, this, nt(() => n(f(Tt, this)))), bn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Ns(e) {
  var t = ee, n = Q, r = Ae;
  Ct(f(je, this)), ot(f(je, this)), Hn(f(je, this).ctx);
  var i = ke ? Ht(f(je, this).r) : null;
  try {
    return zt.ensure(), e();
  } finally {
    Ct(t), ot(n), Hn(r), ke && Wt(i);
  }
}
function aa(e) {
  if (!Cl) return;
  le && this.is_pending && (this.is_pending = !1, bn.delete(this)), f(ft, this) && (Fe(f(ft, this)), ie(ft, this, null)), f(dt, this) && (Fe(f(dt, this)), ie(dt, this, null)), f(ht, this) && (Fe(f(ht, this)), ie(ht, this, null)), X && (Qe(f(Xi, this)), Ce(), Qe(Br()));
  let t = f(Dt, this).failed;
  const n = (r) => {
    if (I(Me, this, _n).call(this)) return;
    const { reset: i, invoke_onerror: s } = I(Me, this, Pl).call(this, r);
    s(), t && !I(Me, this, _n).call(this) && ie(ht, this, I(Me, this, Ns).call(this, () => {
      try {
        return nt(() => {
          var a = ee;
          a.b = this, a.f |= 128, t(f(Tt, this), () => r, () => i);
        });
      } catch (a) {
        return $t(a, f(je, this).parent), null;
      }
    }));
  };
  Zt(() => {
    if (!I(Me, this, _n).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        $t(i, f(je, this) && f(je, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => $t(i, f(je, this) && f(je, this).parent)) : n(r);
    }
  });
}
var la = !0;
function ce(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Er]) !== null && n !== void 0 ? n : e[Er] = xn(e)) && (e[Er] = r, ic(e, `${r}`));
}
function ct(e, t) {
  return Ll(e, t);
}
function Fc(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = X, s = se;
  try {
    for (var a = /* @__PURE__ */ Jt(r); a && (It(a) !== 8 || xn(a) !== "["); ) a = /* @__PURE__ */ Pt(a);
    if (!a) throw Qt;
    lt(!0), Qe(a);
    const l = Ll(e, {
      ...t,
      anchor: a
    });
    return le && R !== null && R.commit_writes(), lt(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== Qt && console.warn("Failed to hydrate: ", l), t.recover === !1 && _o(), _s(r), lt(!1), ct(e, t);
  } finally {
    lt(i), Qe(s);
  }
}
function Ll(e, t) {
  if (ke && t.renderer) {
    var n = Ht(t.renderer);
    try {
      return oa(e, t);
    } finally {
      Wt(n);
    }
  }
  return oa(e, t);
}
function oa(e, { target: t, anchor: n, props: r = {}, events: i, context: s, intro: a = !0, transformError: l, renderer: o }) {
  var c = void 0, d = gc(() => {
    var p = n != null ? n : gt(t, wn());
    new Jc(p, { pending: () => {
    } }, (_) => {
      nn({});
      var g = Ae;
      if (s && (g.c = s), i && (r.$$events = i), X && Gn(_, null), la = a, c = e(_, r) || vs(), la = !0, X && (ee.nodes.end = se, se === null || It(se) !== 8 || xn(se) !== "]"))
        throw ei(), Qt;
      rn();
    }, l);
    var h = o ? null : jc(t);
    return () => {
      if (h == null || h(), p !== n) {
        var _ = sl(p);
        _ && rc(_, p);
      }
    };
  });
  return Yi.set(c, d), c;
}
var Yi = /* @__PURE__ */ new WeakMap();
function Vc(e, t) {
  const n = Yi.get(e);
  return n ? (Yi.delete(e), n(t)) : Promise.resolve();
}
var Vt = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), yi = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), Uc = class {
  constructor(e, t = !0) {
    ne(this, "anchor", void 0), Y(this, Vt, /* @__PURE__ */ new Map()), Y(this, Ut, /* @__PURE__ */ new Map()), Y(this, Ot, /* @__PURE__ */ new Map()), Y(this, nr, /* @__PURE__ */ new Set()), Y(this, yi, !0), Y(this, ki, null), Y(this, Si, (n) => {
      if (f(Vt, this).has(n)) {
        var r = ke ? Ht(f(ki, this)) : null;
        try {
          var i = f(Vt, this).get(n), s = f(Ut, this).get(i);
          if (s)
            Hr(s), f(nr, this).delete(i);
          else {
            var a = f(Ot, this).get(i);
            a && (Hr(a.effect), f(Ut, this).set(i, a.effect), f(Ot, this).delete(i), ys(il(a.fragment)), Sn(this.anchor, a.fragment), s = a.effect, s.f &= ~pn);
          }
          f(xi, this).call(this, n);
          for (const [l, o] of f(Ut, this)) {
            if (l === i || f(nr, this).has(l)) continue;
            const c = () => {
              if (Array.from(f(Vt, this).values()).includes(l)) {
                var d = yn();
                Es(o, d), gt(d, wn()), f(Ot, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else Fe(o);
              f(nr, this).delete(l), f(Ut, this).delete(l);
            };
            f(yi, this) || !s ? (f(nr, this).add(l), Vn(o, c, !1)) : c();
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
    var n = R, r = nl();
    if (t && !f(Ut, this).has(e) && !f(Ot, this).has(e))
      if (r) {
        var i = yn(), s = wn();
        gt(i, s);
        var a = nt(() => t(s));
        a.f |= pn, n.unskip_new_effect(a), f(Ot, this).set(e, {
          effect: a,
          fragment: i
        });
      } else f(Ut, this).set(e, nt(() => t(this.anchor)));
    if (f(Vt, this).set(n, e), r) {
      for (const [l, o] of f(Ut, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of f(Ot, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(Si, this)), n.ondiscard(f(xi, this));
    } else
      X && (this.anchor = se), f(Si, this).call(this, n);
  }
};
function Re(e, t, n = !1) {
  var r;
  X && (r = se, ti());
  var i = new Uc(e), s = n ? Zr : 0;
  function a(l, o) {
    if (X) {
      var c = us(r);
      if (l !== parseInt(c.substring(1))) {
        var d = Br();
        Qe(d), i.anchor = d, lt(!1), i.ensure(l, o), lt(!0);
        return;
      }
    }
    i.ensure(l, o);
  }
  si(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, a(c, o);
    }), l || a(-1, null);
  }, s);
}
var ca = [...` 	
\r\f \v\uFEFF`];
function Xc(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var s = i.length, a = 0; (a = r.indexOf(i, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || ca.includes(r[a - 1])) && (l === r.length || ca.includes(r[l])) ? r = (a === 0 ? "" : r.substring(0, a)) + r.substring(l + 1) : a = l;
      }
  }
  return r === "" ? null : r;
}
function Yc(e, t) {
  return t;
}
function Qc(e, t, n) {
  for (var r = [], i = t.length, s, a = 0; a < i; a++) {
    let p = t[a];
    Vn(p, () => {
      if (s) {
        if (s.pending.delete(p), s.done.add(p), s.pending.size === 0) {
          var h = e.outrogroups;
          Qi(e, Yr(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = sl(o);
      _s(c), gt(c, o), e.items.clear();
    }
    Qi(e, t, !l);
  } else {
    var d;
    s = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const p of r) s.pending.delete(p);
    ((d = e.outrogroups) !== null && d !== void 0 ? d : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
  }
}
function Nl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Qi(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? Nl(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (r != null && r.has(s)) {
      s.f |= pn;
      const a = yn();
      Es(s, a), s !== e.effect.last && (ut(e, s.prev, s.next), ut(e, e.effect.last, s), ut(e, s, null));
    } else Fe(t[i], n);
  }
}
function Zc(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ua = /* @__PURE__ */ new WeakMap(), da = {};
function va() {
  var e = ua.get(x != null ? x : da);
  if (e) return e;
  var t = wn();
  if (x) {
    var n = yn();
    gt(n, t);
  }
  return ua.set(x != null ? x : da, t), t;
}
function Yt(e, t, n, r, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = x;
  if (o) {
    var d = e;
    a = X ? Qe(/* @__PURE__ */ Jt(d)) : gt(d, wn());
  }
  X && ti();
  var p = null, h = /* @__PURE__ */ Ja(() => {
    var M = n();
    return ss(M) ? M : M == null ? [] : Yr(M);
  }), _ = /* @__PURE__ */ new Map(), g = !0;
  function b(M) {
    if ((w.effect.f & 16384) === 0) {
      var $ = ke ? Ht(c) : null;
      try {
        w.pending.delete(M);
        var S = v(h);
        w.fallback = p, eu(w, S, a, t, r), p !== null && (S.length === 0 ? (p.f & 33554432) === 0 ? Hr(p) : (p.f ^= pn, ar(p, null, a)) : Vn(p, () => {
          p = null;
        }));
      } finally {
        ke && Wt($);
      }
      m();
    }
  }
  function u(M) {
    w.pending.delete(M), (w.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var M, $ = w.effect.last; $ !== null; ) {
      var S = $.prev;
      if (($.f & 32) !== 0 && $ !== p) {
        var G;
        if (($.f & 33554432) === 0) break;
        (G = M) !== null && G !== void 0 || (M = Nl(w)), !M.has($) && !Zc(w, $) && Fe($);
      }
      $ = S;
    }
  }
  var w = {
    effect: si(() => {
      var M = v(h), $ = M.length;
      let S = !1;
      X && us(a) === "[!" != ($ === 0) && (a = Br(), Qe(a), lt(!1), S = !0);
      for (var G = /* @__PURE__ */ new Set(), W = R, j = nl(), oe = 0; oe < $; oe += 1) {
        X && It(se) === 8 && xn(se) === "]" && (a = se, S = !0, lt(!1));
        var _e = M[oe], fe = r(_e, oe);
        if (0)
          var ye;
        var te = g ? null : l.get(fe);
        te ? (te.v && Gr(te.v, _e), te.i && Gr(te.i, oe), j && W.unskip_effect(te.e)) : (te = tu(l, g ? a : va(), _e, fe, oe, i, t, n), g || (te.e.f |= pn, j && W.unskip_new_effect(te.e)), l.set(fe, te)), G.add(fe);
      }
      if ($ === 0 && s && !p && (g ? p = nt(() => s(a)) : (p = nt(() => s(va())), p.f |= pn, j && W.unskip_new_effect(p))), j && p !== null && ($ === 0 ? W.unskip_effect(p) : W.skip_effect(p)), $ > G.size && vo("", "", ""), X && $ > 0 && Qe(Br()), !g)
        if (_.set(W, G), j) {
          for (const [k, L] of l) G.has(k) || W.skip_effect(L.e);
          W.oncommit(b), W.ondiscard(u);
        } else b(W);
      S && lt(!0), v(h);
    }),
    flags: t,
    items: l,
    pending: _,
    outrogroups: null,
    fallback: p
  };
  g = !1, X && (a = se);
}
function rr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function eu(e, t, n, r, i) {
  var s = (r & 8) !== 0, a = t.length, l = e.items, o = rr(e.effect.first), c, d = null, p, h = [], _ = [], g, b, u, m;
  if (s) {
    for (m = 0; m < a; m += 1)
      if (g = t[m], b = i(g, m), u = l.get(b).e, (u.f & 33554432) === 0) {
        var w, M;
        (w = u.nodes) === null || w === void 0 || (w = w.a) === null || w === void 0 || w.measure(), ((M = p) !== null && M !== void 0 ? M : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (m = 0; m < a; m += 1) {
    if (g = t[m], b = i(g, m), u = l.get(b).e, e.outrogroups !== null) for (const me of e.outrogroups)
      me.pending.delete(u), me.done.delete(u);
    if ((u.f & 8192) !== 0 && (Hr(u), s)) {
      var $, S;
      ($ = u.nodes) === null || $ === void 0 || ($ = $.a) === null || $ === void 0 || $.unfix(), ((S = p) !== null && S !== void 0 ? S : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= pn, u === o) ar(u, null, n);
      else {
        var G = d ? d.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ut(e, d, u), ut(e, u, G), ar(u, G, n), d = u, h = [], _ = [], o = rr(d.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (h.length < _.length) {
          var W = _[0], j;
          d = W.prev;
          var oe = h[0], _e = h[h.length - 1];
          for (j = 0; j < h.length; j += 1) ar(h[j], W, n);
          for (j = 0; j < _.length; j += 1) c.delete(_[j]);
          ut(e, oe.prev, _e.next), ut(e, d, oe), ut(e, _e, W), o = W, d = _e, m -= 1, h = [], _ = [];
        } else
          c.delete(u), ar(u, o, n), ut(e, u.prev, u.next), ut(e, u, d === null ? e.effect.first : d.next), ut(e, d, u), d = u;
        continue;
      }
      for (h = [], _ = []; o !== null && o !== u; ) {
        var fe;
        ((fe = c) !== null && fe !== void 0 ? fe : c = /* @__PURE__ */ new Set()).add(o), _.push(o), o = rr(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && h.push(u), d = u, o = rr(u.next);
  }
  if (e.outrogroups !== null) {
    for (const me of e.outrogroups) if (me.pending.size === 0) {
      var ye;
      Qi(e, Yr(me.done)), (ye = e.outrogroups) === null || ye === void 0 || ye.delete(me);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var te = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && te.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && te.push(o), o = rr(o.next);
    var k = te.length;
    if (k > 0) {
      var L = (r & 4) !== 0 && a === 0 ? n : null;
      if (s) {
        var Te, mt;
        for (m = 0; m < k; m += 1) {
          var an, Be = (an = te[m].nodes) === null || an === void 0 ? void 0 : an.a;
          Be == null || Be.measure(), Be == null || Be.capture_size();
        }
        for (m = 0; m < k; m += 1) (Te = te[m].nodes) === null || Te === void 0 || (Te = Te.a) === null || Te === void 0 || Te.set_position();
        for (m = 0; m < k; m += 1) (mt = te[m].nodes) === null || mt === void 0 || (mt = mt.a) === null || mt === void 0 || mt.set_transform();
      }
      Qc(e, te, L);
    }
  }
  s && Zt(() => {
    if (p !== void 0)
      for (u of p) {
        var me;
        (me = u.nodes) === null || me === void 0 || (me = me.a) === null || me === void 0 || me.apply();
      }
  });
}
function tu(e, t, n, r, i, s, a, l) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ gs(n, !1, !1) : fr(n) : null, c = (a & 2) !== 0 ? fr(i) : null;
  return {
    v: o,
    i: c,
    e: nt(() => (s(t, o != null ? o : n, c != null ? c : i, l), () => {
      e.delete(r);
    }))
  };
}
function ar(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var a = /* @__PURE__ */ Pt(r);
      if (Sn(s, r), r === i) return;
      r = a;
    }
}
function ut(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function kt(e, t, n, r, i, s) {
  var a = e[ji];
  if (X || a !== n || a === void 0 || ke && x !== null) {
    var l = Xc(n, r, s);
    (!X || l !== ii(e, "class")) && (l == null ? Ss(e, "class") : t ? e.className = l : ms(e, "class", l)), e[ji] = n;
  } else if (s && i !== s) for (var o in s) {
    var c = !!s[o];
    (i == null || c !== !!i[o]) && uc(e, o, c);
  }
  return s;
}
function nu(e, t) {
  if (x) {
    ks(x, e, "selected", t);
    return;
  }
  t ? zi(e, "selected") || ms(e, "selected", "") : Ss(e, "selected");
}
var ru = /* @__PURE__ */ Symbol("is custom element"), iu = /* @__PURE__ */ Symbol("is html"), su = ao ? "link" : "LINK";
function Ur(e) {
  if (X) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, zi(e, "value")) {
          var r = e.value;
          Je(e, "value", null), e.value = r;
        }
        if (zi(e, "checked")) {
          var i = e.checked;
          Je(e, "checked", null), e.checked = i;
        }
      }
    };
    e[lr] = n, Zt(n), vl();
  }
}
function Ti(e, t) {
  var n = Bs(e);
  n.value === (n.value = t != null ? t : void 0) || x == null && typeof t == "string" && e.value === t || sc(e, t);
}
function au(e, t) {
  var n = Bs(e);
  n.checked !== (n.checked = t != null ? t : void 0) && ac(e, t);
}
function Je(e, t, n, r) {
  var i = Bs(e);
  if (X && (i[t] = ii(e, t), t === "src" || t === "srcset" || t === "href" && ws(e) === su)) {
    r || cu(e, t, n != null ? n : "");
    return;
  }
  var s = i[t];
  s !== (i[t] = n) && (n == null ? Ss(e, t) : typeof n != "string" && ou(e).has(t) ? e[t] = n : X && (typeof n == "number" || typeof n == "boolean") && s === String(n) || ms(e, t, n));
}
function Bs(e) {
  var t;
  return (t = e[qi]) !== null && t !== void 0 ? t : e[qi] = {
    [ru]: ws(e).includes("-"),
    [iu]: x == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var fa = /* @__PURE__ */ new Map(), lu = /* @__PURE__ */ new Set();
function ou(e) {
  if (x) return lu;
  var t = ii(e, "is"), n = t || ws(e), r = fa.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && fa.set(n, r);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = Xl(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.add(l);
    s = as(s);
  }
  return r;
}
function cu(e, t, n) {
  var r;
}
function Zi(e, t) {
  return e === t || x != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function ha(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function uu(e, t) {
  if (x != null) return !0;
  var n = ha(e.srcset), r = ha(t);
  return r.length === n.length && r.every(([i, s], a) => s === n[a][1] && (Zi(n[a][0], i) || Zi(i, n[a][0])));
}
function Bl(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  yc(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = $i(e) ? Ei(s) : s, n(s), R !== null && r.add(R), await Ic(), s !== (s = t())) {
      var a, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (a = s) !== null && a !== void 0 ? a : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (X && e.defaultValue !== e.value || ci(t) == null && e.value) && (n($i(e) ? Ei(e.value) : e.value), R !== null && r.add(R)), Ts(() => {
    var i = t();
    e === document.activeElement && r.has(ue) || $i(e) && i === Ei(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function $i(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ei(e) {
  return e === "" ? null : +e;
}
var Ol, Rn = /* @__PURE__ */ new WeakMap(), Xr = /* @__PURE__ */ new WeakMap(), Mi = /* @__PURE__ */ new WeakMap(), pa = /* @__PURE__ */ new WeakSet(), Rl = class {
  constructor(e) {
    fs(this, pa), Y(this, Rn, /* @__PURE__ */ new WeakMap()), Y(this, Xr, void 0), Y(this, Mi, void 0), ie(Mi, this, e);
  }
  observe(e, t) {
    var n = f(Rn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Rn, this).set(e, n), I(pa, this, du).call(this).observe(e, f(Mi, this)), () => {
      var r = f(Rn, this).get(e);
      r.delete(t), r.size === 0 && (f(Rn, this).delete(e), f(Xr, this).unobserve(e));
    };
  }
};
Ol = Rl;
function du() {
  var e;
  return (e = f(Xr, this)) !== null && e !== void 0 ? e : ie(Xr, this, new ResizeObserver((t) => {
    for (var n of t) {
      Ol.entries.set(n.target, n);
      for (var r of f(Rn, this).get(n.target) || []) r(n);
    }
  }));
}
ne(Rl, "entries", /* @__PURE__ */ new WeakMap());
function Ai(e, t) {
  return e === t || (e == null ? void 0 : e[$r]) === t;
}
function Jn(e = vs(), t, n, r) {
  var i = Ae.r, s = ee;
  return _c(() => {
    var a, l;
    return Ts(() => {
      a = l, l = (r == null ? void 0 : r()) || [], ci(() => {
        Ai(n(...l), e) || (t(e, ...l), a && Ai(n(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && Ai(n(...l), e) && t(null, ...l);
      }, d = o.teardown;
      o.teardown = () => {
        c(), d == null || d();
      };
    };
  }), e;
}
function ql(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), hn;
  const r = ci(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Bn = [];
function vu(e, t = hn) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(l) {
    if (Ba(e, l) && (e = l, n)) {
      const o = !Bn.length;
      for (const c of r)
        c[1](), Bn.push(c, e);
      if (o) {
        for (let c = 0; c < Bn.length; c += 2) Bn[c][0](Bn[c + 1]);
        Bn.length = 0;
      }
    }
  }
  function s(l) {
    i(l(e));
  }
  function a(l, o = hn) {
    const c = [l, o];
    return r.add(c), r.size === 1 && (n = t(i, s) || hn), l(e), () => {
      r.delete(c), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: a
  };
}
function fu(e) {
  let t;
  return ql(e, (n) => t = n)(), t;
}
var es = /* @__PURE__ */ Symbol("unmounted");
function hu(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ gs(void 0),
    unsubscribe: hn
  };
  if (i.store !== e && !(es in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = hn;
    else {
      var s = !0;
      i.unsubscribe = ql(e, (a) => {
        s ? i.source.v = a : O(i.source, a);
      }), s = !1;
    }
  return e && es in n ? fu(e) : v(i.source);
}
function pu() {
  const e = {};
  function t() {
    xs(() => {
      for (var n in e) e[n].unsubscribe();
      Qr(e, es, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function gu(e) {
  return new _u(e);
}
var cn = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), _u = class {
  constructor(e) {
    var t, n;
    Y(this, cn, void 0), Y(this, wt, void 0);
    var r = /* @__PURE__ */ new Map(), i = (l, o) => {
      var c = /* @__PURE__ */ gs(o, !1, !1);
      return r.set(l, c), c;
    };
    const s = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(l, o) {
        var c;
        return v((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(l, o)));
      },
      has(l, o) {
        var c;
        return o === ro ? !0 : (v((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var d;
        return O((d = r.get(o)) !== null && d !== void 0 ? d : i(o, c), c), Reflect.set(l, o, c);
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
    ie(wt, this, e.hydrate ? Fc(e.component, a) : ct(e.component, a)), !le && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && ps(), ie(cn, this, s.$$events);
    for (const l of Object.keys(f(wt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || Qr(this, l, {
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
      Vc(f(wt, this));
    };
  }
  $set(e) {
    f(wt, this).$set(e);
  }
  $on(e, t) {
    f(cn, this)[e] = f(cn, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(cn, this)[e].push(n), () => {
      f(cn, this)[e] = f(cn, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(wt, this).$destroy();
  }
}, mu;
typeof HTMLElement == "function" && (mu = class extends HTMLElement {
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
          const s = rl("slot");
          r !== "default" && (s.name = r), H(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = bu(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = Ci(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = gu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = pc(() => {
        Ts(() => {
          this.$$r = !0;
          for (const i of Gs(this.$$c)) {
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
    return Gs(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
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
function bu(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Zo();
if (typeof window != "undefined") {
  var ga, Pi, _a, Ii;
  ((Pi = (ga = (Ii = (_a = globalThis).__svelte) !== null && Ii !== void 0 ? Ii : _a.__svelte = {}).v) !== null && Pi !== void 0 ? Pi : ga.v = /* @__PURE__ */ new Set()).add("5");
}
var ma = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, wu = (e) => {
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
    run: () => wu("#toggle-search")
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
      var e, t, n, r;
      const i = window.JarvisAgentChat, s = !!(!(i == null || (e = i.isEnabled) === null || e === void 0) && e.call(i));
      i == null || (t = i.setEnabled) === null || t === void 0 || t.call(i, !s), (n = (r = window).showToast) === null || n === void 0 || n.call(r, s ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function yu(e) {
  const t = e.trim().toLowerCase();
  return t ? ba.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : ba;
}
var ku = /* @__PURE__ */ U('<span class="cp-hint svelte-43etrz"> </span>'), Su = /* @__PURE__ */ U('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), xu = /* @__PURE__ */ U('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Tu = /* @__PURE__ */ U('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function $u(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ ae(!1), r = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(0), s = /* @__PURE__ */ ae(void 0);
  const a = /* @__PURE__ */ xt(() => yu(v(r)));
  function l() {
    O(n, !0), O(r, ""), O(i, 0), queueMicrotask(() => {
      var g;
      return (g = v(s)) === null || g === void 0 ? void 0 : g.focus();
    });
  }
  function o() {
    O(n, !1);
  }
  function c(g) {
    const b = v(a)[g];
    if (b) {
      o();
      try {
        b.run();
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
    v(n) && (g.key === "Escape" ? (g.preventDefault(), o()) : g.key === "ArrowDown" ? (g.preventDefault(), O(i, (v(i) + 1) % Math.max(v(a).length, 1))) : g.key === "ArrowUp" ? (g.preventDefault(), O(i, (v(i) - 1 + Math.max(v(a).length, 1)) % Math.max(v(a).length, 1))) : g.key === "Enter" && (g.preventDefault(), c(v(i))));
  }
  qe(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var p = Ls(), h = en(p), _ = (g) => {
    var b = Tu(), u = A(b), m = y(u, 2), w = A(m);
    Ur(w), Jn(w, ($) => O(s, $), () => v(s));
    var M = y(w, 2);
    Yt(M, 23, () => v(a), ($) => $.id, ($, S, G) => {
      var W = Su(), j = A(W);
      let oe;
      var _e = A(j), fe = he(_e, !0), ye = y(_e, 2), te = (k) => {
        var L = ku(), Te = he(L, !0);
        pe(() => ce(Te, v(S).keywords)), H(k, L);
      };
      Re(ye, (k) => {
        v(S).keywords && k(te);
      }), E(j), E(W), pe(() => {
        oe = kt(j, 1, "cp-item svelte-43etrz", null, oe, { active: v(G) === v(i) }), Je(j, "aria-selected", v(G) === v(i)), ce(fe, v(S).title);
      }), Al("mouseenter", j, () => O(i, v(G), !0)), q("click", j, () => c(v(G))), H($, W);
    }, ($) => {
      var S = xu();
      H($, S);
    }), E(M), Ce(2), E(m), E(b), q("click", u, o), q("input", w, () => O(i, 0)), Bl(w, () => v(r), ($) => O(r, $)), H(g, b);
  };
  Re(h, (g) => {
    v(n) && g(_);
  }), H(e, p), rn();
}
sn(["click", "input"]);
var Os = vu([]), Eu = 0;
function wa(e, t, n) {
  return new Promise((r) => {
    Os.update((i) => [...i, {
      id: ++Eu,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function Mu(e) {
  Os.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var Au = /* @__PURE__ */ U('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Cu = /* @__PURE__ */ U('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Pu = /* @__PURE__ */ U('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Iu(e, t) {
  nn(t, !0);
  const n = () => hu(Os, "$confirmQueue", r), [r, i] = pu();
  let s = /* @__PURE__ */ ae(""), a = /* @__PURE__ */ ae(void 0), l = /* @__PURE__ */ ae(void 0), o = /* @__PURE__ */ ae(void 0), c = null;
  const d = /* @__PURE__ */ xt(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), p = /* @__PURE__ */ xt(() => {
    var S;
    return ((S = v(d)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function h(S) {
    Mu(S), O(s, "");
  }
  function _() {
    v(d) && h(v(p) ? v(s) : !0);
  }
  function g() {
    v(d) && h(v(p) ? null : !1);
  }
  qe(() => {
    const S = v(d), G = v(l);
    if (G) {
      if (!S) {
        if (c = null, G.open) {
          const j = window.__jarvisCloseModalDialog;
          typeof j == "function" ? j(G) : G.close();
        }
        return;
      }
      if (!G.open) {
        const j = window.__jarvisOpenModalDialog;
        typeof j == "function" ? j(G) : typeof G.showModal == "function" ? G.showModal() : G.setAttribute("open", "");
      }
      if (c !== S.id)
        if (c = S.id, S.type === "prompt") {
          var W;
          O(s, (W = S.defaultValue) !== null && W !== void 0 ? W : "", !0), queueMicrotask(() => {
            var j, oe;
            (j = v(a)) === null || j === void 0 || j.focus(), (oe = v(a)) === null || oe === void 0 || oe.select();
          });
        } else queueMicrotask(() => {
          var j;
          return (j = v(o)) === null || j === void 0 ? void 0 : j.focus();
        });
    }
  }), qe(() => {
    const S = v(l);
    if (!(!S || !v(d)))
      return S.__jarvisCloseHandler = g, () => {
        S.__jarvisCloseHandler === g && (S.__jarvisCloseHandler = null);
      };
  });
  function b(S) {
    S.preventDefault(), g();
  }
  function u(S) {
    S.target === v(l) && g();
  }
  function m(S) {
    S.key === "Enter" ? (S.preventDefault(), _()) : S.key === "Escape" && (S.preventDefault(), g());
  }
  var w = Pu(), M = A(w), $ = (S) => {
    var G = Cu(), W = A(G), j = he(W, !0), oe = y(W, 2), _e = (k) => {
      var L = Au();
      Ur(L), Jn(L, (Te) => O(a, Te), () => v(a)), Bl(L, () => v(s), (Te) => O(s, Te)), H(k, L);
    };
    Re(oe, (k) => {
      v(p) && k(_e);
    });
    var fe = y(oe, 2), ye = A(fe), te = y(ye, 2);
    Jn(te, (k) => O(o, k), () => v(o)), E(fe), E(G), pe(() => ce(j, v(d).message)), q("click", ye, g), q("click", te, _), H(S, G);
  };
  Re(M, (S) => {
    v(d) && S($);
  }), E(w), Jn(w, (S) => O(l, S), () => v(l)), pe(() => {
    var S;
    return Je(w, "aria-label", ((S = v(d)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), Al("cancel", w, b), q("click", w, u), q("keydown", w, m), H(e, w), rn(), i();
}
sn(["click", "keydown"]);
var Lu = /* @__PURE__ */ U("<!> <!> <!>", 1);
function Nu(e) {
  var t = Lu(), n = en(t);
  var r = y(n, 2);
  $u(r, {});
  var i = y(r, 2);
  Iu(i, {}), H(e, t);
}
var Rs = "jarvis_agent_traces", qs = [
  Rs,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Bu = 2592e6, Ou = /* @__PURE__ */ new Set([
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
]), Ru = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function qn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Ru)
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
function qu(e) {
  return Ou.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function ts(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return qn(e);
  if (Array.isArray(e)) return e.map((n) => ts(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      qu(r) || (n[r] = ts(i, t + 1));
    return n;
  }
  return e;
}
function ju(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: qn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = qn(String(e.tool))), e.result != null && (t.result = qn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = ts(e.args)), e.model != null && (t.model = qn(String(e.model))), e.sessionId != null && (t.sessionId = qn(String(e.sessionId))), t;
}
function Du(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function jl(e, t = Date.now()) {
  const n = t - Bu, r = e.filter(Du).map(ju).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function Ku() {
  const e = js();
  if (!e) return [];
  for (const t of qs) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = jl(r);
    try {
      e.setItem(Rs, JSON.stringify(i));
    } catch (s) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function Gu(e) {
  const t = js(), n = jl(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(Rs, r);
    for (const i of qs) try {
      t.setItem(i, r);
    } catch (s) {
    }
  } catch (r) {
  }
  return n;
}
function Ju() {
  const e = js();
  if (e) for (const t of qs) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var ns = 280, rs = 560, Dl = 360, ya = "jarvis_side_panel_width", ka = "jarvis_side_panel_open", is = /* @__PURE__ */ new Set();
function Hu(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function Wu(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function zu() {
  const e = St({
    rightPanelOpen: Wu(ka, !1),
    rightPanelWidth: Hu(ya, Dl, ns, rs),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Ku()
  }), t = () => {
    const r = { ...e };
    is.forEach((i) => {
      try {
        i(r);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: r }));
  }, n = () => {
    try {
      localStorage.setItem(ya, String(e.rightPanelWidth)), localStorage.setItem(ka, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(rs, Math.max(ns, Math.round(r))), n(), t();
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
        Gu(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Ju();
      } catch (r) {
      }
      t();
    }
  };
}
var ve = zu();
function Kl(e) {
  return is.add(e), () => is.delete(e);
}
function Fu() {
  return { ...ve.state };
}
var Vu = {
  min: ns,
  max: rs,
  default: Dl
}, Uu = /* @__PURE__ */ U("<span>Dừng</span> 🛑", 1), Xu = /* @__PURE__ */ U('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Yu = /* @__PURE__ */ U('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Qu(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ xt(() => ve.state.composerSending);
  function i() {
    const u = v(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function s() {
    var u, m;
    const w = v(n);
    if (w) {
      try {
        localStorage.setItem("jarvis_draft", w.value);
      } catch (M) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }
  function a(u) {
    const m = v(n);
    if (m && u.key === "Enter") {
      var w, M;
      const G = m.value.trim();
      if (G.startsWith("/") && (!((w = (M = window).executeChatSlashCommand) === null || w === void 0) && w.call(M, G))) {
        var $, S;
        u.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (W) {
        }
        ($ = (S = window).updateTokenCount) === null || $ === void 0 || $.call(S);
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
    var u, m;
    if (v(n)) {
      try {
        v(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (w) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }), qe(() => {
    const u = (m) => {
      const w = m.detail;
      typeof w != "string" || !v(n) || (v(n).value = w, v(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), qe(() => {
    const u = () => {
      var m, w;
      if (v(n)) {
        v(n).value = "", v(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (M) {
        }
        (m = (w = window).updateTokenCount) === null || m === void 0 || m.call(w);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = Yu(), d = A(c);
  Jn(d, (u) => O(n, u), () => v(n));
  var p = y(d, 2);
  let h;
  var _ = A(p), g = (u) => {
    var m = Uu();
    Ce(), H(u, m);
  }, b = (u) => {
    var m = Xu();
    Ce(2), H(u, m);
  };
  Re(_, (u) => {
    v(r) ? u(g) : u(b, -1);
  }), E(p), E(c), pe(() => h = kt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": v(r) })), q("input", d, s), q("keydown", d, a), q("click", p, l), H(e, c), rn();
}
sn([
  "input",
  "keydown",
  "click"
]);
var Zu = /* @__PURE__ */ U('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), ed = /* @__PURE__ */ U('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), td = /* @__PURE__ */ U('<div class="citation-source-meta"> </div>'), nd = /* @__PURE__ */ U('<pre class="citation-source-passage"> </pre>'), rd = /* @__PURE__ */ U('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), id = /* @__PURE__ */ U('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), sd = /* @__PURE__ */ U('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), ad = /* @__PURE__ */ U('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), ld = /* @__PURE__ */ U(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), od = /* @__PURE__ */ U('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Sa = /* @__PURE__ */ U("<li><code> </code> </li>"), cd = /* @__PURE__ */ U('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), ud = /* @__PURE__ */ U('<div class="agent-result"> </div>'), dd = /* @__PURE__ */ U('<button class="link-btn">xoá</button>'), vd = /* @__PURE__ */ U('<li class="muted">Chưa có bước nào.</li>'), fd = /* @__PURE__ */ U(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), hd = /* @__PURE__ */ U('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function pd(e, t) {
  nn(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(!1), a = /* @__PURE__ */ ae(null), l = /* @__PURE__ */ ae(St([])), o = /* @__PURE__ */ ae("(12*8+5)/2"), c = /* @__PURE__ */ ae(0), d = /* @__PURE__ */ ae(""), p = /* @__PURE__ */ ae(!1), h = /* @__PURE__ */ ae(""), _ = /* @__PURE__ */ ae(""), g = /* @__PURE__ */ ae(""), b = /* @__PURE__ */ ae(null);
  const u = /* @__PURE__ */ xt(() => ve.state.panelTab), m = /* @__PURE__ */ xt(() => ve.state.agentTrace), w = /* @__PURE__ */ xt(() => M(v(_)));
  function M(P) {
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
  function $(P) {
    var K, J, be, Ke;
    const Oe = P.currentTarget.checked;
    (K = window.JarvisAgentChat) === null || K === void 0 || (J = K.setEnabled) === null || J === void 0 || J.call(K, Oe), O(p, !!(!((be = window.JarvisAgentChat) === null || be === void 0 || (Ke = be.isEnabled) === null || Ke === void 0) && Ke.call(be)));
  }
  qe(() => {
    try {
      O(i, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const S = /* @__PURE__ */ xt(() => v(i).trim() ? v(i).trim().split(/\s+/).length : 0);
  function G(P) {
    O(i, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, v(i));
    } catch (K) {
    }
  }
  function W() {
    const P = v(i).trim();
    P && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: P }));
  }
  function j() {
    O(i, "");
    try {
      localStorage.removeItem(n);
    } catch (P) {
    }
  }
  qe(() => {
    try {
      const P = localStorage.getItem(r) || "";
      P && (O(h, P, !0), O(_, P, !0));
    } catch (P) {
    }
  }), qe(() => {
    const P = (K) => {
      const J = K.detail, be = typeof J == "string" ? J : J && typeof J == "object" && (J.html || J.code) || "";
      if (!(typeof be != "string" || !be.trim())) {
        O(b, null), O(h, be, !0), O(_, be, !0), O(g, typeof J == "object" && J && J.title ? String(J.title) : "", !0);
        try {
          localStorage.setItem(r, be);
        } catch (Ke) {
        }
        ve.setPanelTab("preview"), ve.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", P), () => window.removeEventListener("jarvis:artifact-open", P);
  }), qe(() => {
    const P = (K) => {
      const J = K.detail;
      !J || typeof J != "object" || (O(b, {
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
  function oe() {
    O(b, null);
  }
  function _e(P) {
    O(h, P.currentTarget.value, !0);
    try {
      v(h) ? localStorage.setItem(r, v(h)) : localStorage.removeItem(r);
    } catch (K) {
    }
  }
  function fe() {
    O(_, v(h).trim(), !0);
    try {
      v(_) ? localStorage.setItem(r, v(_)) : localStorage.removeItem(r);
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
    v(u) === "agent" && te();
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
  function Te(P) {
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
  var Be = hd();
  kt(Be, 1, "side-panel", null, {}, { open });
  var me = A(Be);
  let Tn;
  var $n = y(me, 2), Un = A($n), En = A(Un);
  let br;
  var ln = y(En, 2);
  let Mn;
  var An = y(ln, 2);
  let Cn;
  E(Un);
  var wr = y(Un, 2);
  E($n);
  var Xn = y($n, 2), yr = (P) => {
    var K = Zu(), J = en(K);
    ta(J);
    var be = y(J, 2), Ke = A(be), Oe = he(Ke), Ge = y(Ke, 2), Ve = A(Ge), Ze = y(Ve, 2);
    E(Ge), E(be), pe(() => {
      var Ue;
      Ti(J, v(i)), ce(Oe, `${(Ue = v(S)) !== null && Ue !== void 0 ? Ue : ""} từ`);
    }), q("input", J, G), q("click", Ve, W), q("click", Ze, j), H(P, K);
  }, Yn = (P) => {
    var K = Ls(), J = en(K), be = (Oe) => {
      var Ge = sd(), Ve = A(Ge), Ze = A(Ve), Ue = he(Ze), Ft = y(Ze, 2), T = A(Ft), C = (de) => {
        var ge = ed();
        pe(() => Je(ge, "href", v(b).url)), H(de, ge);
      };
      Re(T, (de) => {
        v(b).url && de(C);
      });
      var V = y(T, 2);
      E(Ft), E(Ve);
      var N = y(Ve, 2), B = A(N), z = he(B, !0), $e = y(B, 2), rt = (de) => {
        var ge = td(), bt = he(ge, !0);
        pe(() => ce(bt, v(b).source)), H(de, ge);
      };
      Re($e, (de) => {
        v(b).source && de(rt);
      });
      var Ee = y($e, 2), Xe = (de) => {
        var ge = nd(), bt = he(ge, !0);
        pe(() => ce(bt, v(b).passage)), H(de, ge);
      }, Bt = (de) => {
        var ge = rd();
        H(de, ge);
      };
      Re(Ee, (de) => {
        v(b).passage ? de(Xe) : v(b).url || de(Bt, 1);
      });
      var Pn = y(Ee, 2), In = (de) => {
        var ge = id(), bt = he(ge, !0);
        pe(() => {
          Je(ge, "href", v(b).url), ce(bt, v(b).url);
        }), H(de, ge);
      };
      Re(Pn, (de) => {
        v(b).url && de(In);
      }), E(N), E(Ge), pe(() => {
        var de;
        ce(Ue, `🔗 Nguồn [${(de = v(b).index) !== null && de !== void 0 ? de : ""}]`), ce(z, v(b).title);
      }), q("click", V, oe), H(Oe, Ge);
    }, Ke = (Oe) => {
      var Ge = od(), Ve = A(Ge), Ze = y(A(Ve), 2), Ue = A(Ze), Ft = y(Ue, 2);
      E(Ze), E(Ve);
      var T = y(Ve, 2);
      ta(T);
      var C = y(T, 2), V = (B) => {
        var z = ad(), $e = he(z);
        pe(() => {
          Je($e, "title", v(g) || "Xem trước artifact"), Je($e, "srcdoc", v(w));
        }), H(B, z);
      }, N = (B) => {
        var z = ld();
        H(B, z);
      };
      Re(C, (B) => {
        v(_) ? B(V) : B(N, -1);
      }), E(Ge), pe(() => Ti(T, v(h))), q("click", Ue, fe), q("click", Ft, ye), q("input", T, _e), q("keydown", T, (B) => {
        (B.ctrlKey || B.metaKey) && B.key === "Enter" && (B.preventDefault(), fe());
      }), H(Oe, Ge);
    };
    Re(J, (Oe) => {
      v(b) ? Oe(be) : Oe(Ke, -1);
    }), H(P, K);
  }, Qn = (P) => {
    var K = fd(), J = A(K), be = A(J), Ke = A(be);
    Ur(Ke), Ce(2), E(be), Ce(2), E(J);
    var Oe = y(J, 2), Ge = A(Oe), Ve = he(Ge), Ze = y(Ge, 2), Ue = A(Ze);
    Yt(Ue, 17, () => v(l), (re) => re.name, (re, we) => {
      var Pe = Sa(), Zn = A(Pe), kr = he(Zn, !0), ui = y(Zn);
      E(Pe), pe(() => {
        var er;
        ce(kr, v(we).name), ce(ui, ` — ${(er = v(we).description) !== null && er !== void 0 ? er : ""}`);
      }), H(re, Pe);
    });
    var Ft = y(Ue, 2), T = (re) => {
      var we = cd();
      H(re, we);
    };
    Re(Ft, (re) => {
      v(l).length === 0 && re(T);
    }), E(Ze), E(Oe);
    var C = y(Oe, 2), V = y(A(C), 2), N = A(V);
    Ur(N);
    var B = y(N, 2);
    E(V);
    var z = y(V, 2), $e = (re) => {
      var we = ud(), Pe = he(we, !0);
      pe(() => ce(Pe, v(d))), H(re, we);
    };
    Re(z, (re) => {
      v(d) && re($e);
    }), E(C);
    var rt = y(C, 2), Ee = A(rt), Xe = A(Ee), Bt = y(Xe), Pn = (re) => {
      var we = dd();
      q("click", we, L), H(re, we);
    };
    Re(Bt, (re) => {
      v(m).length && re(Pn);
    }), E(Ee);
    var In = y(Ee, 2), de = A(In);
    Yt(de, 17, () => v(m), Yc, (re, we) => {
      var Pe = Sa();
      let Zn;
      var kr = A(Pe), ui = he(kr, !0), er = y(kr);
      E(Pe), pe((di) => {
        Zn = kt(Pe, 1, "", null, Zn, { err: v(we).ok === !1 }), ce(ui, v(we).tool || v(we).step), ce(er, ` → ${di != null ? di : ""}`);
      }, [() => String(v(we).result).slice(0, 120)]), H(re, Pe);
    });
    var ge = y(de, 2), bt = (re) => {
      var we = vd();
      H(re, we);
    };
    Re(ge, (re) => {
      v(m).length === 0 && re(bt);
    }), E(In), E(rt), E(K), pe(() => {
      var re, we, Pe;
      au(Ke, v(p)), ce(Ve, `Tool đã đăng ký (${(re = v(l).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(we = v(c)) !== null && we !== void 0 ? we : ""}`), Ti(N, v(o)), ce(Xe, `Trace (${(Pe = v(m).length) !== null && Pe !== void 0 ? Pe : ""}) `);
    }), q("change", Ke, $), q("input", N, (re) => O(o, re.currentTarget.value, !0)), q("keydown", N, (re) => re.key === "Enter" && k()), q("click", B, k), H(P, K);
  };
  Re(Xn, (P) => {
    v(u) === "notes" ? P(yr) : v(u) === "preview" ? P(Yn, 1) : P(Qn, -1);
  }), E(Be), Jn(Be, (P) => O(a, P), () => v(a)), pe(() => {
    var P;
    Tn = kt(me, 1, "panel-resize-handle", null, Tn, { dragging: v(s) }), Je(me, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = Vu.min) !== null && P !== void 0 ? P : ""}px)`), br = kt(En, 1, "panel-tab", null, br, { active: v(u) === "notes" }), Je(En, "aria-selected", v(u) === "notes"), Mn = kt(ln, 1, "panel-tab", null, Mn, { active: v(u) === "agent" }), Je(ln, "aria-selected", v(u) === "agent"), Cn = kt(An, 1, "panel-tab", null, Cn, { active: v(u) === "preview" }), Je(An, "aria-selected", v(u) === "preview");
  }), q("pointerdown", me, Te), q("pointermove", me, mt), q("pointerup", me, an), q("click", En, () => ve.setPanelTab("notes")), q("click", ln, () => ve.setPanelTab("agent")), q("click", An, () => ve.setPanelTab("preview")), q("click", wr, () => ve.setRightPanelOpen(!1)), H(e, Be), rn();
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
var gd = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function _d() {
  return St({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var He = _d();
function md(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return So(e);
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
function bd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of gd) try {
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
      snapshot: md,
      get: (t) => He[t],
      set: (t, n) => xa(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var wd = /* @__PURE__ */ U("<option>(Không có phiên khớp)</option>"), yd = /* @__PURE__ */ U("<option> </option>"), kd = /* @__PURE__ */ U("<span> </span>"), Sd = /* @__PURE__ */ U('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), xd = /* @__PURE__ */ U('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Td = /* @__PURE__ */ U('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function $d(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae(!1), i = /* @__PURE__ */ ae(St([])), s = /* @__PURE__ */ ae("Đang tải…");
  function a(T) {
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
  function l() {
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
    const T = v(n);
    if (!T) return;
    const C = T.options[T.selectedIndex];
    O(s, C ? C.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const T = v(n);
    if (!T) return;
    const C = [], V = (N, B) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: B,
      badges: a(N.value)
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
  function d(T, C) {
    return T ? String(T.name || "").toLowerCase().includes(C) ? !0 : (T.his || []).some((V) => String(V.model || "").toLowerCase().includes(C) ? !0 : String(V.text || "").toLowerCase().includes(C)) : !1;
  }
  const p = /* @__PURE__ */ xt(() => {
    const T = (He.sessionFilter || "").trim().toLowerCase(), C = He.sessions || [];
    let V = C;
    if (T) {
      const N = C.filter((z) => d(z, T)), B = C.find((z) => z.id === He.activeId);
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
  }), h = /* @__PURE__ */ xt(() => {
    const T = He.sessions.find((N) => N.id === He.activeId), C = window.apiKeys, V = (T == null ? void 0 : T.engine) === "interactions" && (T != null && T.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(C) ? C.indexOf(T.assignedApiKey) : -1) + 1}` : "";
    return `${He.chatHistory.length} tin nhắn${V}`;
  });
  qe(() => {
    const T = He.activeId, C = document.getElementById("session-select");
    C && T && C.value !== T && (C.value = T);
  }), qe(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function _(T, C) {
    const V = v(n);
    if (!V) return;
    const N = Array.from(V.options), B = N.find((z) => z.value === T && (!C || z.dataset.provider === C)) || N.find((z) => z.value === T);
    B && (V.selectedIndex = N.indexOf(B), V.dispatchEvent(new Event("change", { bubbles: !0 })), o(), b(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    O(r, !0), c();
  }
  function b() {
    O(r, !1);
  }
  function u() {
    v(r) ? b() : g();
  }
  function m(T) {
    T.key === "Escape" && (T.preventDefault(), b());
  }
  qe(() => {
    let T = null, C = 0, V = !1;
    const N = () => {
      if (V) return;
      const B = document.getElementById("model-select");
      if (!B) {
        C++ < 50 && setTimeout(N, 100);
        return;
      }
      O(n, B, !0), c(), T = new MutationObserver(() => c()), T.observe(B, {
        childList: !0,
        subtree: !0
      }), B.addEventListener("change", o);
    };
    return N(), () => {
      V = !0, T && T.disconnect();
      const B = document.getElementById("model-select");
      B && B.removeEventListener("change", o);
    };
  }), qe(() => {
    if (!v(r)) return;
    const T = (C) => {
      const V = document.getElementById("model-picker");
      V && !V.contains(C.target) && b();
    };
    return document.addEventListener("click", T, !0), () => document.removeEventListener("click", T, !0);
  });
  var w = Td(), M = y(A(w), 2), $ = y(A(M), 2), S = y(A($), 2), G = A(S), W = (T) => {
    var C = wd();
    C.value = C.__value = "", H(T, C);
  }, j = (T) => {
    var C = Ls(), V = en(C);
    Yt(V, 17, () => v(p), (N) => N.id, (N, B) => {
      var z = yd(), $e = he(z, !0), rt = {};
      pe(() => {
        if (nu(z, v(B).id === He.activeId), ce($e, v(B).label), rt !== (rt = v(B).id)) {
          var Ee;
          z.value = (Ee = z.__value = rt) !== null && Ee !== void 0 ? Ee : "";
        }
      }), H(N, z);
    }), H(T, C);
  };
  Re(G, (T) => {
    v(p).length === 0 ? T(W) : T(j, -1);
  }), E(S);
  var oe = y(S, 4), _e = y(A(oe), 4), fe = A(_e), ye = A(fe);
  ye.value = ye.__value = "tavily";
  var te = y(ye);
  te.value = te.__value = "serper", E(fe), E(_e), Ce(12), E(oe);
  var k = y(oe, 2), L = y(k, 2), Te = y(A(L), 4), mt = A(Te), an = he(mt, !0);
  Ce(2), E(Te);
  var Be = y(Te, 2);
  let me;
  var Tn = A(Be), $n = A(Tn), Un = he($n), En = y($n, 2), br = he(En);
  E(Tn);
  var ln = y(Tn, 2);
  Yt(ln, 21, () => v(i), (T) => T.label, (T, C) => {
    var V = xd(), N = en(V), B = A(N), z = y(B), $e = he(z);
    E(N);
    var rt = y(N, 2);
    Yt(rt, 17, () => v(C).items, (Ee) => Ee.provider + "::" + Ee.value, (Ee, Xe) => {
      var Bt = Sd(), Pn = A(Bt), In = he(Pn, !0), de = y(Pn, 2);
      Yt(de, 21, () => v(Xe).badges, (ge) => ge.text, (ge, bt) => {
        var re = kd(), we = he(re, !0);
        pe(() => {
          var Pe;
          kt(re, 1, `mbadge ${(Pe = v(bt).cls) !== null && Pe !== void 0 ? Pe : ""}`), ce(we, v(bt).text);
        }), H(ge, re);
      }), E(de), E(Bt), pe(() => {
        var ge;
        Je(Bt, "aria-selected", v(Xe).value === ((ge = v(n)) === null || ge === void 0 ? void 0 : ge.value)), ce(In, v(Xe).label);
      }), q("click", Bt, () => _(v(Xe).value, v(Xe).provider)), H(Ee, Bt);
    }), pe(() => {
      var Ee, Xe;
      ce(B, `${(Ee = v(C).label) !== null && Ee !== void 0 ? Ee : ""} `), ce($e, `(${(Xe = v(C).items.length) !== null && Xe !== void 0 ? Xe : ""})`);
    }), H(T, V);
  }), E(ln), E(Be), E(L);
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
  Ke.value = Ke.__value = "auto", E(be), Ce(2), E(J), Ce(6), E($), E(M);
  var Oe = y(M, 2), Ge = A(Oe), Ve = he(Ge, !0), Ze = y(Ge, 2), Ue = A(Ze), Ft = y(Ue, 2);
  Ce(2), E(Ze), E(Oe), E(w), pe((T, C) => {
    Je(Te, "aria-expanded", v(r)), ce(an, v(s)), me = kt(Be, 1, "model-picker-popover", null, me, { open: v(r) }), ce(Un, `Google: ${T != null ? T : ""} key`), ce(br, `${C != null ? C : ""} model`), ce(Ve, v(h));
  }, [() => l(), () => v(i).reduce((T, C) => T + C.items.length, 0)]), q("click", k, () => {
    var T, C;
    return (T = (C = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(C);
  }), q("click", Te, u), q("keydown", Be, m), q("click", Ue, () => {
    var T, C;
    return (T = (C = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(C);
  }), q("click", Ft, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), H(e, w), rn();
}
sn(["click", "keydown"]);
var Ed = /* @__PURE__ */ U('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Md(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ ae("…");
  qe(() => {
    const k = document.querySelector('meta[name="jarvis-app-version"]');
    k && O(n, k.getAttribute("content") || "…", !0);
  });
  var r = Ed(), i = en(r), s = A(i), a = y(A(s), 2), l = y(A(a), 4), o = he(l);
  E(a), E(s);
  var c = y(s, 2), d = A(c), p = y(d, 2), h = y(p, 2), _ = y(h, 6), g = A(_), b = y(g, 2), u = A(b), m = y(u, 2), w = y(m, 2);
  Ce(6), E(b), E(_), E(c), E(i);
  var M = y(i, 10), $ = y(A(M), 2), S = y(A($), 10), G = y(S, 2), W = y(G, 2);
  E($);
  var j = y($, 2), oe = A(j), _e = y(oe, 2), fe = y(_e, 2), ye = y(fe, 2), te = y(ye, 2);
  E(j), Ce(6), E(M), pe(() => {
    var k;
    return ce(o, `v${(k = v(n)) !== null && k !== void 0 ? k : ""}`);
  }), q("click", d, () => {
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
  }), q("click", u, () => {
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
var Ad = /* @__PURE__ */ U('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), Cd = /* @__PURE__ */ U('<div class="settings-nav-root" style="display: contents"></div>');
function Pd(e, t) {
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
    } catch (a) {
    }
  }
  var i = Cd();
  Yt(i, 21, () => n, (s) => s.id, (s, a) => {
    var l = Ad(), o = A(l), c = he(o, !0), d = y(o, 2), p = A(d), h = he(p, !0), _ = y(p, 2), g = he(_, !0);
    E(d), Ce(2), E(l), pe(() => {
      Je(l, "data-category", v(a).id), Je(l, "aria-label", v(a).ariaLabel), ce(c, v(a).icon), ce(h, v(a).name), ce(g, v(a).subtitle);
    }), q("click", l, () => r(v(a).id)), H(s, l);
  }), E(i), H(e, i), rn();
}
sn(["click"]);
var Id = /* @__PURE__ */ U(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function Ld(e) {
  function t() {
    var _;
    const g = window;
    (_ = g.openMcpServersModal) === null || _ === void 0 || _.call(g);
  }
  var n = Id(), r = y(en(n), 2), i = A(r), s = y(A(i), 2), a = A(s), l = y(A(a), 2), o = A(l);
  o.value = o.__value = "tavily";
  var c = y(o);
  c.value = c.__value = "serper", E(l), E(a), Ce(8), E(s), E(i);
  var d = y(i, 2), p = y(A(d), 2), h = A(p);
  Ce(4), E(p), E(d), E(r), q("click", h, t), H(e, n);
}
sn(["click"]);
var Nd = /* @__PURE__ */ U('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Bd(e) {
  var t = Nd();
  Ce(2), H(e, t);
}
var Od = /* @__PURE__ */ U('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function Rd(e) {
  var t = Od();
  Ce(2), H(e, t);
}
var qd = /* @__PURE__ */ U('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function jd(e) {
  var t = qd();
  Ce(2), H(e, t);
}
var Gl = class {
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
    const a = Promise.resolve().then(() => i.handler(t)).then((c) => ({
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
function Dd(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Jl(e) {
  const t = Dd(String(e));
  let n = 0;
  const r = () => t[n], i = () => t[n++];
  function s() {
    const p = r();
    if (p === "(") {
      i();
      const _ = c();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return _;
    }
    if (p === void 0 || !/^[0-9.]+$/.test(p)) throw new Error(`Token lạ: ${p}`);
    i();
    const h = Number(p);
    if (!Number.isFinite(h)) throw new Error("Số không hợp lệ");
    return h;
  }
  function a() {
    return r() === "-" ? (i(), -a()) : r() === "+" ? (i(), a()) : l();
  }
  function l() {
    const p = s();
    return r() === "^" ? (i(), Math.pow(p, a())) : p;
  }
  function o() {
    let p = a();
    for (; r() === "*" || r() === "/" || r() === "%"; ) {
      const h = i(), _ = a();
      h === "*" ? p *= _ : h === "/" ? p /= _ : p %= _;
    }
    return p;
  }
  function c() {
    let p = o();
    for (; r() === "+" || r() === "-"; ) {
      const h = i(), _ = o();
      p = h === "+" ? p + _ : p - _;
    }
    return p;
  }
  const d = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return d;
}
function Hl(e = {}) {
  const t = new Gl();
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
      value: Jl(n)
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
      var s, a, l, o;
      return {
        text: ((s = i.item) === null || s === void 0 ? void 0 : s.text) || "",
        title: ((a = i.item) === null || a === void 0 ? void 0 : a.title) || ((l = i.item) === null || l === void 0 ? void 0 : l.docName) || "",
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
  ToolRegistry: Gl,
  createDefaultRegistry: Hl,
  safeCalc: Jl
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
function Wl(e) {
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
  const a = s.action === "final" || s.action === "tool" ? s.action : void 0, l = s.name || s.tool;
  return !a && !l && !s.answer ? null : {
    action: a,
    name: l,
    arguments: s.arguments || s.args || s.input || {},
    answer: (t = s.answer) !== null && t !== void 0 ? t : s.response
  };
}
async function zl(e = {}) {
  const { goal: t, llm: n, registry: r, maxSteps: i = 50, onStep: s, systemPrompt: a, history: l = [] } = e;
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
  const o = typeof r.list == "function" ? r.list() : [], c = a || Ds(o), d = [];
  let p = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), h = 0;
  for (let g = 1; g <= Math.max(1, i); g++) {
    const b = `${c}

${p}`;
    let u;
    try {
      u = await n(b);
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
    const m = Wl(u);
    if (!m) {
      if (h++, p += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, h >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: d,
        rawReply: u
      };
      continue;
    }
    if (m.action === "final" || m.action !== "tool" && m.answer) {
      var _;
      const S = (_ = m.answer) !== null && _ !== void 0 ? _ : "";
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
    const w = m.name;
    if (!w) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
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
    if (d.push($), s == null || s($, { goal: t }), p += `
Kết quả công cụ [${w}]: ${JSON.stringify(M).slice(0, 4e3)}`, h >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: d
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${i} bước mà chưa kết luận`,
    steps: d
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: Ds,
  extractJsonAction: Wl,
  runAgent: zl,
  ...window.JarvisAgent || {}
});
var Fl = "jarvis_mcp_servers";
function Ks() {
  try {
    const e = localStorage.getItem(Fl), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Vl(e) {
  try {
    return localStorage.setItem(Fl, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Kd(e = {}) {
  const { getClient: t } = e, n = Ks();
  if (!n.length) return null;
  let r = null;
  const i = () => (r || (r = (async () => {
    let s = null;
    return t || ({ McpClient: s } = await import("./mcp-client-DAPmEDQy.js")), n.map((a) => {
      const l = t ? t(a) : new s(a);
      return {
        name: a.name || a.url,
        client: l
      };
    });
  })()), r);
  return {
    list: async () => {
      const s = [];
      for (const { name: a, client: l } of await i()) try {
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
      for (const { client: o } of await i()) try {
        return await o.callTool(s, a);
      } catch (c) {
        l = c;
      }
      throw l || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${s}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: Ks,
  saveMcpServers: Vl,
  createMcpHandlers: Kd
});
function Ta(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? ct(Nu, { target: t }) : null;
}
function $a(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? ct(Qu, { target: t }) : null;
}
function Ea(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? ct($d, { target: t }) : null;
}
function Ma(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? ct(Md, { target: t }) : null;
}
function Li(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const r = ct(Pd, { target: t });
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
    const s = ct(Ld, { target: t });
    t.dataset.svelteSettingsTools = "1";
    try {
      var r, i;
      (r = (i = window).initCollapsibleSections) === null || r === void 0 || r.call(i);
    } catch (a) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsTools, console.error("[SvelteIsland] SettingsToolsPage mount failed:", s), null;
  }
}
function Gd(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = ct(Bd, { target: t });
    t.dataset.svelteSettingsChatLive = "1";
    try {
      var r, i;
      (r = (i = window).initCollapsibleSections) === null || r === void 0 || r.call(i);
    } catch (a) {
    }
    return s;
  } catch (s) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsChatLive, console.error("[SvelteIsland] SettingsChatLivePage mount failed:", s), null;
  }
}
function Bi(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = ct(Rd, { target: t });
    t.dataset.svelteSettingsMemoryData = "1";
    try {
      var r, i;
      (r = (i = window).initCollapsibleSections) === null || r === void 0 || r.call(i);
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
function Oi(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = ct(jd, { target: t });
    t.dataset.svelteSettingsSystem = "1";
    try {
      var r, i;
      (r = (i = window).initCollapsibleSections) === null || r === void 0 || r.call(i);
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
function Aa(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = ct(pd, { target: t });
  let r = ve.state.rightPanelOpen;
  const i = (s = !1) => {
    const a = ve.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", ve.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", a), t.setAttribute("aria-hidden", a ? "false" : "true");
    }, o = a !== r;
    if (r = a, s && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(l);
        return;
      } catch (d) {
      }
    }
    l();
  };
  return i(!1), Kl(() => i(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const s = ve.state.rightPanelOpen;
      r.setAttribute("aria-pressed", s ? "true" : "false"), r.classList.toggle("active", s);
    };
    r.addEventListener("click", () => ve.toggleRightPanel()), Kl(i), i();
  };
  bd(), window.__jarvisIslandReady = !1, window.appConfirm = (r) => wa("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => wa("prompt", String(r != null ? r : ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => ve.toggleRightPanel(),
    setRightPanelOpen: (r) => ve.setRightPanelOpen(r),
    setRightPanelWidth: (r) => ve.setRightPanelWidth(r),
    setPanelTab: (r) => ve.setPanelTab(r),
    setComposerSending: (r) => ve.setComposerSending(r),
    pushAgentTrace: (r) => ve.pushAgentTrace(r),
    clearAgentTrace: () => ve.clearAgentTrace(),
    getSnapshot: () => Fu()
  }, window.mountJarvisIsland = Ta, window.mountJarvisComposer = $a, window.mountJarvisSidePanel = Aa, window.mountJarvisSidebar = Ea, window.mountJarvisChatView = Ma, window.mountJarvisSettingsNav = Li, window.mountJarvisSettingsTools = Ni, window.mountJarvisSettingsChatLive = Gd, window.mountJarvisSettingsMemoryData = Bi, window.mountJarvisSettingsSystem = Oi;
  const e = Hl({
    ragSearch: (r, i) => {
      var s, a, l;
      return (s = (a = window.JarvisRAG) === null || a === void 0 || (l = a.searchSimilar) === null || l === void 0 ? void 0 : l.call(a, r, i)) !== null && s !== void 0 ? s : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var r;
        const i = (r = window.JarvisMcpTools) === null || r === void 0 ? void 0 : r.createMcpHandlers();
        return i ? i.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (r, i) => {
        var s;
        const a = (s = window.JarvisMcpTools) === null || s === void 0 ? void 0 : s.createMcpHandlers();
        return a ? a.call(r, i) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (r, i) => e.execute(r, i),
    runAgent: (r) => zl({
      registry: e,
      ...r
    }),
    systemPrompt: () => Ds(e.list()),
    mcpServers: () => Ks(),
    setMcpServers: (r) => Vl(r)
  };
  const t = () => {
    const r = [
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
        Li();
      }],
      ["SettingsToolsPage", () => {
        Ni();
      }],
      ["SettingsMemoryDataPage", () => {
        Bi();
      }],
      ["SettingsSystemPage", () => {
        Oi();
      }]
    ];
    for (const [i, s] of r) try {
      s();
    } catch (a) {
      console.error("[SvelteIsland] mount failed:", i, a);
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
        Li(), Ni(), Bi(), Oi();
      } catch (s) {
        console.error("[SvelteIsland] Settings lazy mount failed:", s);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Ma as mountJarvisChatView,
  $a as mountJarvisComposer,
  Ta as mountJarvisIsland,
  Gd as mountJarvisSettingsChatLive,
  Bi as mountJarvisSettingsMemoryData,
  Li as mountJarvisSettingsNav,
  Oi as mountJarvisSettingsSystem,
  Ni as mountJarvisSettingsTools,
  Aa as mountJarvisSidePanel,
  Ea as mountJarvisSidebar
};
