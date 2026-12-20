var rs = Array.isArray, za = Array.prototype.indexOf, Fn = Array.prototype.includes, Xr = Array.from, Ks = Object.keys, Yr = Object.defineProperty, dn = Object.getOwnPropertyDescriptor, Ha = Object.getOwnPropertyDescriptors, Ml = Object.prototype, Fa = Array.prototype, is = Object.getPrototypeOf, Ds = Object.isExtensible, mn = () => {
};
function Va(e) {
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
function or(e) {
  "@babel/helpers - typeof";
  return or = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, or(e);
}
function Ua(e, t) {
  if (or(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (or(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Xa(e) {
  var t = Ua(e, "string");
  return or(t) == "symbol" ? t : t + "";
}
function re(e, t, n) {
  return (t = Xa(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var hi, Mv = 1 << 24, Pt = 1024, It = 2048, Je = 4096, ss = 8192, Cl = 16384, ls = 32768, Oi = 1 << 25, Qr = 65536, Av = 1 << 17, Cv = 1 << 18, Vn = 1 << 19, Ya = 1 << 20, wn = 1 << 25, Gs = 1 << 21, as = 1 << 22, kn = 1 << 23, Qa = 1 << 27, Tn = 1 << 26, Tr = /* @__PURE__ */ Symbol("$state"), Pl = /* @__PURE__ */ Symbol("component"), Za = /* @__PURE__ */ Symbol("legacy props"), eo = /* @__PURE__ */ Symbol("proxy path"), Li = /* @__PURE__ */ Symbol("attributes"), Ri = /* @__PURE__ */ Symbol("class"), to = /* @__PURE__ */ Symbol("style"), Er = /* @__PURE__ */ Symbol("text"), lr = /* @__PURE__ */ Symbol("form reset");
var qi = new class extends Error {
  constructor(...t) {
    super(...t), re(this, "name", "StaleReactionError"), re(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), no = !!(!((hi = globalThis.document) === null || hi === void 0) && hi.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var ro = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, nn = {}, Ae = /* @__PURE__ */ Symbol("uninitialized");
function io() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function so(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function Zr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function lo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var U = !1;
function ct(e) {
  U = e;
}
var le;
function Xe(e) {
  if (e === null)
    throw Zr(), nn;
  return le = e;
}
function ei() {
  return Xe(/* @__PURE__ */ Nt(le));
}
function A(e) {
  if (U) {
    if (/* @__PURE__ */ Nt(le) !== null)
      throw Zr(), nn;
    le = e;
  }
}
function nt(e = 1) {
  if (U) {
    for (var t = e, n = le; t--; ) n = /* @__PURE__ */ Nt(n);
    le = n;
  }
}
function Or(e = !0) {
  for (var t = 0, n = le; ; ) {
    if (Ot(n) === 8) {
      var r, i = (r = Cn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Nt(n);
    e && ws(n), n = s;
  }
}
function os(e) {
  var t;
  if (!e || Ot(e) !== 8)
    throw Zr(), nn;
  return (t = Cn(e)) !== null && t !== void 0 ? t : "";
}
function Il(e) {
  return e === this.v;
}
function Bl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Nl(e) {
  return !Bl(e, this.v);
}
function Ol(e) {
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
function Ll() {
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
var ae = !1, us = !1;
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
    if (rs(e)) {
      var a = Array(e.length);
      t.set(e, a), i !== null && t.set(i, a);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (a[o] = Mr(c, t, n, r, null, s));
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
var pn = [];
function Rl() {
  var e = pn;
  pn = [], Va(e);
}
function rn(e) {
  if (pn.length === 0 && !ar) {
    var t = pn;
    queueMicrotask(() => {
      t === pn && Rl();
    });
  }
  pn.push(e);
}
function bo() {
  for (; pn.length > 0; ) Rl();
}
var yo = ~(It | Je | Pt);
function Ge(e, t) {
  e.f = e.f & yo | t;
}
function gr(e) {
  (e.f & 512) !== 0 || e.edges === null ? Ge(e, Pt) : Ge(e, Je);
}
var Te = null;
function zn(e) {
  Te = e;
}
function En(e, t = !1, n) {
  Te = {
    p: Te,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: te,
    l: us && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function Mn(e) {
  var t = Te, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) sa(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Te = t.p, 0)
    var i;
  return cs(e);
}
function cs(e = {}) {
  return Yr(e, Pl, { value: !0 }), e;
}
function mr() {
  return !us || Te !== null && Te.l === null;
}
var x = null;
function ql(e) {
  x = e;
}
var Lr = 0, Ar = [];
function Ut(e) {
  var t = x;
  return x = e, Lr += 1, U && e !== null && (ct(!1), Ar.push(Lr)), t;
}
function Xt(e) {
  Ar[Ar.length - 1] === Lr && (Ar.pop(), ct(!0)), Lr -= 1, x = e;
}
function jl(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function vs(e, t) {
  jl(e, t), t.add(e);
}
function Q(e, t, n) {
  jl(e, t), t.set(e, n);
}
function P(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function se(e, t, n) {
  return e.set(P(e, t), n), n;
}
function f(e, t) {
  return e.get(P(e, t));
}
function ko(e, t, n, r) {
  var i = te, s = t.map(mr() ? fs : Dl);
  if (!ae) {
    r(s);
    return;
  }
  var l = e.filter((v) => !v.settled);
  if (l.length > 0) {
    var a = So(), o = Kl();
    (l.length === 1 ? l[0].promise : Promise.all(l.map((v) => v.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(l[0].run.get_batch());
        try {
          c();
        } catch (v) {
          At(v, i);
        }
        ji();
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
      ii(() => {
        for (var h of v) if (Eo(h)) {
          d(h);
          return;
        }
        p !== null ? B.revalidate_branch(p) : p = it(() => {
          try {
            r([...s, ...v]);
          } catch (_) {
            At(_, i);
          }
        });
      }, Qr);
    }
  }
}
function So() {
  var e = te, t = Z, n = Te, r = B, i = ke ? x : null;
  if (0) var s;
  return function(a = r) {
    Bt(e), vt(t), zn(n), ke && ql(i), a !== null && (e.f & 16384) === 0 && ut(a).activate();
  };
}
var xo = !1;
function ji(e = !0) {
  xo = !1, Bt(null), vt(null), zn(null), ke && ql(null), e && (B == null || B.deactivate());
}
var $o = null;
function Kl() {
  var e = te, t = e.b, n = ut(B);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), ut(n).decrement(e);
  };
}
function ut(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function fs(e) {
  var t = 2 | It;
  return te !== null && (te.f |= Vn), {
    ctx: Te,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Il,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ae,
    wv: 0,
    parent: te,
    ac: null
  };
}
var $t = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function To(e, t, n, r) {
  var i = fr(Ae);
  i.f |= as;
  var s = /* @__PURE__ */ new Set(), l = $o, a = l && B, o = l && [];
  function c(v = !1) {
    var p = o;
    if (p !== null) {
      o = v ? null : [], v && (a = null);
      for (const h of p) h();
    }
  }
  return hu(() => {
    var v, p = te, h = Al();
    try {
      var _ = e();
      if (_ === Ae) return;
      var g = Promise.resolve(_), w = Ie == null ? void 0 : Ie.signal;
      g.then((T) => {
        ji(), w != null && w.aborted || h.resolve(T);
      }, (T) => {
        ji(), !(w != null && w.aborted || T === qi && l === null) && h.reject(T === qi ? $t : T);
      });
    } catch (T) {
      h.reject(T);
    }
    var u = B, m = Kl();
    (v = u.async_deriveds.get(p)) === null || v === void 0 || v.reject($t), s.add(h), u.async_deriveds.set(p, h);
    const b = (T, $ = void 0) => {
      if (o !== null && $ !== $t) {
        var q;
        if ((q = a) !== null && q !== void 0 || (a = u), ut(u) !== ut(a)) {
          o.push(() => {
            var z = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== h : !ut(u).linked);
            b(T, z ? $t : $);
          });
          return;
        }
      }
      if (m(), s.delete(h), $) {
        if (o !== null && a !== null && (s.size > 0 || $ === $t) && ut(a) === ut(u) && ut(u).async_deriveds.get(p) === h) {
          a = null, c();
          return;
        } else if ($ === $t) return;
      }
      var H = i.equals(T) && !$ && (i.f & 8388608) === 0;
      ut(u).capture(i, $ != null ? $ : T, H, !!$), l !== null && (l.switch(u), l.continued.push(() => c(!0)), l = null), r == null || r($), r = void 0;
    };
    h.promise.then(b, (T) => b(null, T || "unknown"));
  }), ks(() => {
    r == null || r($t), r = void 0;
    for (const v of s) v.reject($t);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function Eo(e) {
  var t;
  return ((t = R == null ? void 0 : R.get(e)) !== null && t !== void 0 ? t : e).v === Ae;
}
// @__NO_SIDE_EFFECTS__
function pt(e) {
  const t = /* @__PURE__ */ fs(e);
  return ae || fa(t), t;
}
// @__NO_SIDE_EFFECTS__
function Dl(e) {
  const t = /* @__PURE__ */ fs(e);
  return t.equals = Nl, t;
}
function Mo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) ze(t[n]);
  }
}
function ti(e) {
  var t = te, n = e.parent;
  if (!Rt && n !== null && e.v !== Ae && (n.f & 24576) !== 0)
    return io(), gr(e), e.v;
  Bt(n);
  var r = vr;
  try {
    return Mo(e), ga(e);
  } finally {
    Bt(t);
  }
}
function ur(e) {
  var t = e;
  if (ai(t)) {
    var n = ce == null ? void 0 : ce.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && Hr(r.deps, r.dv) ? (n.delete(t), ba(t, r)) : ti(t);
  }
}
function Rr(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Pe !== null && (e.f & 512) === 0 && (n = bu(e), n !== void 0))
    return n;
  var r = hr, i = ce, s = R.get(e), l = s != null ? s : e, a = s === void 0 ? (e.f & Tn) !== 0 : s.assigned, o = i.get_record(e);
  if (a && !Es((o != null ? o : e).deps, l.wv)) n = l;
  else if (o !== void 0 && Hr(o.deps, o.dv)) n = o;
  else if (s === void 0 && !a && e.dv !== null && Hr(e.deps, e.dv)) n = e;
  else {
    var c, v;
    ti(e), n = (c = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Pe !== null && yu(e, n, r), n;
}
function Ao(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), As(n), n.fn !== null && (n.teardown = mn), Cs(n), xs(n);
    }
  }
}
function Gl(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Hn(t);
}
var Wl, qe = null, hn = null, B = null, Cr = null, ee = null;
function Ki(e) {
  ee = e;
}
function ni(e) {
  var t = ee = {
    reverted_values: new Map(ee == null ? void 0 : ee.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: ee
  };
  for (const [n, r] of e != null ? e : []) t.reverted_values.set(n, r);
  return t;
}
function Jl(e) {
  for (var t = ee; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var R = null, Se = null, ce = null, Di = null, Pr = /* @__PURE__ */ new Set(), Sn = /* @__PURE__ */ new Set(), ar = !1, cr = null, qr = null, zl = 0;
var vn = null, pi = 0, Co = 1, jr = null, Gi = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap(), Ue = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), Dn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakMap(), er = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakSet(), Yt = class Hl {
  constructor() {
    vs(this, W), re(this, "id", Co++), re(this, "started", !1), re(this, "linked", !0), re(this, "prev", null), re(this, "next", null), re(this, "async_deriveds", /* @__PURE__ */ new Map()), re(this, "current", /* @__PURE__ */ new Map()), re(this, "previous", /* @__PURE__ */ new Map()), re(this, "records", null), re(this, "folded", []), Q(this, Gi, /* @__PURE__ */ new Map()), Q(this, _i, /* @__PURE__ */ new Map()), Q(this, Ue, /* @__PURE__ */ new Map()), Q(this, Jt, []), Q(this, rr, null), Q(this, Ht, /* @__PURE__ */ new Map()), Q(this, Gt, []), Q(this, Dn, /* @__PURE__ */ new Set()), Q(this, qn, /* @__PURE__ */ new Set()), re(this, "is_fork", !1), re(this, "merged", null), re(this, "merge_requests", /* @__PURE__ */ new Set()), Q(this, gi, !1), Q(this, er, !1), hn === null ? qe = hn = this : (hn.next = this, this.prev = hn), hn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (P(W, this, ir).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ae) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (P(W, this, ir).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!ae) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || P(W, this, ir).call(this, n)) return !1;
    for (var r = qe; r !== null; r = r.next)
      if (!(r !== this && !f(gi, r))) {
        for (const i of f(Ue, r).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    f(Dn, this).add(t), f(qn, this).delete(t);
  }
  unskip_effect(t) {
    (f(Dn, this).delete(t) || !f(qn, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => f(Dn, n).has(t)))) && this.revalidate_branch(t), f(qn, this).add(t);
  }
  unskip_new_effect(t) {
    f(qn, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & 24576) === 0 && !P(W, this, ir).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, Je), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, s = null) {
    var l = this.previous.get(t), a = jo(this, t);
    l === void 0 && (l = a == null ? void 0 : a.previous.get(t), l === void 0 && (t.v !== Ae || (t.f & 4194306) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & kn) !== 0,
      assigned: (t.f & Tn) !== 0
    }), l !== void 0 && this.previous.set(t, l)), Rt ? Jl(t) : l !== void 0 && (ee == null || ee.reverted_values.set(t, l), ee == null || ee.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : Ts(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & as) !== 0
    };
    if (this.current.set(t, o), Ir) {
      var c;
      ((c = Wt) !== null && c !== void 0 ? c : Wt = /* @__PURE__ */ new Set()).add(t);
    }
    R == null || R.set(t, o), r && li(), Se == null || Se.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && Ko(t, o), r || (vn = null, pi = 0, this.mark(t, It, s), vn = null, Qs && vr.size > 0 && Wo === 0 && Jo());
  }
  deactivate() {
    B = Cr = R = Se = ce = null;
  }
  flush() {
    var t = ni(this.previous);
    try {
      if (P(W, this, Js).call(this), Pr.size > 0) for (const n of Pr)
        Pr.delete(n), n.linked && !f(er, n) && P(W, n, Js).call(n);
    } finally {
      zl = 0, Di = null, cr = null, qr = null, ee = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    P(W, this, Ul).call(this, f(_i, this));
    for (const n of this.async_deriveds.values()) n.reject($t);
    P(W, this, Dr).call(this), (t = f(rr, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ae && (se(gi, this, !0), P(W, this, Oo).call(this), this.linked && this.prev !== null && P(W, this, Lo).call(this));
  }
  increment(t) {
    var n;
    if (ae) {
      var r = (n = f(Ue, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Ue, this).set(t, r + 1);
    }
  }
  decrement(t) {
    ae && (f(Jt, this).push(t), !f(er, this) && (se(er, this, !0), rn(() => {
      se(er, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(Gi, this).set(t, ot != null && ot.size ? ot : null);
  }
  ondiscard(t) {
    f(_i, this).set(t, ot != null && ot.size ? ot : null);
  }
  settled() {
    var t;
    return ((t = f(rr, this)) !== null && t !== void 0 ? t : se(rr, this, Al())).promise;
  }
  static ensure() {
    if (B === null) {
      const t = B = new Hl();
      Cr === null && !ar && rn(() => {
        t.started || t.flush();
      });
    }
    return B;
  }
  activate() {
    if (B = this, ce = this, jr !== this.id && (jr = null), !ae) {
      R = Se = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      R = Se = null;
      return;
    }
    R = new Map(this.current), Se = /* @__PURE__ */ new Map();
    for (let t = qe; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && P(W, t, Vl).call(t, this)) this.folded.push(t);
        else for (const [n, r] of t.previous) !R.has(n) && ((n.f & 2) !== 0 || !n.equals(r.v)) && R.set(n, r);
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
      if (pi += l, pi > 1e5 && vn === null && (vn = /* @__PURE__ */ new Set()), vn !== null) {
        if (vn.has(t)) return;
        vn.add(t);
      }
      for (var a = 0; a < l; a++) {
        var o = i[a], c = o.f;
        if (!(!s && o === te)) {
          var v = (c & It) === 0;
          if (Qs && (c & 131072) !== 0)
            this.is_fork || (v && Ge(o, n), vr.add(o));
          else if ((c & 2) !== 0) {
            v && Ge(o, n);
            var p = o;
            Se == null || Se.delete(p), this.mark(p, Je, r);
          } else if (v) {
            var h = o;
            (c & 16) !== 0 && tt !== null && (Ge(h, n), tt.add(h)), r !== null ? (Ge(h, n), r.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Di = t, ce !== null && ce !== this && t !== Z) {
      P(W, this, Kr).call(this, t, (t.f & 2097152) !== 0 ? n : Je);
      return;
    }
    if (Cr !== this && Z === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        P(W, this, Kr).call(this, t, Je);
        return;
      }
      n = Je;
    }
    P(W, this, Xl).call(this, t, n);
  }
};
Wl = Yt;
function Ws() {
  if (!ae) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Ue, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function ir(e) {
  return f(Dn, this).has(e) || (e.f & 33554432) !== 0 && !f(qn, this).has(e);
}
function Po() {
  var e = [];
  for (const i of f(Gt, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, n = !1; t.parent !== null; ) {
        t = t.parent;
        var r = t.f;
        if ((r & 96) !== 0) {
          if ((r & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= Pt;
        }
      }
      n || e.push(t);
    }
  return se(Gt, this, []), e;
}
function Js() {
  for (var e = this; e !== null; ) e = P(W, e, Io).call(e);
}
function Io() {
  var e;
  if (B = Cr = this, f(Jt, this).length > 0) {
    for (const u of f(Jt, this)) {
      var t, n = (t = f(Ue, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Ue, this).delete(u) : f(Ue, this).set(u, n - 1);
    }
    f(Jt, this).length = 0;
  }
  if (ee == null || ee.derived_cache.clear(), ae && this.started && jr !== this.id && P(W, this, Fl).call(this, this.current.keys()), this.started = !0, jr = this.id, f(Ht, this).size > 0) {
    for (const [u, m] of f(Ht, this)) P(W, this, Xl).call(this, u, m);
    f(Ht, this).clear();
  }
  this.activate();
  for (var r = cr = [], i = [], s = qr = []; f(Gt, this).length > 0; ) {
    zl++ > 1e3 && (P(W, this, Dr).call(this), Ro());
    for (const u of P(W, this, Po).call(this)) try {
      P(W, this, Bo).call(this, u, r, i);
    } catch (m) {
      throw Wi(u, !0), P(W, this, Ws).call(this) || this.discard(), m;
    }
    if (f(Gt, this).length > 0) {
      for (const u of i) f(Gt, this).push(u);
      for (const u of r) f(Gt, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (B = null, s.length > 0) {
    var l = Wl.ensure();
    for (const u of s) (u.f & 1024) === 0 && l.schedule(u, Je);
  }
  if (cr = null, qr = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, ut).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, b) => m.id - b.id);
    if (this.merge_requests.clear(), u.length > 0) {
      P(W, this, On).call(this, i), P(W, this, On).call(this, r);
      for (var a = this, o = u.length; o--; ) {
        var c = u[o];
        c !== a && (P(W, c, zs).call(c, a), a = c);
      }
      return a;
    }
  }
  if (P(W, this, Ws).call(this)) {
    P(W, this, On).call(this, i), P(W, this, On).call(this, r);
    for (const u of f(Dn, this)) Wi(u);
    return s.length > 0 ? B : null;
  }
  const v = P(W, this, No).call(this);
  if (v)
    return P(W, this, On).call(this, i), P(W, this, On).call(this, r), P(W, v, zs).call(v, this), v;
  if (ae && Sn.size > 0)
    for (const u of Sn) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  P(W, this, Yl).call(this, !0), P(W, this, Ul).call(this, f(Gi, this));
  var p = Ir, h = Wt;
  try {
    Ir = !0;
    var _ = Fs(i);
    ke && Hs !== null && Hs(), Fs(r, _);
  } finally {
    Ir = p, Wt = h;
  }
  (e = f(rr, this)) === null || e === void 0 || e.resolve();
  var g = B;
  if (f(Ue, this).size === 0 && (f(Gt, this).length === 0 || g !== null) && P(W, this, Dr).call(this), ae && this.commit_writes(), g !== null && ee !== null)
    for (const [u, m] of ee.reverted_values) {
      var w;
      ((w = g.previous.get(u)) === null || w === void 0 ? void 0 : w.wv) !== m.wv && ee.reverted_values.delete(u);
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
            (i & 1024) !== 0 && Ge(a, Je), t.add(a);
            continue;
          }
          var s = a;
          n.has(s) || (n.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, Je));
        }
    }
  }
}
function Bo(e, t, n) {
  e.f ^= Pt;
  for (var r = e.first; r !== null; ) {
    var i = r.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || P(W, this, ir).call(this, r)) && r.fn !== null) {
      s ? r.f ^= Pt : (i & 4) !== 0 ? t.push(r) : ae && (i & 16777224) !== 0 ? n.push(r) : ai(r) && Hn(r);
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
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && P(W, this, Vl).call(this, e)) return e;
  return null;
}
function Vl(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function zs(e) {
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
  if (e.async_deriveds.clear(), f(Ue, e).size > 0) {
    for (const [o, c] of f(Ue, e)) {
      var l;
      f(Ue, this).set(o, ((l = f(Ue, this).get(o)) !== null && l !== void 0 ? l : 0) + c);
    }
    f(Ue, e).clear();
  }
  if (f(Jt, e).length > 0) {
    for (const o of f(Jt, e)) f(Jt, this).push(o);
    f(Jt, e).length = 0;
  }
  if (f(Ht, e).size > 0) {
    for (const [o, c] of f(Ht, e)) P(W, this, Kr).call(this, o, c);
    f(Ht, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, P(W, e, Dr).call(e);
}
function Kr(e, t) {
  (t === 2048 || f(Ht, this).get(e) !== 2048) && f(Ht, this).set(e, t);
}
function On(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (It | Je);
    r !== 0 && (P(W, this, Kr).call(this, n, n.dv === null ? Je : r), Ge(n, Pt));
  }
}
function Oo() {
  if (ae) {
    for (let i = qe; i !== null; i = i.next)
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
          r && e ? i.discard() : t.length > 0 && (P(W, i, Fl).call(i, t), Pr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Ul(e) {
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
        ee = t.parent;
      }
    }
  }), e.clear();
}
function Xl(e, t) {
  (e.f & 2048) === 0 && Ge(e, t), f(Gt, this).push(e);
}
function Yl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, l] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && zi(l) && !zi(s);
        if (e && !n && (ba(s, l), (s.f & 4194304) !== 0))
          for (let a = qe; a !== null; a = a.next) {
            var r;
            if (a !== this && !(!((r = a.records) === null || r === void 0) && r.has(s))) {
              var i;
              (i = a.async_deriveds.get(s)) === null || i === void 0 || i.reject($t);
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
    var e = this.prev, t = qe;
    e.next = this.next, this.next === null ? hn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = qe = this, this.id = t.id - 1;
  }
}
function Dr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? qe = t : e.next = t, t === null ? hn = e : t.prev = e, this.linked = !1, P(W, this, Yl).call(this);
  }
}
var Hs = null;
function ds(e) {
  var t = ar, n = ce !== B ? ce : null;
  ar = !0;
  try {
    var r;
    for (e && (ds(), r = e()); ; ) {
      if (bo(), B === null) return r;
      B.flush();
    }
  } finally {
    ar = t, ce = n;
  }
}
function Ro() {
  if (0) {
    var e;
    for (const r of B.current.keys()) {
      var t;
      for (const [i, s] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    vo();
  } catch (r) {
    At(r, Di);
  }
}
var Ir = !1, Wt = null, tt = null, ot = null;
function qo(e) {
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
    if ((i.f & 24576) === 0 && !(B != null && B.is_skipped(i)) && !qo(i) && ai(i)) {
      tt = /* @__PURE__ */ new Set();
      var s = dr;
      if (Hn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && aa(i), (tt == null ? void 0 : tt.size) > 0) {
        var l = ee;
        t !== null && ni(t);
        var a = ot;
        ot = new Map(t);
        try {
          for (const v of tt) {
            if ((v.f & 24576) !== 0 || B != null && B.is_skipped(v)) continue;
            const p = [v];
            let h = v.parent;
            for (; h !== null; )
              tt.has(h) && (tt.delete(h), p.push(h)), h = h.parent;
            for (let _ = p.length - 1; _ >= 0; _--) {
              const g = p[_];
              (g.f & 24576) !== 0 || B != null && B.is_skipped(g) || Hn(g);
            }
          }
        } finally {
          ot = a, tt == null || tt.clear(), ee = l;
        }
      }
      if (dr !== s && B !== null && Wt !== null) for (const v of Wt) {
        var o = B.current.get(v);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(v, o);
        }
      }
    }
    Wt == null || Wt.clear();
  }
  return tt = null, t;
}
function jo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Ko(e, t) {
  li(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | kn : e.f & ~kn, (e.f & 2) !== 0 && (e.f |= Tn, gr(e));
}
function Do(e) {
  var t = R, n = Se, r = ce;
  R = Se = ce = null;
  try {
    e();
  } finally {
    R = t, Se = n, ce = r;
  }
}
function Wi(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    Ge(e, Pt);
    for (var n = e.first; n !== null; )
      Wi(n, t), n = n.next;
  }
}
function Vs(e, t) {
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
var vr = /* @__PURE__ */ new Set();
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
function oe(e, t) {
  const n = fr(e, t);
  return fa(n), n;
}
// @__NO_SIDE_EFFECTS__
function hs(e, t = !1, n = !0) {
  const r = fr(e);
  if (t || (r.equals = Nl), us && n && Te !== null && Te.l !== null) {
    var i, s;
    ((s = (i = Te.l).s) !== null && s !== void 0 ? s : i.s = []).push(r);
  }
  return r;
}
function Br(e) {
  Z !== null && (!_t || (Z.f & 131072) !== 0) && mr() && (Z.f & 4325394) !== 0 && (wt === null || !wt.has(e)) && _o();
}
function I(e, t, n = !1) {
  return Br(e), tn(e, t, n);
}
function tn(e, t, n = !1) {
  let r = n ? Et(t) : t;
  return Gr(e, r, qr);
}
function Gr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = R == null ? void 0 : R.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Yt.ensure();
    if ((e.f & 67110914) === 2050 && ti(e), s.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || te !== null))
      var l, a, o;
    mr() && te !== null && (te.f & 1024) !== 0 && (te.f & 96) === 0 && (at === null ? mu([e]) : at.push(e));
  } else Rt && Jl(e);
  return t;
}
function Jo() {
  Do(zo);
}
function zo() {
  for (const e of vr) {
    (e.f & 1024) !== 0 && Ge(e, Je);
    let t;
    try {
      t = ai(e);
    } catch (n) {
      t = !0;
    }
    t && Hn(e);
  }
  vr.clear();
}
function Us(e) {
  tn(e, e.v + 1);
}
var Ho = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function mi(e) {
  var t;
  return ((t = R == null ? void 0 : R.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Xs(e) {
  var t, n = Rt && e.wv <= si ? ee == null ? void 0 : ee.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : R == null ? void 0 : R.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Et(e) {
  if (typeof e != "object" || e === null || Tr in e || Pl in e) return e;
  const t = is(e);
  if (t !== Ml && t !== Fa) return e;
  var n = /* @__PURE__ */ new Map(), r = rs(e), i = /* @__PURE__ */ oe(0), s = null, l = bn, a = (h) => {
    if (bn === l) return h();
    var _ = Z, g = bn;
    vt(null), nl(l);
    var w = h();
    return vt(_), nl(g), w;
  };
  r && n.set("length", /* @__PURE__ */ oe(e.length, s));
  var o = "";
  let c = !1;
  function v(h) {
    if (!c) {
      c = !0, o = h, Vs(i, `${o} version`);
      for (const [_, g] of n) Vs(g, Fo(o, _));
      c = !1;
    }
  }
  var p = (h, _) => a(() => {
    var g = _ != null && _.writable ? _.value : Ae, w = /* @__PURE__ */ oe(g, s);
    try {
      w.v = Et(g);
    } catch (u) {
    }
    return w;
  });
  return new Proxy(e, {
    defineProperty(h, _, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && ho(), Br(i);
      var w = n.get(_);
      return w === void 0 ? a(() => {
        var u = /* @__PURE__ */ oe(g.value, s);
        return n.set(_, u), u;
      }) : tn(w, g.value, !0), !0;
    },
    deleteProperty(h, _) {
      Br(i);
      var g = n.get(_);
      return g === void 0 && _ in h && (g = p(_, dn(h, _)), n.set(_, g)), g !== void 0 && (tn(g, Ae), Us(i)), !0;
    },
    get(h, _, g) {
      var w;
      if (_ === Tr) return e;
      var u = n.get(_), m = _ in h;
      if (u === void 0 && (!m || !((w = dn(h, _)) === null || w === void 0) && w.writable) && (u = a(() => {
        var T = Et(m ? h[_] : Ae), $ = /* @__PURE__ */ oe(T, s);
        return $;
      }), n.set(_, u)), u !== void 0) {
        var b = d(u);
        return b === Ae ? void 0 : b;
      }
      return Reflect.get(h, _, g);
    },
    getOwnPropertyDescriptor(h, _) {
      var g;
      (g = this.has) === null || g === void 0 || g.call(this, h, _);
      var w = Reflect.getOwnPropertyDescriptor(h, _), u = n.get(_);
      if (u !== void 0) {
        var m = d(u);
        if (m === Ae) return;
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
    has(h, _) {
      var g;
      if (_ === Tr) return !0;
      var w = n.get(_), u = w === void 0 && Reflect.has(h, _);
      return w !== void 0 || (te !== null || Z !== null) && (!u || !((g = dn(h, _)) === null || g === void 0) && g.writable) ? (w === void 0 && (w = a(() => {
        var m = u ? Et(h[_]) : Ae, b = /* @__PURE__ */ oe(m, s);
        return b;
      }), n.set(_, w)), d(w) !== Ae) : u;
    },
    set(h, _, g, w) {
      Br(i);
      var u = n.get(_), m = _ in h;
      if (r && _ === "length") for (var b = g; b < mi(u); b += 1) {
        var T = n.get(b + "");
        T === void 0 && b in h && (T = p(b + "", dn(h, b)), n.set(b + "", T)), T !== void 0 && tn(T, Ae);
      }
      var $ = dn(h, _);
      if (u === void 0)
        (!m || $ != null && $.writable) && (u = p(_, $), tn(u, Et(g)), n.set(_, u));
      else {
        m = mi(u) !== Ae;
        var q = a(() => Et(g));
        tn(u, q);
      }
      if ($ != null && $.set && $.set.call(w, g), !m) {
        if (r && typeof _ == "string") {
          var H = n.get("length"), z = Number(_);
          Number.isInteger(z) && z >= mi(H) && tn(H, z + 1);
        }
        Us(i);
      }
      return !0;
    },
    ownKeys(h) {
      d(i);
      var _ = Reflect.ownKeys(h).filter((u) => {
        var m = n.get(u);
        return m === void 0 || Xs(m) !== Ae;
      });
      for (var [g, w] of n) Xs(w) !== Ae && !(g in h) && _.push(g);
      return _;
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
var Ys, Vo;
var Ql = Ll, Zl = Ll;
function Uo() {
  if (Ys === void 0) {
    Ys = window, Vo = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ql = dn(t, "firstChild").get, Zl = dn(t, "nextSibling").get, Ds(e) && (e[Ri] = void 0, e[Li] = null, e[to] = void 0, e.__e = void 0), Ds(n) && (n[Er] = void 0);
  }
}
function Wr() {
  return x ? x.createText("") : document.createTextNode("");
}
function xn() {
  return x ? x.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
  return x ? x.getFirstChild(e) : Ql.call(e);
}
// @__NO_SIDE_EFFECTS__
function Nt(e) {
  return x ? x.getNextSibling(e) : Zl.call(e);
}
function C(e, t) {
  if (!U) return /* @__PURE__ */ Vt(e);
  var n = /* @__PURE__ */ Vt(le);
  if (n === null) n = bt(le, Wr());
  else if (t && Ot(n) !== 3) {
    var r = Wr();
    return An(n, r), Xe(r), r;
  }
  return t && gs(n), Xe(n), n;
}
function sn(e, t = !1) {
  if (!U) {
    var n = /* @__PURE__ */ Vt(e);
    return Yo(n) && Cn(n) === "" ? /* @__PURE__ */ Nt(n) : n;
  }
  if (t) {
    if (Ot(le) !== 3) {
      var r = Wr();
      return le && An(le, r), Xe(r), r;
    }
    gs(le);
  }
  return le;
}
function we(e, t = !1) {
  if (!U) return /* @__PURE__ */ Vt(e);
  var n = C(e, t);
  return A(e), n;
}
function k(e, t = 1, n = !1) {
  let r = U ? le : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ Nt(r);
  if (!U) return r;
  if (n) {
    if (Ot(r) !== 3) {
      var s = Wr();
      return r === null ? i && Qo(i, s) : An(r, s), Xe(s), s;
    }
    gs(r);
  }
  return Xe(r), r;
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
  return !ae && ot === null ? !1 : (te.f & ls) !== 0;
}
function ta(e, t, n) {
  return x ? x.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function $n() {
  return x ? x.createFragment() : document.createDocumentFragment();
}
function Xo(e = "") {
  return x ? x.createComment(e) : document.createComment(e);
}
function _s(e, t, n = "") {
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
function gs(e) {
  if (x || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ot(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Yo(e) {
  return x ? !!e && Ot(e) === 8 : e instanceof Comment;
}
function Ot(e) {
  if (e != null) {
    if (x) {
      const t = x.getNodeType(e);
      return ro[t];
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
function bt(e, t) {
  return x ? (x.insert(e, t, null), t) : e.appendChild(t);
}
function An(e, t) {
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
function ws(e) {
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
function Cn(e) {
  return x ? x.getText(e) : e.nodeValue;
}
function bs(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function tu(e, t) {
  if (x) {
    bs(x, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function nu(e, t) {
  if (x) {
    bs(x, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ri(e, t) {
  return x ? x.getAttribute(e, t) : e.getAttribute(t);
}
function ys(e, t) {
  if (x) {
    x.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Ji(e, t) {
  return x ? x.hasAttribute(e, t) : e.hasAttribute(t);
}
function ru(e, t) {
  x && Ol("innerHTML"), e.innerHTML = t;
}
function iu(e, t) {
  return x && Ol("importNode"), document.importNode(e, t);
}
function ia(e, t, n, r) {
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
  var t = te;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  At(e, t);
}
function At(e, t) {
  if (e === nn) throw e;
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
  te === null && (Z === null && co(e), uo()), Rt && oo(e);
}
function uu(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Lt(e, t) {
  var n = te;
  n !== null && (n.f & 8192) !== 0 && (e |= ss);
  var r = {
    ctx: Te,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | It | 512,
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
    cr !== null ? cr.push(r) : Yt.ensure().schedule(r, It);
  else if (t !== null) {
    try {
      Hn(r);
    } catch (a) {
      throw ze(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Qr));
  }
  if (i !== null && (i.parent = n, n !== null && uu(i, n), Z !== null && (Z.f & 2) !== 0 && (e & 64) === 0)) {
    var s, l = Z;
    ((s = l.effects) !== null && s !== void 0 ? s : l.effects = []).push(i);
  }
  return r;
}
function cu() {
  return Z !== null && !_t;
}
function ks(e) {
  const t = Lt(8, null);
  return Ge(t, Pt), t.teardown = e, t;
}
function De(e) {
  ou("$effect");
  var t = te.f;
  if (!Z && (t & 32) !== 0 && Te !== null && !Te.i) {
    var n, r = Te;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return sa(e);
}
function sa(e) {
  return Lt(4 | Ya, e);
}
var Qs = !1;
function vu(e) {
  Yt.ensure();
  const t = Lt(64 | Vn, e);
  return () => {
    ze(t);
  };
}
function fu(e) {
  Yt.ensure();
  const t = Lt(64 | Vn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Un(t, () => {
      ze(t), r(void 0);
    }) : (ze(t), r(void 0));
  });
}
function du(e) {
  return Lt(4, e);
}
function hu(e) {
  return Lt(as | Vn, e);
}
function Ss(e, t = 0) {
  return Lt(8 | t, e);
}
function me(e, t = [], n = [], r = []) {
  ko(r, t, n, (i) => {
    Lt(8, () => {
      e(...i.map(d));
    });
  });
}
function ii(e, t = 0) {
  var n = Lt(16 | t, e);
  return n;
}
function it(e) {
  return Lt(32 | Vn, e);
}
function la(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Rt, r = si, i = ee, s = Z;
    tl(!0), vt(null);
    try {
      t.call(null);
    } catch (l) {
      At(l, e.parent);
    } finally {
      tl(n, r), Ki(i), vt(s);
    }
  }
}
function xs(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    As(n);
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
  var n = !1, r = ke ? Ut(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (_u(e.nodes.start, e.nodes.end), n = !0), e.f |= Oi, xs(e, t && !n), Cs(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const l of i) l.stop();
    la(e);
  } finally {
    ke && Xt(r);
  }
  e.f ^= Oi, e.f |= Cl;
  var s = e.parent;
  s !== null && s.first !== null && aa(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function _u(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Nt(e);
    ws(e), e = n;
  }
}
function aa(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Un(e, t, n = !0) {
  var r = [];
  e.f |= 256, oa(e, r, !0);
  var i = () => {
    n && ze(e), t && t();
  }, s = r.length;
  if (s > 0) {
    var l = ee, a = () => {
      if (!--s) {
        var c = ee;
        try {
          l && (l.derived_cache.clear(), Ki(l)), i();
        } finally {
          l && Ki(c);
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
function Jr(e) {
  e.f &= -257, ua(e, !0);
}
function ua(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ss;
    var r = ae && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && Yt.ensure().schedule(e, Je);
    for (var i = e.first; i !== null; ) {
      var s = i.next, l = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      ua(i, l ? t : !1), i = s;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a) (o.is_global || t) && o.in();
  }
}
function $s(e, t) {
  if (e.nodes) {
    var n = ke ? Ut(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var s = r === i ? null : /* @__PURE__ */ Nt(r);
        bt(t, r), r = s;
      }
    } finally {
      ke && Xt(n);
    }
  }
}
var wi = null;
function Zs(e) {
  U && /* @__PURE__ */ Vt(e) !== null && ps(e);
}
var el = !1;
function ca() {
  el || (el = !0, ia(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[lr]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function zr(e) {
  var t = Z, n = te;
  vt(null), Bt(null);
  try {
    return e();
  } finally {
    vt(t), Bt(n);
  }
}
function gu(e, t, n, r = n) {
  e.addEventListener(t, () => zr(n));
  const i = e[lr];
  i ? e[lr] = () => {
    i(), r(!0);
  } : e[lr] = () => r(!0), ca();
}
var Rt = !1, si = 0;
function tl(e, t = dr) {
  Rt = e, si = t;
}
var va = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Z = null, _t = !1;
function vt(e) {
  Z = e;
}
var te = null;
function Bt(e) {
  te = e;
}
var wt = null;
function fa(e) {
  if (Z !== null && (!ae && (Z.f & 2097152) !== 0 || (Z.f & 2) !== 0)) {
    var t;
    ((t = wt) !== null && t !== void 0 ? t : wt = /* @__PURE__ */ new Set()).add(e);
  }
}
var xe = null, rt = 0, Ft = null, at = null;
function mu(e) {
  at = e;
}
var dr = 1, _n = 0, bn = _n;
function nl(e) {
  bn = e;
}
var Ct = 0, Pe = null, hr = 0;
function li() {
  Ct !== 0 && (Pe == null || Pe.clear(), hr++);
}
function wu() {
  Ct = 0, Pe = null;
}
function bu(e) {
  if (Pe !== null) {
    var t = Pe.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function yu(e, t, n) {
  Pe !== null && n === hr && Pe.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Ts(e = !1) {
  return e || li(), ++dr;
}
function da(e) {
  var t;
  return R === null ? (ur(e), e.wv) : (e.f & 2) !== 0 ? Rr(e).wv : ((t = R.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Hr(e, t) {
  if (e !== null) {
    if (Ct !== 0 && R !== null) {
      var n;
      Ct += t.length, Ct > 1e5 && ((n = Pe) !== null && n !== void 0 || (Pe = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (da(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Es(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (da(i) > t) return !0;
      continue;
    }
    var s = i;
    if (R === null ? ur(i) : s = Rr(i), s.wv > t) {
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
function ai(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Es(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = ha(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (R === null) {
      var s = Ct !== 0, l = hr;
      if (s && (Ct += i.length, Ct > 1e5)) {
        var a;
        if ((a = Pe) !== null && a !== void 0 || (Pe = /* @__PURE__ */ new Map()), (t & 512) === 0 && Pe.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var v = r[o];
        if (ur(v), v.wv !== i[o]) return !0;
      }
      s && (t & 514) === 2 && l === hr && (Pe == null || Pe.set(e, null));
    } else if (!Hr(r, i)) return !0;
  }
  return (t & 512) !== 0 && Ge(e, Pt), !1;
}
function pa(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!ae && wt !== null && wt.has(e)))
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      if ((s.f & 2) !== 0) {
        var l, a = s;
        if ((l = n) !== null && l !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), pa(a, t, n);
      } else t === s && B.schedule(t, n === void 0 ? It : Je);
    }
}
var Ie = null, yt = !1;
function ln(e) {
  yt && e && zr(() => e.abort(qi));
}
function Fr(e, t, n = !1) {
  if (!(!yt || !(t != null && t.ac))) {
    for (var r = qe; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === ce || Ms(B, r)))) return;
    }
    ln(t.ac), t.ac = null;
  }
}
function ku(e, t) {
  var n, r = B, i = (t & 2) !== 0;
  if (!(i && Rt)) {
    var s = r === null || !r.is_fork;
    Fr(e, ce == null || (n = ce.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? R === null || s && zi(e) : s) && ln(e.ac);
    for (var l = qe; l !== null; l = l.next) {
      var a;
      Ms(r, l) && Fr(e, (a = l.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function _a(e) {
  ln(e.ac), e.ac = Ie;
}
function zi({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function Ms(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (R === null || t.previous.size === 0 || e.folded.includes(t));
}
function As(e) {
  if (!yt || (e.f & 134217728) === 0) return !1;
  e.f ^= Qa, ln(e.ac), e.ac = null;
  for (var t = qe; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (ln(r.ac), r.ac = null);
  }
  return !0;
}
function Su(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ce !== null && ce === B;
}
function ga(e) {
  const t = B;
  var n = xe, r = rt, i = Ft, s = at, l = Z, a = wt, o = Te, c = _t, v = bn, p = e.f;
  xe = null, rt = 0, Ft = null, at = null, Z = (p & 96) === 0 ? e : null, wt = null, zn(e.ctx), _t = !1, bn = ++_n;
  var h = Ie;
  Ie = null, yt && (p & 134217728) !== 0 && ku(e, p);
  try {
    e.f |= Gs;
    var _ = e.fn, g = _();
    if (e.f |= ls, rl(e, p, g, !1), mr() && at !== null && !_t && (xe !== null || rt > 0) && (e.f & 6146) === 0) for (var w = 0; w < at.length; w++) pa(at[w], e);
    if (l !== null && l !== e) {
      if (_n++, l.deps !== null) for (let b = 0; b < r; b += 1) l.deps[b].rv = _n;
      if (n !== null) for (const b of n) b.rv = _n;
      at !== null && (s === null ? s = at : s.push(...at));
    }
    return g;
  } catch (b) {
    var u = b;
    try {
      u = au(b);
    } finally {
      rl(e, p, u, u === b);
    }
    return u;
  } finally {
    var m = Ie == null ? void 0 : Ie.signal;
    yt && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (B !== null) {
        const b = ut(t);
        b !== B && b.linked && !b.is_fork && B.merge_requests.add(b);
      }
    }), e.f ^= Gs, xe = n, rt = r, Ft = i, at = s, Z = l, wt = a, zn(o), _t = c, bn = v, Ie = h;
  }
}
function rl(e, t, n, r) {
  var i = e.deps, s = rt + (xe === null ? 0 : xe.length), l = e.dv;
  if ((e.f & 16384) !== 0) {
    ln(Ie);
    return;
  }
  if (yt && Ie !== null && (e.f & 134217728) === 0 && (ln(Ie), Ie = null), (t & 2) !== 0 && Rt) {
    for (var a = 0, o = 0; o < s; o++) {
      var c = o < rt ? i[o] : xe[o - rt];
      a = Math.max(a, $a(c));
    }
    va = {
      v: n,
      wv: a,
      e: r,
      assigned: (t & Tn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && R === null && qe !== null && qe.next !== null && wa(e, t), xe === null && R === null && l !== null && s === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < s; v++) l[v] = i[v].wv;
    l.length !== s && (l.length = s), (t & 2) !== 0 && ma(e, n, r), yt && (e.ac || Ie) && _a(e);
    return;
  }
  xu(e, t, s, n, r);
}
function ma(e, t, n) {
  var r = e.f & ~Tn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ts(!0), r = n ? r | kn : r & ~kn), e.f = r, gr(e);
}
function xu(e, t, n, r, i) {
  var s = Su(t);
  if (R !== null && (t & 2) !== 0) {
    var l = R.get(e);
    l !== void 0 && l.wv !== e.wv && (s = !0);
  }
  var a = e.deps, o = a;
  if (xe !== null || rt !== (a == null ? void 0 : a.length)) {
    var c;
    o = rt === 0 ? xe : a.slice(0, rt).concat((c = xe) !== null && c !== void 0 ? c : []);
  }
  for (var v = !s && R === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    v[p] = $u(h), R !== null && (t & 2) !== 0 && (v[p] !== h.wv || (h.f & 1026) === 2) && (s = !0);
  }
  v.length !== n && (v.length = n), !s && R !== null && (t & 2) !== 0 && wa(e, t);
  var _ = s || ya(e), g = cu() && (e.f & 512) !== 0, w = e.edges;
  if (s && w !== null) {
    if (xe !== null) {
      e.edges = w = w.slice();
      for (h of xe) if (!Fn.call(w, h)) {
        var u, m;
        w.push(h), g && ((m = (u = h).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!_ && w === a) {
    if (w !== null) for (p = rt; p < w.length; p++) Vr(e, w[p]);
    if (g && xe !== null) {
      var b, T;
      for (h of xe) ((T = (b = h).reactions) !== null && T !== void 0 ? T : b.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var $, q = new Set(o);
    if (_) for (var H = qe; H !== null; H = H.next) {
      var z, F;
      for (h of (z = (F = H.records) === null || F === void 0 || (F = F.get(e)) === null || F === void 0 ? void 0 : F.deps) !== null && z !== void 0 ? z : []) q.add(h);
    }
    var he = _ ? Array.from(q) : o;
    for (h of ($ = w) !== null && $ !== void 0 ? $ : []) q.delete(h) || Vr(e, h);
    if (g) {
      var be, ve;
      for (h of q) ((ve = (be = h).reactions) !== null && ve !== void 0 ? ve : be.reactions = []).push(e);
    }
    e.edges = he;
  }
  if (s) {
    var _e, X = ce;
    ((_e = X.records) !== null && _e !== void 0 ? _e : X.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: Tu(e, X, r, i),
      ac: Ie
    } : {
      deps: o,
      dv: v,
      ac: Ie
    });
  } else if (e.deps = o, e.dv = v, yt && (e.ac || Ie) && _a(e), (t & 2) !== 0) {
    var S;
    ma(e, r, i), ce == null || (S = ce.records) === null || S === void 0 || S.delete(e);
  }
}
function wa(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = yt ? e.ac : null, s = i !== null && B !== null && B.is_fork && !i.signal.aborted, l = qe; l !== null; l = l.next) {
      var a;
      if (l !== ce && !(!((a = l.records) === null || a === void 0) && a.has(e)) && (i === null || s || Ms(B, l))) {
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
  if (R === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = Se.get(e);
    return r !== void 0 ? r.wv : (n = Ft == null ? void 0 : Ft.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = R.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Tu(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Ts(!0);
}
function ba(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | kn : r.f & ~kn) & ~Tn, gr(r);
  }
  yt && ln(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function ya(e) {
  for (var t = qe; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Eu(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || ya(e))) {
    for (var r of t) (n === null || !Fn.call(n, r)) && Vr(e, r);
    e.edges = n;
  }
}
function ka(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  Fn.call(r, t) || r.push(t);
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
  if (n === null && (t.f & 2) !== 0 && (xe === null || !Fn.call(xe, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Se == null || Se.delete(s)), s.v !== Ae && gr(s), yt && As(s)) {
      var l;
      li(), Ge(s, It), s.dv = null;
      for (var a = qe; a !== null; a = a.next) (l = a.records) === null || l === void 0 || l.delete(s);
      Se == null || Se.delete(s);
    }
    Ao(s), Cs(s);
  }
}
function Cs(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Vr(e, t[n]);
}
function Hn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Ge(e, Pt);
    var n = te;
    te = e;
    var r = ke ? Ut(e.r) : null;
    if (0)
      var i, s, l;
    try {
      (t & 16777232) !== 0 ? pu(e) : xs(e), la(e);
      var a = ga(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = dr, 0)
        for (var o of e.edges) ;
    } finally {
      te = n, ke && Xt(r);
    }
  }
}
async function Mu() {
  if (ae) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), ds();
}
function d(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  wi == null || wi.add(e);
  var i = null;
  if (Z !== null && !_t && !(te !== null && (te.f & 16384) !== 0) && (wt === null || !wt.has(e))) {
    r = n && (e.f & 512) === 0 && (Z.f & 512) !== 0;
    var s = Z.deps;
    if ((Z.f & 2097152) !== 0)
      e.rv < _n && (e.rv = _n, xe === null && s !== null && s[rt] === e ? rt++ : xe === null ? xe = [e] : xe.push(e));
    else {
      i = Z;
      var l = Z.edges;
      (l === null || !Fn.call(l, e)) && (Z.edges = l === null ? [e] : [...l, e]), ka(e, Z);
    }
  }
  if (0) {
    if (!_t && ce === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !_t && tracing_expressions !== null && Z !== null && tracing_expressions.reaction === Z && !e.trace) {
      if (a)
        var o, c;
    }
  }
  if (Rt) {
    var v = xa(e);
    if (v !== void 0) {
      if (v.e) throw v.v;
      return v.v;
    }
  }
  var p;
  if (n) {
    var h = e, _ = (h.f & ls) === 0;
    if (r && (h.f |= 512), (t & 512) === 0 && !_ && Ct === 0) {
      Ct = 1;
      try {
        R === null ? ur(h) : p = Rr(h);
      } finally {
        wu();
      }
    } else R === null ? ur(h) : p = Rr(h);
    if (p !== void 0 && (h.f & 512) === 0 && Z !== null && !_t && (Z.f & 2097152) !== 0) {
      var g, w = ((g = Ft) !== null && g !== void 0 ? g : Ft = /* @__PURE__ */ new Map()).get(h);
      Ft.set(h, w === void 0 || w === p.wv ? p.wv : -1);
    }
    r && !_ && (Gl(h), Sa(h));
  } else R !== null && (p = R.get(e));
  if (i !== null && Au(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Au(e, t, n) {
  var r = ha(e), i = r.deps;
  r.dv !== null && (i === null || !Fn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function Sa(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ka(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Gl(t), Sa(t));
}
function xa(e) {
  var t, n, r, i = e.wv > si || ee == null ? void 0 : ee.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var s = e, l = (ee != null ? ee : ni()).derived_cache, a = l.get(s);
  if (a !== void 0) return a;
  var o = i != null ? i : R == null ? void 0 : R.get(s), c = o === void 0 ? (s.f & Tn) !== 0 : o.assigned, v = o === void 0 && !c ? s.dv : null, p = (t = s.deps) !== null && t !== void 0 ? t : [], h = c || v !== null, _ = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : p.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var g = 0; h && g < _; g++) {
    var w = $a(p[g]);
    h = v === null ? w <= o.wv : w === v[g];
  }
  return h ? a = o : (ti(s), a = va, o.wv < a.wv && !o.e && !a.e && s.equals.call(o, a.v) && (a.wv = o.wv)), l.set(s, a), a;
}
function $a(e) {
  var t, n;
  return ((t = (n = xa(e)) !== null && n !== void 0 ? n : R == null ? void 0 : R.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function oi(e) {
  var t = _t;
  try {
    return _t = !0, e();
  } finally {
    _t = t;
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
], Iv = [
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
], Bv = [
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
], Gn = /* @__PURE__ */ Symbol("events"), Nr = /* @__PURE__ */ Symbol("propagation stopped at"), Ta = /* @__PURE__ */ new Set(), Hi = /* @__PURE__ */ new Set();
function Nu(e, t, n, r = {}) {
  var i = x != null;
  function s(...l) {
    if (i) return zr(() => n == null ? void 0 : n.apply(this, l));
    var a = l[0];
    if (r.capture || Fi.call(t, a), r.capture || a[Nr] !== t) return zr(() => n == null ? void 0 : n.call(this, a));
  }
  return ia(t, e, s, r), s;
}
function Ou(e, t, n, r, i) {
  var s = {
    capture: r,
    passive: i
  }, l = Nu(e, t, n, s);
  x == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ks(() => {
    su(t, e, l, s);
  });
}
function L(e, t, n) {
  var r;
  ((r = t[Gn]) !== null && r !== void 0 ? r : t[Gn] = {})[e] = n;
}
function Xn(e) {
  for (var t = 0; t < e.length; t++) Ta.add(e[t]);
  for (var n of Hi) n(e);
}
var Sr = /* @__PURE__ */ new Map();
function Lu(e) {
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
          o === void 0 ? (c.addEventListener(s, Fi, { passive: l }), a.set(s, 1)) : a.set(s, o + 1);
        }
      }
    }
  };
  return n(Xr(Ta)), Hi.add(n), () => {
    for (var r of t) for (const l of [e, document]) {
      var i = Sr.get(l), s = i.get(r);
      --s == 0 ? (l.removeEventListener(r, Fi), i.delete(r), i.size === 0 && Sr.delete(l)) : i.set(r, s);
    }
    Hi.delete(n);
  };
}
var bi = null, yi = !1;
function Fi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Nr] === n)) {
    r || delete e[Nr];
    var i = n.ownerDocument, s = e.type, l = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], a = l[0] || e.target;
    bi = e, yi || (yi = !0, setTimeout(() => {
      yi = !1, bi = null;
    }));
    var o = 0, c = bi === e && e[Gn];
    if (c) {
      var v = l.indexOf(c);
      if (v !== -1 && (n === document || n === window)) {
        e[Gn] = n;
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
      var h = Z, _ = te;
      vt(null), Bt(null);
      try {
        for (var g, w = []; a !== null && a !== n; ) {
          try {
            var u, m = (u = a[Gn]) === null || u === void 0 ? void 0 : u[s];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (b) {
            g ? w.push(b) : g = b;
          }
          if (e.cancelBubble) {
            r || (e[Nr] = n);
            break;
          }
          o++, a = o < l.length ? l[o] : null;
        }
        if (g) {
          for (let b of w) queueMicrotask(() => {
            throw b;
          });
          throw g;
        }
      } finally {
        a = null, e[Gn] = n, delete e.currentTarget, vt(h), Bt(_);
      }
    }
  }
}
var Ln, ki = ((Ln = globalThis) === null || Ln === void 0 || (Ln = Ln.window) === null || Ln === void 0 ? void 0 : Ln.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Ru(e) {
  var t;
  return (t = ki == null ? void 0 : ki.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function qu(e) {
  var t = ta("template");
  return ru(t, Ru(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Jn(e, t) {
  var n = te;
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
      return Jn(le, null), le;
    r === void 0 && (r = qu(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Vt(r)));
    var s = iu(r, !0);
    return n ? Jn(/* @__PURE__ */ Vt(s), na(s)) : Jn(s, s), s;
  };
}
function ui() {
  if (U)
    return Jn(le, null), le;
  var e = $n(), t = Xo(""), n = xn();
  return bt(e, t), bt(e, n), Jn(t, n), e;
}
function J(e, t) {
  if (U) {
    var n = te;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = le), ei();
    return;
  }
  e !== null && An(e, t);
}
var ju = Qr | Vn, Ea = !1, Mt = /* @__PURE__ */ new WeakMap(), Vi = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), Re = /* @__PURE__ */ new WeakMap(), gt = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), mt = /* @__PURE__ */ new WeakMap(), Wn = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), $r = /* @__PURE__ */ new WeakMap(), $e = /* @__PURE__ */ new WeakSet(), Ku = class {
  constructor(e, t, n, r) {
    var i, s;
    vs(this, $e), re(this, "parent", void 0), re(this, "is_pending", !1), re(this, "transform_error", void 0), Q(this, Mt, void 0), Q(this, Vi, U ? le : null), Q(this, zt, void 0), Q(this, pr, void 0), Q(this, Re, void 0), Q(this, gt, null), Q(this, ht, null), Q(this, mt, null), Q(this, Wn, null), re(this, "local_pending_count", 0), Q(this, xr, !1), Q(this, $r, []), re(this, "effect_pending", null), re(this, "effect_pending_subscriber", null), se(Mt, this, e), se(zt, this, t), se(pr, this, (l) => {
      var a = te;
      a.b = this, a.f |= 128, n(l);
    }), this.parent = te.b, this.transform_error = (i = r != null ? r : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && i !== void 0 ? i : ((l) => l), se(Re, this, ii(() => {
      if (U) {
        const l = os(f(Vi, this));
        ei();
        const a = ae && l === "[!";
        if (l.startsWith("[?")) {
          const o = JSON.parse(l.slice(2));
          P($e, this, Gu).call(this, o);
        } else a ? P($e, this, Wu).call(this) : P($e, this, Du).call(this);
      } else P($e, this, Aa).call(this);
      if (ae && t.pending) return () => {
        Sn.delete(this);
      };
    }, ju)), U && se(Mt, this, le);
  }
  defer_effect(e) {
    f($r, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(gt, this));
  }
  reveal() {
    if (this.is_pending = !1, ae && Sn.delete(this), f(ht, this) && Un(f(ht, this), () => {
      se(ht, this, null);
    }), f(Wn, this)) {
      var e = ke ? Ut(f(Re, this).r) : null;
      try {
        An(f(Mt, this), f(Wn, this)), se(Wn, this, null);
      } finally {
        ke && Xt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f($r, this))
      Ge(t, It), e.push(t);
    f($r, this).length = 0;
  }
  update_effect_pending(e) {
    ae && (this.local_pending_count += e, !(!this.effect_pending || f(xr, this)) && (se(xr, this, !0), rn(() => {
      se(xr, this, !1), this.effect_pending && Gr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === nn || !Ea || !f(zt, this).onerror && !f(zt, this).failed) throw e;
    ae && (B != null && B.is_fork) ? (f(gt, this) && B.skip_effect(f(gt, this)), f(ht, this) && B.skip_effect(f(ht, this)), f(mt, this) && B.skip_effect(f(mt, this)), B.oncommit(() => {
      P($e, this, yn).call(this) || P($e, this, il).call(this, e);
    })) : P($e, this, il).call(this, e);
  }
};
function Du() {
  var e = U;
  try {
    se(gt, this, it(() => f(pr, this).call(this, f(Mt, this))));
  } catch (t) {
    e && ct(!0), this.error(t);
  }
}
function Gu(e) {
  const t = f(zt, this).failed, { reset: n, invoke_onerror: r } = P($e, this, Ma).call(this, e);
  rn(r), t && se(mt, this, it(() => {
    t(f(Mt, this), () => e, () => n);
  }));
}
function Ma(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!P($e, this, yn).call(this)) {
      if (t) {
        lo();
        return;
      }
      t = !0, n && go(), f(mt, this) !== null && Un(f(mt, this), () => {
        se(mt, this, null);
      }), P($e, this, Ps).call(this, () => {
        P($e, this, Aa).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!P($e, this, yn).call(this))
        try {
          var s, l;
          n = !0, (s = (l = f(zt, this)).onerror) === null || s === void 0 || s.call(l, e, r), n = !1;
        } catch (a) {
          At(a, f(Re, this) && f(Re, this).parent);
        }
    }
  };
}
function yn() {
  return (f(Re, this).f & (Cl | Oi)) !== 0;
}
function Wu() {
  const e = f(zt, this).pending;
  !ae || !e || (this.is_pending = !0, se(ht, this, it(() => e(f(Mt, this)))), rn(() => {
    if (!P($e, this, yn).call(this)) {
      var t = ke ? Ut(f(Re, this).r) : null, n = se(Wn, this, $n()), r = xn();
      bt(n, r);
      try {
        se(gt, this, P($e, this, Ps).call(this, () => it(() => f(pr, this).call(this, r))));
        var i = Yt.ensure();
        !ae || this.is_ready(i) ? this.reveal() : Sn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (l) {
          At(l, f(Re, this).parent);
        }
      } finally {
        ke && Xt(t);
      }
    }
  }));
}
function Aa() {
  try {
    this.local_pending_count = 0, se(gt, this, it(() => {
      f(pr, this).call(this, f(Mt, this));
    }));
    const n = ae ? f(zt, this).pending : void 0;
    var e = Yt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = se(Wn, this, $n());
      $s(f(gt, this), t), se(ht, this, it(() => n(f(Mt, this)))), Sn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Ps(e) {
  var t = te, n = Z, r = Te;
  Bt(f(Re, this)), vt(f(Re, this)), zn(f(Re, this).ctx);
  var i = ke ? Ut(f(Re, this).r) : null;
  try {
    return Yt.ensure(), e();
  } finally {
    Bt(t), vt(n), zn(r), ke && Xt(i);
  }
}
function il(e) {
  if (!Ea) return;
  ae && this.is_pending && (this.is_pending = !1, Sn.delete(this)), f(gt, this) && (ze(f(gt, this)), se(gt, this, null)), f(ht, this) && (ze(f(ht, this)), se(ht, this, null)), f(mt, this) && (ze(f(mt, this)), se(mt, this, null)), U && (Xe(f(Vi, this)), nt(), Xe(Or()));
  let t = f(zt, this).failed;
  const n = (r) => {
    if (P($e, this, yn).call(this)) return;
    const { reset: i, invoke_onerror: s } = P($e, this, Ma).call(this, r);
    s(), t && !P($e, this, yn).call(this) && se(mt, this, P($e, this, Ps).call(this, () => {
      try {
        return it(() => {
          var l = te;
          l.b = this, l.f |= 128, t(f(Mt, this), () => r, () => i);
        });
      } catch (l) {
        return At(l, f(Re, this).parent), null;
      }
    }));
  };
  rn(() => {
    if (!P($e, this, yn).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        At(i, f(Re, this) && f(Re, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => At(i, f(Re, this) && f(Re, this).parent)) : n(r);
    }
  });
}
var sl = !0;
function de(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[Er]) !== null && n !== void 0 ? n : e[Er] = Cn(e)) && (e[Er] = r, eu(e, `${r}`));
}
function Pn(e, t) {
  return Ca(e, t);
}
function Ju(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = U, s = le;
  try {
    for (var l = /* @__PURE__ */ Vt(r); l && (Ot(l) !== 8 || Cn(l) !== "["); ) l = /* @__PURE__ */ Nt(l);
    if (!l) throw nn;
    ct(!0), Xe(l);
    const a = Ca(e, {
      ...t,
      anchor: l
    });
    return ae && B !== null && B.commit_writes(), ct(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== nn && console.warn("Failed to hydrate: ", a), t.recover === !1 && fo(), ps(r), ct(!1), Pn(e, t);
  } finally {
    ct(i), Xe(s);
  }
}
function Ca(e, t) {
  if (ke && t.renderer) {
    var n = Ut(t.renderer);
    try {
      return ll(e, t);
    } finally {
      Xt(n);
    }
  }
  return ll(e, t);
}
function ll(e, { target: t, anchor: n, props: r = {}, events: i, context: s, intro: l = !0, transformError: a, renderer: o }) {
  var c = void 0, v = fu(() => {
    var p = n != null ? n : bt(t, xn());
    new Ku(p, { pending: () => {
    } }, (_) => {
      En({});
      var g = Te;
      if (s && (g.c = s), i && (r.$$events = i), U && Jn(_, null), sl = l, c = e(_, r) || cs(), sl = !0, U && (te.nodes.end = le, le === null || Ot(le) !== 8 || Cn(le) !== "]"))
        throw Zr(), nn;
      Mn();
    }, a);
    var h = o ? null : Lu(t);
    return () => {
      if (h == null || h(), p !== n) {
        var _ = ra(p);
        _ && Zo(_, p);
      }
    };
  });
  return Ui.set(c, v), c;
}
var Ui = /* @__PURE__ */ new WeakMap();
function zu(e, t) {
  const n = Ui.get(e);
  return n ? (Ui.delete(e), n(t)) : Promise.resolve();
}
var Zt = /* @__PURE__ */ new WeakMap(), en = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), xi = /* @__PURE__ */ new WeakMap(), $i = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), Hu = class {
  constructor(e, t = !0) {
    re(this, "anchor", void 0), Q(this, Zt, /* @__PURE__ */ new Map()), Q(this, en, /* @__PURE__ */ new Map()), Q(this, Dt, /* @__PURE__ */ new Map()), Q(this, tr, /* @__PURE__ */ new Set()), Q(this, Si, !0), Q(this, xi, null), Q(this, $i, (n) => {
      if (f(Zt, this).has(n)) {
        var r = ke ? Ut(f(xi, this)) : null;
        try {
          var i = f(Zt, this).get(n), s = f(en, this).get(i);
          if (s)
            Jr(s), f(tr, this).delete(i);
          else {
            var l = f(Dt, this).get(i);
            l && (Jr(l.effect), f(en, this).set(i, l.effect), f(Dt, this).delete(i), ws(na(l.fragment)), An(this.anchor, l.fragment), s = l.effect, s.f &= ~wn);
          }
          f(Ti, this).call(this, n);
          for (const [a, o] of f(en, this)) {
            if (a === i || f(tr, this).has(a)) continue;
            const c = () => {
              if (Array.from(f(Zt, this).values()).includes(a)) {
                var v = $n();
                $s(o, v), bt(v, xn()), f(Dt, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else ze(o);
              f(tr, this).delete(a), f(en, this).delete(a);
            };
            f(Si, this) || !s ? (f(tr, this).add(a), Un(o, c, !1)) : c();
          }
        } finally {
          ke && Xt(r);
        }
      }
    }), Q(this, Ti, (n) => {
      for (const i of f(Zt, this).keys()) (i === n || !i.linked) && f(Zt, this).delete(i);
      const r = Array.from(f(Zt, this).values());
      for (const [i, s] of f(Dt, this)) r.includes(i) || (ze(s.effect), f(Dt, this).delete(i));
    }), this.anchor = e, se(Si, this, t), se(xi, this, x);
  }
  ensure(e, t) {
    var n = B, r = ea();
    if (t && !f(en, this).has(e) && !f(Dt, this).has(e))
      if (r) {
        var i = $n(), s = xn();
        bt(i, s);
        var l = it(() => t(s));
        l.f |= wn, n.unskip_new_effect(l), f(Dt, this).set(e, {
          effect: l,
          fragment: i
        });
      } else f(en, this).set(e, it(() => t(this.anchor)));
    if (f(Zt, this).set(n, e), r) {
      for (const [a, o] of f(en, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of f(Dt, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f($i, this)), n.ondiscard(f(Ti, this));
    } else
      U && (this.anchor = le), f($i, this).call(this, n);
  }
};
function Ce(e, t, n = !1) {
  var r;
  U && (r = le, ei());
  var i = new Hu(e), s = n ? Qr : 0;
  function l(a, o) {
    if (U) {
      var c = os(r);
      if (a !== parseInt(c.substring(1))) {
        var v = Or();
        Xe(v), i.anchor = v, ct(!1), i.ensure(a, o), ct(!0);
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
var al = [...` 	
\r\f \v\uFEFF`];
function Fu(e, t, n) {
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
function Vu(e, t) {
  return t;
}
function Uu(e, t, n) {
  for (var r = [], i = t.length, s, l = 0; l < i; l++) {
    let p = t[l];
    Un(p, () => {
      if (s) {
        if (s.pending.delete(p), s.done.add(p), s.pending.size === 0) {
          var h = e.outrogroups;
          Xi(e, Xr(s.done)), h.delete(s), h.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, c = ra(o);
      ps(c), bt(c, o), e.items.clear();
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
function Pa(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Xi(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? Pa(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (r != null && r.has(s)) {
      s.f |= wn;
      const l = $n();
      $s(s, l), s !== e.effect.last && (dt(e, s.prev, s.next), dt(e, e.effect.last, s), dt(e, s, null));
    } else ze(t[i], n);
  }
}
function Xu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ol = /* @__PURE__ */ new WeakMap(), ul = {};
function cl() {
  var e = ol.get(x != null ? x : ul);
  if (e) return e;
  var t = xn();
  if (x) {
    var n = $n();
    bt(n, t);
  }
  return ol.set(x != null ? x : ul, t), t;
}
function gn(e, t, n, r, i, s = null) {
  var l = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = x;
  if (o) {
    var v = e;
    l = U ? Xe(/* @__PURE__ */ Vt(v)) : bt(v, xn());
  }
  U && ei();
  var p = null, h = /* @__PURE__ */ Dl(() => {
    var T = n();
    return rs(T) ? T : T == null ? [] : Xr(T);
  }), _ = /* @__PURE__ */ new Map(), g = !0;
  function w(T) {
    if ((b.effect.f & 16384) === 0) {
      var $ = ke ? Ut(c) : null;
      try {
        b.pending.delete(T);
        var q = d(h);
        b.fallback = p, Yu(b, q, l, t, r), p !== null && (q.length === 0 ? (p.f & 33554432) === 0 ? Jr(p) : (p.f ^= wn, sr(p, null, l)) : Un(p, () => {
          p = null;
        }));
      } finally {
        ke && Xt($);
      }
      m();
    }
  }
  function u(T) {
    b.pending.delete(T), (b.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var T, $ = b.effect.last; $ !== null; ) {
      var q = $.prev;
      if (($.f & 32) !== 0 && $ !== p) {
        var H;
        if (($.f & 33554432) === 0) break;
        (H = T) !== null && H !== void 0 || (T = Pa(b)), !T.has($) && !Xu(b, $) && ze($);
      }
      $ = q;
    }
  }
  var b = {
    effect: ii(() => {
      var T = d(h), $ = T.length;
      let q = !1;
      U && os(l) === "[!" != ($ === 0) && (l = Or(), Xe(l), ct(!1), q = !0);
      for (var H = /* @__PURE__ */ new Set(), z = B, F = ea(), he = 0; he < $; he += 1) {
        U && Ot(le) === 8 && Cn(le) === "]" && (l = le, q = !0, ct(!1));
        var be = T[he], ve = r(be, he);
        if (0)
          var _e;
        var X = g ? null : a.get(ve);
        X ? (X.v && Gr(X.v, be), X.i && Gr(X.i, he), F && z.unskip_effect(X.e)) : (X = Qu(a, g ? l : cl(), be, ve, he, i, t, n), g || (X.e.f |= wn, F && z.unskip_new_effect(X.e)), a.set(ve, X)), H.add(ve);
      }
      if ($ === 0 && s && !p && (g ? p = it(() => s(l)) : (p = it(() => s(cl())), p.f |= wn, F && z.unskip_new_effect(p))), F && p !== null && ($ === 0 ? z.unskip_effect(p) : z.skip_effect(p)), $ > H.size && ao("", "", ""), U && $ > 0 && Xe(Or()), !g)
        if (_.set(z, H), F) {
          for (const [S, N] of a) H.has(S) || z.skip_effect(N.e);
          z.oncommit(w), z.ondiscard(u);
        } else w(z);
      q && ct(!0), d(h);
    }),
    flags: t,
    items: a,
    pending: _,
    outrogroups: null,
    fallback: p
  };
  g = !1, U && (l = le);
}
function nr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Yu(e, t, n, r, i) {
  var s = (r & 8) !== 0, l = t.length, a = e.items, o = nr(e.effect.first), c, v = null, p, h = [], _ = [], g, w, u, m;
  if (s) {
    for (m = 0; m < l; m += 1)
      if (g = t[m], w = i(g, m), u = a.get(w).e, (u.f & 33554432) === 0) {
        var b, T;
        (b = u.nodes) === null || b === void 0 || (b = b.a) === null || b === void 0 || b.measure(), ((T = p) !== null && T !== void 0 ? T : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (m = 0; m < l; m += 1) {
    if (g = t[m], w = i(g, m), u = a.get(w).e, e.outrogroups !== null) for (const ye of e.outrogroups)
      ye.pending.delete(u), ye.done.delete(u);
    if ((u.f & 8192) !== 0 && (Jr(u), s)) {
      var $, q;
      ($ = u.nodes) === null || $ === void 0 || ($ = $.a) === null || $ === void 0 || $.unfix(), ((q = p) !== null && q !== void 0 ? q : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= wn, u === o) sr(u, null, n);
      else {
        var H = v ? v.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), dt(e, v, u), dt(e, u, H), sr(u, H, n), v = u, h = [], _ = [], o = nr(v.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (h.length < _.length) {
          var z = _[0], F;
          v = z.prev;
          var he = h[0], be = h[h.length - 1];
          for (F = 0; F < h.length; F += 1) sr(h[F], z, n);
          for (F = 0; F < _.length; F += 1) c.delete(_[F]);
          dt(e, he.prev, be.next), dt(e, v, he), dt(e, be, z), o = z, v = be, m -= 1, h = [], _ = [];
        } else
          c.delete(u), sr(u, o, n), dt(e, u.prev, u.next), dt(e, u, v === null ? e.effect.first : v.next), dt(e, v, u), v = u;
        continue;
      }
      for (h = [], _ = []; o !== null && o !== u; ) {
        var ve;
        ((ve = c) !== null && ve !== void 0 ? ve : c = /* @__PURE__ */ new Set()).add(o), _.push(o), o = nr(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && h.push(u), v = u, o = nr(u.next);
  }
  if (e.outrogroups !== null) {
    for (const ye of e.outrogroups) if (ye.pending.size === 0) {
      var _e;
      Xi(e, Xr(ye.done)), (_e = e.outrogroups) === null || _e === void 0 || _e.delete(ye);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var X = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && X.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && X.push(o), o = nr(o.next);
    var S = X.length;
    if (S > 0) {
      var N = (r & 4) !== 0 && l === 0 ? n : null;
      if (s) {
        var Ye, st;
        for (m = 0; m < S; m += 1) {
          var ft, He = (ft = X[m].nodes) === null || ft === void 0 ? void 0 : ft.a;
          He == null || He.measure(), He == null || He.capture_size();
        }
        for (m = 0; m < S; m += 1) (Ye = X[m].nodes) === null || Ye === void 0 || (Ye = Ye.a) === null || Ye === void 0 || Ye.set_position();
        for (m = 0; m < S; m += 1) (st = X[m].nodes) === null || st === void 0 || (st = st.a) === null || st === void 0 || st.set_transform();
      }
      Uu(e, X, N);
    }
  }
  s && rn(() => {
    if (p !== void 0)
      for (u of p) {
        var ye;
        (ye = u.nodes) === null || ye === void 0 || (ye = ye.a) === null || ye === void 0 || ye.apply();
      }
  });
}
function Qu(e, t, n, r, i, s, l, a) {
  var o = (l & 1) !== 0 ? (l & 16) === 0 ? /* @__PURE__ */ hs(n, !1, !1) : fr(n) : null, c = (l & 2) !== 0 ? fr(i) : null;
  return {
    v: o,
    i: c,
    e: it(() => (s(t, o != null ? o : n, c != null ? c : i, a), () => {
      e.delete(r);
    }))
  };
}
function sr(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var l = /* @__PURE__ */ Nt(r);
      if (An(s, r), r === i) return;
      r = l;
    }
}
function dt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Tt(e, t, n, r, i, s) {
  var l = e[Ri];
  if (U || l !== n || l === void 0 || ke && x !== null) {
    var a = Fu(n, r, s);
    (!U || a !== ri(e, "class")) && (a == null ? ys(e, "class") : t ? e.className = a : _s(e, "class", a)), e[Ri] = n;
  } else if (s && i !== s) for (var o in s) {
    var c = !!s[o];
    (i == null || c !== !!i[o]) && lu(e, o, c);
  }
  return s;
}
function Zu(e, t) {
  if (x) {
    bs(x, e, "selected", t);
    return;
  }
  t ? Ji(e, "selected") || _s(e, "selected", "") : ys(e, "selected");
}
var ec = /* @__PURE__ */ Symbol("is custom element"), tc = /* @__PURE__ */ Symbol("is html"), nc = no ? "link" : "LINK";
function _r(e) {
  if (U) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Ji(e, "value")) {
          var r = e.value;
          Ve(e, "value", null), e.value = r;
        }
        if (Ji(e, "checked")) {
          var i = e.checked;
          Ve(e, "checked", null), e.checked = i;
        }
      }
    };
    e[lr] = n, rn(n), ca();
  }
}
function Ei(e, t) {
  var n = Is(e);
  n.value === (n.value = t != null ? t : void 0) || x == null && typeof t == "string" && e.value === t || tu(e, t);
}
function rc(e, t) {
  var n = Is(e);
  n.checked !== (n.checked = t != null ? t : void 0) && nu(e, t);
}
function Ve(e, t, n, r) {
  var i = Is(e);
  if (U && (i[t] = ri(e, t), t === "src" || t === "srcset" || t === "href" && ms(e) === nc)) {
    r || lc(e, t, n != null ? n : "");
    return;
  }
  var s = i[t];
  s !== (i[t] = n) && (n == null ? ys(e, t) : typeof n != "string" && sc(e).has(t) ? e[t] = n : U && (typeof n == "number" || typeof n == "boolean") && s === String(n) || _s(e, t, n));
}
function Is(e) {
  var t;
  return (t = e[Li]) !== null && t !== void 0 ? t : e[Li] = {
    [ec]: ms(e).includes("-"),
    [tc]: x == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var vl = /* @__PURE__ */ new Map(), ic = /* @__PURE__ */ new Set();
function sc(e) {
  if (x) return ic;
  var t = ri(e, "is"), n = t || ms(e), r = vl.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && vl.set(n, r);
  for (var i, s = e, l = Element.prototype; l !== s; ) {
    i = Ha(s);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    s = is(s);
  }
  return r;
}
function lc(e, t, n) {
  var r;
}
function Yi(e, t) {
  return e === t || x != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function fl(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function ac(e, t) {
  if (x != null) return !0;
  var n = fl(e.srcset), r = fl(t);
  return r.length === n.length && r.every(([i, s], l) => s === n[l][1] && (Yi(n[l][0], i) || Yi(i, n[l][0])));
}
function Bs(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  gu(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Mi(e) ? Ai(s) : s, n(s), B !== null && r.add(B), await Mu(), s !== (s = t())) {
      var l, a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (l = s) !== null && l !== void 0 ? l : "", o !== null) {
        var v = e.value.length;
        a === o && o === c && v > c ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (U && e.defaultValue !== e.value || oi(t) == null && e.value) && (n(Mi(e) ? Ai(e.value) : e.value), B !== null && r.add(B)), Ss(() => {
    var i = t();
    e === document.activeElement && r.has(ce) || Mi(e) && i === Ai(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function Mi(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ai(e) {
  return e === "" ? null : +e;
}
var Ia, jn = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), Ci = /* @__PURE__ */ new WeakMap(), dl = /* @__PURE__ */ new WeakSet(), Ba = class {
  constructor(e) {
    vs(this, dl), Q(this, jn, /* @__PURE__ */ new WeakMap()), Q(this, Ur, void 0), Q(this, Ci, void 0), se(Ci, this, e);
  }
  observe(e, t) {
    var n = f(jn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(jn, this).set(e, n), P(dl, this, oc).call(this).observe(e, f(Ci, this)), () => {
      var r = f(jn, this).get(e);
      r.delete(t), r.size === 0 && (f(jn, this).delete(e), f(Ur, this).unobserve(e));
    };
  }
};
Ia = Ba;
function oc() {
  var e;
  return (e = f(Ur, this)) !== null && e !== void 0 ? e : se(Ur, this, new ResizeObserver((t) => {
    for (var n of t) {
      Ia.entries.set(n.target, n);
      for (var r of f(jn, this).get(n.target) || []) r(n);
    }
  }));
}
re(Ba, "entries", /* @__PURE__ */ new WeakMap());
function Pi(e, t) {
  return e === t || (e == null ? void 0 : e[Tr]) === t;
}
function ci(e = cs(), t, n, r) {
  var i = Te.r, s = te;
  return du(() => {
    var l, a;
    return Ss(() => {
      l = a, a = (r == null ? void 0 : r()) || [], oi(() => {
        Pi(n(...a), e) || (t(e, ...a), l && Pi(n(...l), e) && t(null, ...l));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        a && Pi(n(...a), e) && t(null, ...a);
      }, v = o.teardown;
      o.teardown = () => {
        c(), v == null || v();
      };
    };
  }), e;
}
function Na(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), mn;
  const r = oi(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Rn = [];
function uc(e, t = mn) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (Bl(e, a) && (e = a, n)) {
      const o = !Rn.length;
      for (const c of r)
        c[1](), Rn.push(c, e);
      if (o) {
        for (let c = 0; c < Rn.length; c += 2) Rn[c][0](Rn[c + 1]);
        Rn.length = 0;
      }
    }
  }
  function s(a) {
    i(a(e));
  }
  function l(a, o = mn) {
    const c = [a, o];
    return r.add(c), r.size === 1 && (n = t(i, s) || mn), a(e), () => {
      r.delete(c), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: l
  };
}
function cc(e) {
  let t;
  return Na(e, (n) => t = n)(), t;
}
var Qi = /* @__PURE__ */ Symbol("unmounted");
function vc(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ hs(void 0),
    unsubscribe: mn
  };
  if (i.store !== e && !(Qi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = mn;
    else {
      var s = !0;
      i.unsubscribe = Na(e, (l) => {
        s ? i.source.v = l : I(i.source, l);
      }), s = !1;
    }
  return e && Qi in n ? cc(e) : d(i.source);
}
function fc() {
  const e = {};
  function t() {
    ks(() => {
      for (var n in e) e[n].unsubscribe();
      Yr(e, Qi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function dc(e) {
  return new hc(e);
}
var fn = /* @__PURE__ */ new WeakMap(), xt = /* @__PURE__ */ new WeakMap(), hc = class {
  constructor(e) {
    var t, n;
    Q(this, fn, void 0), Q(this, xt, void 0);
    var r = /* @__PURE__ */ new Map(), i = (a, o) => {
      var c = /* @__PURE__ */ hs(o, !1, !1);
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
        return I((v = r.get(o)) !== null && v !== void 0 ? v : i(o, c), c), Reflect.set(a, o, c);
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
    se(xt, this, e.hydrate ? Ju(e.component, l) : Pn(e.component, l)), !ae && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && ds(), se(fn, this, s.$$events);
    for (const a of Object.keys(f(xt, this)))
      a === "$set" || a === "$destroy" || a === "$on" || Yr(this, a, {
        get() {
          return f(xt, this)[a];
        },
        set(o) {
          f(xt, this)[a] = o;
        },
        enumerable: !0
      });
    f(xt, this).$set = (a) => {
      Object.assign(s, a);
    }, f(xt, this).$destroy = () => {
      zu(f(xt, this));
    };
  }
  $set(e) {
    f(xt, this).$set(e);
  }
  $on(e, t) {
    f(fn, this)[e] = f(fn, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return f(fn, this)[e].push(n), () => {
      f(fn, this)[e] = f(fn, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    f(xt, this).$destroy();
  }
}, pc;
typeof HTMLElement == "function" && (pc = class extends HTMLElement {
  constructor(e, t, n) {
    super(), re(this, "$$ctor", void 0), re(this, "$$s", void 0), re(this, "$$c", void 0), re(this, "$$cn", !1), re(this, "$$d", {}), re(this, "$$r", !1), re(this, "$$p_d", {}), re(this, "$$l", {}), re(this, "$$l_u", /* @__PURE__ */ new Map()), re(this, "$$me", void 0), re(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          r !== "default" && (s.name = r), J(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = _c(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = Ii(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = dc({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = vu(() => {
        Ss(() => {
          this.$$r = !0;
          for (const i of Ks(this.$$c)) {
            var r;
            if (!(!((r = this.$$p_d[i]) === null || r === void 0) && r.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const s = Ii(i, this.$$d[i], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ii(e, n, this.$$p_d, "toProp"), (r = this.$$c) === null || r === void 0 || r.$set({ [e]: this.$$d[e] }));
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
function Ii(e, t, n, r) {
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
Uo();
if (typeof window != "undefined") {
  var hl, Bi, pl, Ni;
  ((Bi = (hl = (Ni = (pl = globalThis).__svelte) !== null && Ni !== void 0 ? Ni : pl.__svelte = {}).v) !== null && Bi !== void 0 ? Bi : hl.v = /* @__PURE__ */ new Set()).add("5");
}
var _l = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, gc = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, gl = [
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
    run: () => gc("#toggle-search")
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
    run: () => _l("#btn-migrate-sqlite")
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
    run: () => _l("#tts-open-btn")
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
function mc(e) {
  const t = e.trim().toLowerCase();
  return t ? gl.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : gl;
}
var wc = /* @__PURE__ */ ne('<span class="cp-hint svelte-43etrz"> </span>'), bc = /* @__PURE__ */ ne('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), yc = /* @__PURE__ */ ne('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), kc = /* @__PURE__ */ ne('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Sc(e, t) {
  En(t, !0);
  let n = /* @__PURE__ */ oe(!1), r = /* @__PURE__ */ oe(""), i = /* @__PURE__ */ oe(0), s = /* @__PURE__ */ oe(void 0);
  const l = /* @__PURE__ */ pt(() => mc(d(r)));
  function a() {
    I(n, !0), I(r, ""), I(i, 0), queueMicrotask(() => {
      var g;
      return (g = d(s)) === null || g === void 0 ? void 0 : g.focus();
    });
  }
  function o() {
    I(n, !1);
  }
  function c(g) {
    const w = d(l)[g];
    if (w) {
      o();
      try {
        w.run();
      } catch (u) {
        console.warn("[CommandPalette] command failed:", u);
      }
    }
  }
  function v(g) {
    if ((g.ctrlKey || g.metaKey) && (g.key === "k" || g.key === "K")) {
      g.preventDefault(), d(n) ? o() : a();
      return;
    }
    d(n) && (g.key === "Escape" ? (g.preventDefault(), o()) : g.key === "ArrowDown" ? (g.preventDefault(), I(i, (d(i) + 1) % Math.max(d(l).length, 1))) : g.key === "ArrowUp" ? (g.preventDefault(), I(i, (d(i) - 1 + Math.max(d(l).length, 1)) % Math.max(d(l).length, 1))) : g.key === "Enter" && (g.preventDefault(), c(d(i))));
  }
  De(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var p = ui(), h = sn(p), _ = (g) => {
    var w = kc(), u = C(w), m = k(u, 2), b = C(m);
    _r(b), ci(b, ($) => I(s, $), () => d(s));
    var T = k(b, 2);
    gn(T, 23, () => d(l), ($) => $.id, ($, q, H) => {
      var z = bc(), F = C(z);
      let he;
      var be = C(F), ve = we(be, !0), _e = k(be, 2), X = (S) => {
        var N = wc(), Ye = we(N, !0);
        me(() => de(Ye, d(q).keywords)), J(S, N);
      };
      Ce(_e, (S) => {
        d(q).keywords && S(X);
      }), A(F), A(z), me(() => {
        he = Tt(F, 1, "cp-item svelte-43etrz", null, he, { active: d(H) === d(i) }), Ve(F, "aria-selected", d(H) === d(i)), de(ve, d(q).title);
      }), Ou("mouseenter", F, () => I(i, d(H), !0)), L("click", F, () => c(d(H))), J($, z);
    }, ($) => {
      var q = yc();
      J($, q);
    }), A(T), nt(2), A(m), A(w), L("click", u, o), L("input", b, () => I(i, 0)), Bs(b, () => d(r), ($) => I(r, $)), J(g, w);
  };
  Ce(h, (g) => {
    d(n) && g(_);
  }), J(e, p), Mn();
}
Xn(["click", "input"]);
var Ns = uc([]), xc = 0;
function ml(e, t, n) {
  return new Promise((r) => {
    Ns.update((i) => [...i, {
      id: ++xc,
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
var Tc = /* @__PURE__ */ ne('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Ec = /* @__PURE__ */ ne('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Mc(e, t) {
  En(t, !0);
  const n = () => vc(Ns, "$confirmQueue", r), [r, i] = fc();
  let s = /* @__PURE__ */ oe(""), l = /* @__PURE__ */ oe(void 0);
  const a = /* @__PURE__ */ pt(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ pt(() => {
    var u;
    return ((u = d(a)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  De(() => {
    if (d(a) && d(a).type === "prompt") {
      var u;
      I(s, (u = d(a).defaultValue) !== null && u !== void 0 ? u : "", !0), queueMicrotask(() => {
        var m, b;
        (m = d(l)) === null || m === void 0 || m.focus(), (b = d(l)) === null || b === void 0 || b.select();
      });
    }
  });
  function c(u) {
    $c(u), I(s, "");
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
  var _ = ui(), g = sn(_), w = (u) => {
    var m = Ec(), b = C(m), T = k(b, 2), $ = C(T), q = we($, !0), H = k($, 2), z = (ve) => {
      var _e = Tc();
      _r(_e), ci(_e, (X) => I(l, X), () => d(l)), Bs(_e, () => d(s), (X) => I(s, X)), J(ve, _e);
    };
    Ce(H, (ve) => {
      d(o) && ve(z);
    });
    var F = k(H, 2), he = C(F), be = k(he, 2);
    A(F), A(T), A(m), me(() => {
      Ve(m, "aria-label", d(a).message), de(q, d(a).message);
    }), L("click", b, p), L("keydown", T, h), L("click", he, p), L("click", be, v), J(u, m);
  };
  Ce(g, (u) => {
    d(a) && u(w);
  }), J(e, _), Mn(), i();
}
Xn(["click", "keydown"]);
var Ac = /* @__PURE__ */ ne("<!> <!> <!>", 1);
function Cc(e) {
  var t = Ac(), n = sn(t);
  var r = k(n, 2);
  Sc(r, {});
  var i = k(r, 2);
  Mc(i, {}), J(e, t);
}
var Os = "jarvis_agent_traces", Ls = [
  Os,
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
function Kn(e) {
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
function Nc(e) {
  return Ic.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Zi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Kn(e);
  if (Array.isArray(e)) return e.map((n) => Zi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      Nc(r) || (n[r] = Zi(i, t + 1));
    return n;
  }
  return e;
}
function Oc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Kn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Kn(String(e.tool))), e.result != null && (t.result = Kn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Zi(e.args)), e.model != null && (t.model = Kn(String(e.model))), e.sessionId != null && (t.sessionId = Kn(String(e.sessionId))), t;
}
function Lc(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Oa(e, t = Date.now()) {
  const n = t - Pc, r = e.filter(Lc).map(Oc).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function Rc() {
  const e = Rs();
  if (!e) return [];
  for (const t of Ls) try {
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
      e.setItem(Os, JSON.stringify(i));
    } catch (s) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function qc(e) {
  const t = Rs(), n = Oa(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem(Os, r);
    for (const i of Ls) try {
      t.setItem(i, r);
    } catch (s) {
    }
  } catch (r) {
  }
  return n;
}
function jc() {
  const e = Rs();
  if (e) for (const t of Ls) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var es = 280, ts = 560, La = 360, wl = "jarvis_side_panel_width", bl = "jarvis_side_panel_open", ns = /* @__PURE__ */ new Set();
function Kc(e, t, n, r) {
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
function Gc() {
  const e = Et({
    rightPanelOpen: Dc(bl, !1),
    rightPanelWidth: Kc(wl, La, es, ts),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Rc()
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
      localStorage.setItem(wl, String(e.rightPanelWidth)), localStorage.setItem(bl, String(e.rightPanelOpen));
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
var fe = Gc();
function Ra(e) {
  return ns.add(e), () => ns.delete(e);
}
function Wc() {
  return { ...fe.state };
}
var Jc = {
  min: es,
  max: ts,
  default: La
}, zc = /* @__PURE__ */ ne("<span>Dừng</span> 🛑", 1), Hc = /* @__PURE__ */ ne('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Fc = /* @__PURE__ */ ne('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Vc(e, t) {
  En(t, !0);
  let n = /* @__PURE__ */ oe(null), r = /* @__PURE__ */ pt(() => fe.state.composerSending);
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
        var $, q;
        u.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (z) {
        }
        ($ = (q = window).updateTokenCount) === null || $ === void 0 || $.call(q);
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
  De(() => {
    var u, m;
    if (d(n)) {
      try {
        d(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (b) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }), De(() => {
    const u = (m) => {
      const b = m.detail;
      typeof b != "string" || !d(n) || (d(n).value = b, d(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), De(() => {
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
  var c = Fc(), v = C(c);
  ci(v, (u) => I(n, u), () => d(n));
  var p = k(v, 2);
  let h;
  var _ = C(p), g = (u) => {
    var m = zc();
    nt(), J(u, m);
  }, w = (u) => {
    var m = Hc();
    nt(2), J(u, m);
  };
  Ce(_, (u) => {
    d(r) ? u(g) : u(w, -1);
  }), A(p), A(c), me(() => h = Tt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": d(r) })), L("input", v, s), L("keydown", v, l), L("click", p, a), J(e, c), Mn();
}
Xn([
  "input",
  "keydown",
  "click"
]);
var Uc = /* @__PURE__ */ ne('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Xc = /* @__PURE__ */ ne('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), Yc = /* @__PURE__ */ ne('<div class="citation-source-meta"> </div>'), Qc = /* @__PURE__ */ ne('<pre class="citation-source-passage"> </pre>'), Zc = /* @__PURE__ */ ne('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), ev = /* @__PURE__ */ ne('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), tv = /* @__PURE__ */ ne('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), nv = /* @__PURE__ */ ne('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), rv = /* @__PURE__ */ ne(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), iv = /* @__PURE__ */ ne('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), yl = /* @__PURE__ */ ne("<li><code> </code> </li>"), sv = /* @__PURE__ */ ne('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), lv = /* @__PURE__ */ ne('<div class="agent-result"> </div>'), av = /* @__PURE__ */ ne('<button class="link-btn">xoá</button>'), ov = /* @__PURE__ */ ne('<li class="muted">Chưa có bước nào.</li>'), uv = /* @__PURE__ */ ne(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), cv = /* @__PURE__ */ ne('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function vv(e, t) {
  En(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ oe(""), s = /* @__PURE__ */ oe(!1), l = /* @__PURE__ */ oe(null), a = /* @__PURE__ */ oe(Et([])), o = /* @__PURE__ */ oe("(12*8+5)/2"), c = /* @__PURE__ */ oe(0), v = /* @__PURE__ */ oe(""), p = /* @__PURE__ */ oe(!1), h = /* @__PURE__ */ oe(""), _ = /* @__PURE__ */ oe(""), g = /* @__PURE__ */ oe(""), w = /* @__PURE__ */ oe(null);
  const u = /* @__PURE__ */ pt(() => fe.state.panelTab), m = /* @__PURE__ */ pt(() => fe.state.agentTrace), b = /* @__PURE__ */ pt(() => T(d(_)));
  function T(M) {
    const j = String(M || "").trim();
    return j ? /^<!doctype\s+html/i.test(j) || /^<html[\s>]/i.test(j) ? j : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + j.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  De(() => {
    const M = () => {
      try {
        var j, K;
        I(p, !!(!((j = window.JarvisAgentChat) === null || j === void 0 || (K = j.isEnabled) === null || K === void 0) && K.call(j)));
      } catch (ge) {
        I(p, !1);
      }
    };
    return M(), window.addEventListener("jarvis:agent-mode", M), () => window.removeEventListener("jarvis:agent-mode", M);
  });
  function $(M) {
    var j, K, ge, Be;
    const Me = M.currentTarget.checked;
    (j = window.JarvisAgentChat) === null || j === void 0 || (K = j.setEnabled) === null || K === void 0 || K.call(j, Me), I(p, !!(!((ge = window.JarvisAgentChat) === null || ge === void 0 || (Be = ge.isEnabled) === null || Be === void 0) && Be.call(ge)));
  }
  De(() => {
    try {
      I(i, localStorage.getItem(n) || "", !0);
    } catch (M) {
    }
  });
  const q = /* @__PURE__ */ pt(() => d(i).trim() ? d(i).trim().split(/\s+/).length : 0);
  function H(M) {
    I(i, M.currentTarget.value, !0);
    try {
      localStorage.setItem(n, d(i));
    } catch (j) {
    }
  }
  function z() {
    const M = d(i).trim();
    M && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: M }));
  }
  function F() {
    I(i, "");
    try {
      localStorage.removeItem(n);
    } catch (M) {
    }
  }
  De(() => {
    try {
      const M = localStorage.getItem(r) || "";
      M && (I(h, M, !0), I(_, M, !0));
    } catch (M) {
    }
  }), De(() => {
    const M = (j) => {
      const K = j.detail, ge = typeof K == "string" ? K : K && typeof K == "object" && (K.html || K.code) || "";
      if (!(typeof ge != "string" || !ge.trim())) {
        I(w, null), I(h, ge, !0), I(_, ge, !0), I(g, typeof K == "object" && K && K.title ? String(K.title) : "", !0);
        try {
          localStorage.setItem(r, ge);
        } catch (Be) {
        }
        fe.setPanelTab("preview"), fe.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", M), () => window.removeEventListener("jarvis:artifact-open", M);
  }), De(() => {
    const M = (j) => {
      const K = j.detail;
      !K || typeof K != "object" || (I(w, {
        index: Number(K.index) || 1,
        kind: K.kind === "web" ? "web" : "rag",
        title: String(K.title || "Nguồn"),
        url: String(K.url || ""),
        passage: String(K.passage || ""),
        source: String(K.source || "")
      }, !0), fe.setPanelTab("preview"), fe.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", M), () => window.removeEventListener("jarvis:citation-open", M);
  });
  function he() {
    I(w, null);
  }
  function be(M) {
    I(h, M.currentTarget.value, !0);
    try {
      d(h) ? localStorage.setItem(r, d(h)) : localStorage.removeItem(r);
    } catch (j) {
    }
  }
  function ve() {
    I(_, d(h).trim(), !0);
    try {
      d(_) ? localStorage.setItem(r, d(_)) : localStorage.removeItem(r);
    } catch (M) {
    }
  }
  function _e() {
    I(h, ""), I(_, ""), I(g, "");
    try {
      localStorage.removeItem(r);
    } catch (M) {
    }
  }
  function X() {
    const M = window.JarvisAgent;
    if (!M) {
      I(a, [], !0), I(c, 0);
      return;
    }
    try {
      var j, K;
      I(a, ((j = M.listTools) === null || j === void 0 ? void 0 : j.call(M)) || [], !0), I(c, (((K = M.mcpServers) === null || K === void 0 ? void 0 : K.call(M)) || []).length, !0);
    } catch (ge) {
      I(a, [], !0), I(c, 0);
    }
  }
  De(() => {
    d(u) === "agent" && X();
  });
  async function S() {
    const M = window.JarvisAgent;
    if (!M) {
      I(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    I(v, "…");
    const j = await M.runTool("calculate", { expression: d(o) });
    I(v, j.ok ? `= ${j.result.value}` : `Lỗi: ${j.error}`, !0), fe.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: d(o) },
      result: d(v),
      ok: !!j.ok
    });
  }
  function N() {
    fe.clearAgentTrace();
  }
  function Ye(M) {
    M.preventDefault(), I(s, !0), M.currentTarget.setPointerCapture(M.pointerId);
  }
  function st(M) {
    if (!d(s) || !d(l)) return;
    const j = d(l).parentElement;
    j && fe.setRightPanelWidth(j.getBoundingClientRect().right - M.clientX);
  }
  function ft(M) {
    var j, K;
    I(s, !1), (j = (K = M.currentTarget).releasePointerCapture) === null || j === void 0 || j.call(K, M.pointerId);
  }
  var He = cv();
  Tt(He, 1, "side-panel", null, {}, { open });
  var ye = C(He);
  let an;
  var In = k(ye, 2), on = C(In), un = C(on);
  let wr;
  var Bn = k(un, 2);
  let br;
  var cn = k(Bn, 2);
  let Yn;
  A(on);
  var yr = k(on, 2);
  A(In);
  var vi = k(In, 2), fi = (M) => {
    var j = Uc(), K = sn(j);
    Zs(K);
    var ge = k(K, 2), Be = C(ge), Me = we(Be), Ne = k(Be, 2), We = C(Ne), Qe = k(We, 2);
    A(Ne), A(ge), me(() => {
      var Fe;
      Ei(K, d(i)), de(Me, `${(Fe = d(q)) !== null && Fe !== void 0 ? Fe : ""} từ`);
    }), L("input", K, H), L("click", We, z), L("click", Qe, F), J(M, j);
  }, Qn = (M) => {
    var j = ui(), K = sn(j), ge = (Me) => {
      var Ne = tv(), We = C(Ne), Qe = C(We), Fe = we(Qe), qt = k(Qe, 2), Ze = C(qt), kt = (ie) => {
        var ue = Xc();
        me(() => Ve(ue, "href", d(w).url)), J(ie, ue);
      };
      Ce(Ze, (ie) => {
        d(w).url && ie(kt);
      });
      var jt = k(Ze, 2);
      A(qt), A(We);
      var et = k(We, 2), Ee = C(et), St = we(Ee, !0), y = k(Ee, 2), E = (ie) => {
        var ue = Yc(), Le = we(ue, !0);
        me(() => de(Le, d(w).source)), J(ie, ue);
      };
      Ce(y, (ie) => {
        d(w).source && ie(E);
      });
      var G = k(y, 2), O = (ie) => {
        var ue = Qc(), Le = we(ue, !0);
        me(() => de(Le, d(w).passage)), J(ie, ue);
      }, D = (ie) => {
        var ue = Zc();
        J(ie, ue);
      };
      Ce(G, (ie) => {
        d(w).passage ? ie(O) : d(w).url || ie(D, 1);
      });
      var V = k(G, 2), Oe = (ie) => {
        var ue = ev(), Le = we(ue, !0);
        me(() => {
          Ve(ue, "href", d(w).url), de(Le, d(w).url);
        }), J(ie, ue);
      };
      Ce(V, (ie) => {
        d(w).url && ie(Oe);
      }), A(et), A(Ne), me(() => {
        var ie;
        de(Fe, `🔗 Nguồn [${(ie = d(w).index) !== null && ie !== void 0 ? ie : ""}]`), de(St, d(w).title);
      }), L("click", jt, he), J(Me, Ne);
    }, Be = (Me) => {
      var Ne = iv(), We = C(Ne), Qe = k(C(We), 2), Fe = C(Qe), qt = k(Fe, 2);
      A(Qe), A(We);
      var Ze = k(We, 2);
      Zs(Ze);
      var kt = k(Ze, 2), jt = (Ee) => {
        var St = nv(), y = we(St);
        me(() => {
          Ve(y, "title", d(g) || "Xem trước artifact"), Ve(y, "srcdoc", d(b));
        }), J(Ee, St);
      }, et = (Ee) => {
        var St = rv();
        J(Ee, St);
      };
      Ce(kt, (Ee) => {
        d(_) ? Ee(jt) : Ee(et, -1);
      }), A(Ne), me(() => Ei(Ze, d(h))), L("click", Fe, ve), L("click", qt, _e), L("input", Ze, be), L("keydown", Ze, (Ee) => {
        (Ee.ctrlKey || Ee.metaKey) && Ee.key === "Enter" && (Ee.preventDefault(), ve());
      }), J(Me, Ne);
    };
    Ce(K, (Me) => {
      d(w) ? Me(ge) : Me(Be, -1);
    }), J(M, j);
  }, kr = (M) => {
    var j = uv(), K = C(j), ge = C(K), Be = C(ge);
    _r(Be), nt(2), A(ge), nt(2), A(K);
    var Me = k(K, 2), Ne = C(Me), We = we(Ne), Qe = k(Ne, 2), Fe = C(Qe);
    gn(Fe, 17, () => d(a), (Y) => Y.name, (Y, pe) => {
      var je = yl(), Qt = C(je), lt = we(Qt, !0), Nn = k(Qt);
      A(je), me(() => {
        var Kt;
        de(lt, d(pe).name), de(Nn, ` — ${(Kt = d(pe).description) !== null && Kt !== void 0 ? Kt : ""}`);
      }), J(Y, je);
    });
    var qt = k(Fe, 2), Ze = (Y) => {
      var pe = sv();
      J(Y, pe);
    };
    Ce(qt, (Y) => {
      d(a).length === 0 && Y(Ze);
    }), A(Qe), A(Me);
    var kt = k(Me, 2), jt = k(C(kt), 2), et = C(jt);
    _r(et);
    var Ee = k(et, 2);
    A(jt);
    var St = k(jt, 2), y = (Y) => {
      var pe = lv(), je = we(pe, !0);
      me(() => de(je, d(v))), J(Y, pe);
    };
    Ce(St, (Y) => {
      d(v) && Y(y);
    }), A(kt);
    var E = k(kt, 2), G = C(E), O = C(G), D = k(O), V = (Y) => {
      var pe = av();
      L("click", pe, N), J(Y, pe);
    };
    Ce(D, (Y) => {
      d(m).length && Y(V);
    }), A(G);
    var Oe = k(G, 2), ie = C(Oe);
    gn(ie, 17, () => d(m), Vu, (Y, pe) => {
      var je = yl();
      let Qt;
      var lt = C(je), Nn = we(lt, !0), Kt = k(lt);
      A(je), me((Zn) => {
        Qt = Tt(je, 1, "", null, Qt, { err: d(pe).ok === !1 }), de(Nn, d(pe).tool || d(pe).step), de(Kt, ` → ${Zn != null ? Zn : ""}`);
      }, [() => String(d(pe).result).slice(0, 120)]), J(Y, je);
    });
    var ue = k(ie, 2), Le = (Y) => {
      var pe = ov();
      J(Y, pe);
    };
    Ce(ue, (Y) => {
      d(m).length === 0 && Y(Le);
    }), A(Oe), A(E), A(j), me(() => {
      var Y, pe, je;
      rc(Be, d(p)), de(We, `Tool đã đăng ký (${(Y = d(a).length) !== null && Y !== void 0 ? Y : ""}) · MCP server: ${(pe = d(c)) !== null && pe !== void 0 ? pe : ""}`), Ei(et, d(o)), de(O, `Trace (${(je = d(m).length) !== null && je !== void 0 ? je : ""}) `);
    }), L("change", Be, $), L("input", et, (Y) => I(o, Y.currentTarget.value, !0)), L("keydown", et, (Y) => Y.key === "Enter" && S()), L("click", Ee, S), J(M, j);
  };
  Ce(vi, (M) => {
    d(u) === "notes" ? M(fi) : d(u) === "preview" ? M(Qn, 1) : M(kr, -1);
  }), A(He), ci(He, (M) => I(l, M), () => d(l)), me(() => {
    var M;
    an = Tt(ye, 1, "panel-resize-handle", null, an, { dragging: d(s) }), Ve(ye, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(M = Jc.min) !== null && M !== void 0 ? M : ""}px)`), wr = Tt(un, 1, "panel-tab", null, wr, { active: d(u) === "notes" }), Ve(un, "aria-selected", d(u) === "notes"), br = Tt(Bn, 1, "panel-tab", null, br, { active: d(u) === "agent" }), Ve(Bn, "aria-selected", d(u) === "agent"), Yn = Tt(cn, 1, "panel-tab", null, Yn, { active: d(u) === "preview" }), Ve(cn, "aria-selected", d(u) === "preview");
  }), L("pointerdown", ye, Ye), L("pointermove", ye, st), L("pointerup", ye, ft), L("click", un, () => fe.setPanelTab("notes")), L("click", Bn, () => fe.setPanelTab("agent")), L("click", cn, () => fe.setPanelTab("preview")), L("click", yr, () => fe.setRightPanelOpen(!1)), J(e, He), Mn();
}
Xn([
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
  return Et({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var Ke = dv();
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
function kl(e, t) {
  e === "sessions" ? Ke.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? Ke.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? Ke.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? Ke.activeId = t != null ? t : null : e === "sessionFilter" && (Ke.sessionFilter = t == null ? "" : String(t));
}
function pv() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of fv) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => Ke[t],
        set: (n) => kl(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: Ke,
      snapshot: hv,
      get: (t) => Ke[t],
      set: (t, n) => kl(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var _v = /* @__PURE__ */ ne("<option>(Không có phiên khớp)</option>"), gv = /* @__PURE__ */ ne("<option> </option>"), mv = /* @__PURE__ */ ne("<span> </span>"), wv = /* @__PURE__ */ ne('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), bv = /* @__PURE__ */ ne('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), yv = /* @__PURE__ */ ne('<div class="mp-empty">Không có model khớp.</div>'), kv = /* @__PURE__ */ ne('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search"></use></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions"><button id="sidebar-search-btn" class="btn sidebar-search-btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg> Tìm sâu</button> <span id="sidebar-search-count" class="sidebar-search-count"></span></div></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <input type="text" id="model-picker-filter" class="model-picker-filter" placeholder="Lọc model… (tên hoặc id)" aria-label="Lọc model"/> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"><!> <!></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Sv(e, t) {
  En(t, !0);
  let n = /* @__PURE__ */ oe(null), r = /* @__PURE__ */ oe(!1), i = /* @__PURE__ */ oe(""), s = /* @__PURE__ */ oe(Et([])), l = /* @__PURE__ */ oe("Đang tải…");
  function a(y) {
    const E = [], G = window;
    let O = null;
    try {
      var D;
      O = ((D = G.getModelMeta) === null || D === void 0 || (D = D.call(G, y)) === null || D === void 0 ? void 0 : D.model) || null;
    } catch (ue) {
      O = null;
    }
    const V = String(y || "").toLowerCase();
    ((Array.isArray(O == null ? void 0 : O.inputModalities) ? O.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(V)) && E.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Oe = !!O && (Array.isArray(O.thinkingLevels) || !!O.reasoning || !!O.reasoningBudgets || Array.isArray(O.levels) && O.noReasoning !== !0 || !!O.nvThinking), ie = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(V);
    return (Oe || ie) && E.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(V) && E.push({
      text: "Fast",
      cls: "b-fast"
    }), E.slice(0, 3);
  }
  function o() {
    try {
      let E = 0;
      for (let G = 1; G <= 10; G++) {
        var y;
        (((y = window.localStorage) === null || y === void 0 ? void 0 : y.getItem(`jarvis_api_${G}`)) || "").trim() && E++;
      }
      return E;
    } catch (E) {
      return 0;
    }
  }
  function c() {
    const y = d(n);
    if (!y) return;
    const E = y.options[y.selectedIndex];
    I(l, E ? E.textContent.trim() : "Chọn model", !0);
  }
  function v() {
    const y = d(n);
    if (!y) return;
    const E = [], G = (O, D) => ({
      value: O.value,
      label: O.textContent.trim(),
      provider: D,
      badges: a(O.value)
    });
    Array.from(y.children).forEach((O) => {
      if (O.tagName === "OPTGROUP") {
        const D = O, V = Array.from(D.querySelectorAll("option")).map((Oe) => G(Oe, Oe.dataset.provider || ""));
        E.push({
          label: D.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || D.label,
          count: V.length,
          items: V
        });
      } else if (O.tagName === "OPTION") {
        const D = O;
        let V = E.find((Oe) => Oe.label === "Khác");
        V || (V = {
          label: "Khác",
          count: 0,
          items: []
        }, E.push(V)), V.items.push(G(D, D.dataset.provider || "")), V.count = V.items.length;
      }
    }), I(s, E, !0), c();
  }
  const p = /* @__PURE__ */ pt(() => {
    const y = d(i).trim().toLowerCase();
    return y ? d(s).map((E) => ({
      ...E,
      items: E.items.filter((G) => G.label.toLowerCase().includes(y) || G.value.toLowerCase().includes(y))
    })).filter((E) => E.items.length > 0) : d(s);
  });
  function h(y, E) {
    return y ? String(y.name || "").toLowerCase().includes(E) ? !0 : (y.his || []).some((G) => String(G.model || "").toLowerCase().includes(E) ? !0 : String(G.text || "").toLowerCase().includes(E)) : !1;
  }
  const _ = /* @__PURE__ */ pt(() => {
    const y = (Ke.sessionFilter || "").trim().toLowerCase(), E = Ke.sessions || [];
    let G = E;
    if (y) {
      const O = E.filter((V) => h(V, y)), D = E.find((V) => V.id === Ke.activeId);
      G = D && !O.includes(D) ? [D, ...O] : O;
    }
    return G.map((O) => {
      var D, V;
      const Oe = O.pinned ? "📌 " : O.color ? "● " : "";
      return {
        id: String((D = O.id) !== null && D !== void 0 ? D : ""),
        label: `${Oe}${(V = O.name) !== null && V !== void 0 ? V : ""}`
      };
    });
  }), g = /* @__PURE__ */ pt(() => {
    const y = Ke.sessions.find((O) => O.id === Ke.activeId), E = window.apiKeys, G = (y == null ? void 0 : y.engine) === "interactions" && (y != null && y.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(E) ? E.indexOf(y.assignedApiKey) : -1) + 1}` : "";
    return `${Ke.chatHistory.length} tin nhắn${G}`;
  });
  De(() => {
    const y = Ke.activeId, E = document.getElementById("session-select");
    E && y && E.value !== y && (E.value = y);
  }), De(() => (window.__jarvisRefreshModelPicker = c, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function w(y, E) {
    const G = d(n);
    if (!G) return;
    const O = Array.from(G.options), D = O.find((V) => V.value === y && (!E || V.dataset.provider === E)) || O.find((V) => V.value === y);
    D && (G.selectedIndex = O.indexOf(D), G.dispatchEvent(new Event("change", { bubbles: !0 })), c(), m(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function u() {
    I(r, !0), I(i, ""), v(), setTimeout(() => {
      const y = document.getElementById("model-picker-filter");
      y == null || y.focus();
    }, 0);
  }
  function m() {
    I(r, !1);
  }
  function b() {
    d(r) ? m() : u();
  }
  function T(y) {
    y.key === "Escape" && (y.preventDefault(), m());
  }
  De(() => {
    let y = null, E = 0, G = !1;
    const O = () => {
      if (G) return;
      const D = document.getElementById("model-select");
      if (!D) {
        E++ < 50 && setTimeout(O, 100);
        return;
      }
      I(n, D, !0), v(), y = new MutationObserver(() => v()), y.observe(D, {
        childList: !0,
        subtree: !0
      }), D.addEventListener("change", c);
    };
    return O(), () => {
      G = !0, y && y.disconnect();
      const D = document.getElementById("model-select");
      D && D.removeEventListener("change", c);
    };
  }), De(() => {
    if (!d(r)) return;
    const y = (E) => {
      const G = document.getElementById("model-picker");
      G && !G.contains(E.target) && m();
    };
    return document.addEventListener("click", y, !0), () => document.removeEventListener("click", y, !0);
  });
  var $ = kv(), q = k(C($), 2), H = k(C(q), 2), z = k(C(H), 2), F = C(z), he = (y) => {
    var E = _v();
    E.value = E.__value = "", J(y, E);
  }, be = (y) => {
    var E = ui(), G = sn(E);
    gn(G, 17, () => d(_), (O) => O.id, (O, D) => {
      var V = gv(), Oe = we(V, !0), ie = {};
      me(() => {
        if (Zu(V, d(D).id === Ke.activeId), de(Oe, d(D).label), ie !== (ie = d(D).id)) {
          var ue;
          V.value = (ue = V.__value = ie) !== null && ue !== void 0 ? ue : "";
        }
      }), J(O, V);
    }), J(y, E);
  };
  Ce(F, (y) => {
    d(_).length === 0 ? y(he) : y(be, -1);
  }), A(z);
  var ve = k(z, 4), _e = k(C(ve), 4), X = C(_e), S = C(X);
  S.value = S.__value = "tavily";
  var N = k(S);
  N.value = N.__value = "serper", A(X), A(_e), nt(12), A(ve);
  var Ye = k(ve, 2), st = k(Ye, 2), ft = k(C(st), 4), He = C(ft), ye = we(He, !0);
  nt(2), A(ft);
  var an = k(ft, 2);
  let In;
  var on = C(an), un = C(on), wr = we(un), Bn = k(un, 2), br = we(Bn);
  A(on);
  var cn = k(on, 2);
  _r(cn);
  var Yn = k(cn, 2), yr = C(Yn);
  gn(yr, 17, () => d(p), (y) => y.label, (y, E) => {
    var G = bv(), O = sn(G), D = C(O), V = k(D), Oe = we(V);
    A(O);
    var ie = k(O, 2);
    gn(ie, 17, () => d(E).items, (ue) => ue.provider + "::" + ue.value, (ue, Le) => {
      var Y = wv(), pe = C(Y), je = we(pe, !0), Qt = k(pe, 2);
      gn(Qt, 21, () => d(Le).badges, (lt) => lt.text, (lt, Nn) => {
        var Kt = mv(), Zn = we(Kt, !0);
        me(() => {
          var di;
          Tt(Kt, 1, `mbadge ${(di = d(Nn).cls) !== null && di !== void 0 ? di : ""}`), de(Zn, d(Nn).text);
        }), J(lt, Kt);
      }), A(Qt), A(Y), me(() => {
        var lt;
        Ve(Y, "aria-selected", d(Le).value === ((lt = d(n)) === null || lt === void 0 ? void 0 : lt.value)), de(je, d(Le).label);
      }), L("click", Y, () => w(d(Le).value, d(Le).provider)), J(ue, Y);
    }), me(() => {
      var ue, Le;
      de(D, `${(ue = d(E).label) !== null && ue !== void 0 ? ue : ""} `), de(Oe, `(${(Le = d(E).items.length) !== null && Le !== void 0 ? Le : ""})`);
    }), J(y, G);
  });
  var vi = k(yr, 2), fi = (y) => {
    var E = yv();
    J(y, E);
  };
  Ce(vi, (y) => {
    d(p).length === 0 && y(fi);
  }), A(Yn), A(an), A(st);
  var Qn = k(st, 2), kr = k(C(Qn), 2), M = C(kr);
  M.value = M.__value = "stream";
  var j = k(M);
  j.value = j.__value = "interactions", A(kr), A(Qn);
  var K = k(Qn, 2), ge = k(C(K), 2), Be = C(ge);
  Be.value = Be.__value = "minimal";
  var Me = k(Be);
  Me.value = Me.__value = "low";
  var Ne = k(Me);
  Ne.value = Ne.__value = "medium";
  var We = k(Ne);
  We.value = We.__value = "high", A(ge), A(K);
  var Qe = k(K, 2), Fe = k(C(Qe), 2), qt = C(Fe);
  qt.value = qt.__value = "auto", A(Fe), nt(2), A(Qe), nt(6), A(H), A(q);
  var Ze = k(q, 2), kt = C(Ze), jt = we(kt, !0), et = k(kt, 2), Ee = C(et), St = k(Ee, 2);
  nt(2), A(et), A(Ze), A($), me((y, E) => {
    Ve(ft, "aria-expanded", d(r)), de(ye, d(l)), In = Tt(an, 1, "model-picker-popover", null, In, { open: d(r) }), de(wr, `Google: ${y != null ? y : ""} key`), de(br, `${E != null ? E : ""} model`), de(jt, d(g));
  }, [() => o(), () => d(p).reduce((y, E) => y + E.items.length, 0)]), L("click", Ye, () => {
    var y, E;
    return (y = (E = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(E);
  }), L("click", ft, b), L("keydown", an, T), Bs(cn, () => d(i), (y) => I(i, y)), L("click", Ee, () => {
    var y, E;
    return (y = (E = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(E);
  }), L("click", St, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), J(e, $), Mn();
}
Xn(["click", "keydown"]);
var xv = /* @__PURE__ */ ne('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function $v(e, t) {
  En(t, !0);
  let n = /* @__PURE__ */ oe("…");
  De(() => {
    const S = document.querySelector('meta[name="jarvis-app-version"]');
    S && I(n, S.getAttribute("content") || "…", !0);
  });
  var r = xv(), i = sn(r), s = C(i), l = k(C(s), 2), a = k(C(l), 4), o = we(a);
  A(l), A(s);
  var c = k(s, 2), v = C(c), p = k(v, 2), h = k(p, 2), _ = k(h, 6), g = C(_), w = k(g, 2), u = C(w), m = k(u, 2), b = k(m, 2);
  nt(6), A(w), A(_), A(c), A(i);
  var T = k(i, 10), $ = k(C(T), 2), q = k(C($), 10), H = k(q, 2), z = k(H, 2);
  A($);
  var F = k($, 2), he = C(F), be = k(he, 2), ve = k(be, 2), _e = k(ve, 2), X = k(_e, 2);
  A(F), nt(6), A(T), me(() => {
    var S;
    return de(o, `v${(S = d(n)) !== null && S !== void 0 ? S : ""}`);
  }), L("click", v, () => {
    var S, N;
    return (S = (N = window).openCloudSyncModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", p, () => {
    var S, N;
    return (S = (N = window).startLiveVoiceCall) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", h, () => {
    var S, N;
    return (S = (N = window).openKnowledgeModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", g, () => {
    var S, N;
    return (S = (N = window).toggleHeaderMore) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", u, () => {
    var S, N;
    return (S = (N = window).openLiveTranslateModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", m, () => {
    var S, N;
    return (S = (N = window).openDailyBriefing) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", b, () => {
    var S, N;
    return (S = (N = window).openTTSStudioModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", q, () => {
    var S, N;
    return (S = (N = window).openKnowledgeModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", H, () => {
    var S, N;
    return (S = (N = window).openTTSStudioModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", z, () => {
    var S, N;
    return (S = (N = window).toggleComposerMore) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", he, () => {
    var S, N;
    return (S = (N = window).openKnowledgeModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", be, () => {
    var S, N;
    return (S = (N = window).openTTSStudioModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", ve, () => {
    var S, N;
    return (S = (N = window).openDailyBriefing) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", _e, () => {
    var S, N;
    return (S = (N = window).openLiveTranslateModal) === null || S === void 0 ? void 0 : S.call(N);
  }), L("click", X, () => {
    var S, N;
    return (S = (N = window).openCloudSyncModal) === null || S === void 0 ? void 0 : S.call(N);
  }), J(e, r), Mn();
}
Xn(["click"]);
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
function Tv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function ja(e) {
  const t = Tv(String(e));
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
  function c() {
    let p = o();
    for (; r() === "+" || r() === "-"; ) {
      const h = i(), _ = o();
      p = h === "+" ? p + _ : p - _;
    }
    return p;
  }
  const v = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return v;
}
function Ka(e = {}) {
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
  createDefaultRegistry: Ka,
  safeCalc: ja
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
  const o = typeof r.list == "function" ? r.list() : [], c = l || qs(o), v = [];
  let p = [
    ...a,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), h = 0;
  for (let g = 1; g <= Math.max(1, i); g++) {
    const w = `${c}

${p}`;
    let u;
    try {
      u = await n(w);
    } catch (q) {
      return v.push({
        step: g,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(q == null ? void 0 : q.message) || q}`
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
      var _;
      const q = (_ = m.answer) !== null && _ !== void 0 ? _ : "";
      return v.push({
        step: g,
        tool: null,
        ok: !0,
        result: q,
        final: !0
      }), s == null || s(v[v.length - 1], { goal: t }), {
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
    h = T.ok ? 0 : h + 1;
    const $ = {
      step: g,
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
  buildSystemPrompt: qs,
  extractJsonAction: Da,
  runAgent: Ga,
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
function Ja(e) {
  try {
    return localStorage.setItem(Wa, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Ev(e = {}) {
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
      } catch (c) {
        a = c;
      }
      throw a || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${s}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: js,
  saveMcpServers: Ja,
  createMcpHandlers: Ev
});
function Sl(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Pn(Cc, { target: t }) : null;
}
function xl(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Pn(Vc, { target: t }) : null;
}
function $l(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Pn(Sv, { target: t }) : null;
}
function Tl(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Pn($v, { target: t }) : null;
}
function El(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Pn(vv, { target: t });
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
  return i(!1), Ra(() => i(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const s = fe.state.rightPanelOpen;
      r.setAttribute("aria-pressed", s ? "true" : "false"), r.classList.toggle("active", s);
    };
    r.addEventListener("click", () => fe.toggleRightPanel()), Ra(i), i();
  };
  pv(), window.__jarvisIslandReady = !1, window.appConfirm = (r) => ml("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => ml("prompt", String(r != null ? r : ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => fe.toggleRightPanel(),
    setRightPanelOpen: (r) => fe.setRightPanelOpen(r),
    setRightPanelWidth: (r) => fe.setRightPanelWidth(r),
    setPanelTab: (r) => fe.setPanelTab(r),
    setComposerSending: (r) => fe.setComposerSending(r),
    pushAgentTrace: (r) => fe.pushAgentTrace(r),
    clearAgentTrace: () => fe.clearAgentTrace(),
    getSnapshot: () => Wc()
  }, window.mountJarvisIsland = Sl, window.mountJarvisComposer = xl, window.mountJarvisSidePanel = El, window.mountJarvisSidebar = $l, window.mountJarvisChatView = Tl;
  const e = Ka({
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
    systemPrompt: () => qs(e.list()),
    mcpServers: () => js(),
    setMcpServers: (r) => Ja(r)
  };
  const t = () => {
    const r = [
      ["Island", () => {
        document.getElementById("svelte-root") && Sl();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && $l();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Tl();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && xl();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && El();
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
  Tl as mountJarvisChatView,
  xl as mountJarvisComposer,
  Sl as mountJarvisIsland,
  El as mountJarvisSidePanel,
  $l as mountJarvisSidebar
};
