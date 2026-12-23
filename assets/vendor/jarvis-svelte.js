var cs = Array.isArray, no = Array.prototype.indexOf, ai = Array.prototype.includes, Zi = Array.from, Vs = Object.keys, ea = Object.defineProperty, An = Object.getOwnPropertyDescriptor, io = Object.getOwnPropertyDescriptors, Rr = Object.prototype, ao = Array.prototype, us = Object.getPrototypeOf, Fs = Object.isExtensible, Nn = () => {
};
function so(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Or() {
  var e, t;
  return {
    promise: new Promise((n, i) => {
      e = n, t = i;
    }),
    resolve: e,
    reject: t
  };
}
function hi(e) {
  "@babel/helpers - typeof";
  return hi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, hi(e);
}
function ro(e, t) {
  if (hi(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (hi(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function lo(e) {
  var t = ro(e, "string");
  return hi(t) == "symbol" ? t : t + "";
}
function ae(e, t, n) {
  return (t = lo(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var va, ov = 1 << 24, Dt = 1024, jt = 2048, Ye = 4096, ds = 8192, Kr = 16384, vs = 32768, Da = 1 << 25, ta = 65536, cv = 1 << 17, uv = 1 << 18, si = 1 << 19, oo = 1 << 20, Ln = 1 << 25, Us = 1 << 21, fs = 1 << 22, On = 1 << 23, co = 1 << 27, jn = 1 << 26, Ei = /* @__PURE__ */ Symbol("$state"), qr = /* @__PURE__ */ Symbol("component"), uo = /* @__PURE__ */ Symbol("legacy props"), vo = /* @__PURE__ */ Symbol("proxy path"), ja = /* @__PURE__ */ Symbol("attributes"), Ga = /* @__PURE__ */ Symbol("class"), fo = /* @__PURE__ */ Symbol("style"), Ai = /* @__PURE__ */ Symbol("text"), fi = /* @__PURE__ */ Symbol("form reset");
var Ha = new class extends Error {
  constructor(...t) {
    super(...t), ae(this, "name", "StaleReactionError"), ae(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), po = !!(!((va = globalThis.document) === null || va === void 0) && va.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var ho = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, yn = {}, Oe = /* @__PURE__ */ Symbol("uninitialized");
function go() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function bo(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function na(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function mo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var Z = !1;
function ft(e) {
  Z = e;
}
var oe;
function tt(e) {
  if (e === null)
    throw na(), yn;
  return oe = e;
}
function ia() {
  return tt(/* @__PURE__ */ Ht(oe));
}
function _(e) {
  if (Z) {
    if (/* @__PURE__ */ Ht(oe) !== null)
      throw na(), yn;
    oe = e;
  }
}
function se(e = 1) {
  if (Z) {
    for (var t = e, n = oe; t--; ) n = /* @__PURE__ */ Ht(n);
    oe = n;
  }
}
function Oi(e = !0) {
  for (var t = 0, n = oe; ; ) {
    if (Jt(n) === 8) {
      var i, a = (i = Hn(n)) !== null && i !== void 0 ? i : "";
      if (a === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (a === "[" || a === "[!" || a.startsWith("[?") || a[0] === "[" && !isNaN(Number(a.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Ht(n);
    e && Ts(n), n = s;
  }
}
function ps(e) {
  var t;
  if (!e || Jt(e) !== 8)
    throw na(), yn;
  return (t = Hn(e)) !== null && t !== void 0 ? t : "";
}
function Dr(e) {
  return e === this.v;
}
function jr(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Gr(e) {
  return !jr(e, this.v);
}
function Hr(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function _o(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function yo(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function wo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ko(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function xo() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function So() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Jr() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function To() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Mo() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function $o() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Eo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ue = !1, hs = !1;
var Me = !1;
var Ao = [];
function Co(e, t = !1, n = !1) {
  return Ci(e, /* @__PURE__ */ new Map(), "", Ao, null, n);
}
function Ci(e, t, n, i, a = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var r = t.get(e);
    if (r !== void 0) return r;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (cs(e)) {
      var l = Array(e.length);
      t.set(e, l), a !== null && t.set(a, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Ci(c, t, n, i, null, s));
      }
      return l;
    }
    if (us(e) === Rr) {
      l = {}, t.set(e, l), a !== null && t.set(a, l);
      for (var u of Object.keys(e)) l[u] = Ci(e[u], t, n, i, null, s);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Ci(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (h) {
    return e;
  }
}
var Pn = [];
function zr() {
  var e = Pn;
  Pn = [], so(e);
}
function wn(e) {
  if (Pn.length === 0 && !pi) {
    var t = Pn;
    queueMicrotask(() => {
      t === Pn && zr();
    });
  }
  Pn.push(e);
}
function Po() {
  for (; Pn.length > 0; ) zr();
}
var Io = ~(jt | Ye | Dt);
function Xe(e, t) {
  e.f = e.f & Io | t;
}
function xi(e) {
  (e.f & 512) !== 0 || e.edges === null ? Xe(e, Dt) : Xe(e, Ye);
}
var Be = null;
function ni(e) {
  Be = e;
}
function xn(e, t = !1, n) {
  Be = {
    p: Be,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: ie,
    l: hs && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function Sn(e) {
  var t = Be, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) fl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Be = t.p, 0)
    var a;
  return gs(e);
}
function gs(e = {}) {
  return ea(e, qr, { value: !0 }), e;
}
function Si() {
  return !hs || Be !== null && Be.l === null;
}
var $ = null;
function Wr(e) {
  $ = e;
}
var Ki = 0, Pi = [];
function cn(e) {
  var t = $;
  return $ = e, Ki += 1, Z && e !== null && (ft(!1), Pi.push(Ki)), t;
}
function un(e) {
  Pi[Pi.length - 1] === Ki && (Pi.pop(), ft(!0)), Ki -= 1, $ = e;
}
function Vr(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function bs(e, t) {
  Vr(e, t), t.add(e);
}
function ee(e, t, n) {
  Vr(e, t), t.set(e, n);
}
function L(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function le(e, t, n) {
  return e.set(L(e, t), n), n;
}
function g(e, t) {
  return e.get(L(e, t));
}
function No(e, t, n, i) {
  var a = ie, s = t.map(Si() ? ms : Ur);
  if (!ue) {
    i(s);
    return;
  }
  var r = e.filter((u) => !u.settled);
  if (r.length > 0) {
    var l = Lo(), o = Fr();
    (r.length === 1 ? r[0].promise : Promise.all(r.map((u) => u.promise))).then(() => {
      if ((a.f & 16384) === 0) {
        l(r[0].run.get_batch());
        try {
          c();
        } catch (u) {
          Kt(u, a);
        }
        Ja();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((p) => p.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var u = n.map((p) => /* @__PURE__ */ Oo(p)), h = null;
      la(() => {
        for (var p of u) if (Ko(p)) {
          f(p);
          return;
        }
        h !== null ? K.revalidate_branch(h) : h = ot(() => {
          try {
            i([...s, ...u]);
          } catch (m) {
            Kt(m, a);
          }
        });
      }, ta);
    }
  }
}
function Lo() {
  var e = ie, t = te, n = Be, i = K, a = Me ? $ : null;
  if (0) var s;
  return function(l = i) {
    Gt(e), pt(t), ni(n), Me && Wr(a), l !== null && (e.f & 16384) === 0 && vt(l).activate();
  };
}
var Bo = !1;
function Ja(e = !0) {
  Bo = !1, Gt(null), pt(null), ni(null), Me && Wr(null), e && (K == null || K.deactivate());
}
var Ro = null;
function Fr() {
  var e = ie, t = e.b, n = vt(K);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), vt(n).decrement(e);
  };
}
function vt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ms(e) {
  var t = 2 | jt;
  return ie !== null && (ie.f |= si), {
    ctx: Be,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Dr,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Oe,
    wv: 0,
    parent: ie,
    ac: null
  };
}
var Lt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Oo(e, t, n, i) {
  var a = _i(Oe);
  a.f |= fs;
  var s = /* @__PURE__ */ new Set(), r = Ro, l = r && K, o = r && [];
  function c(u = !1) {
    var h = o;
    if (h !== null) {
      o = u ? null : [], u && (l = null);
      for (const p of h) p();
    }
  }
  return Tc(() => {
    var u, h = ie, p = Or();
    try {
      var m = e();
      if (m === Oe) return;
      var b = Promise.resolve(m), k = De == null ? void 0 : De.signal;
      b.then((A) => {
        Ja(), k != null && k.aborted || p.resolve(A);
      }, (A) => {
        Ja(), !(k != null && k.aborted || A === Ha && r === null) && p.reject(A === Ha ? Lt : A);
      });
    } catch (A) {
      p.reject(A);
    }
    var v = K, w = Fr();
    (u = v.async_deriveds.get(h)) === null || u === void 0 || u.reject(Lt), s.add(p), v.async_deriveds.set(h, p);
    const x = (A, M = void 0) => {
      if (o !== null && M !== Lt) {
        var S;
        if ((S = l) !== null && S !== void 0 || (l = v), vt(v) !== vt(l)) {
          o.push(() => {
            var z = (h.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(h) !== p : !vt(v).linked);
            x(A, z ? Lt : M);
          });
          return;
        }
      }
      if (w(), s.delete(p), M) {
        if (o !== null && l !== null && (s.size > 0 || M === Lt) && vt(l) === vt(v) && vt(v).async_deriveds.get(h) === p) {
          l = null, c();
          return;
        } else if (M === Lt) return;
      }
      var q = a.equals(A) && !M && (a.f & 8388608) === 0;
      vt(v).capture(a, M != null ? M : A, q, !!M), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i(M), i = void 0;
    };
    p.promise.then(x, (A) => x(null, A || "unknown"));
  }), Es(() => {
    i == null || i(Lt), i = void 0;
    for (const u of s) u.reject(Lt);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function Ko(e) {
  var t;
  return ((t = J == null ? void 0 : J.get(e)) !== null && t !== void 0 ? t : e).v === Oe;
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
  const t = /* @__PURE__ */ ms(e);
  return ue || yl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ur(e) {
  const t = /* @__PURE__ */ ms(e);
  return t.equals = Gr, t;
}
function qo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Ze(t[n]);
  }
}
function aa(e) {
  var t = ie, n = e.parent;
  if (!Wt && n !== null && e.v !== Oe && (n.f & 24576) !== 0)
    return go(), xi(e), e.v;
  Gt(n);
  var i = mi;
  try {
    return qo(e), Tl(e);
  } finally {
    Gt(t);
  }
}
function gi(e) {
  var t = e;
  if (ua(t)) {
    var n = pe == null ? void 0 : pe.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Fi(i.deps, i.dv) ? (n.delete(t), El(t, i)) : aa(t);
  }
}
function qi(e) {
  var t = Ae, n = t.get(e);
  if (n !== void 0 || qe !== null && (e.f & 512) === 0 && (n = Pc(e), n !== void 0))
    return n;
  var i = wi, a = pe, s = J.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & jn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !Ns((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && Fi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && Fi(e.deps, e.dv)) n = e;
  else {
    var c, u;
    aa(e), n = (c = (u = a.records) === null || u === void 0 ? void 0 : u.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : qe !== null && Ic(e, n, i), n;
}
function Do(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Bs(n), n.fn !== null && (n.teardown = Nn), Rs(n), Cs(n);
    }
  }
}
function Xr(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ii(t);
}
var Qr, Fe = null, Cn = null, K = null, Ii = null, ne = null;
function za(e) {
  ne = e;
}
function sa(e) {
  var t = ne = {
    reverted_values: new Map(ne == null ? void 0 : ne.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: ne
  };
  for (const [n, i] of e != null ? e : []) t.reverted_values.set(n, i);
  return t;
}
function Yr(e) {
  for (var t = ne; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var J = null, Ae = null, pe = null, Wa = null, Ni = /* @__PURE__ */ new Set(), Kn = /* @__PURE__ */ new Set(), pi = !1, bi = null, Di = null, Zr = 0;
var $n = null, fa = 0, jo = 1, ji = null, Va = /* @__PURE__ */ new WeakMap(), pa = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), en = /* @__PURE__ */ new WeakMap(), Qn = /* @__PURE__ */ new WeakMap(), Fn = /* @__PURE__ */ new WeakMap(), ha = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ new WeakSet(), dn = class el {
  constructor() {
    bs(this, U), ae(this, "id", jo++), ae(this, "started", !1), ae(this, "linked", !0), ae(this, "prev", null), ae(this, "next", null), ae(this, "async_deriveds", /* @__PURE__ */ new Map()), ae(this, "current", /* @__PURE__ */ new Map()), ae(this, "previous", /* @__PURE__ */ new Map()), ae(this, "records", null), ae(this, "folded", []), ee(this, Va, /* @__PURE__ */ new Map()), ee(this, pa, /* @__PURE__ */ new Map()), ee(this, et, /* @__PURE__ */ new Map()), ee(this, nn, []), ee(this, ui, null), ee(this, rn, /* @__PURE__ */ new Map()), ee(this, en, []), ee(this, Qn, /* @__PURE__ */ new Set()), ee(this, Fn, /* @__PURE__ */ new Set()), ae(this, "is_fork", !1), ae(this, "merged", null), ae(this, "merge_requests", /* @__PURE__ */ new Set()), ee(this, ha, !1), ee(this, li, !1), Cn === null ? Fe = Cn = this : (Cn.next = this, this.prev = Cn), Cn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (L(U, this, di).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ue) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (L(U, this, di).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!ue) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || L(U, this, di).call(this, n)) return !1;
    for (var i = Fe; i !== null; i = i.next)
      if (!(i !== this && !g(ha, i))) {
        for (const a of g(et, i).keys()) if (this.is_blocked_by(a, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    g(Qn, this).add(t), g(Fn, this).delete(t);
  }
  unskip_effect(t) {
    (g(Qn, this).delete(t) || !g(Fn, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => g(Qn, n).has(t)))) && this.revalidate_branch(t), g(Fn, this).add(t);
  }
  unskip_new_effect(t) {
    g(Fn, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var i = n.f;
      (i & 24576) === 0 && !L(U, this, di).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, Ye), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = Xo(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== Oe || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & On) !== 0,
      assigned: (t.f & jn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), Wt ? Yr(t) : r !== void 0 && (ne == null || ne.reverted_values.set(t, r), ne == null || ne.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Is(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & fs) !== 0
    };
    if (this.current.set(t, o), Li) {
      var c;
      ((c = tn) !== null && c !== void 0 ? c : tn = /* @__PURE__ */ new Set()).add(t);
    }
    J == null || J.set(t, o), i && ca(), Ae == null || Ae.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && Qo(t, o), i || ($n = null, fa = 0, this.mark(t, jt, s), $n = null, ar && mi.size > 0 && ec === 0 && tc());
  }
  deactivate() {
    K = Ii = J = Ae = pe = null;
  }
  flush() {
    var t = sa(this.previous);
    try {
      if (L(U, this, Qs).call(this), Ni.size > 0) for (const n of Ni)
        Ni.delete(n), n.linked && !g(li, n) && L(U, n, Qs).call(n);
    } finally {
      Zr = 0, Wa = null, bi = null, Di = null, ne = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    L(U, this, il).call(this, g(pa, this));
    for (const n of this.async_deriveds.values()) n.reject(Lt);
    L(U, this, Hi).call(this), (t = g(ui, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ue && (le(ha, this, !0), L(U, this, Wo).call(this), this.linked && this.prev !== null && L(U, this, Vo).call(this));
  }
  increment(t) {
    var n;
    if (ue) {
      var i = (n = g(et, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(et, this).set(t, i + 1);
    }
  }
  decrement(t) {
    ue && (g(nn, this).push(t), !g(li, this) && (le(li, this, !0), wn(() => {
      le(li, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(Va, this).set(t, dt != null && dt.size ? dt : null);
  }
  ondiscard(t) {
    g(pa, this).set(t, dt != null && dt.size ? dt : null);
  }
  settled() {
    var t;
    return ((t = g(ui, this)) !== null && t !== void 0 ? t : le(ui, this, Or())).promise;
  }
  static ensure() {
    if (K === null) {
      const t = K = new el();
      Ii === null && !pi && wn(() => {
        t.started || t.flush();
      });
    }
    return K;
  }
  activate() {
    if (K = this, pe = this, ji !== this.id && (ji = null), !ue) {
      J = Ae = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      J = Ae = null;
      return;
    }
    J = new Map(this.current), Ae = /* @__PURE__ */ new Map();
    for (let t = Fe; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && L(U, t, nl).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !J.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && J.set(n, i);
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
      var s = Si(), r = a.length;
      if (fa += r, fa > 1e5 && $n === null && ($n = /* @__PURE__ */ new Set()), $n !== null) {
        if ($n.has(t)) return;
        $n.add(t);
      }
      for (var l = 0; l < r; l++) {
        var o = a[l], c = o.f;
        if (!(!s && o === ie)) {
          var u = (c & jt) === 0;
          if (ar && (c & 131072) !== 0)
            this.is_fork || (u && Xe(o, n), mi.add(o));
          else if ((c & 2) !== 0) {
            u && Xe(o, n);
            var h = o;
            Ae == null || Ae.delete(h), this.mark(h, Ye, i);
          } else if (u) {
            var p = o;
            (c & 16) !== 0 && rt !== null && (Xe(p, n), rt.add(p)), i !== null ? (Xe(p, n), i.push(p)) : this.schedule(p, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Wa = t, pe !== null && pe !== this && t !== te) {
      L(U, this, Gi).call(this, t, (t.f & 2097152) !== 0 ? n : Ye);
      return;
    }
    if (Ii !== this && te === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        L(U, this, Gi).call(this, t, Ye);
        return;
      }
      n = Ye;
    }
    L(U, this, al).call(this, t, n);
  }
};
Qr = dn;
function Xs() {
  if (!ue) return !1;
  if (this.is_fork) return !0;
  for (const e of g(et, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function di(e) {
  return g(Qn, this).has(e) || (e.f & 33554432) !== 0 && !g(Fn, this).has(e);
}
function Go() {
  var e = [];
  for (const a of g(en, this))
    if (!((a.f & 16384) !== 0 || (a.f & 6144) === 0)) {
      for (var t = a, n = !1; t.parent !== null; ) {
        t = t.parent;
        var i = t.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= Dt;
        }
      }
      n || e.push(t);
    }
  return le(en, this, []), e;
}
function Qs() {
  for (var e = this; e !== null; ) e = L(U, e, Ho).call(e);
}
function Ho() {
  var e;
  if (K = Ii = this, g(nn, this).length > 0) {
    for (const v of g(nn, this)) {
      var t, n = (t = g(et, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(et, this).delete(v) : g(et, this).set(v, n - 1);
    }
    g(nn, this).length = 0;
  }
  if (ne == null || ne.derived_cache.clear(), ue && this.started && ji !== this.id && L(U, this, tl).call(this, this.current.keys()), this.started = !0, ji = this.id, g(rn, this).size > 0) {
    for (const [v, w] of g(rn, this)) L(U, this, al).call(this, v, w);
    g(rn, this).clear();
  }
  this.activate();
  for (var i = bi = [], a = [], s = Di = []; g(en, this).length > 0; ) {
    Zr++ > 1e3 && (L(U, this, Hi).call(this), Fo());
    for (const v of L(U, this, Go).call(this)) try {
      L(U, this, Jo).call(this, v, i, a);
    } catch (w) {
      throw Fa(v, !0), L(U, this, Xs).call(this) || this.discard(), w;
    }
    if (g(en, this).length > 0) {
      for (const v of a) g(en, this).push(v);
      for (const v of i) g(en, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (K = null, s.length > 0) {
    var r = Qr.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, Ye);
  }
  if (bi = null, Di = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, vt).filter((w) => w !== this && w.linked && !w.is_fork).sort((w, x) => w.id - x.id);
    if (this.merge_requests.clear(), v.length > 0) {
      L(U, this, zn).call(this, a), L(U, this, zn).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (L(U, c, Ys).call(c, l), l = c);
      }
      return l;
    }
  }
  if (L(U, this, Xs).call(this)) {
    L(U, this, zn).call(this, a), L(U, this, zn).call(this, i);
    for (const v of g(Qn, this)) Fa(v);
    return s.length > 0 ? K : null;
  }
  const u = L(U, this, zo).call(this);
  if (u)
    return L(U, this, zn).call(this, a), L(U, this, zn).call(this, i), L(U, u, Ys).call(u, this), u;
  if (ue && Kn.size > 0)
    for (const v of Kn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  L(U, this, sl).call(this, !0), L(U, this, il).call(this, g(Va, this));
  var h = Li, p = tn;
  try {
    Li = !0;
    var m = er(a);
    Me && Zs !== null && Zs(), er(i, m);
  } finally {
    Li = h, tn = p;
  }
  (e = g(ui, this)) === null || e === void 0 || e.resolve();
  var b = K;
  if (g(et, this).size === 0 && (g(en, this).length === 0 || b !== null) && L(U, this, Hi).call(this), ue && this.commit_writes(), b !== null && ne !== null)
    for (const [v, w] of ne.reverted_values) {
      var k;
      ((k = b.previous.get(v)) === null || k === void 0 ? void 0 : k.wv) !== w.wv && ne.reverted_values.delete(v);
    }
  return b;
}
function tl(e) {
  if (ue) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const r of t) {
      var i = r.reactions;
      if (i !== null)
        for (const l of i) {
          var a = l.f;
          if ((a & 2) !== 0) {
            (a & 1024) !== 0 && Xe(l, Ye), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (a & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, Ye));
        }
    }
  }
}
function Jo(e, t, n) {
  e.f ^= Dt;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || L(U, this, di).call(this, i)) && i.fn !== null) {
      s ? i.f ^= Dt : (a & 4) !== 0 ? t.push(i) : ue && (a & 16777224) !== 0 ? n.push(i) : ua(i) && ii(i);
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
function zo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && L(U, this, nl).call(this, e)) return e;
  return null;
}
function nl(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Ys(e) {
  var t;
  for (const o of e.merge_requests) this.merge_requests.add(o);
  e.merge_requests.clear();
  for (const [o, c] of e.current) {
    if (!this.previous.has(o)) {
      const u = e.previous.get(o);
      u && this.previous.set(o, u);
    }
    this.current.set(o, c);
  }
  for (const [o, c] of e.async_deriveds) {
    const u = this.async_deriveds.get(o);
    u && u !== c && c.promise.then(u.resolve, u.reject), this.async_deriveds.set(o, c);
  }
  for (const [o, c] of (t = e.records) !== null && t !== void 0 ? t : []) if ((o.f & 16) === 0) {
    var n, i, a, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (a = e.records) === null || a === void 0 || a.delete(o), Ui(o, s);
  }
  if (e.async_deriveds.clear(), g(et, e).size > 0) {
    for (const [o, c] of g(et, e)) {
      var r;
      g(et, this).set(o, ((r = g(et, this).get(o)) !== null && r !== void 0 ? r : 0) + c);
    }
    g(et, e).clear();
  }
  if (g(nn, e).length > 0) {
    for (const o of g(nn, e)) g(nn, this).push(o);
    g(nn, e).length = 0;
  }
  if (g(rn, e).size > 0) {
    for (const [o, c] of g(rn, e)) L(U, this, Gi).call(this, o, c);
    g(rn, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, L(U, e, Hi).call(e);
}
function Gi(e, t) {
  (t === 2048 || g(rn, this).get(e) !== 2048) && g(rn, this).set(e, t);
}
function zn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (jt | Ye);
    i !== 0 && (L(U, this, Gi).call(this, n, n.dv === null ? Ye : i), Xe(n, Dt));
  }
}
function Wo() {
  if (ue) {
    for (let a = Fe; a !== null; a = a.next)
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
          i && e ? a.discard() : t.length > 0 && (L(U, a, tl).call(a, t), Ni.add(a));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function il(e) {
  da(() => {
    for (const [n, i] of e) {
      if (i === null) {
        n(this);
        continue;
      }
      var t = sa();
      for (const [a, s] of i) t.reverted_values.has(a) && t.reverted_values.set(a, s);
      try {
        n(this);
      } finally {
        ne = t.parent;
      }
    }
  }), e.clear();
}
function al(e, t) {
  (e.f & 2048) === 0 && Xe(e, t), g(en, this).push(e);
}
function sl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && Qa(r) && !Qa(s);
        if (e && !n && (El(s, r), (s.f & 4194304) !== 0))
          for (let l = Fe; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(Lt);
            }
          }
        Kc(s);
      }
      Ui(s, r);
    }
  }
}
function Vo() {
  if (ue) {
    var e = this.prev, t = Fe;
    e.next = this.next, this.next === null ? Cn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Fe = this, this.id = t.id - 1;
  }
}
function Hi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Fe = t : e.next = t, t === null ? Cn = e : t.prev = e, this.linked = !1, L(U, this, sl).call(this);
  }
}
var Zs = null;
function _s(e) {
  var t = pi, n = pe !== K ? pe : null;
  pi = !0;
  try {
    var i;
    for (e && (_s(), i = e()); ; ) {
      if (Po(), K === null) return i;
      K.flush();
    }
  } finally {
    pi = t, pe = n;
  }
}
function Fo() {
  if (0) {
    var e;
    for (const i of K.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    xo();
  } catch (i) {
    Kt(i, Wa);
  }
}
var Li = !1, tn = null, rt = null, dt = null;
function Uo(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function er(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var a = e[i++];
    if ((a.f & 24576) === 0 && !(K != null && K.is_skipped(a)) && !Uo(a) && ua(a)) {
      rt = /* @__PURE__ */ new Set();
      var s = yi;
      if (ii(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && hl(a), (rt == null ? void 0 : rt.size) > 0) {
        var r = ne;
        t !== null && sa(t);
        var l = dt;
        dt = new Map(t);
        try {
          for (const u of rt) {
            if ((u.f & 24576) !== 0 || K != null && K.is_skipped(u)) continue;
            const h = [u];
            let p = u.parent;
            for (; p !== null; )
              rt.has(p) && (rt.delete(p), h.push(p)), p = p.parent;
            for (let m = h.length - 1; m >= 0; m--) {
              const b = h[m];
              (b.f & 24576) !== 0 || K != null && K.is_skipped(b) || ii(b);
            }
          }
        } finally {
          dt = l, rt == null || rt.clear(), ne = r;
        }
      }
      if (yi !== s && K !== null && tn !== null) for (const u of tn) {
        var o = K.current.get(u);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(u, o);
        }
      }
    }
    tn == null || tn.clear();
  }
  return rt = null, t;
}
function Xo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Qo(e, t) {
  ca(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | On : e.f & ~On, (e.f & 2) !== 0 && (e.f |= jn, xi(e));
}
function Yo(e) {
  var t = J, n = Ae, i = pe;
  J = Ae = pe = null;
  try {
    e();
  } finally {
    J = t, Ae = n, pe = i;
  }
}
function Fa(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    Xe(e, Dt);
    for (var n = e.first; n !== null; )
      Fa(n, t), n = n.next;
  }
}
function tr(e, t) {
  return e.label = t, Zo(e.v, t), e;
}
function Zo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[vo];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var mi = /* @__PURE__ */ new Set();
var ec = 0;
function _i(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Dr,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function re(e, t) {
  const n = _i(e, t);
  return yl(n), n;
}
// @__NO_SIDE_EFFECTS__
function ys(e, t = !1, n = !0) {
  const i = _i(e);
  if (t || (i.equals = Gr), hs && n && Be !== null && Be.l !== null) {
    var a, s;
    ((s = (a = Be.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function Bi(e) {
  te !== null && (!_t || (te.f & 131072) !== 0) && Si() && (te.f & 4325394) !== 0 && (kt === null || !kt.has(e)) && $o();
}
function R(e, t, n = !1) {
  return Bi(e), _n(e, t, n);
}
function _n(e, t, n = !1) {
  let i = n ? Bt(t) : t;
  return Ji(e, i, Di);
}
function Ji(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = J == null ? void 0 : J.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = dn.ensure();
    if ((e.f & 67110914) === 2050 && aa(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ie !== null))
      var r, l, o;
    Si() && ie !== null && (ie.f & 1024) !== 0 && (ie.f & 96) === 0 && (ut === null ? Ac([e]) : ut.push(e));
  } else Wt && Yr(e);
  return t;
}
function tc() {
  Yo(nc);
}
function nc() {
  for (const e of mi) {
    (e.f & 1024) !== 0 && Xe(e, Ye);
    let t;
    try {
      t = ua(e);
    } catch (n) {
      t = !0;
    }
    t && ii(e);
  }
  mi.clear();
}
function nr(e) {
  _n(e, e.v + 1);
}
var ic = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function ga(e) {
  var t;
  return ((t = J == null ? void 0 : J.get(e)) !== null && t !== void 0 ? t : e).v;
}
function ir(e) {
  var t, n = Wt && e.wv <= oa ? ne == null ? void 0 : ne.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : J == null ? void 0 : J.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Bt(e) {
  if (typeof e != "object" || e === null || Ei in e || qr in e) return e;
  const t = us(e);
  if (t !== Rr && t !== ao) return e;
  var n = /* @__PURE__ */ new Map(), i = cs(e), a = /* @__PURE__ */ re(0), s = null, r = Bn, l = (p) => {
    if (Bn === r) return p();
    var m = te, b = Bn;
    pt(null), or(r);
    var k = p();
    return pt(m), or(b), k;
  };
  i && n.set("length", /* @__PURE__ */ re(e.length, s));
  var o = "";
  let c = !1;
  function u(p) {
    if (!c) {
      c = !0, o = p, tr(a, `${o} version`);
      for (const [m, b] of n) tr(b, ac(o, m));
      c = !1;
    }
  }
  var h = (p, m) => l(() => {
    var b = m != null && m.writable ? m.value : Oe, k = /* @__PURE__ */ re(b, s);
    try {
      k.v = Bt(b);
    } catch (v) {
    }
    return k;
  });
  return new Proxy(e, {
    defineProperty(p, m, b) {
      (!("value" in b) || b.configurable === !1 || b.enumerable === !1 || b.writable === !1) && To(), Bi(a);
      var k = n.get(m);
      return k === void 0 ? l(() => {
        var v = /* @__PURE__ */ re(b.value, s);
        return n.set(m, v), v;
      }) : _n(k, b.value, !0), !0;
    },
    deleteProperty(p, m) {
      Bi(a);
      var b = n.get(m);
      return b === void 0 && m in p && (b = h(m, An(p, m)), n.set(m, b)), b !== void 0 && (_n(b, Oe), nr(a)), !0;
    },
    get(p, m, b) {
      var k;
      if (m === Ei) return e;
      var v = n.get(m), w = m in p;
      if (v === void 0 && (!w || !((k = An(p, m)) === null || k === void 0) && k.writable) && (v = l(() => {
        var A = Bt(w ? p[m] : Oe), M = /* @__PURE__ */ re(A, s);
        return M;
      }), n.set(m, v)), v !== void 0) {
        var x = f(v);
        return x === Oe ? void 0 : x;
      }
      return Reflect.get(p, m, b);
    },
    getOwnPropertyDescriptor(p, m) {
      var b;
      (b = this.has) === null || b === void 0 || b.call(this, p, m);
      var k = Reflect.getOwnPropertyDescriptor(p, m), v = n.get(m);
      if (v !== void 0) {
        var w = f(v);
        if (w === Oe) return;
        if (k && "value" in k) k.value = w;
        else return {
          enumerable: !0,
          configurable: !0,
          value: w,
          writable: !0
        };
      }
      return k;
    },
    has(p, m) {
      var b;
      if (m === Ei) return !0;
      var k = n.get(m), v = k === void 0 && Reflect.has(p, m);
      return k !== void 0 || (ie !== null || te !== null) && (!v || !((b = An(p, m)) === null || b === void 0) && b.writable) ? (k === void 0 && (k = l(() => {
        var w = v ? Bt(p[m]) : Oe, x = /* @__PURE__ */ re(w, s);
        return x;
      }), n.set(m, k)), f(k) !== Oe) : v;
    },
    set(p, m, b, k) {
      Bi(a);
      var v = n.get(m), w = m in p;
      if (i && m === "length") for (var x = b; x < ga(v); x += 1) {
        var A = n.get(x + "");
        A === void 0 && x in p && (A = h(x + "", An(p, x)), n.set(x + "", A)), A !== void 0 && _n(A, Oe);
      }
      var M = An(p, m);
      if (v === void 0)
        (!w || M != null && M.writable) && (v = h(m, M), _n(v, Bt(b)), n.set(m, v));
      else {
        w = ga(v) !== Oe;
        var S = l(() => Bt(b));
        _n(v, S);
      }
      if (M != null && M.set && M.set.call(k, b), !w) {
        if (i && typeof m == "string") {
          var q = n.get("length"), z = Number(m);
          Number.isInteger(z) && z >= ga(q) && _n(q, z + 1);
        }
        nr(a);
      }
      return !0;
    },
    ownKeys(p) {
      f(a);
      var m = Reflect.ownKeys(p).filter((v) => {
        var w = n.get(v);
        return w === void 0 || ir(w) !== Oe;
      });
      for (var [b, k] of n) ir(k) !== Oe && !(b in p) && m.push(b);
      return m;
    },
    setPrototypeOf() {
      Mo();
    }
  });
}
function ac(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : ic.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Ua, sc;
var rl = Jr, ll = Jr;
function rc() {
  if (Ua === void 0) {
    Ua = window, sc = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    rl = An(t, "firstChild").get, ll = An(t, "nextSibling").get, Fs(e) && (e[Ga] = void 0, e[ja] = null, e[fo] = void 0, e.__e = void 0), Fs(n) && (n[Ai] = void 0);
  }
}
function zi() {
  return $ ? $.createText("") : document.createTextNode("");
}
function qn() {
  return $ ? $.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function on(e) {
  return $ ? $.getFirstChild(e) : rl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
  return $ ? $.getNextSibling(e) : ll.call(e);
}
function y(e, t) {
  if (!Z) return /* @__PURE__ */ on(e);
  var n = /* @__PURE__ */ on(oe);
  if (n === null) n = xt(oe, zi());
  else if (t && Jt(n) !== 3) {
    var i = zi();
    return Gn(n, i), tt(i), i;
  }
  return t && xs(n), tt(n), n;
}
function nt(e, t = !1) {
  if (!Z) {
    var n = /* @__PURE__ */ on(e);
    return oc(n) && Hn(n) === "" ? /* @__PURE__ */ Ht(n) : n;
  }
  if (t) {
    if (Jt(oe) !== 3) {
      var i = zi();
      return oe && Gn(oe, i), tt(i), i;
    }
    xs(oe);
  }
  return oe;
}
function me(e, t = !1) {
  if (!Z) return /* @__PURE__ */ on(e);
  var n = y(e, t);
  return _(e), n;
}
function d(e, t = 1, n = !1) {
  let i = Z ? oe : e;
  for (var a; t--; )
    a = i, i = /* @__PURE__ */ Ht(i);
  if (!Z) return i;
  if (n) {
    if (Jt(i) !== 3) {
      var s = zi();
      return i === null ? a && cc(a, s) : Gn(i, s), tt(s), s;
    }
    xs(i);
  }
  return tt(i), i;
}
function ws(e) {
  if ($) {
    for (var t = $.getFirstChild(e); t !== null; ) {
      var n = $.getNextSibling(t);
      $.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function ol() {
  return !ue && dt === null ? !1 : (ie.f & vs) !== 0;
}
function cl(e, t, n) {
  return $ ? $.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Dn() {
  return $ ? $.createFragment() : document.createDocumentFragment();
}
function lc(e = "") {
  return $ ? $.createComment(e) : document.createComment(e);
}
function ks(e, t, n = "") {
  if ($) {
    $.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function xs(e) {
  if ($ || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Jt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function oc(e) {
  return $ ? !!e && Jt(e) === 8 : e instanceof Comment;
}
function Jt(e) {
  if (e != null) {
    if ($) {
      const t = $.getNodeType(e);
      return ho[t];
    }
    return e.nodeType;
  }
}
function Ss(e) {
  return $ ? "" : e.nodeName;
}
function ul(e) {
  return $ ? $.getLastChild(e) : e.lastChild;
}
function dl(e) {
  return $ ? $.getParent(e) : e.parentNode;
}
function xt(e, t) {
  return $ ? ($.insert(e, t, null), t) : e.appendChild(t);
}
function Gn(e, t) {
  if ($) {
    var n = $.getParent(e);
    $.insert(n, t, e);
    return;
  }
  e.before(t);
}
function cc(e, t) {
  if ($) {
    var n = $.getParent(e), i = $.getNextSibling(e);
    $.insert(n, t, i);
    return;
  }
  e.after(t);
}
function Ts(e) {
  if ($) {
    $.remove(e);
    return;
  }
  e.remove();
}
function uc(e, t) {
  return $ ? ($.remove(t), t) : e.removeChild(t);
}
function dc(e, t) {
  if ($) {
    $.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Hn(e) {
  return $ ? $.getText(e) : e.nodeValue;
}
function Ms(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function vc(e, t) {
  if ($) {
    Ms($, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function fc(e, t) {
  if ($) {
    Ms($, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ra(e, t) {
  return $ ? $.getAttribute(e, t) : e.getAttribute(t);
}
function $s(e, t) {
  if ($) {
    $.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Xa(e, t) {
  return $ ? $.hasAttribute(e, t) : e.hasAttribute(t);
}
function pc(e, t) {
  $ && Hr("innerHTML"), e.innerHTML = t;
}
function hc(e, t) {
  return $ && Hr("importNode"), document.importNode(e, t);
}
function vl(e, t, n, i) {
  if ($) {
    $.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function gc(e, t, n, i) {
  if ($) {
    $.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function bc(e, t, n) {
  e.classList.toggle(t, n);
}
function mc(e) {
  var t = ie;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Kt(e, t);
}
function Kt(e, t) {
  if (e === yn) throw e;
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
function _c(e) {
  ie === null && (te === null && ko(e), wo()), Wt && yo(e);
}
function yc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function zt(e, t) {
  var n = ie;
  n !== null && (n.f & 8192) !== 0 && (e |= ds);
  var i = {
    ctx: Be,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | jt | 512,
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
    r: $
  }, a = i;
  if ((e & 4) !== 0)
    bi !== null ? bi.push(i) : dn.ensure().schedule(i, jt);
  else if (t !== null) {
    try {
      ii(i);
    } catch (l) {
      throw Ze(i), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && (a.f & 524288) === 0 && (a = a.first, (e & 16) !== 0 && (e & 65536) !== 0 && a !== null && (a.f |= ta));
  }
  if (a !== null && (a.parent = n, n !== null && yc(a, n), te !== null && (te.f & 2) !== 0 && (e & 64) === 0)) {
    var s, r = te;
    ((s = r.effects) !== null && s !== void 0 ? s : r.effects = []).push(a);
  }
  return i;
}
function wc() {
  return te !== null && !_t;
}
function Es(e) {
  const t = zt(8, null);
  return Xe(t, Dt), t.teardown = e, t;
}
function We(e) {
  _c("$effect");
  var t = ie.f;
  if (!te && (t & 32) !== 0 && Be !== null && !Be.i) {
    var n, i = Be;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return fl(e);
}
function fl(e) {
  return zt(4 | oo, e);
}
var ar = !1;
function kc(e) {
  dn.ensure();
  const t = zt(64 | si, e);
  return () => {
    Ze(t);
  };
}
function xc(e) {
  dn.ensure();
  const t = zt(64 | si, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? ri(t, () => {
      Ze(t), i(void 0);
    }) : (Ze(t), i(void 0));
  });
}
function Sc(e) {
  return zt(4, e);
}
function Tc(e) {
  return zt(fs | si, e);
}
function As(e, t = 0) {
  return zt(8 | t, e);
}
function ke(e, t = [], n = [], i = []) {
  No(i, t, n, (a) => {
    zt(8, () => {
      e(...a.map(f));
    });
  });
}
function la(e, t = 0) {
  var n = zt(16 | t, e);
  return n;
}
function ot(e) {
  return zt(32 | si, e);
}
function pl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Wt, i = oa, a = ne, s = te;
    lr(!0), pt(null);
    try {
      t.call(null);
    } catch (r) {
      Kt(r, e.parent);
    } finally {
      lr(n, i), za(a), pt(s);
    }
  }
}
function Cs(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Bs(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Ze(n, t), n = i;
  }
}
function Mc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Ze(t), t = n;
  }
}
function Ze(e, t = !0) {
  var n = !1, i = Me ? cn(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && ($c(e.nodes.start, e.nodes.end), n = !0), e.f |= Da, Cs(e, t && !n), Rs(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    pl(e);
  } finally {
    Me && un(i);
  }
  e.f ^= Da, e.f |= Kr;
  var s = e.parent;
  s !== null && s.first !== null && hl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function $c(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Ht(e);
    Ts(e), e = n;
  }
}
function hl(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function ri(e, t, n = !0) {
  var i = [];
  e.f |= 256, gl(e, i, !0);
  var a = () => {
    n && Ze(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var r = ne, l = () => {
      if (!--s) {
        var c = ne;
        try {
          r && (r.derived_cache.clear(), za(r)), a();
        } finally {
          r && za(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else a();
}
function gl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ds;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var a = e.first; a !== null; ) {
      var s = a.next;
      if ((a.f & 64) === 0) {
        var r = (a.f & 65536) !== 0 || (a.f & 32) !== 0 && (e.f & 16) !== 0;
        gl(a, t, r ? n : !1);
      }
      a = s;
    }
  }
}
function Wi(e) {
  e.f &= -257, bl(e, !0);
}
function bl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ds;
    var i = ue && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && dn.ensure().schedule(e, Ye);
    for (var a = e.first; a !== null; ) {
      var s = a.next, r = (a.f & 65536) !== 0 || (a.f & 32) !== 0;
      bl(a, r ? t : !1), a = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Ps(e, t) {
  if (e.nodes) {
    var n = Me ? cn(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ Ht(i);
        xt(t, i), i = s;
      }
    } finally {
      Me && un(n);
    }
  }
}
var ba = null;
function sr(e) {
  Z && /* @__PURE__ */ on(e) !== null && ws(e);
}
var rr = !1;
function ml() {
  rr || (rr = !0, vl(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[fi]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Vi(e) {
  var t = te, n = ie;
  pt(null), Gt(null);
  try {
    return e();
  } finally {
    pt(t), Gt(n);
  }
}
function Ec(e, t, n, i = n) {
  e.addEventListener(t, () => Vi(n));
  const a = e[fi];
  a ? e[fi] = () => {
    a(), i(!0);
  } : e[fi] = () => i(!0), ml();
}
var Wt = !1, oa = 0;
function lr(e, t = yi) {
  Wt = e, oa = t;
}
var _l = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, te = null, _t = !1;
function pt(e) {
  te = e;
}
var ie = null;
function Gt(e) {
  ie = e;
}
var kt = null;
function yl(e) {
  if (te !== null && (!ue && (te.f & 2097152) !== 0 || (te.f & 2) !== 0)) {
    var t;
    ((t = kt) !== null && t !== void 0 ? t : kt = /* @__PURE__ */ new Set()).add(e);
  }
}
var Ce = null, lt = 0, ln = null, ut = null;
function Ac(e) {
  ut = e;
}
var yi = 1, In = 0, Bn = In;
function or(e) {
  Bn = e;
}
var qt = 0, qe = null, wi = 0;
function ca() {
  qt !== 0 && (qe == null || qe.clear(), wi++);
}
function Cc() {
  qt = 0, qe = null;
}
function Pc(e) {
  if (qe !== null) {
    var t = qe.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Ic(e, t, n) {
  qe !== null && n === wi && qe.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Is(e = !1) {
  return e || ca(), ++yi;
}
function wl(e) {
  var t;
  return J === null ? (gi(e), e.wv) : (e.f & 2) !== 0 ? qi(e).wv : ((t = J.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Fi(e, t) {
  if (e !== null) {
    if (qt !== 0 && J !== null) {
      var n;
      qt += t.length, qt > 1e5 && ((n = qe) !== null && n !== void 0 || (qe = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (wl(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Ns(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var a = e[i];
    if ((a.f & 2) === 0) {
      if (wl(a) > t) return !0;
      continue;
    }
    var s = a;
    if (J === null ? gi(a) : s = qi(a), s.wv > t) {
      if (s === a ? (a.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Ns(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function kl(e) {
  return (e.f & 4194320) !== 0 && (pe == null ? void 0 : pe.get_record(e)) || e;
}
function ua(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ns(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = kl(e), i = n.deps, a = n.dv;
    if (a === null) return !0;
    if (J === null) {
      var s = qt !== 0, r = wi;
      if (s && (qt += a.length, qt > 1e5)) {
        var l;
        if ((l = qe) !== null && l !== void 0 || (qe = /* @__PURE__ */ new Map()), (t & 512) === 0 && qe.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var u = i[o];
        if (gi(u), u.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === wi && (qe == null || qe.set(e, null));
    } else if (!Fi(i, a)) return !0;
  }
  return (t & 512) !== 0 && Xe(e, Dt), !1;
}
function xl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!ue && kt !== null && kt.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), xl(l, t, n);
      } else t === s && K.schedule(t, n === void 0 ? jt : Ye);
    }
}
var De = null, St = !1;
function kn(e) {
  St && e && Vi(() => e.abort(Ha));
}
function Ui(e, t, n = !1) {
  if (!(!St || !(t != null && t.ac))) {
    for (var i = Fe; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === pe || Ls(K, i)))) return;
    }
    kn(t.ac), t.ac = null;
  }
}
function Nc(e, t) {
  var n, i = K, a = (t & 2) !== 0;
  if (!(a && Wt)) {
    var s = i === null || !i.is_fork;
    Ui(e, pe == null || (n = pe.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? J === null || s && Qa(e) : s) && kn(e.ac);
    for (var r = Fe; r !== null; r = r.next) {
      var l;
      Ls(i, r) && Ui(e, (l = r.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function Sl(e) {
  kn(e.ac), e.ac = De;
}
function Qa({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function Ls(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (J === null || t.previous.size === 0 || e.folded.includes(t));
}
function Bs(e) {
  if (!St || (e.f & 134217728) === 0) return !1;
  e.f ^= co, kn(e.ac), e.ac = null;
  for (var t = Fe; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (kn(i.ac), i.ac = null);
  }
  return !0;
}
function Lc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : pe !== null && pe === K;
}
function Tl(e) {
  const t = K;
  var n = Ce, i = lt, a = ln, s = ut, r = te, l = kt, o = Be, c = _t, u = Bn, h = e.f;
  Ce = null, lt = 0, ln = null, ut = null, te = (h & 96) === 0 ? e : null, kt = null, ni(e.ctx), _t = !1, Bn = ++In;
  var p = De;
  De = null, St && (h & 134217728) !== 0 && Nc(e, h);
  try {
    e.f |= Us;
    var m = e.fn, b = m();
    if (e.f |= vs, cr(e, h, b, !1), Si() && ut !== null && !_t && (Ce !== null || lt > 0) && (e.f & 6146) === 0) for (var k = 0; k < ut.length; k++) xl(ut[k], e);
    if (r !== null && r !== e) {
      if (In++, r.deps !== null) for (let x = 0; x < i; x += 1) r.deps[x].rv = In;
      if (n !== null) for (const x of n) x.rv = In;
      ut !== null && (s === null ? s = ut : s.push(...ut));
    }
    return b;
  } catch (x) {
    var v = x;
    try {
      v = mc(x);
    } finally {
      cr(e, h, v, v === x);
    }
    return v;
  } finally {
    var w = De == null ? void 0 : De.signal;
    St && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (K !== null) {
        const x = vt(t);
        x !== K && x.linked && !x.is_fork && K.merge_requests.add(x);
      }
    }), e.f ^= Us, Ce = n, lt = i, ln = a, ut = s, te = r, kt = l, ni(o), _t = c, Bn = u, De = p;
  }
}
function cr(e, t, n, i) {
  var a = e.deps, s = lt + (Ce === null ? 0 : Ce.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    kn(De);
    return;
  }
  if (St && De !== null && (e.f & 134217728) === 0 && (kn(De), De = null), (t & 2) !== 0 && Wt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < lt ? a[o] : Ce[o - lt];
      l = Math.max(l, Nl(c));
    }
    _l = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & jn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && J === null && Fe !== null && Fe.next !== null && $l(e, t), Ce === null && J === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var u = 0; u < s; u++) r[u] = a[u].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && Ml(e, n, i), St && (e.ac || De) && Sl(e);
    return;
  }
  Bc(e, t, s, n, i);
}
function Ml(e, t, n) {
  var i = e.f & ~jn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Is(!0), i = n ? i | On : i & ~On), e.f = i, xi(e);
}
function Bc(e, t, n, i, a) {
  var s = Lc(t);
  if (J !== null && (t & 2) !== 0) {
    var r = J.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (Ce !== null || lt !== (l == null ? void 0 : l.length)) {
    var c;
    o = lt === 0 ? Ce : l.slice(0, lt).concat((c = Ce) !== null && c !== void 0 ? c : []);
  }
  for (var u = !s && J === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var p = o[h];
    u[h] = Rc(p), J !== null && (t & 2) !== 0 && (u[h] !== p.wv || (p.f & 1026) === 2) && (s = !0);
  }
  u.length !== n && (u.length = n), !s && J !== null && (t & 2) !== 0 && $l(e, t);
  var m = s || Al(e), b = wc() && (e.f & 512) !== 0, k = e.edges;
  if (s && k !== null) {
    if (Ce !== null) {
      e.edges = k = k.slice();
      for (p of Ce) if (!ai.call(k, p)) {
        var v, w;
        k.push(p), b && ((w = (v = p).reactions) !== null && w !== void 0 ? w : v.reactions = []).push(e);
      }
    }
  } else if (!m && k === l) {
    if (k !== null) for (h = lt; h < k.length; h++) Xi(e, k[h]);
    if (b && Ce !== null) {
      var x, A;
      for (p of Ce) ((A = (x = p).reactions) !== null && A !== void 0 ? A : x.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var M, S = new Set(o);
    if (m) for (var q = Fe; q !== null; q = q.next) {
      var z, O;
      for (p of (z = (O = q.records) === null || O === void 0 || (O = O.get(e)) === null || O === void 0 ? void 0 : O.deps) !== null && z !== void 0 ? z : []) S.add(p);
    }
    var X = m ? Array.from(S) : o;
    for (p of (M = k) !== null && M !== void 0 ? M : []) S.delete(p) || Xi(e, p);
    if (b) {
      var de, ve;
      for (p of S) ((ve = (de = p).reactions) !== null && ve !== void 0 ? ve : de.reactions = []).push(e);
    }
    e.edges = X;
  }
  if (s) {
    var _e, Q = pe;
    ((_e = Q.records) !== null && _e !== void 0 ? _e : Q.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: i,
      e: a,
      wv: Oc(e, Q, i, a),
      ac: De
    } : {
      deps: o,
      dv: u,
      ac: De
    });
  } else if (e.deps = o, e.dv = u, St && (e.ac || De) && Sl(e), (t & 2) !== 0) {
    var T;
    Ml(e, i, a), pe == null || (T = pe.records) === null || T === void 0 || T.delete(e);
  }
}
function $l(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = St ? e.ac : null, s = a !== null && K !== null && K.is_fork && !a.signal.aborted, r = Fe; r !== null; r = r.next) {
      var l;
      if (r !== pe && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || Ls(K, r))) {
        var o, c, u;
        (o = i) !== null && o !== void 0 || (i = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((u = (c = r).records) !== null && u !== void 0 ? u : c.records = /* @__PURE__ */ new Map()).set(e, i);
      }
    }
    s && i !== void 0 && (i.ac = a, e.ac = null);
  }
}
function Rc(e) {
  var t;
  if (J === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Ae.get(e);
    return i !== void 0 ? i.wv : (n = ln == null ? void 0 : ln.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = J.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Oc(e, t, n, i) {
  if (!i) {
    var a = t.get_record(e);
    if (a !== void 0 && !a.e && e.equals.call(a, n)) return a.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Is(!0);
}
function El(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | On : i.f & ~On) & ~jn, xi(i);
  }
  St && kn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Al(e) {
  for (var t = Fe; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Kc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Al(e))) {
    for (var i of t) (n === null || !ai.call(n, i)) && Xi(e, i);
    e.edges = n;
  }
}
function Cl(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  ai.call(i, t) || i.push(t);
}
function Xi(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = no.call(n, e);
    if (i !== -1) {
      var a = n.length - 1;
      a === 0 ? n = t.reactions = null : (n[i] = n[a], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Ce === null || !ai.call(Ce, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Ae == null || Ae.delete(s)), s.v !== Oe && xi(s), St && Bs(s)) {
      var r;
      ca(), Xe(s, jt), s.dv = null;
      for (var l = Fe; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
      Ae == null || Ae.delete(s);
    }
    Do(s), Rs(s);
  }
}
function Rs(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Xi(e, t[n]);
}
function ii(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Xe(e, Dt);
    var n = ie;
    ie = e;
    var i = Me ? cn(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? Mc(e) : Cs(e), pl(e);
      var l = Tl(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = yi, 0)
        for (var o of e.edges) ;
    } finally {
      ie = n, Me && un(i);
    }
  }
}
async function qc() {
  if (ue) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), _s();
}
function f(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  ba == null || ba.add(e);
  var a = null;
  if (te !== null && !_t && !(ie !== null && (ie.f & 16384) !== 0) && (kt === null || !kt.has(e))) {
    i = n && (e.f & 512) === 0 && (te.f & 512) !== 0;
    var s = te.deps;
    if ((te.f & 2097152) !== 0)
      e.rv < In && (e.rv = In, Ce === null && s !== null && s[lt] === e ? lt++ : Ce === null ? Ce = [e] : Ce.push(e));
    else {
      a = te;
      var r = te.edges;
      (r === null || !ai.call(r, e)) && (te.edges = r === null ? [e] : [...r, e]), Cl(e, te);
    }
  }
  if (0) {
    if (!_t && pe === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !_t && tracing_expressions !== null && te !== null && tracing_expressions.reaction === te && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Wt) {
    var u = Il(e);
    if (u !== void 0) {
      if (u.e) throw u.v;
      return u.v;
    }
  }
  var h;
  if (n) {
    var p = e, m = (p.f & vs) === 0;
    if (i && (p.f |= 512), (t & 512) === 0 && !m && qt === 0) {
      qt = 1;
      try {
        J === null ? gi(p) : h = qi(p);
      } finally {
        Cc();
      }
    } else J === null ? gi(p) : h = qi(p);
    if (h !== void 0 && (p.f & 512) === 0 && te !== null && !_t && (te.f & 2097152) !== 0) {
      var b, k = ((b = ln) !== null && b !== void 0 ? b : ln = /* @__PURE__ */ new Map()).get(p);
      ln.set(p, k === void 0 || k === h.wv ? h.wv : -1);
    }
    i && !m && (Xr(p), Pl(p));
  } else J !== null && (h = J.get(e));
  if (a !== null && Dc(a, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Dc(e, t, n) {
  var i = kl(e), a = i.deps;
  i.dv !== null && (a === null || !ai.call(a, t)) && (i.deps = a === null ? [t] : [...a, t], i.dv.push(n));
}
function Pl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Cl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Xr(t), Pl(t));
}
function Il(e) {
  var t, n, i, a = e.wv > oa || ne == null ? void 0 : ne.reverted_values.get(e);
  if ((e.f & 2) === 0) return a;
  var s = e, r = (ne != null ? ne : sa()).derived_cache, l = r.get(s);
  if (l !== void 0) return l;
  var o = a != null ? a : J == null ? void 0 : J.get(s), c = o === void 0 ? (s.f & jn) !== 0 : o.assigned, u = o === void 0 && !c ? s.dv : null, h = (t = s.deps) !== null && t !== void 0 ? t : [], p = c || u !== null, m = (n = u == null ? void 0 : u.length) !== null && n !== void 0 ? n : h.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var b = 0; p && b < m; b++) {
    var k = Nl(h[b]);
    p = u === null ? k <= o.wv : k === u[b];
  }
  return p ? l = o : (aa(s), l = _l, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function Nl(e) {
  var t, n;
  return ((t = (n = Il(e)) !== null && n !== void 0 ? n : J == null ? void 0 : J.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function da(e) {
  var t = _t;
  try {
    return _t = !0, e();
  } finally {
    _t = t;
  }
}
var jc = [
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
  ...jc,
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
], Gc = ["touchstart", "touchmove"];
function Hc(e) {
  return Gc.includes(e);
}
var Jc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], fv = [
  ...Jc,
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
], Yn = /* @__PURE__ */ Symbol("events"), Ri = /* @__PURE__ */ Symbol("propagation stopped at"), Ll = /* @__PURE__ */ new Set(), Ya = /* @__PURE__ */ new Set();
function zc(e, t, n, i = {}) {
  var a = $ != null;
  function s(...r) {
    if (a) return Vi(() => n == null ? void 0 : n.apply(this, r));
    var l = r[0];
    if (i.capture || Za.call(t, l), i.capture || l[Ri] !== t) return Vi(() => n == null ? void 0 : n.call(this, l));
  }
  return vl(t, e, s, i), s;
}
function Os(e, t, n, i, a) {
  var s = {
    capture: i,
    passive: a
  }, r = zc(e, t, n, s);
  $ == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Es(() => {
    gc(t, e, r, s);
  });
}
function D(e, t, n) {
  var i;
  ((i = t[Yn]) !== null && i !== void 0 ? i : t[Yn] = {})[e] = n;
}
function vn(e) {
  for (var t = 0; t < e.length; t++) Ll.add(e[t]);
  for (var n of Ya) n(e);
}
var Ti = /* @__PURE__ */ new Map();
function Wc(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if (!t.has(s)) {
        t.add(s);
        var r = Hc(s);
        for (const c of [e, document]) {
          var l = Ti.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ti.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, Za, { passive: r }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(Zi(Ll)), Ya.add(n), () => {
    for (var i of t) for (const r of [e, document]) {
      var a = Ti.get(r), s = a.get(i);
      --s == 0 ? (r.removeEventListener(i, Za), a.delete(i), a.size === 0 && Ti.delete(r)) : a.set(i, s);
    }
    Ya.delete(n);
  };
}
var ma = null, _a = !1;
function Za(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Ri] === n)) {
    i || delete e[Ri];
    var a = n.ownerDocument, s = e.type, r = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = r[0] || e.target;
    ma = e, _a || (_a = !0, setTimeout(() => {
      _a = !1, ma = null;
    }));
    var o = 0, c = ma === e && e[Yn];
    if (c) {
      var u = r.indexOf(c);
      if (u !== -1 && (n === document || n === window)) {
        e[Yn] = n;
        return;
      }
      var h = r.indexOf(n);
      if (h === -1) return;
      u <= h && (o = u);
    }
    if (l = r[o] || e.target, l !== n) {
      ea(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || a;
        }
      });
      var p = te, m = ie;
      pt(null), Gt(null);
      try {
        for (var b, k = []; l !== null && l !== n; ) {
          try {
            var v, w = (v = l[Yn]) === null || v === void 0 ? void 0 : v[s];
            w != null && (!l.disabled || e.target === l) && w.call(l, e);
          } catch (x) {
            b ? k.push(x) : b = x;
          }
          if (e.cancelBubble) {
            i || (e[Ri] = n);
            break;
          }
          o++, l = o < r.length ? r[o] : null;
        }
        if (b) {
          for (let x of k) queueMicrotask(() => {
            throw x;
          });
          throw b;
        }
      } finally {
        l = null, e[Yn] = n, delete e.currentTarget, pt(p), Gt(m);
      }
    }
  }
}
var Wn, ya = ((Wn = globalThis) === null || Wn === void 0 || (Wn = Wn.window) === null || Wn === void 0 ? void 0 : Wn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Vc(e) {
  var t;
  return (t = ya == null ? void 0 : ya.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Fc(e) {
  var t = cl("template");
  return pc(t, Vc(e.replaceAll("<!>", "<!---->"))), t.content;
}
function ei(e, t) {
  var n = ie;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function W(e, t) {
  var n = (t & 1) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (Z)
      return ei(oe, null), oe;
    i === void 0 && (i = Fc(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ on(i)));
    var s = hc(i, !0);
    return n ? ei(/* @__PURE__ */ on(s), ul(s)) : ei(s, s), s;
  };
}
function Ks() {
  if (Z)
    return ei(oe, null), oe;
  var e = Dn(), t = lc(""), n = qn();
  return xt(e, t), xt(e, n), ei(t, n), e;
}
function G(e, t) {
  if (Z) {
    var n = ie;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = oe), ia();
    return;
  }
  e !== null && Gn(e, t);
}
var Uc = ta | si, Bl = !1, Ot = /* @__PURE__ */ new WeakMap(), es = /* @__PURE__ */ new WeakMap(), an = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Ve = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap(), Mi = /* @__PURE__ */ new WeakMap(), $i = /* @__PURE__ */ new WeakMap(), Le = /* @__PURE__ */ new WeakSet(), Xc = class {
  constructor(e, t, n, i) {
    var a, s;
    bs(this, Le), ae(this, "parent", void 0), ae(this, "is_pending", !1), ae(this, "transform_error", void 0), ee(this, Ot, void 0), ee(this, es, Z ? oe : null), ee(this, an, void 0), ee(this, ki, void 0), ee(this, Ve, void 0), ee(this, yt, null), ee(this, bt, null), ee(this, wt, null), ee(this, Zn, null), ae(this, "local_pending_count", 0), ee(this, Mi, !1), ee(this, $i, []), ae(this, "effect_pending", null), ae(this, "effect_pending_subscriber", null), le(Ot, this, e), le(an, this, t), le(ki, this, (r) => {
      var l = ie;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = ie.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), le(Ve, this, la(() => {
      if (Z) {
        const r = ps(g(es, this));
        ia();
        const l = ue && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          L(Le, this, Yc).call(this, o);
        } else l ? L(Le, this, Zc).call(this) : L(Le, this, Qc).call(this);
      } else L(Le, this, Ol).call(this);
      if (ue && t.pending) return () => {
        Kn.delete(this);
      };
    }, Uc)), Z && le(Ot, this, oe);
  }
  defer_effect(e) {
    g($i, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(yt, this));
  }
  reveal() {
    if (this.is_pending = !1, ue && Kn.delete(this), g(bt, this) && ri(g(bt, this), () => {
      le(bt, this, null);
    }), g(Zn, this)) {
      var e = Me ? cn(g(Ve, this).r) : null;
      try {
        Gn(g(Ot, this), g(Zn, this)), le(Zn, this, null);
      } finally {
        Me && un(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g($i, this))
      Xe(t, jt), e.push(t);
    g($i, this).length = 0;
  }
  update_effect_pending(e) {
    ue && (this.local_pending_count += e, !(!this.effect_pending || g(Mi, this)) && (le(Mi, this, !0), wn(() => {
      le(Mi, this, !1), this.effect_pending && Ji(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === yn || !Bl || !g(an, this).onerror && !g(an, this).failed) throw e;
    ue && (K != null && K.is_fork) ? (g(yt, this) && K.skip_effect(g(yt, this)), g(bt, this) && K.skip_effect(g(bt, this)), g(wt, this) && K.skip_effect(g(wt, this)), K.oncommit(() => {
      L(Le, this, Rn).call(this) || L(Le, this, ur).call(this, e);
    })) : L(Le, this, ur).call(this, e);
  }
};
function Qc() {
  var e = Z;
  try {
    le(yt, this, ot(() => g(ki, this).call(this, g(Ot, this))));
  } catch (t) {
    e && ft(!0), this.error(t);
  }
}
function Yc(e) {
  const t = g(an, this).failed, { reset: n, invoke_onerror: i } = L(Le, this, Rl).call(this, e);
  wn(i), t && le(wt, this, ot(() => {
    t(g(Ot, this), () => e, () => n);
  }));
}
function Rl(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!L(Le, this, Rn).call(this)) {
      if (t) {
        mo();
        return;
      }
      t = !0, n && Eo(), g(wt, this) !== null && ri(g(wt, this), () => {
        le(wt, this, null);
      }), L(Le, this, qs).call(this, () => {
        L(Le, this, Ol).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!L(Le, this, Rn).call(this))
        try {
          var s, r;
          n = !0, (s = (r = g(an, this)).onerror) === null || s === void 0 || s.call(r, e, i), n = !1;
        } catch (l) {
          Kt(l, g(Ve, this) && g(Ve, this).parent);
        }
    }
  };
}
function Rn() {
  return (g(Ve, this).f & (Kr | Da)) !== 0;
}
function Zc() {
  const e = g(an, this).pending;
  !ue || !e || (this.is_pending = !0, le(bt, this, ot(() => e(g(Ot, this)))), wn(() => {
    if (!L(Le, this, Rn).call(this)) {
      var t = Me ? cn(g(Ve, this).r) : null, n = le(Zn, this, Dn()), i = qn();
      xt(n, i);
      try {
        le(yt, this, L(Le, this, qs).call(this, () => ot(() => g(ki, this).call(this, i))));
        var a = dn.ensure();
        !ue || this.is_ready(a) ? this.reveal() : Kn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          Kt(r, g(Ve, this).parent);
        }
      } finally {
        Me && un(t);
      }
    }
  }));
}
function Ol() {
  try {
    this.local_pending_count = 0, le(yt, this, ot(() => {
      g(ki, this).call(this, g(Ot, this));
    }));
    const n = ue ? g(an, this).pending : void 0;
    var e = dn.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = le(Zn, this, Dn());
      Ps(g(yt, this), t), le(bt, this, ot(() => n(g(Ot, this)))), Kn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function qs(e) {
  var t = ie, n = te, i = Be;
  Gt(g(Ve, this)), pt(g(Ve, this)), ni(g(Ve, this).ctx);
  var a = Me ? cn(g(Ve, this).r) : null;
  try {
    return dn.ensure(), e();
  } finally {
    Gt(t), pt(n), ni(i), Me && un(a);
  }
}
function ur(e) {
  if (!Bl) return;
  ue && this.is_pending && (this.is_pending = !1, Kn.delete(this)), g(yt, this) && (Ze(g(yt, this)), le(yt, this, null)), g(bt, this) && (Ze(g(bt, this)), le(bt, this, null)), g(wt, this) && (Ze(g(wt, this)), le(wt, this, null)), Z && (tt(g(es, this)), se(), tt(Oi()));
  let t = g(an, this).failed;
  const n = (i) => {
    if (L(Le, this, Rn).call(this)) return;
    const { reset: a, invoke_onerror: s } = L(Le, this, Rl).call(this, i);
    s(), t && !L(Le, this, Rn).call(this) && le(wt, this, L(Le, this, qs).call(this, () => {
      try {
        return ot(() => {
          var r = ie;
          r.b = this, r.f |= 128, t(g(Ot, this), () => i, () => a);
        });
      } catch (r) {
        return Kt(r, g(Ve, this).parent), null;
      }
    }));
  };
  wn(() => {
    if (!L(Le, this, Rn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        Kt(a, g(Ve, this) && g(Ve, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => Kt(a, g(Ve, this) && g(Ve, this).parent)) : n(i);
    }
  });
}
var dr = !0;
function fe(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ai]) !== null && n !== void 0 ? n : e[Ai] = Hn(e)) && (e[Ai] = i, dc(e, `${i}`));
}
function je(e, t) {
  return Kl(e, t);
}
function eu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = Z, s = oe;
  try {
    for (var r = /* @__PURE__ */ on(i); r && (Jt(r) !== 8 || Hn(r) !== "["); ) r = /* @__PURE__ */ Ht(r);
    if (!r) throw yn;
    ft(!0), tt(r);
    const l = Kl(e, {
      ...t,
      anchor: r
    });
    return ue && K !== null && K.commit_writes(), ft(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== yn && console.warn("Failed to hydrate: ", l), t.recover === !1 && So(), ws(i), ft(!1), je(e, t);
  } finally {
    ft(a), tt(s);
  }
}
function Kl(e, t) {
  if (Me && t.renderer) {
    var n = cn(t.renderer);
    try {
      return vr(e, t);
    } finally {
      un(n);
    }
  }
  return vr(e, t);
}
function vr(e, { target: t, anchor: n, props: i = {}, events: a, context: s, intro: r = !0, transformError: l, renderer: o }) {
  var c = void 0, u = xc(() => {
    var h = n != null ? n : xt(t, qn());
    new Xc(h, { pending: () => {
    } }, (m) => {
      xn({});
      var b = Be;
      if (s && (b.c = s), a && (i.$$events = a), Z && ei(m, null), dr = r, c = e(m, i) || gs(), dr = !0, Z && (ie.nodes.end = oe, oe === null || Jt(oe) !== 8 || Hn(oe) !== "]"))
        throw na(), yn;
      Sn();
    }, l);
    var p = o ? null : Wc(t);
    return () => {
      if (p == null || p(), h !== n) {
        var m = dl(h);
        m && uc(m, h);
      }
    };
  });
  return ts.set(c, u), c;
}
var ts = /* @__PURE__ */ new WeakMap();
function tu(e, t) {
  const n = ts.get(e);
  return n ? (ts.delete(e), n(t)) : Promise.resolve();
}
var bn = /* @__PURE__ */ new WeakMap(), mn = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), wa = /* @__PURE__ */ new WeakMap(), ka = /* @__PURE__ */ new WeakMap(), xa = /* @__PURE__ */ new WeakMap(), Sa = /* @__PURE__ */ new WeakMap(), nu = class {
  constructor(e, t = !0) {
    ae(this, "anchor", void 0), ee(this, bn, /* @__PURE__ */ new Map()), ee(this, mn, /* @__PURE__ */ new Map()), ee(this, Zt, /* @__PURE__ */ new Map()), ee(this, oi, /* @__PURE__ */ new Set()), ee(this, wa, !0), ee(this, ka, null), ee(this, xa, (n) => {
      if (g(bn, this).has(n)) {
        var i = Me ? cn(g(ka, this)) : null;
        try {
          var a = g(bn, this).get(n), s = g(mn, this).get(a);
          if (s)
            Wi(s), g(oi, this).delete(a);
          else {
            var r = g(Zt, this).get(a);
            r && (Wi(r.effect), g(mn, this).set(a, r.effect), g(Zt, this).delete(a), Ts(ul(r.fragment)), Gn(this.anchor, r.fragment), s = r.effect, s.f &= ~Ln);
          }
          g(Sa, this).call(this, n);
          for (const [l, o] of g(mn, this)) {
            if (l === a || g(oi, this).has(l)) continue;
            const c = () => {
              if (Array.from(g(bn, this).values()).includes(l)) {
                var u = Dn();
                Ps(o, u), xt(u, qn()), g(Zt, this).set(l, {
                  effect: o,
                  fragment: u
                });
              } else Ze(o);
              g(oi, this).delete(l), g(mn, this).delete(l);
            };
            g(wa, this) || !s ? (g(oi, this).add(l), ri(o, c, !1)) : c();
          }
        } finally {
          Me && un(i);
        }
      }
    }), ee(this, Sa, (n) => {
      for (const a of g(bn, this).keys()) (a === n || !a.linked) && g(bn, this).delete(a);
      const i = Array.from(g(bn, this).values());
      for (const [a, s] of g(Zt, this)) i.includes(a) || (Ze(s.effect), g(Zt, this).delete(a));
    }), this.anchor = e, le(wa, this, t), le(ka, this, $);
  }
  ensure(e, t) {
    var n = K, i = ol();
    if (t && !g(mn, this).has(e) && !g(Zt, this).has(e))
      if (i) {
        var a = Dn(), s = qn();
        xt(a, s);
        var r = ot(() => t(s));
        r.f |= Ln, n.unskip_new_effect(r), g(Zt, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(mn, this).set(e, ot(() => t(this.anchor)));
    if (g(bn, this).set(n, e), i) {
      for (const [l, o] of g(mn, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(Zt, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g(xa, this)), n.ondiscard(g(Sa, this));
    } else
      Z && (this.anchor = oe), g(xa, this).call(this, n);
  }
};
function ze(e, t, n = !1) {
  var i;
  Z && (i = oe, ia());
  var a = new nu(e), s = n ? ta : 0;
  function r(l, o) {
    if (Z) {
      var c = ps(i);
      if (l !== parseInt(c.substring(1))) {
        var u = Oi();
        tt(u), a.anchor = u, ft(!1), a.ensure(l, o), ft(!0);
        return;
      }
    }
    a.ensure(l, o);
  }
  la(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, r(c, o);
    }), l || r(-1, null);
  }, s);
}
var fr = [...` 	
\r\f \v\uFEFF`];
function iu(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var a of Object.keys(n)) if (n[a]) i = i ? i + " " + a : a;
    else if (i.length)
      for (var s = a.length, r = 0; (r = i.indexOf(a, r)) >= 0; ) {
        var l = r + s;
        (r === 0 || fr.includes(i[r - 1])) && (l === i.length || fr.includes(i[l])) ? i = (r === 0 ? "" : i.substring(0, r)) + i.substring(l + 1) : r = l;
      }
  }
  return i === "" ? null : i;
}
function ql(e, t) {
  return t;
}
function au(e, t, n) {
  for (var i = [], a = t.length, s, r = 0; r < a; r++) {
    let h = t[r];
    ri(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var p = e.outrogroups;
          ns(e, Zi(s.done)), p.delete(s), p.size === 0 && (e.outrogroups = null);
        }
      } else i.push(h);
    }, !1);
  }
  if (i.length === a) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = dl(o);
      ws(c), xt(c, o), e.items.clear();
    }
    ns(e, t, !l);
  } else {
    var u;
    s = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const h of i) s.pending.delete(h);
    ((u = e.outrogroups) !== null && u !== void 0 ? u : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
  }
}
function Dl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function ns(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? Dl(e) : void 0, a = 0; a < t.length; a++) {
    var s = t[a];
    if (i != null && i.has(s)) {
      s.f |= Ln;
      const r = Dn();
      Ps(s, r), s !== e.effect.last && (gt(e, s.prev, s.next), gt(e, e.effect.last, s), gt(e, s, null));
    } else Ze(t[a], n);
  }
}
function su(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var pr = /* @__PURE__ */ new WeakMap(), hr = {};
function gr() {
  var e = pr.get($ != null ? $ : hr);
  if (e) return e;
  var t = qn();
  if ($) {
    var n = Dn();
    xt(n, t);
  }
  return pr.set($ != null ? $ : hr, t), t;
}
function sn(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = $;
  if (o) {
    var u = e;
    r = Z ? tt(/* @__PURE__ */ on(u)) : xt(u, qn());
  }
  Z && ia();
  var h = null, p = /* @__PURE__ */ Ur(() => {
    var A = n();
    return cs(A) ? A : A == null ? [] : Zi(A);
  }), m = /* @__PURE__ */ new Map(), b = !0;
  function k(A) {
    if ((x.effect.f & 16384) === 0) {
      var M = Me ? cn(c) : null;
      try {
        x.pending.delete(A);
        var S = f(p);
        x.fallback = h, ru(x, S, r, t, i), h !== null && (S.length === 0 ? (h.f & 33554432) === 0 ? Wi(h) : (h.f ^= Ln, vi(h, null, r)) : ri(h, () => {
          h = null;
        }));
      } finally {
        Me && un(M);
      }
      w();
    }
  }
  function v(A) {
    x.pending.delete(A), (x.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var A, M = x.effect.last; M !== null; ) {
      var S = M.prev;
      if ((M.f & 32) !== 0 && M !== h) {
        var q;
        if ((M.f & 33554432) === 0) break;
        (q = A) !== null && q !== void 0 || (A = Dl(x)), !A.has(M) && !su(x, M) && Ze(M);
      }
      M = S;
    }
  }
  var x = {
    effect: la(() => {
      var A = f(p), M = A.length;
      let S = !1;
      Z && ps(r) === "[!" != (M === 0) && (r = Oi(), tt(r), ft(!1), S = !0);
      for (var q = /* @__PURE__ */ new Set(), z = K, O = ol(), X = 0; X < M; X += 1) {
        Z && Jt(oe) === 8 && Hn(oe) === "]" && (r = oe, S = !0, ft(!1));
        var de = A[X], ve = i(de, X);
        if (0)
          var _e;
        var Q = b ? null : l.get(ve);
        Q ? (Q.v && Ji(Q.v, de), Q.i && Ji(Q.i, X), O && z.unskip_effect(Q.e)) : (Q = lu(l, b ? r : gr(), de, ve, X, a, t, n), b || (Q.e.f |= Ln, O && z.unskip_new_effect(Q.e)), l.set(ve, Q)), q.add(ve);
      }
      if (M === 0 && s && !h && (b ? h = ot(() => s(r)) : (h = ot(() => s(gr())), h.f |= Ln, O && z.unskip_new_effect(h))), O && h !== null && (M === 0 ? z.unskip_effect(h) : z.skip_effect(h)), M > q.size && _o("", "", ""), Z && M > 0 && tt(Oi()), !b)
        if (m.set(z, q), O) {
          for (const [T, I] of l) q.has(T) || z.skip_effect(I.e);
          z.oncommit(k), z.ondiscard(v);
        } else k(z);
      S && ft(!0), f(p);
    }),
    flags: t,
    items: l,
    pending: m,
    outrogroups: null,
    fallback: h
  };
  b = !1, Z && (r = oe);
}
function ci(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function ru(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = ci(e.effect.first), c, u = null, h, p = [], m = [], b, k, v, w;
  if (s) {
    for (w = 0; w < r; w += 1)
      if (b = t[w], k = a(b, w), v = l.get(k).e, (v.f & 33554432) === 0) {
        var x, A;
        (x = v.nodes) === null || x === void 0 || (x = x.a) === null || x === void 0 || x.measure(), ((A = h) !== null && A !== void 0 ? A : h = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (w = 0; w < r; w += 1) {
    if (b = t[w], k = a(b, w), v = l.get(k).e, e.outrogroups !== null) for (const he of e.outrogroups)
      he.pending.delete(v), he.done.delete(v);
    if ((v.f & 8192) !== 0 && (Wi(v), s)) {
      var M, S;
      (M = v.nodes) === null || M === void 0 || (M = M.a) === null || M === void 0 || M.unfix(), ((S = h) !== null && S !== void 0 ? S : h = /* @__PURE__ */ new Set()).delete(v);
    }
    if ((v.f & 33554432) !== 0)
      if (v.f ^= Ln, v === o) vi(v, null, n);
      else {
        var q = u ? u.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), gt(e, u, v), gt(e, v, q), vi(v, q, n), u = v, p = [], m = [], o = ci(u.next);
        continue;
      }
    if (v !== o) {
      if (c !== void 0 && c.has(v)) {
        if (p.length < m.length) {
          var z = m[0], O;
          u = z.prev;
          var X = p[0], de = p[p.length - 1];
          for (O = 0; O < p.length; O += 1) vi(p[O], z, n);
          for (O = 0; O < m.length; O += 1) c.delete(m[O]);
          gt(e, X.prev, de.next), gt(e, u, X), gt(e, de, z), o = z, u = de, w -= 1, p = [], m = [];
        } else
          c.delete(v), vi(v, o, n), gt(e, v.prev, v.next), gt(e, v, u === null ? e.effect.first : u.next), gt(e, u, v), u = v;
        continue;
      }
      for (p = [], m = []; o !== null && o !== v; ) {
        var ve;
        ((ve = c) !== null && ve !== void 0 ? ve : c = /* @__PURE__ */ new Set()).add(o), m.push(o), o = ci(o.next);
      }
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && p.push(v), u = v, o = ci(v.next);
  }
  if (e.outrogroups !== null) {
    for (const he of e.outrogroups) if (he.pending.size === 0) {
      var _e;
      ns(e, Zi(he.done)), (_e = e.outrogroups) === null || _e === void 0 || _e.delete(he);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var Q = [];
    if (c !== void 0)
      for (v of c) (v.f & 8192) === 0 && Q.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && Q.push(o), o = ci(o.next);
    var T = Q.length;
    if (T > 0) {
      var I = (i & 4) !== 0 && r === 0 ? n : null;
      if (s) {
        var xe, it;
        for (w = 0; w < T; w += 1) {
          var ht, Pe = (ht = Q[w].nodes) === null || ht === void 0 ? void 0 : ht.a;
          Pe == null || Pe.measure(), Pe == null || Pe.capture_size();
        }
        for (w = 0; w < T; w += 1) (xe = Q[w].nodes) === null || xe === void 0 || (xe = xe.a) === null || xe === void 0 || xe.set_position();
        for (w = 0; w < T; w += 1) (it = Q[w].nodes) === null || it === void 0 || (it = it.a) === null || it === void 0 || it.set_transform();
      }
      au(e, Q, I);
    }
  }
  s && wn(() => {
    if (h !== void 0)
      for (v of h) {
        var he;
        (he = v.nodes) === null || he === void 0 || (he = he.a) === null || he === void 0 || he.apply();
      }
  });
}
function lu(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ ys(n, !1, !1) : _i(n) : null, c = (r & 2) !== 0 ? _i(a) : null;
  return {
    v: o,
    i: c,
    e: ot(() => (s(t, o != null ? o : n, c != null ? c : a, l), () => {
      e.delete(i);
    }))
  };
}
function vi(e, t, n) {
  if (e.nodes)
    for (var i = e.nodes.start, a = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : n; i !== null; ) {
      var r = /* @__PURE__ */ Ht(i);
      if (Gn(s, i), i === a) return;
      i = r;
    }
}
function gt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function mt(e, t, n, i, a, s) {
  var r = e[Ga];
  if (Z || r !== n || r === void 0 || Me && $ !== null) {
    var l = iu(n, i, s);
    (!Z || l !== ra(e, "class")) && (l == null ? $s(e, "class") : t ? e.className = l : ks(e, "class", l)), e[Ga] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && bc(e, o, c);
  }
  return s;
}
function ou(e, t) {
  if ($) {
    Ms($, e, "selected", t);
    return;
  }
  t ? Xa(e, "selected") || ks(e, "selected", "") : $s(e, "selected");
}
var cu = /* @__PURE__ */ Symbol("is custom element"), uu = /* @__PURE__ */ Symbol("is html"), du = po ? "link" : "LINK";
function Qi(e) {
  if (Z) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Xa(e, "value")) {
          var i = e.value;
          Ke(e, "value", null), e.value = i;
        }
        if (Xa(e, "checked")) {
          var a = e.checked;
          Ke(e, "checked", null), e.checked = a;
        }
      }
    };
    e[fi] = n, wn(n), ml();
  }
}
function Ta(e, t) {
  var n = Ds(e);
  n.value === (n.value = t != null ? t : void 0) || $ == null && typeof t == "string" && e.value === t || vc(e, t);
}
function vu(e, t) {
  var n = Ds(e);
  n.checked !== (n.checked = t != null ? t : void 0) && fc(e, t);
}
function Ke(e, t, n, i) {
  var a = Ds(e);
  if (Z && (a[t] = ra(e, t), t === "src" || t === "srcset" || t === "href" && Ss(e) === du)) {
    i || hu(e, t, n != null ? n : "");
    return;
  }
  var s = a[t];
  s !== (a[t] = n) && (n == null ? $s(e, t) : typeof n != "string" && pu(e).has(t) ? e[t] = n : Z && (typeof n == "number" || typeof n == "boolean") && s === String(n) || ks(e, t, n));
}
function Ds(e) {
  var t;
  return (t = e[ja]) !== null && t !== void 0 ? t : e[ja] = {
    [cu]: Ss(e).includes("-"),
    [uu]: $ == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var br = /* @__PURE__ */ new Map(), fu = /* @__PURE__ */ new Set();
function pu(e) {
  if ($) return fu;
  var t = ra(e, "is"), n = t || Ss(e), i = br.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && br.set(n, i);
  for (var a, s = e, r = Element.prototype; r !== s; ) {
    a = io(s);
    for (var l in a) a[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    s = us(s);
  }
  return i;
}
function hu(e, t, n) {
  var i;
}
function is(e, t) {
  return e === t || $ != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function mr(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function gu(e, t) {
  if ($ != null) return !0;
  var n = mr(e.srcset), i = mr(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (is(n[r][0], a) || is(a, n[r][0])));
}
function jl(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Ec(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = Ma(e) ? $a(s) : s, n(s), K !== null && i.add(K), await qc(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var u = e.value.length;
        l === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (Z && e.defaultValue !== e.value || da(t) == null && e.value) && (n(Ma(e) ? $a(e.value) : e.value), K !== null && i.add(K)), As(() => {
    var a = t();
    e === document.activeElement && i.has(pe) || Ma(e) && a === $a(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a != null ? a : "");
  });
}
function Ma(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function $a(e) {
  return e === "" ? null : +e;
}
var Gl, Un = /* @__PURE__ */ new WeakMap(), Yi = /* @__PURE__ */ new WeakMap(), Ea = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakSet(), Hl = class {
  constructor(e) {
    bs(this, _r), ee(this, Un, /* @__PURE__ */ new WeakMap()), ee(this, Yi, void 0), ee(this, Ea, void 0), le(Ea, this, e);
  }
  observe(e, t) {
    var n = g(Un, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(Un, this).set(e, n), L(_r, this, bu).call(this).observe(e, g(Ea, this)), () => {
      var i = g(Un, this).get(e);
      i.delete(t), i.size === 0 && (g(Un, this).delete(e), g(Yi, this).unobserve(e));
    };
  }
};
Gl = Hl;
function bu() {
  var e;
  return (e = g(Yi, this)) !== null && e !== void 0 ? e : le(Yi, this, new ResizeObserver((t) => {
    for (var n of t) {
      Gl.entries.set(n.target, n);
      for (var i of g(Un, this).get(n.target) || []) i(n);
    }
  }));
}
ae(Hl, "entries", /* @__PURE__ */ new WeakMap());
function Aa(e, t) {
  return e === t || (e == null ? void 0 : e[Ei]) === t;
}
function ti(e = gs(), t, n, i) {
  var a = Be.r, s = ie;
  return Sc(() => {
    var r, l;
    return As(() => {
      r = l, l = (i == null ? void 0 : i()) || [], da(() => {
        Aa(n(...l), e) || (t(e, ...l), r && Aa(n(...r), e) && t(null, ...r));
      });
    }), () => {
      let o = s;
      for (; o !== a && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && Aa(n(...l), e) && t(null, ...l);
      }, u = o.teardown;
      o.teardown = () => {
        c(), u == null || u();
      };
    };
  }), e;
}
function Jl(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), Nn;
  const i = da(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Vn = [];
function mu(e, t = Nn) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function a(l) {
    if (jr(e, l) && (e = l, n)) {
      const o = !Vn.length;
      for (const c of i)
        c[1](), Vn.push(c, e);
      if (o) {
        for (let c = 0; c < Vn.length; c += 2) Vn[c][0](Vn[c + 1]);
        Vn.length = 0;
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
function _u(e) {
  let t;
  return Jl(e, (n) => t = n)(), t;
}
var as = /* @__PURE__ */ Symbol("unmounted");
function yu(e, t, n) {
  var i;
  const a = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ ys(void 0),
    unsubscribe: Nn
  };
  if (a.store !== e && !(as in n))
    if (a.unsubscribe(), a.store = e != null ? e : null, e == null)
      a.source.v = void 0, a.unsubscribe = Nn;
    else {
      var s = !0;
      a.unsubscribe = Jl(e, (r) => {
        s ? a.source.v = r : R(a.source, r);
      }), s = !1;
    }
  return e && as in n ? _u(e) : f(a.source);
}
function wu() {
  const e = {};
  function t() {
    Es(() => {
      for (var n in e) e[n].unsubscribe();
      ea(e, as, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function ku(e) {
  return new xu(e);
}
var En = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap(), xu = class {
  constructor(e) {
    var t, n;
    ee(this, En, void 0), ee(this, Nt, void 0);
    var i = /* @__PURE__ */ new Map(), a = (l, o) => {
      var c = /* @__PURE__ */ ys(o, !1, !1);
      return i.set(l, c), c;
    };
    const s = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(l, o) {
        var c;
        return f((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o)));
      },
      has(l, o) {
        var c;
        return o === uo ? !0 : (f((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var u;
        return R((u = i.get(o)) !== null && u !== void 0 ? u : a(o, c), c), Reflect.set(l, o, c);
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
    le(Nt, this, e.hydrate ? eu(e.component, r) : je(e.component, r)), !ue && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && _s(), le(En, this, s.$$events);
    for (const l of Object.keys(g(Nt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || ea(this, l, {
        get() {
          return g(Nt, this)[l];
        },
        set(o) {
          g(Nt, this)[l] = o;
        },
        enumerable: !0
      });
    g(Nt, this).$set = (l) => {
      Object.assign(s, l);
    }, g(Nt, this).$destroy = () => {
      tu(g(Nt, this));
    };
  }
  $set(e) {
    g(Nt, this).$set(e);
  }
  $on(e, t) {
    g(En, this)[e] = g(En, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return g(En, this)[e].push(n), () => {
      g(En, this)[e] = g(En, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    g(Nt, this).$destroy();
  }
}, Su;
typeof HTMLElement == "function" && (Su = class extends HTMLElement {
  constructor(e, t, n) {
    super(), ae(this, "$$ctor", void 0), ae(this, "$$s", void 0), ae(this, "$$c", void 0), ae(this, "$$cn", !1), ae(this, "$$d", {}), ae(this, "$$r", !1), ae(this, "$$p_d", {}), ae(this, "$$l", {}), ae(this, "$$l_u", /* @__PURE__ */ new Map()), ae(this, "$$me", void 0), ae(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          const s = cl("slot");
          i !== "default" && (s.name = i), G(a, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = Tu(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const a = this.$$g_p(i.name);
        a in this.$$d || (this.$$d[a] = Ca(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = ku({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = kc(() => {
        As(() => {
          this.$$r = !0;
          for (const a of Vs(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[a]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[a] = this.$$c[a];
            const s = Ca(a, this.$$d[a], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Ca(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Vs(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ca(e, t, n, i) {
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
function Tu(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
rc();
if (typeof window != "undefined") {
  var yr, Pa, wr, Ia;
  ((Pa = (yr = (Ia = (wr = globalThis).__svelte) !== null && Ia !== void 0 ? Ia : wr.__svelte = {}).v) !== null && Pa !== void 0 ? Pa : yr.v = /* @__PURE__ */ new Set()).add("5");
}
var kr = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, Mu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, xr = [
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
    run: () => Mu("#toggle-search")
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
    run: () => kr("#btn-migrate-sqlite")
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
    run: () => kr("#tts-open-btn")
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
function $u(e) {
  const t = e.trim().toLowerCase();
  return t ? xr.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : xr;
}
var Eu = /* @__PURE__ */ W('<span class="cp-hint svelte-43etrz"> </span>'), Au = /* @__PURE__ */ W('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Cu = /* @__PURE__ */ W('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Pu = /* @__PURE__ */ W('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Iu(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re(""), a = /* @__PURE__ */ re(0), s = /* @__PURE__ */ re(void 0);
  const r = /* @__PURE__ */ Rt(() => $u(f(i)));
  function l() {
    R(n, !0), R(i, ""), R(a, 0), queueMicrotask(() => {
      var b;
      return (b = f(s)) === null || b === void 0 ? void 0 : b.focus();
    });
  }
  function o() {
    R(n, !1);
  }
  function c(b) {
    const k = f(r)[b];
    if (k) {
      o();
      try {
        k.run();
      } catch (v) {
        console.warn("[CommandPalette] command failed:", v);
      }
    }
  }
  function u(b) {
    if ((b.ctrlKey || b.metaKey) && (b.key === "k" || b.key === "K")) {
      b.preventDefault(), f(n) ? o() : l();
      return;
    }
    f(n) && (b.key === "Escape" ? (b.preventDefault(), o()) : b.key === "ArrowDown" ? (b.preventDefault(), R(a, (f(a) + 1) % Math.max(f(r).length, 1))) : b.key === "ArrowUp" ? (b.preventDefault(), R(a, (f(a) - 1 + Math.max(f(r).length, 1)) % Math.max(f(r).length, 1))) : b.key === "Enter" && (b.preventDefault(), c(f(a))));
  }
  We(() => (window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u)));
  var h = Ks(), p = nt(h), m = (b) => {
    var k = Pu(), v = y(k), w = d(v, 2), x = y(w);
    Qi(x), ti(x, (M) => R(s, M), () => f(s));
    var A = d(x, 2);
    sn(A, 23, () => f(r), (M) => M.id, (M, S, q) => {
      var z = Au(), O = y(z);
      let X;
      var de = y(O), ve = me(de, !0), _e = d(de, 2), Q = (T) => {
        var I = Eu(), xe = me(I, !0);
        ke(() => fe(xe, f(S).keywords)), G(T, I);
      };
      ze(_e, (T) => {
        f(S).keywords && T(Q);
      }), _(O), _(z), ke(() => {
        X = mt(O, 1, "cp-item svelte-43etrz", null, X, { active: f(q) === f(a) }), Ke(O, "aria-selected", f(q) === f(a)), fe(ve, f(S).title);
      }), Os("mouseenter", O, () => R(a, f(q), !0)), D("click", O, () => c(f(q))), G(M, z);
    }, (M) => {
      var S = Cu();
      G(M, S);
    }), _(A), se(2), _(w), _(k), D("click", v, o), D("input", x, () => R(a, 0)), jl(x, () => f(i), (M) => R(i, M)), G(b, k);
  };
  ze(p, (b) => {
    f(n) && b(m);
  }), G(e, h), Sn();
}
vn(["click", "input"]);
var js = mu([]), Nu = 0;
function Sr(e, t, n) {
  return new Promise((i) => {
    js.update((a) => [...a, {
      id: ++Nu,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function Lu(e) {
  js.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var Bu = /* @__PURE__ */ W('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Ru = /* @__PURE__ */ W('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Ou = /* @__PURE__ */ W('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Ku(e, t) {
  xn(t, !0);
  const n = () => yu(js, "$confirmQueue", i), [i, a] = wu();
  let s = /* @__PURE__ */ re(""), r = /* @__PURE__ */ re(void 0), l = /* @__PURE__ */ re(void 0), o = /* @__PURE__ */ re(void 0), c = null;
  const u = /* @__PURE__ */ Rt(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), h = /* @__PURE__ */ Rt(() => {
    var S;
    return ((S = f(u)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function p(S) {
    Lu(S), R(s, "");
  }
  function m() {
    f(u) && p(f(h) ? f(s) : !0);
  }
  function b() {
    f(u) && p(f(h) ? null : !1);
  }
  We(() => {
    const S = f(u), q = f(l);
    if (q) {
      if (!S) {
        if (c = null, q.open) {
          const O = window.__jarvisCloseModalDialog;
          typeof O == "function" ? O(q) : q.close();
        }
        return;
      }
      if (!q.open) {
        const O = window.__jarvisOpenModalDialog;
        typeof O == "function" ? O(q) : typeof q.showModal == "function" ? q.showModal() : q.setAttribute("open", "");
      }
      if (c !== S.id)
        if (c = S.id, S.type === "prompt") {
          var z;
          R(s, (z = S.defaultValue) !== null && z !== void 0 ? z : "", !0), queueMicrotask(() => {
            var O, X;
            (O = f(r)) === null || O === void 0 || O.focus(), (X = f(r)) === null || X === void 0 || X.select();
          });
        } else queueMicrotask(() => {
          var O;
          return (O = f(o)) === null || O === void 0 ? void 0 : O.focus();
        });
    }
  }), We(() => {
    const S = f(l);
    if (!(!S || !f(u)))
      return S.__jarvisCloseHandler = b, () => {
        S.__jarvisCloseHandler === b && (S.__jarvisCloseHandler = null);
      };
  });
  function k(S) {
    S.preventDefault(), b();
  }
  function v(S) {
    S.target === f(l) && b();
  }
  function w(S) {
    S.key === "Enter" ? (S.preventDefault(), m()) : S.key === "Escape" && (S.preventDefault(), b());
  }
  var x = Ou(), A = y(x), M = (S) => {
    var q = Ru(), z = y(q), O = me(z, !0), X = d(z, 2), de = (T) => {
      var I = Bu();
      Qi(I), ti(I, (xe) => R(r, xe), () => f(r)), jl(I, () => f(s), (xe) => R(s, xe)), G(T, I);
    };
    ze(X, (T) => {
      f(h) && T(de);
    });
    var ve = d(X, 2), _e = y(ve), Q = d(_e, 2);
    ti(Q, (T) => R(o, T), () => f(o)), _(ve), _(q), ke(() => fe(O, f(u).message)), D("click", _e, b), D("click", Q, m), G(S, q);
  };
  ze(A, (S) => {
    f(u) && S(M);
  }), _(x), ti(x, (S) => R(l, S), () => f(l)), ke(() => {
    var S;
    return Ke(x, "aria-label", ((S = f(u)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), Os("cancel", x, k), D("click", x, v), D("keydown", x, w), G(e, x), Sn(), a();
}
vn(["click", "keydown"]);
var qu = /* @__PURE__ */ W("<!> <!> <!>", 1);
function Du(e) {
  var t = qu(), n = nt(t);
  var i = d(n, 2);
  Iu(i, {});
  var a = d(i, 2);
  Ku(a, {}), G(e, t);
}
var Gs = "jarvis_agent_traces", Hs = [
  Gs,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var ju = 2592e6, Gu = /* @__PURE__ */ new Set([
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
]), Hu = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Xn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Hu)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Js() {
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
function Ju(e) {
  return Gu.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function ss(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Xn(e);
  if (Array.isArray(e)) return e.map((n) => ss(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, a] of Object.entries(e))
      Ju(i) || (n[i] = ss(a, t + 1));
    return n;
  }
  return e;
}
function zu(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Xn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Xn(String(e.tool))), e.result != null && (t.result = Xn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = ss(e.args)), e.model != null && (t.model = Xn(String(e.model))), e.sessionId != null && (t.sessionId = Xn(String(e.sessionId))), t;
}
function Wu(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function zl(e, t = Date.now()) {
  const n = t - ju, i = e.filter(Wu).map(zu).filter(Boolean).filter((a) => !Number.isFinite(a.ts) || a.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function Vu() {
  const e = Js();
  if (!e) return [];
  for (const t of Hs) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const a = zl(i);
    try {
      e.setItem(Gs, JSON.stringify(a));
    } catch (s) {
    }
    return a;
  } catch (n) {
    return [];
  }
  return [];
}
function Fu(e) {
  const t = Js(), n = zl(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(Gs, i);
    for (const a of Hs) try {
      t.setItem(a, i);
    } catch (s) {
    }
  } catch (i) {
  }
  return n;
}
function Uu() {
  const e = Js();
  if (e) for (const t of Hs) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var rs = 280, ls = 560, Wl = 360, Tr = "jarvis_side_panel_width", Mr = "jarvis_side_panel_open", os = /* @__PURE__ */ new Set();
function Xu(e, t, n, i) {
  try {
    const a = Number(localStorage.getItem(e));
    if (Number.isFinite(a) && a >= n && a <= i) return a;
  } catch (a) {
  }
  return t;
}
function Qu(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Yu() {
  const e = Bt({
    rightPanelOpen: Qu(Mr, !1),
    rightPanelWidth: Xu(Tr, Wl, rs, ls),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Vu()
  }), t = () => {
    const i = { ...e };
    os.forEach((a) => {
      try {
        a(i);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(Tr, String(e.rightPanelWidth)), localStorage.setItem(Mr, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(ls, Math.max(rs, Math.round(i))), n(), t();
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
        Fu(e.agentTrace);
      } catch (a) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Uu();
      } catch (i) {
      }
      t();
    }
  };
}
var be = Yu();
function Vl(e) {
  return os.add(e), () => os.delete(e);
}
function Zu() {
  return { ...be.state };
}
var ed = {
  min: rs,
  max: ls,
  default: Wl
}, td = /* @__PURE__ */ W("<span>Dừng</span> 🛑", 1), nd = /* @__PURE__ */ W('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), id = /* @__PURE__ */ W('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function ad(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ re(null), i = /* @__PURE__ */ Rt(() => be.state.composerSending);
  function a() {
    const v = f(n);
    v && (v.style.height = "auto", v.style.height = Math.min(v.scrollHeight, 150) + "px");
  }
  function s() {
    var v, w;
    const x = f(n);
    if (x) {
      try {
        localStorage.setItem("jarvis_draft", x.value);
      } catch (A) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }
  function r(v) {
    const w = f(n);
    if (w && v.key === "Enter") {
      var x, A;
      const q = w.value.trim();
      if (q.startsWith("/") && (!((x = (A = window).executeChatSlashCommand) === null || x === void 0) && x.call(A, q))) {
        var M, S;
        v.preventDefault(), w.value = "", w.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (z) {
        }
        (M = (S = window).updateTokenCount) === null || M === void 0 || M.call(S);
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
  We(() => {
    var v, w;
    if (f(n)) {
      try {
        f(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (x) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }), We(() => {
    const v = (w) => {
      const x = w.detail;
      typeof x != "string" || !f(n) || (f(n).value = x, f(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), We(() => {
    const v = () => {
      var w, x;
      if (f(n)) {
        f(n).value = "", f(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (A) {
        }
        (w = (x = window).updateTokenCount) === null || w === void 0 || w.call(x);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = id(), u = y(c);
  ti(u, (v) => R(n, v), () => f(n));
  var h = d(u, 2);
  let p;
  var m = y(h), b = (v) => {
    var w = td();
    se(), G(v, w);
  }, k = (v) => {
    var w = nd();
    se(2), G(v, w);
  };
  ze(m, (v) => {
    f(i) ? v(b) : v(k, -1);
  }), _(h), _(c), ke(() => p = mt(h, 1, "svelte-1wgvafh", null, p, { "send-danger": f(i) })), D("input", u, s), D("keydown", u, r), D("click", h, l), G(e, c), Sn();
}
vn([
  "input",
  "keydown",
  "click"
]);
var sd = /* @__PURE__ */ W('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), rd = /* @__PURE__ */ W('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), ld = /* @__PURE__ */ W('<div class="citation-source-meta"> </div>'), od = /* @__PURE__ */ W('<pre class="citation-source-passage"> </pre>'), cd = /* @__PURE__ */ W('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), ud = /* @__PURE__ */ W('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), dd = /* @__PURE__ */ W('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), vd = /* @__PURE__ */ W('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), fd = /* @__PURE__ */ W(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), pd = /* @__PURE__ */ W('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), $r = /* @__PURE__ */ W("<li><code> </code> </li>"), hd = /* @__PURE__ */ W('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), gd = /* @__PURE__ */ W('<div class="agent-result"> </div>'), bd = /* @__PURE__ */ W('<button class="link-btn">xoá</button>'), md = /* @__PURE__ */ W('<li class="muted">Chưa có bước nào.</li>'), _d = /* @__PURE__ */ W(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), yd = /* @__PURE__ */ W('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function wd(e, t) {
  xn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(!1), r = /* @__PURE__ */ re(null), l = /* @__PURE__ */ re(Bt([])), o = /* @__PURE__ */ re("(12*8+5)/2"), c = /* @__PURE__ */ re(0), u = /* @__PURE__ */ re(""), h = /* @__PURE__ */ re(!1), p = /* @__PURE__ */ re(""), m = /* @__PURE__ */ re(""), b = /* @__PURE__ */ re(""), k = /* @__PURE__ */ re(null);
  const v = /* @__PURE__ */ Rt(() => be.state.panelTab), w = /* @__PURE__ */ Rt(() => be.state.agentTrace), x = /* @__PURE__ */ Rt(() => A(f(m)));
  function A(P) {
    const j = String(P || "").trim();
    return j ? /^<!doctype\s+html/i.test(j) || /^<html[\s>]/i.test(j) ? j : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + j.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  We(() => {
    const P = () => {
      try {
        var j, H;
        R(h, !!(!((j = window.JarvisAgentChat) === null || j === void 0 || (H = j.isEnabled) === null || H === void 0) && H.call(j)));
      } catch (ye) {
        R(h, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function M(P) {
    var j, H, ye, Ie;
    const $e = P.currentTarget.checked;
    (j = window.JarvisAgentChat) === null || j === void 0 || (H = j.setEnabled) === null || H === void 0 || H.call(j, $e), R(h, !!(!((ye = window.JarvisAgentChat) === null || ye === void 0 || (Ie = ye.isEnabled) === null || Ie === void 0) && Ie.call(ye)));
  }
  We(() => {
    try {
      R(a, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const S = /* @__PURE__ */ Rt(() => f(a).trim() ? f(a).trim().split(/\s+/).length : 0);
  function q(P) {
    R(a, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, f(a));
    } catch (j) {
    }
  }
  function z() {
    const P = f(a).trim();
    P && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: P }));
  }
  function O() {
    R(a, "");
    try {
      localStorage.removeItem(n);
    } catch (P) {
    }
  }
  We(() => {
    try {
      const P = localStorage.getItem(i) || "";
      P && (R(p, P, !0), R(m, P, !0));
    } catch (P) {
    }
  }), We(() => {
    const P = (j) => {
      const H = j.detail, ye = typeof H == "string" ? H : H && typeof H == "object" && (H.html || H.code) || "";
      if (!(typeof ye != "string" || !ye.trim())) {
        R(k, null), R(p, ye, !0), R(m, ye, !0), R(b, typeof H == "object" && H && H.title ? String(H.title) : "", !0);
        try {
          localStorage.setItem(i, ye);
        } catch (Ie) {
        }
        be.setPanelTab("preview"), be.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", P), () => window.removeEventListener("jarvis:artifact-open", P);
  }), We(() => {
    const P = (j) => {
      const H = j.detail;
      !H || typeof H != "object" || (R(k, {
        index: Number(H.index) || 1,
        kind: H.kind === "web" ? "web" : "rag",
        title: String(H.title || "Nguồn"),
        url: String(H.url || ""),
        passage: String(H.passage || ""),
        source: String(H.source || "")
      }, !0), be.setPanelTab("preview"), be.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", P), () => window.removeEventListener("jarvis:citation-open", P);
  });
  function X() {
    R(k, null);
  }
  function de(P) {
    R(p, P.currentTarget.value, !0);
    try {
      f(p) ? localStorage.setItem(i, f(p)) : localStorage.removeItem(i);
    } catch (j) {
    }
  }
  function ve() {
    R(m, f(p).trim(), !0);
    try {
      f(m) ? localStorage.setItem(i, f(m)) : localStorage.removeItem(i);
    } catch (P) {
    }
  }
  function _e() {
    R(p, ""), R(m, ""), R(b, "");
    try {
      localStorage.removeItem(i);
    } catch (P) {
    }
  }
  function Q() {
    const P = window.JarvisAgent;
    if (!P) {
      R(l, [], !0), R(c, 0);
      return;
    }
    try {
      var j, H;
      R(l, ((j = P.listTools) === null || j === void 0 ? void 0 : j.call(P)) || [], !0), R(c, (((H = P.mcpServers) === null || H === void 0 ? void 0 : H.call(P)) || []).length, !0);
    } catch (ye) {
      R(l, [], !0), R(c, 0);
    }
  }
  We(() => {
    f(v) === "agent" && Q();
  });
  async function T() {
    const P = window.JarvisAgent;
    if (!P) {
      R(u, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    R(u, "…");
    const j = await P.runTool("calculate", { expression: f(o) });
    R(u, j.ok ? `= ${j.result.value}` : `Lỗi: ${j.error}`, !0), be.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: f(o) },
      result: f(u),
      ok: !!j.ok
    });
  }
  function I() {
    be.clearAgentTrace();
  }
  function xe(P) {
    P.preventDefault(), R(s, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function it(P) {
    if (!f(s) || !f(r)) return;
    const j = f(r).parentElement;
    j && be.setRightPanelWidth(j.getBoundingClientRect().right - P.clientX);
  }
  function ht(P) {
    var j, H;
    R(s, !1), (j = (H = P.currentTarget).releasePointerCapture) === null || j === void 0 || j.call(H, P.pointerId);
  }
  var Pe = yd();
  mt(Pe, 1, "side-panel", null, {}, { open });
  var he = y(Pe);
  let Tt;
  var Mt = d(he, 2), fn = y(Mt), $t = y(fn);
  let Tn;
  var Et = d($t, 2);
  let At;
  var Ct = d(Et, 2);
  let Vt;
  _(fn);
  var pn = d(fn, 2);
  _(Mt);
  var Ft = d(Mt, 2), hn = (P) => {
    var j = sd(), H = nt(j);
    sr(H);
    var ye = d(H, 2), Ie = y(ye), $e = me(Ie), Ne = d(Ie, 2), Re = y(Ne), Ge = d(Re, 2);
    _(Ne), _(ye), ke(() => {
      var He;
      Ta(H, f(a)), fe($e, `${(He = f(S)) !== null && He !== void 0 ? He : ""} từ`);
    }), D("input", H, q), D("click", Re, z), D("click", Ge, O), G(P, j);
  }, Ut = (P) => {
    var j = Ks(), H = nt(j), ye = ($e) => {
      var Ne = dd(), Re = y(Ne), Ge = y(Re), He = me(Ge), ct = d(Ge, 2), E = y(ct), C = (ce) => {
        var ge = rd();
        ke(() => Ke(ge, "href", f(k).url)), G(ce, ge);
      };
      ze(E, (ce) => {
        f(k).url && ce(C);
      });
      var F = d(E, 2);
      _(ct), _(Re);
      var N = d(Re, 2), B = y(N), V = me(B, !0), Se = d(B, 2), Qe = (ce) => {
        var ge = ld(), st = me(ge, !0);
        ke(() => fe(st, f(k).source)), G(ce, ge);
      };
      ze(Se, (ce) => {
        f(k).source && ce(Qe);
      });
      var Te = d(Se, 2), Je = (ce) => {
        var ge = od(), st = me(ge, !0);
        ke(() => fe(st, f(k).passage)), G(ce, ge);
      }, at = (ce) => {
        var ge = cd();
        G(ce, ge);
      };
      ze(Te, (ce) => {
        f(k).passage ? ce(Je) : f(k).url || ce(at, 1);
      });
      var Pt = d(Te, 2), It = (ce) => {
        var ge = ud(), st = me(ge, !0);
        ke(() => {
          Ke(ge, "href", f(k).url), fe(st, f(k).url);
        }), G(ce, ge);
      };
      ze(Pt, (ce) => {
        f(k).url && ce(It);
      }), _(N), _(Ne), ke(() => {
        var ce;
        fe(He, `🔗 Nguồn [${(ce = f(k).index) !== null && ce !== void 0 ? ce : ""}]`), fe(V, f(k).title);
      }), D("click", F, X), G($e, Ne);
    }, Ie = ($e) => {
      var Ne = pd(), Re = y(Ne), Ge = d(y(Re), 2), He = y(Ge), ct = d(He, 2);
      _(Ge), _(Re);
      var E = d(Re, 2);
      sr(E);
      var C = d(E, 2), F = (B) => {
        var V = vd(), Se = me(V);
        ke(() => {
          Ke(Se, "title", f(b) || "Xem trước artifact"), Ke(Se, "srcdoc", f(x));
        }), G(B, V);
      }, N = (B) => {
        var V = fd();
        G(B, V);
      };
      ze(C, (B) => {
        f(m) ? B(F) : B(N, -1);
      }), _(Ne), ke(() => Ta(E, f(p))), D("click", He, ve), D("click", ct, _e), D("input", E, de), D("keydown", E, (B) => {
        (B.ctrlKey || B.metaKey) && B.key === "Enter" && (B.preventDefault(), ve());
      }), G($e, Ne);
    };
    ze(H, ($e) => {
      f(k) ? $e(ye) : $e(Ie, -1);
    }), G(P, j);
  }, Xt = (P) => {
    var j = _d(), H = y(j), ye = y(H), Ie = y(ye);
    Qi(Ie), se(2), _(ye), se(2), _(H);
    var $e = d(H, 2), Ne = y($e), Re = me(Ne), Ge = d(Ne, 2), He = y(Ge);
    sn(He, 17, () => f(l), (Y) => Y.name, (Y, we) => {
      var Ee = $r(), Qt = y(Ee), gn = me(Qt, !0), Mn = d(Qt);
      _(Ee), ke(() => {
        var Yt;
        fe(gn, f(we).name), fe(Mn, ` — ${(Yt = f(we).description) !== null && Yt !== void 0 ? Yt : ""}`);
      }), G(Y, Ee);
    });
    var ct = d(He, 2), E = (Y) => {
      var we = hd();
      G(Y, we);
    };
    ze(ct, (Y) => {
      f(l).length === 0 && Y(E);
    }), _(Ge), _($e);
    var C = d($e, 2), F = d(y(C), 2), N = y(F);
    Qi(N);
    var B = d(N, 2);
    _(F);
    var V = d(F, 2), Se = (Y) => {
      var we = gd(), Ee = me(we, !0);
      ke(() => fe(Ee, f(u))), G(Y, we);
    };
    ze(V, (Y) => {
      f(u) && Y(Se);
    }), _(C);
    var Qe = d(C, 2), Te = y(Qe), Je = y(Te), at = d(Je), Pt = (Y) => {
      var we = bd();
      D("click", we, I), G(Y, we);
    };
    ze(at, (Y) => {
      f(w).length && Y(Pt);
    }), _(Te);
    var It = d(Te, 2), ce = y(It);
    sn(ce, 17, () => f(w), ql, (Y, we) => {
      var Ee = $r();
      let Qt;
      var gn = y(Ee), Mn = me(gn, !0), Yt = d(gn);
      _(Ee), ke((Jn) => {
        Qt = mt(Ee, 1, "", null, Qt, { err: f(we).ok === !1 }), fe(Mn, f(we).tool || f(we).step), fe(Yt, ` → ${Jn != null ? Jn : ""}`);
      }, [() => String(f(we).result).slice(0, 120)]), G(Y, Ee);
    });
    var ge = d(ce, 2), st = (Y) => {
      var we = md();
      G(Y, we);
    };
    ze(ge, (Y) => {
      f(w).length === 0 && Y(st);
    }), _(It), _(Qe), _(j), ke(() => {
      var Y, we, Ee;
      vu(Ie, f(h)), fe(Re, `Tool đã đăng ký (${(Y = f(l).length) !== null && Y !== void 0 ? Y : ""}) · MCP server: ${(we = f(c)) !== null && we !== void 0 ? we : ""}`), Ta(N, f(o)), fe(Je, `Trace (${(Ee = f(w).length) !== null && Ee !== void 0 ? Ee : ""}) `);
    }), D("change", Ie, M), D("input", N, (Y) => R(o, Y.currentTarget.value, !0)), D("keydown", N, (Y) => Y.key === "Enter" && T()), D("click", B, T), G(P, j);
  };
  ze(Ft, (P) => {
    f(v) === "notes" ? P(hn) : f(v) === "preview" ? P(Ut, 1) : P(Xt, -1);
  }), _(Pe), ti(Pe, (P) => R(r, P), () => f(r)), ke(() => {
    var P;
    Tt = mt(he, 1, "panel-resize-handle", null, Tt, { dragging: f(s) }), Ke(he, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = ed.min) !== null && P !== void 0 ? P : ""}px)`), Tn = mt($t, 1, "panel-tab", null, Tn, { active: f(v) === "notes" }), Ke($t, "aria-selected", f(v) === "notes"), At = mt(Et, 1, "panel-tab", null, At, { active: f(v) === "agent" }), Ke(Et, "aria-selected", f(v) === "agent"), Vt = mt(Ct, 1, "panel-tab", null, Vt, { active: f(v) === "preview" }), Ke(Ct, "aria-selected", f(v) === "preview");
  }), D("pointerdown", he, xe), D("pointermove", he, it), D("pointerup", he, ht), D("click", $t, () => be.setPanelTab("notes")), D("click", Et, () => be.setPanelTab("agent")), D("click", Ct, () => be.setPanelTab("preview")), D("click", pn, () => be.setRightPanelOpen(!1)), G(e, Pe), Sn();
}
vn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var kd = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function xd() {
  return Bt({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var Ue = xd();
function Sd(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return Co(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Er(e, t) {
  e === "sessions" ? Ue.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? Ue.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? Ue.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? Ue.activeId = t != null ? t : null : e === "sessionFilter" && (Ue.sessionFilter = t == null ? "" : String(t));
}
function Td() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of kd) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => Ue[t],
        set: (n) => Er(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: Ue,
      snapshot: Sd,
      get: (t) => Ue[t],
      set: (t, n) => Er(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Md = /* @__PURE__ */ W("<option>(Không có phiên khớp)</option>"), $d = /* @__PURE__ */ W("<option> </option>"), Ed = /* @__PURE__ */ W("<span> </span>"), Ad = /* @__PURE__ */ W('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Cd = /* @__PURE__ */ W('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Pd = /* @__PURE__ */ W('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Id(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ re(null), i = /* @__PURE__ */ re(!1), a = /* @__PURE__ */ re(Bt([])), s = /* @__PURE__ */ re("Đang tải…");
  function r(E) {
    const C = [], F = window;
    let N = null;
    try {
      var B;
      N = ((B = F.getModelMeta) === null || B === void 0 || (B = B.call(F, E)) === null || B === void 0 ? void 0 : B.model) || null;
    } catch (Te) {
      N = null;
    }
    const V = String(E || "").toLowerCase();
    ((Array.isArray(N == null ? void 0 : N.inputModalities) ? N.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(V)) && C.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Se = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), Qe = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(V);
    return (Se || Qe) && C.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(V) && C.push({
      text: "Fast",
      cls: "b-fast"
    }), C.slice(0, 3);
  }
  function l() {
    try {
      let C = 0;
      for (let F = 1; F <= 10; F++) {
        var E;
        (((E = window.localStorage) === null || E === void 0 ? void 0 : E.getItem(`jarvis_api_${F}`)) || "").trim() && C++;
      }
      return C;
    } catch (C) {
      return 0;
    }
  }
  function o() {
    const E = f(n);
    if (!E) return;
    const C = E.options[E.selectedIndex];
    R(s, C ? C.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const E = f(n);
    if (!E) return;
    const C = [], F = (N, B) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: B,
      badges: r(N.value)
    });
    Array.from(E.children).forEach((N) => {
      if (N.tagName === "OPTGROUP") {
        const B = N, V = Array.from(B.querySelectorAll("option")).map((Se) => F(Se, Se.dataset.provider || ""));
        C.push({
          label: B.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || B.label,
          count: V.length,
          items: V
        });
      } else if (N.tagName === "OPTION") {
        const B = N;
        let V = C.find((Se) => Se.label === "Khác");
        V || (V = {
          label: "Khác",
          count: 0,
          items: []
        }, C.push(V)), V.items.push(F(B, B.dataset.provider || "")), V.count = V.items.length;
      }
    }), R(a, C, !0), o();
  }
  function u(E, C) {
    return E ? String(E.name || "").toLowerCase().includes(C) ? !0 : (E.his || []).some((F) => String(F.model || "").toLowerCase().includes(C) ? !0 : String(F.text || "").toLowerCase().includes(C)) : !1;
  }
  const h = /* @__PURE__ */ Rt(() => {
    const E = (Ue.sessionFilter || "").trim().toLowerCase(), C = Ue.sessions || [];
    let F = C;
    if (E) {
      const N = C.filter((V) => u(V, E)), B = C.find((V) => V.id === Ue.activeId);
      F = B && !N.includes(B) ? [B, ...N] : N;
    }
    return F.map((N) => {
      var B, V;
      const Se = N.pinned ? "📌 " : N.color ? "● " : "";
      return {
        id: String((B = N.id) !== null && B !== void 0 ? B : ""),
        label: `${Se}${(V = N.name) !== null && V !== void 0 ? V : ""}`
      };
    });
  }), p = /* @__PURE__ */ Rt(() => {
    const E = Ue.sessions.find((N) => N.id === Ue.activeId), C = window.apiKeys, F = (E == null ? void 0 : E.engine) === "interactions" && (E != null && E.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(C) ? C.indexOf(E.assignedApiKey) : -1) + 1}` : "";
    return `${Ue.chatHistory.length} tin nhắn${F}`;
  });
  We(() => {
    const E = Ue.activeId, C = document.getElementById("session-select");
    C && E && C.value !== E && (C.value = E);
  }), We(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function m(E, C) {
    const F = f(n);
    if (!F) return;
    const N = Array.from(F.options), B = N.find((V) => V.value === E && (!C || V.dataset.provider === C)) || N.find((V) => V.value === E);
    B && (F.selectedIndex = N.indexOf(B), F.dispatchEvent(new Event("change", { bubbles: !0 })), o(), k(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function b() {
    R(i, !0), c();
  }
  function k() {
    R(i, !1);
  }
  function v() {
    f(i) ? k() : b();
  }
  function w(E) {
    E.key === "Escape" && (E.preventDefault(), k());
  }
  We(() => {
    let E = null, C = 0, F = !1;
    const N = () => {
      if (F) return;
      const B = document.getElementById("model-select");
      if (!B) {
        C++ < 50 && setTimeout(N, 100);
        return;
      }
      R(n, B, !0), c(), E = new MutationObserver(() => c()), E.observe(B, {
        childList: !0,
        subtree: !0
      }), B.addEventListener("change", o);
    };
    return N(), () => {
      F = !0, E && E.disconnect();
      const B = document.getElementById("model-select");
      B && B.removeEventListener("change", o);
    };
  }), We(() => {
    if (!f(i)) return;
    const E = (C) => {
      const F = document.getElementById("model-picker");
      F && !F.contains(C.target) && k();
    };
    return document.addEventListener("click", E, !0), () => document.removeEventListener("click", E, !0);
  });
  var x = Pd(), A = d(y(x), 2), M = d(y(A), 2), S = d(y(M), 2), q = y(S), z = (E) => {
    var C = Md();
    C.value = C.__value = "", G(E, C);
  }, O = (E) => {
    var C = Ks(), F = nt(C);
    sn(F, 17, () => f(h), (N) => N.id, (N, B) => {
      var V = $d(), Se = me(V, !0), Qe = {};
      ke(() => {
        if (ou(V, f(B).id === Ue.activeId), fe(Se, f(B).label), Qe !== (Qe = f(B).id)) {
          var Te;
          V.value = (Te = V.__value = Qe) !== null && Te !== void 0 ? Te : "";
        }
      }), G(N, V);
    }), G(E, C);
  };
  ze(q, (E) => {
    f(h).length === 0 ? E(z) : E(O, -1);
  }), _(S);
  var X = d(S, 4), de = d(y(X), 4), ve = y(de), _e = y(ve);
  _e.value = _e.__value = "tavily";
  var Q = d(_e);
  Q.value = Q.__value = "serper", _(ve), _(de), se(12), _(X);
  var T = d(X, 2), I = d(T, 2), xe = d(y(I), 4), it = y(xe), ht = me(it, !0);
  se(2), _(xe);
  var Pe = d(xe, 2);
  let he;
  var Tt = y(Pe), Mt = y(Tt), fn = me(Mt), $t = d(Mt, 2), Tn = me($t);
  _(Tt);
  var Et = d(Tt, 2);
  sn(Et, 21, () => f(a), (E) => E.label, (E, C) => {
    var F = Cd(), N = nt(F), B = y(N), V = d(B), Se = me(V);
    _(N);
    var Qe = d(N, 2);
    sn(Qe, 17, () => f(C).items, (Te) => Te.provider + "::" + Te.value, (Te, Je) => {
      var at = Ad(), Pt = y(at), It = me(Pt, !0), ce = d(Pt, 2);
      sn(ce, 21, () => f(Je).badges, (ge) => ge.text, (ge, st) => {
        var Y = Ed(), we = me(Y, !0);
        ke(() => {
          var Ee;
          mt(Y, 1, `mbadge ${(Ee = f(st).cls) !== null && Ee !== void 0 ? Ee : ""}`), fe(we, f(st).text);
        }), G(ge, Y);
      }), _(ce), _(at), ke(() => {
        var ge;
        Ke(at, "aria-selected", f(Je).value === ((ge = f(n)) === null || ge === void 0 ? void 0 : ge.value)), fe(It, f(Je).label);
      }), D("click", at, () => m(f(Je).value, f(Je).provider)), G(Te, at);
    }), ke(() => {
      var Te, Je;
      fe(B, `${(Te = f(C).label) !== null && Te !== void 0 ? Te : ""} `), fe(Se, `(${(Je = f(C).items.length) !== null && Je !== void 0 ? Je : ""})`);
    }), G(E, F);
  }), _(Et), _(Pe), _(I);
  var At = d(I, 2), Ct = d(y(At), 2), Vt = y(Ct);
  Vt.value = Vt.__value = "stream";
  var pn = d(Vt);
  pn.value = pn.__value = "interactions", _(Ct), _(At);
  var Ft = d(At, 2), hn = d(y(Ft), 2), Ut = y(hn);
  Ut.value = Ut.__value = "minimal";
  var Xt = d(Ut);
  Xt.value = Xt.__value = "low";
  var P = d(Xt);
  P.value = P.__value = "medium";
  var j = d(P);
  j.value = j.__value = "high", _(hn), _(Ft);
  var H = d(Ft, 2), ye = d(y(H), 2), Ie = y(ye);
  Ie.value = Ie.__value = "auto", _(ye), se(2), _(H), se(6), _(M), _(A);
  var $e = d(A, 2), Ne = y($e), Re = me(Ne, !0), Ge = d(Ne, 2), He = y(Ge), ct = d(He, 2);
  se(2), _(Ge), _($e), _(x), ke((E, C) => {
    Ke(xe, "aria-expanded", f(i)), fe(ht, f(s)), he = mt(Pe, 1, "model-picker-popover", null, he, { open: f(i) }), fe(fn, `Google: ${E != null ? E : ""} key`), fe(Tn, `${C != null ? C : ""} model`), fe(Re, f(p));
  }, [() => l(), () => f(a).reduce((E, C) => E + C.items.length, 0)]), D("click", T, () => {
    var E, C;
    return (E = (C = window).openKnowledgeModal) === null || E === void 0 ? void 0 : E.call(C);
  }), D("click", xe, v), D("keydown", Pe, w), D("click", He, () => {
    var E, C;
    return (E = (C = window).openCloudSyncModal) === null || E === void 0 ? void 0 : E.call(C);
  }), D("click", ct, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), G(e, x), Sn();
}
vn(["click", "keydown"]);
var Nd = /* @__PURE__ */ W('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Ld(e, t) {
  xn(t, !0);
  let n = /* @__PURE__ */ re("…");
  We(() => {
    const T = document.querySelector('meta[name="jarvis-app-version"]');
    T && R(n, T.getAttribute("content") || "…", !0);
  });
  var i = Nd(), a = nt(i), s = y(a), r = d(y(s), 2), l = d(y(r), 4), o = me(l);
  _(r), _(s);
  var c = d(s, 2), u = y(c), h = d(u, 2), p = d(h, 2), m = d(p, 6), b = y(m), k = d(b, 2), v = y(k), w = d(v, 2), x = d(w, 2);
  se(6), _(k), _(m), _(c), _(a);
  var A = d(a, 10), M = d(y(A), 2), S = d(y(M), 10), q = d(S, 2), z = d(q, 2);
  _(M);
  var O = d(M, 2), X = y(O), de = d(X, 2), ve = d(de, 2), _e = d(ve, 2), Q = d(_e, 2);
  _(O), se(6), _(A), ke(() => {
    var T;
    return fe(o, `v${(T = f(n)) !== null && T !== void 0 ? T : ""}`);
  }), D("click", u, () => {
    var T, I;
    return (T = (I = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", h, () => {
    var T, I;
    return (T = (I = window).startLiveVoiceCall) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", p, () => {
    var T, I;
    return (T = (I = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", b, () => {
    var T, I;
    return (T = (I = window).toggleHeaderMore) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", v, () => {
    var T, I;
    return (T = (I = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", w, () => {
    var T, I;
    return (T = (I = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", x, () => {
    var T, I;
    return (T = (I = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", S, () => {
    var T, I;
    return (T = (I = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", q, () => {
    var T, I;
    return (T = (I = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", z, () => {
    var T, I;
    return (T = (I = window).toggleComposerMore) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", X, () => {
    var T, I;
    return (T = (I = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", de, () => {
    var T, I;
    return (T = (I = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", ve, () => {
    var T, I;
    return (T = (I = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", _e, () => {
    var T, I;
    return (T = (I = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(I);
  }), D("click", Q, () => {
    var T, I;
    return (T = (I = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(I);
  }), G(e, i), Sn();
}
vn(["click"]);
var Bd = /* @__PURE__ */ W('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), Rd = /* @__PURE__ */ W('<div class="settings-nav-root" style="display: contents"></div>');
function Fl(e, t) {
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
  var a = Rd();
  sn(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = Bd(), o = y(l), c = me(o, !0), u = d(o, 2), h = y(u), p = me(h, !0), m = d(h, 2), b = me(m, !0);
    _(u), se(2), _(l), ke(() => {
      Ke(l, "data-category", f(r).id), Ke(l, "aria-label", f(r).ariaLabel), fe(c, f(r).icon), fe(p, f(r).name), fe(b, f(r).subtitle);
    }), D("click", l, () => i(f(r).id)), G(s, l);
  }), _(a), G(e, a), Sn();
}
vn(["click"]);
var Od = /* @__PURE__ */ W(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function Kd(e) {
  function t() {
    var m;
    const b = window;
    (m = b.openMcpServersModal) === null || m === void 0 || m.call(b);
  }
  var n = Od(), i = d(nt(n), 2), a = y(i), s = d(y(a), 2), r = y(s), l = d(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = d(o);
  c.value = c.__value = "serper", _(l), _(r), se(8), _(s), _(a);
  var u = d(a, 2), h = d(y(u), 2), p = y(h);
  se(4), _(h), _(u), _(i), D("click", p, t), G(e, n);
}
vn(["click"]);
var qd = /* @__PURE__ */ W('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Dd(e) {
  var t = qd();
  se(2), G(e, t);
}
var jd = /* @__PURE__ */ W('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function Gd(e) {
  var t = jd();
  se(2), G(e, t);
}
var Hd = /* @__PURE__ */ W('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function Jd(e) {
  var t = Hd();
  se(2), G(e, t);
}
var zd = /* @__PURE__ */ W(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function Wd(e) {
  var t = zd(), n = d(nt(t), 2), i = d(y(n), 4), a = d(y(i), 2), s = d(y(a), 2), r = d(y(s), 4), l = d(y(r)), o = y(l);
  o.value = o.__value = "light";
  var c = d(o);
  c.value = c.__value = "minimal";
  var u = d(c);
  u.value = u.__value = "none", _(l), _(r);
  var h = d(r, 2), p = d(y(h)), m = y(p);
  m.value = m.__value = "gentle";
  var b = d(m);
  b.value = b.__value = "bright";
  var k = d(b);
  k.value = k.__value = "silent", _(p), _(h);
  var v = d(h, 2), w = d(y(v)), x = y(w);
  x.value = x.__value = "off";
  var A = d(x);
  A.value = A.__value = "light";
  var M = d(A);
  M.value = M.__value = "strong", _(w), _(v), se(2), _(s);
  var S = d(s, 2), q = d(y(S), 2), z = d(y(q)), O = y(z);
  O.value = O.__value = "full";
  var X = d(O);
  X.value = X.__value = "subtle";
  var de = d(X);
  de.value = de.__value = "off", _(z), _(q), se(2), _(S), _(a), _(i), _(n), G(e, t);
}
var Vd = /* @__PURE__ */ W(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function Fd(e) {
  var t = Vd(), n = d(nt(t), 2), i = y(n), a = d(y(i), 4), s = d(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = d(r);
  l.value = l.__value = "compact", _(s), se(2), _(a), se(2), _(i), se(8), _(n), G(e, t);
}
var Ud = /* @__PURE__ */ W(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔑 10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">💾 Lưu Cấu Hình</button> <button id="btn-check-keys" class="btn">🔍 Kiểm tra Keys</button> <button id="btn-check-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">⚙️ Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
                đồng bộ qua Gist/backup. Google và Experiential Labs là built-in, không được xoá.</div></div> <span id="dp-toggle-icon" class="dp-toggle-icon u-75e42141">▼</span></div> <div id="dp-collapsible-content" class="dp-collapsible-content u-9d4c7be6"><div id="dp-status-msg" class="dp-status" role="status" aria-live="polite"></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">🔧 Thêm / Sửa Provider</span></div> <div class="dp-form-group"><label class="dp-label">ID provider <span class="dp-hint">(ví dụ: openrouter)</span></label> <input type="text" id="dp-provider-id" class="modern-input" placeholder="openrouter"/></div> <div class="dp-form-group"><label class="dp-label">Nhãn hiển thị</label> <input type="text" id="dp-provider-label" class="modern-input" placeholder="OpenRouter"/></div> <div class="dp-form-group"><label class="dp-label">Base URL</label> <input type="text" id="dp-provider-baseurl" class="modern-input" placeholder="https://openrouter.ai/api/v1"/></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label">Số API Key (1-20)</label> <input type="number" id="dp-provider-keycount" class="modern-input" value="5" min="1" max="20"/></div> <div class="dp-form-half"><label class="dp-label">Key prefix</label> <input type="text" id="dp-provider-keyprefix" class="modern-input" placeholder="jarvis_provider_openrouter_api"/></div></div> <div class="dp-form-group"><label class="dp-label">Danh sách Key</label> <div id="dp-provider-keys" class="dp-key-inputs"></div> <div id="dp-provider-msg" class="dp-msg"></div></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-provider" class="btn dp-btn-primary">Lưu provider</button> <button id="dp-clear-provider" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">🤖 Thêm / Sửa Model</span></div> <div class="dp-form-group"><label class="dp-label">ID model</label> <input type="text" id="dp-model-id" class="modern-input" placeholder="nvidia/nemotron-3.5-lightning"/></div> <div class="dp-form-group"><label class="dp-label">Nhãn model</label> <input type="text" id="dp-model-label" class="modern-input" placeholder="Nemotron Lightning"/></div> <div class="dp-form-group"><label class="dp-label">Provider</label> <select id="dp-model-provider" class="modern-select"></select></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label">Max input (context)</label> <input type="number" id="dp-model-maxin" class="modern-input" placeholder="ví dụ: 128000"/></div> <div class="dp-form-half"><label class="dp-label">Max output</label> <input type="number" id="dp-model-maxout" class="modern-input" placeholder="ví dụ: 8192"/></div></div> <div id="dp-model-msg" class="dp-msg"></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-model" class="btn dp-btn-primary">Lưu model</button> <button id="dp-clear-model" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">📋 Danh sách provider</span></div> <div class="dp-list-scroll" id="dp-provider-list-wrapper"><div id="dp-provider-list" class="dp-list"></div></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">📋 Danh sách model</span></div> <div class="dp-list-scroll" id="dp-model-list-wrapper"><div id="dp-model-list" class="dp-list"></div></div> <div class="dp-list-footer"><button id="dp-rebuild-select" class="btn dp-btn-outline">🔄 Cập nhật dropdown model trong chat</button></div></div> <div class="dp-block dp-shared-keys-block"><div class="dp-block-header"><span class="dp-block-title">🔑 API Keys — OpenRouter · Experiential Labs · NVIDIA · Cohere</span></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🛰️ OpenRouter API Key (xoay tua):</span> <select id="openrouter-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="openrouter-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-openrouter-keys" class="btn">🔍 Kiểm tra OpenRouter</button> <button id="btn-check-openrouter-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="openrouter-key-status-msg" class="u-6ca1df54"></span></div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">⚡ Experiential Labs Key (xoay tua):</span> <select id="explabs-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="explabs-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-explabs-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="explabs-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Dùng chung cho gpt-6-luna, gpt-6.2-astra:free, deepseek-v4.1-flash, qwen4-max:free và clef. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🟢 NVIDIA API Key (xoay tua):</span> <select id="nvidia-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="nvidia-keys-container"></div> <div class="u-3fe10881"><span class="field-label">🔀 NVIDIA Proxy URL (bắt buộc khi chạy trên trình duyệt):</span> <input type="text" id="nvidia-proxy-url" class="modern-input" placeholder="Để trống = dùng proxy mặc định" title="Để trống sẽ dùng proxy mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1; nhập URL khác để ghi đè"/></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-nvidia-duplicates" class="btn">👯 Kiểm tra Trùng</button> <button id="btn-test-nvidia" class="btn">🔌 Kiểm tra kết nối</button> <span id="nvidia-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Base URL: https://integrate.api.nvidia.com/v1 — dùng cho nvidia/nemotron-3.5-lightning-30b-a3b,
                  nvidia/nemotron-3.5-bolt-e4b, nvidia/nemotron-3.5-super-vl-120b-a12b,
                  nvidia/nemotron-3-ultra-550b-a55b và nvidia/nemotron-3-nano-omni-30b-a3b-reasoning. NVIDIA không trả
                  header CORS cho trình duyệt nên app đi qua proxy chuyển tiếp; để trống ô Proxy URL sẽ tự dùng proxy
                  mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1, nhập URL khác để ghi đè. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🤝 Cohere API Key (xoay tua):</span> <select id="cohere-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="cohere-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-cohere-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="cohere-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Base URL: https://api.cohere.ai/compatibility/v1 — dùng cho command-a-plus-05-2026 và
                  command-a-reasoning-08-2025. Model Cohere native API. Mỗi request tự chuyển sang key kế tiếp và ghi bộ
                  đếm riêng cho từng ô.</div></div></div></div></div> <fieldset class="settings-group collapsible-section"><legend>🔐 Mã hoá Key At-Rest (tuỳ chọn)</legend> <div style="display: flex" class="u-7ecd4568"><input type="password" id="keystore-passphrase-input" placeholder="Passphrase (để trống = không mã hoá)" class="modern-input u-9d7f4ef7"/> <button id="btn-set-passphrase" class="btn primary">🔐 Đặt Passphrase</button> <button id="btn-migrate-encrypted" class="btn">🔄 Migrate Plain→Encrypted</button> <button id="btn-clear-passphrase" class="btn danger">🗑️ Tắt Mã Hoá</button> <span id="keystore-status-msg" class="u-6ca1df54"></span></div> <p class="u-85baa836">Khi đặt passphrase, key sẽ được mã hoá AES-GCM (JVKS_) trong localStorage. Cần cùng passphrase trên mọi
            thiết bị để giải mã. Mất passphrase = mất key.</p></fieldset></div>`, 1);
function Xd(e) {
  var t = Ud(), n = d(nt(t), 2), i = d(y(n), 2), a = d(y(i), 2), s = d(y(a), 10), r = d(y(s), 2), l = y(r), o = d(y(l), 2), c = y(o);
  c.value = c.__value = "auto", _(o), _(l), se(4), _(r);
  var u = d(r, 2), h = y(u), p = d(y(h), 2), m = y(p);
  m.value = m.__value = "auto", _(p), _(h), se(6), _(u);
  var b = d(u, 2), k = y(b), v = d(y(k), 2), w = y(v);
  w.value = w.__value = "auto", _(v), _(k), se(8), _(b);
  var x = d(b, 2), A = y(x), M = d(y(A), 2), S = y(M);
  S.value = S.__value = "auto", _(M), _(A), se(6), _(x), _(s), _(a), _(i), se(2), _(n), G(e, t);
}
var Qd = /* @__PURE__ */ W('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function Yd(e) {
  var t = Qd(), n = d(nt(t), 2), i = d(y(n), 2), a = y(i);
  Fl(a, {}), _(i), se(2), _(n), G(e, t);
}
var Zd = /* @__PURE__ */ W('<button type="button"> </button>'), ev = /* @__PURE__ */ W('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function tv(e) {
  const t = [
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
  let n = /* @__PURE__ */ re("memory");
  function i(l) {
    var o, c;
    R(n, l, !0), (o = window.JarvisRAGKnowledgeModal) === null || o === void 0 || (c = o.switchRagTab) === null || c === void 0 || c.call(o, l);
  }
  function a(l) {
    var o;
    const c = (o = l.detail) === null || o === void 0 ? void 0 : o.tab;
    c && t.some((u) => u.id === c) && R(n, c, !0);
  }
  var s = ev();
  Os("jarvis-rag-tab-changed", Ua, a);
  var r = d(nt(s), 2);
  sn(r, 21, () => t, ql, (l, o) => {
    var c = Zd();
    let u;
    var h = me(c, !0);
    ke(() => {
      u = mt(c, 1, "rag-tab-btn", null, u, { active: f(n) === f(o).id }), Ke(c, "data-tab", f(o).id), Ke(c, "id", `rag-tab-${f(o).id}`), fe(h, f(o).label);
    }), D("click", c, () => i(f(o).id)), G(l, c);
  }), _(r), se(2), G(e, s);
}
vn(["click"]);
var nv = /* @__PURE__ */ W(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function iv(e) {
  var t = nv(), n = d(nt(t), 4), i = y(n), a = y(i), s = d(y(a), 4), r = d(y(s), 2), l = y(r);
  l.value = l.__value = "gemini-3.8-flash-lite-tts";
  var o = d(l);
  o.value = o.__value = "gemini-3.8-flash-tts", _(r), _(s);
  var c = d(s, 2), u = d(y(c), 2), h = y(u);
  h.value = h.__value = "auto";
  var p = d(h);
  p.value = p.__value = "1";
  var m = d(p);
  m.value = m.__value = "2";
  var b = d(m);
  b.value = b.__value = "3";
  var k = d(b);
  k.value = k.__value = "4";
  var v = d(k);
  v.value = v.__value = "5";
  var w = d(v);
  w.value = w.__value = "6";
  var x = d(w);
  x.value = x.__value = "7";
  var A = d(x);
  A.value = A.__value = "8";
  var M = d(A);
  M.value = M.__value = "9";
  var S = d(M);
  S.value = S.__value = "10", _(u), se(2), _(c), _(a);
  var q = d(a, 2), z = d(y(q), 2), O = d(y(z), 2), X = y(O);
  X.value = X.__value = "vi";
  var de = d(X);
  de.value = de.__value = "en-US";
  var ve = d(de);
  ve.value = ve.__value = "en-GB";
  var _e = d(ve);
  _e.value = _e.__value = "en-AU";
  var Q = d(_e);
  Q.value = Q.__value = "ja-JP";
  var T = d(Q);
  T.value = T.__value = "ko-KR";
  var I = d(T);
  I.value = I.__value = "fr-FR";
  var xe = d(I);
  xe.value = xe.__value = "de-DE";
  var it = d(xe);
  it.value = it.__value = "zh-CN", _(O), _(z);
  var ht = d(z, 2), Pe = d(y(ht), 2), he = y(Pe);
  he.value = he.__value = "Nam chuẩn Sài Gòn";
  var Tt = d(he);
  Tt.value = Tt.__value = "Bắc chuẩn Hà Nội";
  var Mt = d(Tt);
  Mt.value = Mt.__value = "Trung Huế - Đà Nẵng";
  var fn = d(Mt);
  fn.value = fn.__value = "Phát thanh toàn quốc", _(Pe), _(ht);
  var $t = d(ht, 2), Tn = d(y($t), 2), Et = y(Tn);
  Et.value = Et.__value = "Charon", _(Tn), _($t);
  var At = d($t, 2), Ct = y(At), Vt = d(y(Ct), 2), pn = y(Vt);
  pn.value = pn.__value = "Charon";
  var Ft = d(pn);
  Ft.value = Ft.__value = "Puck";
  var hn = d(Ft);
  hn.value = hn.__value = "Fenrir";
  var Ut = d(hn);
  Ut.value = Ut.__value = "Enceladus";
  var Xt = d(Ut);
  Xt.value = Xt.__value = "Aoede";
  var P = d(Xt);
  P.value = P.__value = "Kore";
  var j = d(P);
  j.value = j.__value = "Leda", _(Vt), _(Ct);
  var H = d(Ct, 2), ye = d(y(H), 2), Ie = y(ye);
  Ie.value = Ie.__value = "Aoede";
  var $e = d(Ie);
  $e.value = $e.__value = "Kore";
  var Ne = d($e);
  Ne.value = Ne.__value = "Leda";
  var Re = d(Ne);
  Re.value = Re.__value = "Zephyr";
  var Ge = d(Re);
  Ge.value = Ge.__value = "Charon";
  var He = d(Ge);
  He.value = He.__value = "Puck", _(ye), _(H), _(At);
  var ct = d(At, 2), E = d(y(ct), 2), C = y(E);
  C.value = C.__value = "Tự nhiên, gần gũi";
  var F = d(C);
  F.value = F.__value = "Truyền hình, thời sự chuyên nghiệp";
  var N = d(F);
  N.value = N.__value = "Kể chuyện, audiobook truyền cảm";
  var B = d(N);
  B.value = B.__value = "Podcast chill, tâm sự đêm muộn";
  var V = d(B);
  V.value = V.__value = "Hào hứng, quảng cáo cuốn hút";
  var Se = d(V);
  Se.value = Se.__value = "Thì thầm thư giãn, ASMR";
  var Qe = d(Se);
  Qe.value = Qe.__value = "Nghiêm túc, trang trọng, học thuật", _(E), _(ct);
  var Te = d(ct, 2), Je = d(y(Te), 2), at = y(Je);
  at.value = at.__value = "chậm rãi, khoan thai";
  var Pt = d(at);
  Pt.value = Pt.__value = "vừa phải, tự nhiên";
  var It = d(Pt);
  It.value = It.__value = "nhanh nhẹn, linh hoạt";
  var ce = d(It);
  ce.value = ce.__value = "nhanh, dứt khoát";
  var ge = d(ce);
  ge.value = ge.__value = "rất nhanh, tổng kết ngắn", _(Je), _(Te), _(q), _(i);
  var st = d(i, 2), Y = d(y(st), 2), we = d(y(Y), 4), Ee = d(y(we), 2), Qt = y(Ee);
  Qt.value = Qt.__value = "0.75";
  var gn = d(Qt);
  gn.value = gn.__value = "1";
  var Mn = d(gn);
  Mn.value = Mn.__value = "1.25";
  var Yt = d(Mn);
  Yt.value = Yt.__value = "1.5";
  var Jn = d(Yt);
  Jn.value = Jn.__value = "2", _(Ee), _(we), se(2), _(Y), _(st), se(2), _(n), G(e, t);
}
var Ul = class {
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
function av(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Xl(e) {
  const t = av(String(e));
  let n = 0;
  const i = () => t[n], a = () => t[n++];
  function s() {
    const h = i();
    if (h === "(") {
      a();
      const m = c();
      if (a() !== ")") throw new Error("Thiếu đóng ngoặc");
      return m;
    }
    if (h === void 0 || !/^[0-9.]+$/.test(h)) throw new Error(`Token lạ: ${h}`);
    a();
    const p = Number(h);
    if (!Number.isFinite(p)) throw new Error("Số không hợp lệ");
    return p;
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
      const p = a(), m = r();
      p === "*" ? h *= m : p === "/" ? h /= m : h %= m;
    }
    return h;
  }
  function c() {
    let h = o();
    for (; i() === "+" || i() === "-"; ) {
      const p = a(), m = o();
      h = p === "+" ? h + m : h - m;
    }
    return h;
  }
  const u = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return u;
}
function Ql(e = {}) {
  const t = new Ul();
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
      value: Xl(n)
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
  ToolRegistry: Ul,
  createDefaultRegistry: Ql,
  safeCalc: Xl
});
function zs(e = []) {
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
function Yl(e) {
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
async function Zl(e = {}) {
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
  const o = typeof i.list == "function" ? i.list() : [], c = r || zs(o), u = [];
  let h = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), p = 0;
  for (let b = 1; b <= Math.max(1, a); b++) {
    const k = `${c}

${h}`;
    let v;
    try {
      v = await n(k);
    } catch (S) {
      return u.push({
        step: b,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(S == null ? void 0 : S.message) || S}`
      }), s == null || s(u[u.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: u
      };
    }
    const w = Yl(v);
    if (!w) {
      if (p++, h += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, p >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: u,
        rawReply: v
      };
      continue;
    }
    if (w.action === "final" || w.action !== "tool" && w.answer) {
      var m;
      const S = (m = w.answer) !== null && m !== void 0 ? m : "";
      return u.push({
        step: b,
        tool: null,
        ok: !0,
        result: S,
        final: !0
      }), s == null || s(u[u.length - 1], { goal: t }), {
        done: !0,
        answer: S,
        steps: u
      };
    }
    const x = w.name;
    if (!x) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: u
    };
    const A = await i.execute(x, w.arguments || {});
    p = A.ok ? 0 : p + 1;
    const M = {
      step: b,
      tool: x,
      args: w.arguments || {},
      ok: !!A.ok,
      result: A.ok ? A.result : A.error
    };
    if (u.push(M), s == null || s(M, { goal: t }), h += `
Kết quả công cụ [${x}]: ${JSON.stringify(A).slice(0, 4e3)}`, p >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: u
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${a} bước mà chưa kết luận`,
    steps: u
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: zs,
  extractJsonAction: Yl,
  runAgent: Zl,
  ...window.JarvisAgent || {}
});
var eo = "jarvis_mcp_servers";
function Ws() {
  try {
    const e = localStorage.getItem(eo), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function to(e) {
  try {
    return localStorage.setItem(eo, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function sv(e = {}) {
  const { getClient: t } = e, n = Ws();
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
  loadMcpServers: Ws,
  saveMcpServers: to,
  createMcpHandlers: sv
});
function Ar(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? je(Du, { target: t }) : null;
}
function Cr(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? je(ad, { target: t }) : null;
}
function Pr(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? je(Id, { target: t }) : null;
}
function Ir(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? je(Ld, { target: t }) : null;
}
function rv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = je(Fl, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function Na(e) {
  const t = e != null ? e : document.getElementById("settings-shell-root");
  if (!t || t.dataset.svelteSettingsShell === "1") return null;
  const n = t.innerHTML;
  try {
    const i = document.querySelector("#settings-modal > .modal-scroll-body"), a = i ? Array.from(i.children) : [];
    t.replaceChildren();
    const s = je(Yd, { target: t });
    t.dataset.svelteSettingsShell = "1";
    const r = t.querySelector("#settings-category-list-shell");
    r && (r.id = "settings-category-list", r.dataset.svelteSettingsNav = "1");
    const l = t.querySelector("#settings-search-input-shell");
    l && (l.id = "settings-search-input");
    const o = t.querySelector("#settings-search-empty-shell");
    o && (o.id = "settings-search-empty");
    const c = t.querySelector("#settings-shell-pages-slot");
    if (c) {
      const u = t.querySelector("#settings-shell-scroll-body");
      if (u) for (const h of a) u.append(h);
      i == null || i.remove(), c.remove();
    }
    return s;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsShell mount failed:", i), null;
  }
}
function La(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = je(Kd, { target: t });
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
function lv(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = je(Dd, { target: t });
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
function Ba(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = je(Gd, { target: t });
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
function Ra(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = je(Jd, { target: t });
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
function Nr(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = je(Wd, { target: t });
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
function Oa(e) {
  const t = e != null ? e : document.getElementById("settings-category-giao-dien");
  if (!t || t.dataset.svelteSettingsAppearance === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = je(Fd, { target: t });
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
function Lr(e) {
  const t = e != null ? e : document.getElementById("settings-category-model-api-key");
  if (!t || t.dataset.svelteSettingsModelApiKey === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = je(Xd, { target: t });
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
function Ka(e) {
  const t = e != null ? e : document.getElementById("knowledge-modal-svelte-root");
  if (!t || t.dataset.svelteRagKnowledgeModal === "1") return null;
  const n = t.closest("#knowledge-modal"), i = n == null ? void 0 : n.querySelector(":scope > .rag-modal-body");
  if (!n || !i) return null;
  const a = t.innerHTML;
  try {
    var s, r;
    const l = Array.from(i.children);
    t.replaceChildren(), (s = n.querySelector(":scope > .modal-header")) === null || s === void 0 || s.remove(), (r = n.querySelector(":scope > .rag-tabs-header")) === null || r === void 0 || r.remove(), i.remove();
    const o = je(tv, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((u) => c.append(u)), t.dataset.svelteRagKnowledgeModal = "1", o;
  } catch (l) {
    return t.innerHTML = a, console.error("[SvelteIsland] RagKnowledgeModal mount failed:", l), null;
  }
}
function qa(e) {
  const t = e != null ? e : document.getElementById("tts-studio-svelte-root");
  if (!t || t.dataset.svelteTtsStudioModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = je(iv, { target: t });
    return t.dataset.svelteTtsStudioModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TtsStudioModal mount failed:", i), null;
  }
}
function Br(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = je(wd, { target: t });
  let i = be.state.rightPanelOpen;
  const a = (s = !1) => {
    const r = be.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", be.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", r), t.setAttribute("aria-hidden", r ? "false" : "true");
    }, o = r !== i;
    if (i = r, s && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(l);
        return;
      } catch (u) {
      }
    }
    l();
  };
  return a(!1), Vl(() => a(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const a = () => {
      const s = be.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => be.toggleRightPanel()), Vl(a), a();
  };
  Td(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => Sr("confirm", String(i != null ? i : "")).then((a) => a === !0), window.appPrompt = (i, a) => Sr("prompt", String(i != null ? i : ""), a).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => be.toggleRightPanel(),
    setRightPanelOpen: (i) => be.setRightPanelOpen(i),
    setRightPanelWidth: (i) => be.setRightPanelWidth(i),
    setPanelTab: (i) => be.setPanelTab(i),
    setComposerSending: (i) => be.setComposerSending(i),
    pushAgentTrace: (i) => be.pushAgentTrace(i),
    clearAgentTrace: () => be.clearAgentTrace(),
    getSnapshot: () => Zu()
  }, window.mountJarvisIsland = Ar, window.mountJarvisComposer = Cr, window.mountJarvisSidePanel = Br, window.mountJarvisSidebar = Pr, window.mountJarvisChatView = Ir, window.mountJarvisSettingsNav = rv, window.mountJarvisSettingsShell = Na, window.mountJarvisSettingsTools = La, window.mountJarvisSettingsChatLive = lv, window.mountJarvisSettingsMemoryData = Ba, window.mountJarvisSettingsSystem = Ra, window.mountJarvisSettingsPersonaVoice = Nr, window.mountJarvisSettingsAppearance = Oa, window.mountJarvisSettingsModelApiKey = Lr, window.mountJarvisRagKnowledgeModal = Ka, window.mountJarvisTtsStudioModal = qa;
  const e = Ql({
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
    runAgent: (i) => Zl({
      registry: e,
      ...i
    }),
    systemPrompt: () => zs(e.list()),
    mcpServers: () => Ws(),
    setMcpServers: (i) => to(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && Ar();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Pr();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Ir();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Cr();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Br();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        Na();
      }],
      ["SettingsToolsPage", () => {
        La();
      }],
      ["SettingsMemoryDataPage", () => {
        Ba();
      }],
      ["SettingsSystemPage", () => {
        Ra();
      }],
      ["SettingsPersonaVoicePage", () => {
        Nr();
      }],
      ["SettingsAppearancePage", () => {
        Oa();
      }],
      ["RagKnowledgeModal", () => {
        Ka();
      }],
      ["TtsStudioModal", () => {
        qa();
      }]
    ];
    for (const [a, s] of i) try {
      s();
    } catch (r) {
      console.error("[SvelteIsland] mount failed:", a, r);
    }
    try {
      window.__jarvisIslandReady = !0, window.dispatchEvent(new Event("jarvis:island-ready"));
    } catch (a) {
    }
  };
  document.addEventListener("jarvis:partial-injected", (i) => {
    var a;
    const s = i == null || (a = i.detail) === null || a === void 0 ? void 0 : a.name;
    if (s === "rag") {
      try {
        Ka();
      } catch (r) {
        console.error("[SvelteIsland] RAG lazy mount failed:", r);
      }
      return;
    }
    if (s === "tts") {
      try {
        qa();
      } catch (r) {
        console.error("[SvelteIsland] TTS lazy mount failed:", r);
      }
      return;
    }
    if (s === "settings")
      try {
        Na(), La(), Ba(), Ra(), Oa(), Lr();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Ir as mountJarvisChatView,
  Cr as mountJarvisComposer,
  Ar as mountJarvisIsland,
  Ka as mountJarvisRagKnowledgeModal,
  Oa as mountJarvisSettingsAppearance,
  lv as mountJarvisSettingsChatLive,
  Ba as mountJarvisSettingsMemoryData,
  Lr as mountJarvisSettingsModelApiKey,
  rv as mountJarvisSettingsNav,
  Nr as mountJarvisSettingsPersonaVoice,
  Na as mountJarvisSettingsShell,
  Ra as mountJarvisSettingsSystem,
  La as mountJarvisSettingsTools,
  Br as mountJarvisSidePanel,
  Pr as mountJarvisSidebar,
  qa as mountJarvisTtsStudioModal
};
