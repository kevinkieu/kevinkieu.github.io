var ws = Array.isArray, Da = Array.prototype.indexOf, Gn = Array.prototype.includes, Vr = Array.from, Pl = Object.keys, Ur = Object.defineProperty, rn = Object.getOwnPropertyDescriptor, Ka = Object.getOwnPropertyDescriptors, Ga = Object.prototype, Wa = Array.prototype, bs = Object.getPrototypeOf, Bl = Object.isExtensible, on = () => {
};
function za(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function ys() {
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
function Ja(e, t) {
  if (or(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (or(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ha(e) {
  var t = Ja(e, "string");
  return or(t) == "symbol" ? t : t + "";
}
function Z(e, t, n) {
  return (t = Ha(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var ci, pv = 1 << 24, xt = 1024, Tt = 2048, Ke = 4096, Qi = 8192, ks = 16384, Zi = 32768, Pi = 1 << 25, Xr = 65536, _v = 1 << 17, gv = 1 << 18, Wn = 1 << 19, Fa = 1 << 20, un = 1 << 25, Il = 1 << 21, el = 1 << 22, dn = 1 << 23, Va = 1 << 27, gn = 1 << 26, Tr = /* @__PURE__ */ Symbol("$state"), Ss = /* @__PURE__ */ Symbol("component"), Ua = /* @__PURE__ */ Symbol("legacy props"), Xa = /* @__PURE__ */ Symbol("proxy path"), Bi = /* @__PURE__ */ Symbol("attributes"), Ii = /* @__PURE__ */ Symbol("class"), Ya = /* @__PURE__ */ Symbol("style"), $r = /* @__PURE__ */ Symbol("text"), sr = /* @__PURE__ */ Symbol("form reset");
var Ni = new class extends Error {
  constructor(...t) {
    super(...t), Z(this, "name", "StaleReactionError"), Z(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Qa = !!(!((ci = globalThis.document) === null || ci === void 0) && ci.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Za = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Ut = {}, Ce = /* @__PURE__ */ Symbol("uninitialized");
function eo() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function to(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function Yr(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function no() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var F = !1;
function it(e) {
  F = e;
}
var ne;
function Xe(e) {
  if (e === null)
    throw Yr(), Ut;
  return ne = e;
}
function Qr() {
  return Xe(/* @__PURE__ */ Et(ne));
}
function M(e) {
  if (F) {
    if (/* @__PURE__ */ Et(ne) !== null)
      throw Yr(), Ut;
    ne = e;
  }
}
function Qe(e = 1) {
  if (F) {
    for (var t = e, n = ne; t--; ) n = /* @__PURE__ */ Et(n);
    ne = n;
  }
}
function Ir(e = !0) {
  for (var t = 0, n = ne; ; ) {
    if (Mt(n) === 8) {
      var r, i = (r = yn(n)) !== null && r !== void 0 ? r : "";
      if (i === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (i === "[" || i === "[!" || i.startsWith("[?") || i[0] === "[" && !isNaN(Number(i.slice(1)))) && (t += 1);
    }
    var l = /* @__PURE__ */ Et(n);
    e && vl(n), n = l;
  }
}
function tl(e) {
  var t;
  if (!e || Mt(e) !== 8)
    throw Yr(), Ut;
  return (t = yn(e)) !== null && t !== void 0 ? t : "";
}
function xs(e) {
  return e === this.v;
}
function Ts(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function $s(e) {
  return !Ts(e, this.v);
}
function Es(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function ro(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function io(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function lo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function so(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ao() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function oo() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ms() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function uo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function co() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function vo() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function fo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ie = !1, nl = !1;
var we = !1, sn = [];
function As() {
  var e = sn;
  sn = [], za(e);
}
function Xt(e) {
  if (sn.length === 0 && !ar) {
    var t = sn;
    queueMicrotask(() => {
      t === sn && As();
    });
  }
  sn.push(e);
}
function ho() {
  for (; sn.length > 0; ) As();
}
var po = ~(Tt | Ke | xt);
function De(e, t) {
  e.f = e.f & po | t;
}
function gr(e) {
  (e.f & 512) !== 0 || e.edges === null ? De(e, xt) : De(e, Ke);
}
var $e = null;
function Dn(e) {
  $e = e;
}
function mn(e, t = !1, n) {
  $e = {
    p: $e,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: Y,
    l: nl && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function wn(e) {
  var t = $e, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n) ea(r);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, $e = t.p, 0)
    var i;
  return rl(e);
}
function rl(e = {}) {
  return Ur(e, Ss, { value: !0 }), e;
}
function mr() {
  return !nl || $e !== null && $e.l === null;
}
var S = null;
function Cs(e) {
  S = e;
}
var Nr = 0, Er = [];
function Gt(e) {
  var t = S;
  return S = e, Nr += 1, F && e !== null && (it(!1), Er.push(Nr)), t;
}
function Wt(e) {
  Er[Er.length - 1] === Nr && (Er.pop(), it(!0)), Nr -= 1, S = e;
}
function Ps(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function il(e, t) {
  Ps(e, t), t.add(e);
}
function V(e, t, n) {
  Ps(e, t), t.set(e, n);
}
function C(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function te(e, t, n) {
  return e.set(C(e, t), n), n;
}
function d(e, t) {
  return e.get(C(e, t));
}
function _o(e, t, n, r) {
  var i = Y, l = t.map(mr() ? ll : Is);
  if (!ie) {
    r(l);
    return;
  }
  var s = e.filter((v) => !v.settled);
  if (s.length > 0) {
    var a = go(), o = Bs();
    (s.length === 1 ? s[0].promise : Promise.all(s.map((v) => v.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        a(s[0].run.get_batch());
        try {
          c();
        } catch (v) {
          kt(v, i);
        }
        Li();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((f) => f.failed)) {
      if (n.length === 0) {
        r(l);
        return;
      }
      var v = n.map((f) => /* @__PURE__ */ bo(f)), p = null;
      ni(() => {
        for (var f of v) if (yo(f)) {
          h(f);
          return;
        }
        p !== null ? I.revalidate_branch(p) : p = et(() => {
          try {
            r([...l, ...v]);
          } catch (g) {
            kt(g, i);
          }
        });
      }, Xr);
    }
  }
}
function go() {
  var e = Y, t = U, n = $e, r = I, i = we ? S : null;
  if (0) var l;
  return function(a = r) {
    $t(e), lt(t), Dn(n), we && Cs(i), a !== null && (e.f & 16384) === 0 && rt(a).activate();
  };
}
var mo = !1;
function Li(e = !0) {
  mo = !1, $t(null), lt(null), Dn(null), we && Cs(null), e && (I == null || I.deactivate());
}
var wo = null;
function Bs() {
  var e = Y, t = e.b, n = rt(I);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), rt(n).decrement(e);
  };
}
function rt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ll(e) {
  var t = 2 | Tt;
  return Y !== null && (Y.f |= Wn), {
    ctx: $e,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: xs,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Ce,
    wv: 0,
    parent: Y,
    ac: null
  };
}
var wt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function bo(e, t, n, r) {
  var i = dr(Ce);
  i.f |= el;
  var l = /* @__PURE__ */ new Set(), s = wo, a = s && I, o = s && [];
  function c(v = !1) {
    var p = o;
    if (p !== null) {
      o = v ? null : [], v && (a = null);
      for (const f of p) f();
    }
  }
  return ou(() => {
    var v, p = Y, f = ys();
    try {
      var g = e();
      if (g === Ce) return;
      var _ = Promise.resolve(g), w = Be == null ? void 0 : Be.signal;
      _.then((T) => {
        Li(), w != null && w.aborted || f.resolve(T);
      }, (T) => {
        Li(), !(w != null && w.aborted || T === Ni && s === null) && f.reject(T === Ni ? wt : T);
      });
    } catch (T) {
      f.reject(T);
    }
    var u = I, m = Bs();
    (v = u.async_deriveds.get(p)) === null || v === void 0 || v.reject(wt), l.add(f), u.async_deriveds.set(p, f);
    const b = (T, x = void 0) => {
      if (o !== null && x !== wt) {
        var q;
        if ((q = a) !== null && q !== void 0 || (a = u), rt(u) !== rt(a)) {
          o.push(() => {
            var G = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== f : !rt(u).linked);
            b(T, G ? wt : x);
          });
          return;
        }
      }
      if (m(), l.delete(f), x) {
        if (o !== null && a !== null && (l.size > 0 || x === wt) && rt(a) === rt(u) && rt(u).async_deriveds.get(p) === f) {
          a = null, c();
          return;
        } else if (x === wt) return;
      }
      var W = i.equals(T) && !x && (i.f & 8388608) === 0;
      rt(u).capture(i, x != null ? x : T, W, !!x), s !== null && (s.switch(u), s.continued.push(() => c(!0)), s = null), r == null || r(x), r = void 0;
    };
    f.promise.then(b, (T) => b(null, T || "unknown"));
  }), dl(() => {
    r == null || r(wt), r = void 0;
    for (const v of l) v.reject(wt);
    o !== null && queueMicrotask(() => c(!0));
  }), i;
}
function yo(e) {
  var t;
  return ((t = O == null ? void 0 : O.get(e)) !== null && t !== void 0 ? t : e).v === Ce;
}
// @__NO_SIDE_EFFECTS__
function Ot(e) {
  const t = /* @__PURE__ */ ll(e);
  return ie || aa(t), t;
}
// @__NO_SIDE_EFFECTS__
function Is(e) {
  const t = /* @__PURE__ */ ll(e);
  return t.equals = $s, t;
}
function ko(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Ge(t[n]);
  }
}
function Zr(e) {
  var t = Y, n = e.parent;
  if (!Ct && n !== null && e.v !== Ce && (n.f & 24576) !== 0)
    return eo(), gr(e), e.v;
  $t(n);
  var r = vr;
  try {
    return ko(e), da(e);
  } finally {
    $t(t);
  }
}
function ur(e) {
  var t = e;
  if (li(t)) {
    var n = ue == null ? void 0 : ue.records, r = n == null ? void 0 : n.get(t);
    r !== void 0 && zr(r.deps, r.dv) ? (n.delete(t), pa(t, r)) : Zr(t);
  }
}
function Lr(e) {
  var t = ke, n = t.get(e);
  if (n !== void 0 || Pe !== null && (e.f & 512) === 0 && (n = hu(e), n !== void 0))
    return n;
  var r = hr, i = ue, l = O.get(e), s = l != null ? l : e, a = l === void 0 ? (e.f & gn) !== 0 : l.assigned, o = i.get_record(e);
  if (a && !gl((o != null ? o : e).deps, s.wv)) n = s;
  else if (o !== void 0 && zr(o.deps, o.dv)) n = o;
  else if (l === void 0 && !a && e.dv !== null && zr(e.deps, e.dv)) n = e;
  else {
    var c, v;
    Zr(e), n = (c = (v = i.records) === null || v === void 0 ? void 0 : v.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Pe !== null && pu(e, n, r), n;
}
function So(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), wl(n), n.fn !== null && (n.teardown = on), bl(n), hl(n);
    }
  }
}
function Ns(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Kn(t);
}
var Ls, Re = null, ln = null, I = null, Mr = null, X = null;
function Oi(e) {
  X = e;
}
function ei(e) {
  var t = X = {
    reverted_values: new Map(X == null ? void 0 : X.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: X
  };
  for (const [n, r] of e != null ? e : []) t.reverted_values.set(n, r);
  return t;
}
function Os(e) {
  for (var t = X; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var O = null, ke = null, ue = null, Ri = null, Ar = /* @__PURE__ */ new Set(), fn = /* @__PURE__ */ new Set(), ar = !1, cr = null, Or = null, Rs = 0;
var tn = null, vi = 0, xo = 1, Rr = null, qi = /* @__PURE__ */ new WeakMap(), di = /* @__PURE__ */ new WeakMap(), Ue = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), It = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), Bn = /* @__PURE__ */ new WeakMap(), fi = /* @__PURE__ */ new WeakMap(), er = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakSet(), zt = class qs {
  constructor() {
    il(this, K), Z(this, "id", xo++), Z(this, "started", !1), Z(this, "linked", !0), Z(this, "prev", null), Z(this, "next", null), Z(this, "async_deriveds", /* @__PURE__ */ new Map()), Z(this, "current", /* @__PURE__ */ new Map()), Z(this, "previous", /* @__PURE__ */ new Map()), Z(this, "records", null), Z(this, "folded", []), V(this, qi, /* @__PURE__ */ new Map()), V(this, di, /* @__PURE__ */ new Map()), V(this, Ue, /* @__PURE__ */ new Map()), V(this, Rt, []), V(this, rr, null), V(this, jt, /* @__PURE__ */ new Map()), V(this, It, []), V(this, Ln, /* @__PURE__ */ new Set()), V(this, Bn, /* @__PURE__ */ new Set()), Z(this, "is_fork", !1), Z(this, "merged", null), Z(this, "merge_requests", /* @__PURE__ */ new Set()), V(this, fi, !1), V(this, er, !1), ln === null ? Re = ln = this : (ln.next = this, this.prev = ln), ln = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (C(K, this, ir).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ie) return !1;
    for (var r = t; r !== null && r !== n; r = r.parent)
      if (C(K, this, ir).call(this, r) || (r.f & 16512) === 128 && r.b.is_pending) return !1;
    return r === n;
  }
  is_boundary_ready(t) {
    if (!ie) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || C(K, this, ir).call(this, n)) return !1;
    for (var r = Re; r !== null; r = r.next)
      if (!(r !== this && !d(fi, r))) {
        for (const i of d(Ue, r).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    d(Ln, this).add(t), d(Bn, this).delete(t);
  }
  unskip_effect(t) {
    (d(Ln, this).delete(t) || !d(Bn, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => d(Ln, n).has(t)))) && this.revalidate_branch(t), d(Bn, this).add(t);
  }
  unskip_new_effect(t) {
    d(Bn, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & 24576) === 0 && !C(K, this, ir).call(this, n) && ((r & 131168) === 0 && n.fn !== null && this.schedule(n, Ke), this.revalidate_branch(n));
    }
  }
  capture(t, n, r, i = !1, l = null) {
    var s = this.previous.get(t), a = Io(this, t);
    s === void 0 && (s = a == null ? void 0 : a.previous.get(t), s === void 0 && (t.v !== Ce || (t.f & 4194306) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & dn) !== 0,
      assigned: (t.f & gn) !== 0
    }), s !== void 0 && this.previous.set(t, s)), Ct ? Os(t) : s !== void 0 && (X == null || X.reverted_values.set(t, s), X == null || X.derived_cache.clear());
    var o = {
      v: n,
      wv: r ? t.wv : _l(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & el) !== 0
    };
    if (this.current.set(t, o), Cr) {
      var c;
      ((c = Nt) !== null && c !== void 0 ? c : Nt = /* @__PURE__ */ new Set()).add(t);
    }
    O == null || O.set(t, o), r && ii(), ke == null || ke.delete(t), !this.is_fork && a !== null && a.previous.set(t, o), !this.is_fork && !r && a === null && No(t, o), r || (tn = null, vi = 0, this.mark(t, Tt, l), tn = null, zl && vr.size > 0 && Ro === 0 && qo());
  }
  deactivate() {
    I = Mr = O = ke = ue = null;
  }
  flush() {
    var t = ei(this.previous);
    try {
      if (C(K, this, Ll).call(this), Ar.size > 0) for (const n of Ar)
        Ar.delete(n), n.linked && !d(er, n) && C(K, n, Ll).call(n);
    } finally {
      Rs = 0, Ri = null, cr = null, Or = null, X = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    C(K, this, Ks).call(this, d(di, this));
    for (const n of this.async_deriveds.values()) n.reject(wt);
    C(K, this, jr).call(this), (t = d(rr, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ie && (te(fi, this, !0), C(K, this, Ao).call(this), this.linked && this.prev !== null && C(K, this, Co).call(this));
  }
  increment(t) {
    var n;
    if (ie) {
      var r = (n = d(Ue, this).get(t)) !== null && n !== void 0 ? n : 0;
      d(Ue, this).set(t, r + 1);
    }
  }
  decrement(t) {
    ie && (d(Rt, this).push(t), !d(er, this) && (te(er, this, !0), Xt(() => {
      te(er, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    d(qi, this).set(t, nt != null && nt.size ? nt : null);
  }
  ondiscard(t) {
    d(di, this).set(t, nt != null && nt.size ? nt : null);
  }
  settled() {
    var t;
    return ((t = d(rr, this)) !== null && t !== void 0 ? t : te(rr, this, ys())).promise;
  }
  static ensure() {
    if (I === null) {
      const t = I = new qs();
      Mr === null && !ar && Xt(() => {
        t.started || t.flush();
      });
    }
    return I;
  }
  activate() {
    if (I = this, ue = this, Rr !== this.id && (Rr = null), !ie) {
      O = ke = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      O = ke = null;
      return;
    }
    O = new Map(this.current), ke = /* @__PURE__ */ new Map();
    for (let t = Re; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && C(K, t, Ds).call(t, this)) this.folded.push(t);
        else for (const [n, r] of t.previous) !O.has(n) && ((n.f & 2) !== 0 || !n.equals(r.v)) && O.set(n, r);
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
      var l = mr(), s = i.length;
      if (vi += s, vi > 1e5 && tn === null && (tn = /* @__PURE__ */ new Set()), tn !== null) {
        if (tn.has(t)) return;
        tn.add(t);
      }
      for (var a = 0; a < s; a++) {
        var o = i[a], c = o.f;
        if (!(!l && o === Y)) {
          var v = (c & Tt) === 0;
          if (zl && (c & 131072) !== 0)
            this.is_fork || (v && De(o, n), vr.add(o));
          else if ((c & 2) !== 0) {
            v && De(o, n);
            var p = o;
            ke == null || ke.delete(p), this.mark(p, Ke, r);
          } else if (v) {
            var f = o;
            (c & 16) !== 0 && Ye !== null && (De(f, n), Ye.add(f)), r !== null ? (De(f, n), r.push(f)) : this.schedule(f, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Ri = t, ue !== null && ue !== this && t !== U) {
      C(K, this, qr).call(this, t, (t.f & 2097152) !== 0 ? n : Ke);
      return;
    }
    if (Mr !== this && U === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        C(K, this, qr).call(this, t, Ke);
        return;
      }
      n = Ke;
    }
    C(K, this, Gs).call(this, t, n);
  }
};
Ls = zt;
function Nl() {
  if (!ie) return !1;
  if (this.is_fork) return !0;
  for (const e of d(Ue, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function ir(e) {
  return d(Ln, this).has(e) || (e.f & 33554432) !== 0 && !d(Bn, this).has(e);
}
function To() {
  var e = [];
  for (const i of d(It, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, n = !1; t.parent !== null; ) {
        t = t.parent;
        var r = t.f;
        if ((r & 96) !== 0) {
          if ((r & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= xt;
        }
      }
      n || e.push(t);
    }
  return te(It, this, []), e;
}
function Ll() {
  for (var e = this; e !== null; ) e = C(K, e, $o).call(e);
}
function $o() {
  var e;
  if (I = Mr = this, d(Rt, this).length > 0) {
    for (const u of d(Rt, this)) {
      var t, n = (t = d(Ue, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? d(Ue, this).delete(u) : d(Ue, this).set(u, n - 1);
    }
    d(Rt, this).length = 0;
  }
  if (X == null || X.derived_cache.clear(), ie && this.started && Rr !== this.id && C(K, this, js).call(this, this.current.keys()), this.started = !0, Rr = this.id, d(jt, this).size > 0) {
    for (const [u, m] of d(jt, this)) C(K, this, Gs).call(this, u, m);
    d(jt, this).clear();
  }
  this.activate();
  for (var r = cr = [], i = [], l = Or = []; d(It, this).length > 0; ) {
    Rs++ > 1e3 && (C(K, this, jr).call(this), Po());
    for (const u of C(K, this, To).call(this)) try {
      C(K, this, Eo).call(this, u, r, i);
    } catch (m) {
      throw ji(u, !0), C(K, this, Nl).call(this) || this.discard(), m;
    }
    if (d(It, this).length > 0) {
      for (const u of i) d(It, this).push(u);
      for (const u of r) d(It, this).push(u);
      i.length = 0, r.length = 0;
    }
  }
  if (I = null, l.length > 0) {
    var s = Ls.ensure();
    for (const u of l) (u.f & 1024) === 0 && s.schedule(u, Ke);
  }
  if (cr = null, Or = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, rt).filter((m) => m !== this && m.linked && !m.is_fork).sort((m, b) => m.id - b.id);
    if (this.merge_requests.clear(), u.length > 0) {
      C(K, this, An).call(this, i), C(K, this, An).call(this, r);
      for (var a = this, o = u.length; o--; ) {
        var c = u[o];
        c !== a && (C(K, c, Ol).call(c, a), a = c);
      }
      return a;
    }
  }
  if (C(K, this, Nl).call(this)) {
    C(K, this, An).call(this, i), C(K, this, An).call(this, r);
    for (const u of d(Ln, this)) ji(u);
    return l.length > 0 ? I : null;
  }
  const v = C(K, this, Mo).call(this);
  if (v)
    return C(K, this, An).call(this, i), C(K, this, An).call(this, r), C(K, v, Ol).call(v, this), v;
  if (ie && fn.size > 0)
    for (const u of fn) u.is_ready(this) && (u.reveal(), u.queue_effects(r));
  C(K, this, Ws).call(this, !0), C(K, this, Ks).call(this, d(qi, this));
  var p = Cr, f = Nt;
  try {
    Cr = !0;
    var g = ql(i);
    we && Rl !== null && Rl(), ql(r, g);
  } finally {
    Cr = p, Nt = f;
  }
  (e = d(rr, this)) === null || e === void 0 || e.resolve();
  var _ = I;
  if (d(Ue, this).size === 0 && (d(It, this).length === 0 || _ !== null) && C(K, this, jr).call(this), ie && this.commit_writes(), _ !== null && X !== null)
    for (const [u, m] of X.reverted_values) {
      var w;
      ((w = _.previous.get(u)) === null || w === void 0 ? void 0 : w.wv) !== m.wv && X.reverted_values.delete(u);
    }
  return _;
}
function js(e) {
  if (ie) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const s of t) {
      var r = s.reactions;
      if (r !== null)
        for (const a of r) {
          var i = a.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && De(a, Ke), t.add(a);
            continue;
          }
          var l = a;
          n.has(l) || (n.add(l), (i & 155648) === 0 && !this.is_skipped(l) && this.schedule(l, Ke));
        }
    }
  }
}
function Eo(e, t, n) {
  e.f ^= xt;
  for (var r = e.first; r !== null; ) {
    var i = r.f, l = (i & 96) !== 0;
    if (!(l && (i & 1024) !== 0 || (i & 139264) !== 0 || C(K, this, ir).call(this, r)) && r.fn !== null) {
      l ? r.f ^= xt : (i & 4) !== 0 ? t.push(r) : ie && (i & 16777224) !== 0 ? n.push(r) : li(r) && Kn(r);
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
function Mo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && C(K, this, Ds).call(this, e)) return e;
  return null;
}
function Ds(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Ol(e) {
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
    ((r = this.records) !== null && r !== void 0 ? r : this.records = /* @__PURE__ */ new Map()).set(o, c), (i = e.records) === null || i === void 0 || i.delete(o), Jr(o, l);
  }
  if (e.async_deriveds.clear(), d(Ue, e).size > 0) {
    for (const [o, c] of d(Ue, e)) {
      var s;
      d(Ue, this).set(o, ((s = d(Ue, this).get(o)) !== null && s !== void 0 ? s : 0) + c);
    }
    d(Ue, e).clear();
  }
  if (d(Rt, e).length > 0) {
    for (const o of d(Rt, e)) d(Rt, this).push(o);
    d(Rt, e).length = 0;
  }
  if (d(jt, e).size > 0) {
    for (const [o, c] of d(jt, e)) C(K, this, qr).call(this, o, c);
    d(jt, e).clear();
  }
  const a = () => e.discard();
  this.oncommit(a), this.ondiscard(a), e.merged = this, C(K, e, jr).call(e);
}
function qr(e, t) {
  (t === 2048 || d(jt, this).get(e) !== 2048) && d(jt, this).set(e, t);
}
function An(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], r = n.f & (Tt | Ke);
    r !== 0 && (C(K, this, qr).call(this, n, n.dv === null ? Ke : r), De(n, xt));
  }
}
function Ao() {
  if (ie) {
    for (let i = Re; i !== null; i = i.next)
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
          r && e ? i.discard() : t.length > 0 && (C(K, i, js).call(i, t), Ar.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Ks(e) {
  si(() => {
    for (const [n, r] of e) {
      if (r === null) {
        n(this);
        continue;
      }
      var t = ei();
      for (const [i, l] of r) t.reverted_values.has(i) && t.reverted_values.set(i, l);
      try {
        n(this);
      } finally {
        X = t.parent;
      }
    }
  }), e.clear();
}
function Gs(e, t) {
  (e.f & 2048) === 0 && De(e, t), d(It, this).push(e);
}
function Ws(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [l, s] of t) {
      if ((l.f & 16386) === 0) {
        var n = (l.f & 4194304) !== 0 && Di(s) && !Di(l);
        if (e && !n && (pa(l, s), (l.f & 4194304) !== 0))
          for (let a = Re; a !== null; a = a.next) {
            var r;
            if (a !== this && !(!((r = a.records) === null || r === void 0) && r.has(l))) {
              var i;
              (i = a.async_deriveds.get(l)) === null || i === void 0 || i.reject(wt);
            }
          }
        yu(l);
      }
      Jr(l, s);
    }
  }
}
function Co() {
  if (ie) {
    var e = this.prev, t = Re;
    e.next = this.next, this.next === null ? ln = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Re = this, this.id = t.id - 1;
  }
}
function jr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Re = t : e.next = t, t === null ? ln = e : t.prev = e, this.linked = !1, C(K, this, Ws).call(this);
  }
}
var Rl = null;
function sl(e) {
  var t = ar, n = ue !== I ? ue : null;
  ar = !0;
  try {
    var r;
    for (e && (sl(), r = e()); ; ) {
      if (ho(), I === null) return r;
      I.flush();
    }
  } finally {
    ar = t, ue = n;
  }
}
function Po() {
  if (0) {
    var e;
    for (const r of I.current.keys()) {
      var t;
      for (const [i, l] of (t = r.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    ao();
  } catch (r) {
    kt(r, Ri);
  }
}
var Cr = !1, Nt = null, Ye = null, nt = null;
function Bo(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function ql(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & 24576) === 0 && !(I != null && I.is_skipped(i)) && !Bo(i) && li(i)) {
      Ye = /* @__PURE__ */ new Set();
      var l = fr;
      if (Kn(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && na(i), (Ye == null ? void 0 : Ye.size) > 0) {
        var s = X;
        t !== null && ei(t);
        var a = nt;
        nt = new Map(t);
        try {
          for (const v of Ye) {
            if ((v.f & 24576) !== 0 || I != null && I.is_skipped(v)) continue;
            const p = [v];
            let f = v.parent;
            for (; f !== null; )
              Ye.has(f) && (Ye.delete(f), p.push(f)), f = f.parent;
            for (let g = p.length - 1; g >= 0; g--) {
              const _ = p[g];
              (_.f & 24576) !== 0 || I != null && I.is_skipped(_) || Kn(_);
            }
          }
        } finally {
          nt = a, Ye == null || Ye.clear(), X = s;
        }
      }
      if (fr !== l && I !== null && Nt !== null) for (const v of Nt) {
        var o = I.current.get(v);
        if (o !== void 0 && o.wv > l) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(v, o);
        }
      }
    }
    Nt == null || Nt.clear();
  }
  return Ye = null, t;
}
function Io(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function No(e, t) {
  ii(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | dn : e.f & ~dn, (e.f & 2) !== 0 && (e.f |= gn, gr(e));
}
function Lo(e) {
  var t = O, n = ke, r = ue;
  O = ke = ue = null;
  try {
    e();
  } finally {
    O = t, ke = n, ue = r;
  }
}
function ji(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    De(e, xt);
    for (var n = e.first; n !== null; )
      ji(n, t), n = n.next;
  }
}
function jl(e, t) {
  return e.label = t, Oo(e.v, t), e;
}
function Oo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[Xa];
  } catch (r) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var vr = /* @__PURE__ */ new Set();
var Ro = 0;
function dr(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: xs,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const n = dr(e, t);
  return aa(n), n;
}
// @__NO_SIDE_EFFECTS__
function al(e, t = !1, n = !0) {
  const r = dr(e);
  if (t || (r.equals = $s), nl && n && $e !== null && $e.l !== null) {
    var i, l;
    ((l = (i = $e.l).s) !== null && l !== void 0 ? l : i.s = []).push(r);
  }
  return r;
}
function Pr(e) {
  U !== null && (!vt || (U.f & 131072) !== 0) && mr() && (U.f & 4325394) !== 0 && (ht === null || !ht.has(e)) && vo();
}
function B(e, t, n = !1) {
  return Pr(e), Vt(e, t, n);
}
function Vt(e, t, n = !1) {
  let r = n ? Lt(t) : t;
  return Dr(e, r, Or);
}
function Dr(e, t, n = null) {
  var r = e.equals(t) && (e.f & 8388608) === 0, i = O == null ? void 0 : O.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var l = zt.ensure();
    if ((e.f & 67110914) === 2050 && Zr(e), l.capture(e, t, r, !1, n), 0 && (tracing_mode_flag || Y !== null))
      var s, a, o;
    mr() && Y !== null && (Y.f & 1024) !== 0 && (Y.f & 96) === 0 && (tt === null ? du([e]) : tt.push(e));
  } else Ct && Os(e);
  return t;
}
function qo() {
  Lo(jo);
}
function jo() {
  for (const e of vr) {
    (e.f & 1024) !== 0 && De(e, Ke);
    let t;
    try {
      t = li(e);
    } catch (n) {
      t = !0;
    }
    t && Kn(e);
  }
  vr.clear();
}
function Dl(e) {
  Vt(e, e.v + 1);
}
var Do = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function hi(e) {
  var t;
  return ((t = O == null ? void 0 : O.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Kl(e) {
  var t, n = Ct && e.wv <= ri ? X == null ? void 0 : X.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : O == null ? void 0 : O.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Lt(e) {
  if (typeof e != "object" || e === null || Tr in e || Ss in e) return e;
  const t = bs(e);
  if (t !== Ga && t !== Wa) return e;
  var n = /* @__PURE__ */ new Map(), r = ws(e), i = /* @__PURE__ */ le(0), l = null, s = cn, a = (f) => {
    if (cn === s) return f();
    var g = U, _ = cn;
    lt(null), Vl(s);
    var w = f();
    return lt(g), Vl(_), w;
  };
  r && n.set("length", /* @__PURE__ */ le(e.length, l));
  var o = "";
  let c = !1;
  function v(f) {
    if (!c) {
      c = !0, o = f, jl(i, `${o} version`);
      for (const [g, _] of n) jl(_, Ko(o, g));
      c = !1;
    }
  }
  var p = (f, g) => a(() => {
    var _ = g != null && g.writable ? g.value : Ce, w = /* @__PURE__ */ le(_, l);
    try {
      w.v = Lt(_);
    } catch (u) {
    }
    return w;
  });
  return new Proxy(e, {
    defineProperty(f, g, _) {
      (!("value" in _) || _.configurable === !1 || _.enumerable === !1 || _.writable === !1) && uo(), Pr(i);
      var w = n.get(g);
      return w === void 0 ? a(() => {
        var u = /* @__PURE__ */ le(_.value, l);
        return n.set(g, u), u;
      }) : Vt(w, _.value, !0), !0;
    },
    deleteProperty(f, g) {
      Pr(i);
      var _ = n.get(g);
      return _ === void 0 && g in f && (_ = p(g, rn(f, g)), n.set(g, _)), _ !== void 0 && (Vt(_, Ce), Dl(i)), !0;
    },
    get(f, g, _) {
      var w;
      if (g === Tr) return e;
      var u = n.get(g), m = g in f;
      if (u === void 0 && (!m || !((w = rn(f, g)) === null || w === void 0) && w.writable) && (u = a(() => {
        var T = Lt(m ? f[g] : Ce), x = /* @__PURE__ */ le(T, l);
        return x;
      }), n.set(g, u)), u !== void 0) {
        var b = h(u);
        return b === Ce ? void 0 : b;
      }
      return Reflect.get(f, g, _);
    },
    getOwnPropertyDescriptor(f, g) {
      var _;
      (_ = this.has) === null || _ === void 0 || _.call(this, f, g);
      var w = Reflect.getOwnPropertyDescriptor(f, g), u = n.get(g);
      if (u !== void 0) {
        var m = h(u);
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
    has(f, g) {
      var _;
      if (g === Tr) return !0;
      var w = n.get(g), u = w === void 0 && Reflect.has(f, g);
      return w !== void 0 || (Y !== null || U !== null) && (!u || !((_ = rn(f, g)) === null || _ === void 0) && _.writable) ? (w === void 0 && (w = a(() => {
        var m = u ? Lt(f[g]) : Ce, b = /* @__PURE__ */ le(m, l);
        return b;
      }), n.set(g, w)), h(w) !== Ce) : u;
    },
    set(f, g, _, w) {
      Pr(i);
      var u = n.get(g), m = g in f;
      if (r && g === "length") for (var b = _; b < hi(u); b += 1) {
        var T = n.get(b + "");
        T === void 0 && b in f && (T = p(b + "", rn(f, b)), n.set(b + "", T)), T !== void 0 && Vt(T, Ce);
      }
      var x = rn(f, g);
      if (u === void 0)
        (!m || x != null && x.writable) && (u = p(g, x), Vt(u, Lt(_)), n.set(g, u));
      else {
        m = hi(u) !== Ce;
        var q = a(() => Lt(_));
        Vt(u, q);
      }
      if (x != null && x.set && x.set.call(w, _), !m) {
        if (r && typeof g == "string") {
          var W = n.get("length"), G = Number(g);
          Number.isInteger(G) && G >= hi(W) && Vt(W, G + 1);
        }
        Dl(i);
      }
      return !0;
    },
    ownKeys(f) {
      h(i);
      var g = Reflect.ownKeys(f).filter((u) => {
        var m = n.get(u);
        return m === void 0 || Kl(m) !== Ce;
      });
      for (var [_, w] of n) Kl(w) !== Ce && !(_ in f) && g.push(_);
      return g;
    },
    setPrototypeOf() {
      co();
    }
  });
}
function Ko(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Do.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Gl, Go;
var zs = Ms, Js = Ms;
function Wo() {
  if (Gl === void 0) {
    Gl = window, Go = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    zs = rn(t, "firstChild").get, Js = rn(t, "nextSibling").get, Bl(e) && (e[Ii] = void 0, e[Bi] = null, e[Ya] = void 0, e.__e = void 0), Bl(n) && (n[$r] = void 0);
  }
}
function Kr() {
  return S ? S.createText("") : document.createTextNode("");
}
function hn() {
  return S ? S.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
  return S ? S.getFirstChild(e) : zs.call(e);
}
// @__NO_SIDE_EFFECTS__
function Et(e) {
  return S ? S.getNextSibling(e) : Js.call(e);
}
function A(e, t) {
  if (!F) return /* @__PURE__ */ Kt(e);
  var n = /* @__PURE__ */ Kt(ne);
  if (n === null) n = pt(ne, Kr());
  else if (t && Mt(n) !== 3) {
    var r = Kr();
    return bn(n, r), Xe(r), r;
  }
  return t && ul(n), Xe(n), n;
}
function pn(e, t = !1) {
  if (!F) {
    var n = /* @__PURE__ */ Kt(e);
    return Jo(n) && yn(n) === "" ? /* @__PURE__ */ Et(n) : n;
  }
  if (t) {
    if (Mt(ne) !== 3) {
      var r = Kr();
      return ne && bn(ne, r), Xe(r), r;
    }
    ul(ne);
  }
  return ne;
}
function ye(e, t = !1) {
  if (!F) return /* @__PURE__ */ Kt(e);
  var n = A(e, t);
  return M(e), n;
}
function k(e, t = 1, n = !1) {
  let r = F ? ne : e;
  for (var i; t--; )
    i = r, r = /* @__PURE__ */ Et(r);
  if (!F) return r;
  if (n) {
    if (Mt(r) !== 3) {
      var l = Kr();
      return r === null ? i && Ho(i, l) : bn(r, l), Xe(l), l;
    }
    ul(r);
  }
  return Xe(r), r;
}
function ol(e) {
  if (S) {
    for (var t = S.getFirstChild(e); t !== null; ) {
      var n = S.getNextSibling(t);
      S.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function Hs() {
  return !ie && nt === null ? !1 : (Y.f & Zi) !== 0;
}
function Fs(e, t, n) {
  return S ? S.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function _n() {
  return S ? S.createFragment() : document.createDocumentFragment();
}
function zo(e = "") {
  return S ? S.createComment(e) : document.createComment(e);
}
function Vs(e, t, n = "") {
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
function ul(e) {
  if (S || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Mt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Jo(e) {
  return S ? !!e && Mt(e) === 8 : e instanceof Comment;
}
function Mt(e) {
  if (e != null) {
    if (S) {
      const t = S.getNodeType(e);
      return Za[t];
    }
    return e.nodeType;
  }
}
function cl(e) {
  return S ? "" : e.nodeName;
}
function Us(e) {
  return S ? S.getLastChild(e) : e.lastChild;
}
function Xs(e) {
  return S ? S.getParent(e) : e.parentNode;
}
function pt(e, t) {
  return S ? (S.insert(e, t, null), t) : e.appendChild(t);
}
function bn(e, t) {
  if (S) {
    var n = S.getParent(e);
    S.insert(n, t, e);
    return;
  }
  e.before(t);
}
function Ho(e, t) {
  if (S) {
    var n = S.getParent(e), r = S.getNextSibling(e);
    S.insert(n, t, r);
    return;
  }
  e.after(t);
}
function vl(e) {
  if (S) {
    S.remove(e);
    return;
  }
  e.remove();
}
function Fo(e, t) {
  return S ? (S.remove(t), t) : e.removeChild(t);
}
function Vo(e, t) {
  if (S) {
    S.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function yn(e) {
  return S ? S.getText(e) : e.nodeValue;
}
function Ys(e, t, n, r) {
  r == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, r);
}
function Uo(e, t) {
  if (S) {
    Ys(S, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function Xo(e, t) {
  if (S) {
    Ys(S, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ti(e, t) {
  return S ? S.getAttribute(e, t) : e.getAttribute(t);
}
function Qs(e, t) {
  if (S) {
    S.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Wl(e, t) {
  return S ? S.hasAttribute(e, t) : e.hasAttribute(t);
}
function Yo(e, t) {
  S && Es("innerHTML"), e.innerHTML = t;
}
function Qo(e, t) {
  return S && Es("importNode"), document.importNode(e, t);
}
function Zs(e, t, n, r) {
  if (S) {
    S.addEventListener(e, t, n, r);
    return;
  }
  e.addEventListener(t, n, r);
}
function Zo(e, t, n, r) {
  if (S) {
    S.removeEventListener(e, t, n, r);
    return;
  }
  e.removeEventListener(t, n, r);
}
function eu(e, t, n) {
  e.classList.toggle(t, n);
}
function tu(e) {
  var t = Y;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  kt(e, t);
}
function kt(e, t) {
  if (e === Ut) throw e;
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
function nu(e) {
  Y === null && (U === null && so(e), lo()), Ct && io(e);
}
function ru(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function At(e, t) {
  var n = Y;
  n !== null && (n.f & 8192) !== 0 && (e |= Qi);
  var r = {
    ctx: $e,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Tt | 512,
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
    cr !== null ? cr.push(r) : zt.ensure().schedule(r, Tt);
  else if (t !== null) {
    try {
      Kn(r);
    } catch (a) {
      throw Ge(r), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Xr));
  }
  if (i !== null && (i.parent = n, n !== null && ru(i, n), U !== null && (U.f & 2) !== 0 && (e & 64) === 0)) {
    var l, s = U;
    ((l = s.effects) !== null && l !== void 0 ? l : s.effects = []).push(i);
  }
  return r;
}
function iu() {
  return U !== null && !vt;
}
function dl(e) {
  const t = At(8, null);
  return De(t, xt), t.teardown = e, t;
}
function Ve(e) {
  nu("$effect");
  var t = Y.f;
  if (!U && (t & 32) !== 0 && $e !== null && !$e.i) {
    var n, r = $e;
    ((n = r.e) !== null && n !== void 0 ? n : r.e = []).push(e);
  } else return ea(e);
}
function ea(e) {
  return At(4 | Fa, e);
}
var zl = !1;
function lu(e) {
  zt.ensure();
  const t = At(64 | Wn, e);
  return () => {
    Ge(t);
  };
}
function su(e) {
  zt.ensure();
  const t = At(64 | Wn, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? zn(t, () => {
      Ge(t), r(void 0);
    }) : (Ge(t), r(void 0));
  });
}
function au(e) {
  return At(4, e);
}
function ou(e) {
  return At(el | Wn, e);
}
function fl(e, t = 0) {
  return At(8 | t, e);
}
function me(e, t = [], n = [], r = []) {
  _o(r, t, n, (i) => {
    At(8, () => {
      e(...i.map(h));
    });
  });
}
function ni(e, t = 0) {
  var n = At(16 | t, e);
  return n;
}
function et(e) {
  return At(32 | Wn, e);
}
function ta(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Ct, r = ri, i = X, l = U;
    Fl(!0), lt(null);
    try {
      t.call(null);
    } catch (s) {
      kt(s, e.parent);
    } finally {
      Fl(n, r), Oi(i), lt(l);
    }
  }
}
function hl(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    wl(n);
    var r = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Ge(n, t), n = r;
  }
}
function uu(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Ge(t), t = n;
  }
}
function Ge(e, t = !0) {
  var n = !1, r = we ? Gt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (cu(e.nodes.start, e.nodes.end), n = !0), e.f |= Pi, hl(e, t && !n), bl(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const s of i) s.stop();
    ta(e);
  } finally {
    we && Wt(r);
  }
  e.f ^= Pi, e.f |= ks;
  var l = e.parent;
  l !== null && l.first !== null && na(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function cu(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Et(e);
    vl(e), e = n;
  }
}
function na(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function zn(e, t, n = !0) {
  var r = [];
  e.f |= 256, ra(e, r, !0);
  var i = () => {
    n && Ge(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var s = X, a = () => {
      if (!--l) {
        var c = X;
        try {
          s && (s.derived_cache.clear(), Oi(s)), i();
        } finally {
          s && Oi(c);
        }
      }
    };
    for (var o of r) o.out(a);
  } else i();
}
function ra(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= Qi;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const a of r) (a.is_global || n) && t.push(a);
    for (var i = e.first; i !== null; ) {
      var l = i.next;
      if ((i.f & 64) === 0) {
        var s = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        ra(i, t, s ? n : !1);
      }
      i = l;
    }
  }
}
function Gr(e) {
  e.f &= -257, ia(e, !0);
}
function ia(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= Qi;
    var r = ie && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || r) && zt.ensure().schedule(e, Ke);
    for (var i = e.first; i !== null; ) {
      var l = i.next, s = (i.f & 65536) !== 0 || (i.f & 32) !== 0;
      ia(i, s ? t : !1), i = l;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a) (o.is_global || t) && o.in();
  }
}
function pl(e, t) {
  if (e.nodes) {
    var n = we ? Gt(e.r) : null;
    try {
      for (var r = e.nodes.start, i = e.nodes.end; r !== null; ) {
        var l = r === i ? null : /* @__PURE__ */ Et(r);
        pt(t, r), r = l;
      }
    } finally {
      we && Wt(n);
    }
  }
}
var pi = null;
function Jl(e) {
  F && /* @__PURE__ */ Kt(e) !== null && ol(e);
}
var Hl = !1;
function la() {
  Hl || (Hl = !0, Zs(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[sr]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Wr(e) {
  var t = U, n = Y;
  lt(null), $t(null);
  try {
    return e();
  } finally {
    lt(t), $t(n);
  }
}
function vu(e, t, n, r = n) {
  e.addEventListener(t, () => Wr(n));
  const i = e[sr];
  i ? e[sr] = () => {
    i(), r(!0);
  } : e[sr] = () => r(!0), la();
}
var Ct = !1, ri = 0;
function Fl(e, t = fr) {
  Ct = e, ri = t;
}
var sa = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, U = null, vt = !1;
function lt(e) {
  U = e;
}
var Y = null;
function $t(e) {
  Y = e;
}
var ht = null;
function aa(e) {
  if (U !== null && (!ie && (U.f & 2097152) !== 0 || (U.f & 2) !== 0)) {
    var t;
    ((t = ht) !== null && t !== void 0 ? t : ht = /* @__PURE__ */ new Set()).add(e);
  }
}
var Se = null, Ze = 0, Dt = null, tt = null;
function du(e) {
  tt = e;
}
var fr = 1, an = 0, cn = an;
function Vl(e) {
  cn = e;
}
var St = 0, Pe = null, hr = 0;
function ii() {
  St !== 0 && (Pe == null || Pe.clear(), hr++);
}
function fu() {
  St = 0, Pe = null;
}
function hu(e) {
  if (Pe !== null) {
    var t = Pe.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function pu(e, t, n) {
  Pe !== null && n === hr && Pe.set(e, {
    entry: t,
    wv: t.wv
  });
}
function _l(e = !1) {
  return e || ii(), ++fr;
}
function oa(e) {
  var t;
  return O === null ? (ur(e), e.wv) : (e.f & 2) !== 0 ? Lr(e).wv : ((t = O.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function zr(e, t) {
  if (e !== null) {
    if (St !== 0 && O !== null) {
      var n;
      St += t.length, St > 1e5 && ((n = Pe) !== null && n !== void 0 || (Pe = /* @__PURE__ */ new Map()));
    }
    for (var r = 0; r < t.length; r++) if (oa(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function gl(e, t, n = null) {
  if (e !== null) for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if ((i.f & 2) === 0) {
      if (oa(i) > t) return !0;
      continue;
    }
    var l = i;
    if (O === null ? ur(i) : l = Lr(i), l.wv > t) {
      if (l === i ? (i.f & 67108864) !== 0 : !("dv" in l)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(l)) continue;
      if (gl(l.deps, t, n)) return !0;
      n.add(l);
    }
  }
  return !1;
}
function ua(e) {
  return (e.f & 4194320) !== 0 && (ue == null ? void 0 : ue.get_record(e)) || e;
}
function li(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (gl(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = ua(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (O === null) {
      var l = St !== 0, s = hr;
      if (l && (St += i.length, St > 1e5)) {
        var a;
        if ((a = Pe) !== null && a !== void 0 || (Pe = /* @__PURE__ */ new Map()), (t & 512) === 0 && Pe.get(e) === null) return !1;
      }
      for (var o = 0, c = i.length; o < c; o++) {
        var v = r[o];
        if (ur(v), v.wv !== i[o]) return !0;
      }
      l && (t & 514) === 2 && s === hr && (Pe == null || Pe.set(e, null));
    } else if (!zr(r, i)) return !0;
  }
  return (t & 512) !== 0 && De(e, xt), !1;
}
function ca(e, t, n) {
  var r = e.reactions;
  if (r !== null && !(!ie && ht !== null && ht.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if ((l.f & 2) !== 0) {
        var s, a = l;
        if ((s = n) !== null && s !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(a)) continue;
        n.add(a), ca(a, t, n);
      } else t === l && I.schedule(t, n === void 0 ? Tt : Ke);
    }
}
var Be = null, _t = !1;
function Yt(e) {
  _t && e && Wr(() => e.abort(Ni));
}
function Jr(e, t, n = !1) {
  if (!(!_t || !(t != null && t.ac))) {
    for (var r = Re; r !== null; r = r.next) {
      var i;
      if (((i = r.records) === null || i === void 0 ? void 0 : i.get(e)) === t && !(n && (r === ue || ml(I, r)))) return;
    }
    Yt(t.ac), t.ac = null;
  }
}
function _u(e, t) {
  var n, r = I, i = (t & 2) !== 0;
  if (!(i && Ct)) {
    var l = r === null || !r.is_fork;
    Jr(e, ue == null || (n = ue.records) === null || n === void 0 ? void 0 : n.get(e), !0), (i ? O === null || l && Di(e) : l) && Yt(e.ac);
    for (var s = Re; s !== null; s = s.next) {
      var a;
      ml(r, s) && Jr(e, (a = s.records) === null || a === void 0 ? void 0 : a.get(e), !0);
    }
  }
}
function va(e) {
  Yt(e.ac), e.ac = Be;
}
function Di({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => e[r].wv !== n);
}
function ml(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (O === null || t.previous.size === 0 || e.folded.includes(t));
}
function wl(e) {
  if (!_t || (e.f & 134217728) === 0) return !1;
  e.f ^= Va, Yt(e.ac), e.ac = null;
  for (var t = Re; t !== null; t = t.next) {
    var n, r = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    r != null && r.ac && (Yt(r.ac), r.ac = null);
  }
  return !0;
}
function gu(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ue !== null && ue === I;
}
function da(e) {
  const t = I;
  var n = Se, r = Ze, i = Dt, l = tt, s = U, a = ht, o = $e, c = vt, v = cn, p = e.f;
  Se = null, Ze = 0, Dt = null, tt = null, U = (p & 96) === 0 ? e : null, ht = null, Dn(e.ctx), vt = !1, cn = ++an;
  var f = Be;
  Be = null, _t && (p & 134217728) !== 0 && _u(e, p);
  try {
    e.f |= Il;
    var g = e.fn, _ = g();
    if (e.f |= Zi, Ul(e, p, _, !1), mr() && tt !== null && !vt && (Se !== null || Ze > 0) && (e.f & 6146) === 0) for (var w = 0; w < tt.length; w++) ca(tt[w], e);
    if (s !== null && s !== e) {
      if (an++, s.deps !== null) for (let b = 0; b < r; b += 1) s.deps[b].rv = an;
      if (n !== null) for (const b of n) b.rv = an;
      tt !== null && (l === null ? l = tt : l.push(...tt));
    }
    return _;
  } catch (b) {
    var u = b;
    try {
      u = tu(b);
    } finally {
      Ul(e, p, u, u === b);
    }
    return u;
  } finally {
    var m = Be == null ? void 0 : Be.signal;
    _t && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (I !== null) {
        const b = rt(t);
        b !== I && b.linked && !b.is_fork && I.merge_requests.add(b);
      }
    }), e.f ^= Il, Se = n, Ze = r, Dt = i, tt = l, U = s, ht = a, Dn(o), vt = c, cn = v, Be = f;
  }
}
function Ul(e, t, n, r) {
  var i = e.deps, l = Ze + (Se === null ? 0 : Se.length), s = e.dv;
  if ((e.f & 16384) !== 0) {
    Yt(Be);
    return;
  }
  if (_t && Be !== null && (e.f & 134217728) === 0 && (Yt(Be), Be = null), (t & 2) !== 0 && Ct) {
    for (var a = 0, o = 0; o < l; o++) {
      var c = o < Ze ? i[o] : Se[o - Ze];
      a = Math.max(a, ba(c));
    }
    sa = {
      v: n,
      wv: a,
      e: r,
      assigned: (t & gn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && O === null && Re !== null && Re.next !== null && ha(e, t), Se === null && O === null && s !== null && l === (i == null ? void 0 : i.length) && e.edges === i && (t & 4194320) === 0) {
    for (var v = 0; v < l; v++) s[v] = i[v].wv;
    s.length !== l && (s.length = l), (t & 2) !== 0 && fa(e, n, r), _t && (e.ac || Be) && va(e);
    return;
  }
  mu(e, t, l, n, r);
}
function fa(e, t, n) {
  var r = e.f & ~gn;
  (n || (r & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = _l(!0), r = n ? r | dn : r & ~dn), e.f = r, gr(e);
}
function mu(e, t, n, r, i) {
  var l = gu(t);
  if (O !== null && (t & 2) !== 0) {
    var s = O.get(e);
    s !== void 0 && s.wv !== e.wv && (l = !0);
  }
  var a = e.deps, o = a;
  if (Se !== null || Ze !== (a == null ? void 0 : a.length)) {
    var c;
    o = Ze === 0 ? Se : a.slice(0, Ze).concat((c = Se) !== null && c !== void 0 ? c : []);
  }
  for (var v = !l && O === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var f = o[p];
    v[p] = wu(f), O !== null && (t & 2) !== 0 && (v[p] !== f.wv || (f.f & 1026) === 2) && (l = !0);
  }
  v.length !== n && (v.length = n), !l && O !== null && (t & 2) !== 0 && ha(e, t);
  var g = l || _a(e), _ = iu() && (e.f & 512) !== 0, w = e.edges;
  if (l && w !== null) {
    if (Se !== null) {
      e.edges = w = w.slice();
      for (f of Se) if (!Gn.call(w, f)) {
        var u, m;
        w.push(f), _ && ((m = (u = f).reactions) !== null && m !== void 0 ? m : u.reactions = []).push(e);
      }
    }
  } else if (!g && w === a) {
    if (w !== null) for (p = Ze; p < w.length; p++) Hr(e, w[p]);
    if (_ && Se !== null) {
      var b, T;
      for (f of Se) ((T = (b = f).reactions) !== null && T !== void 0 ? T : b.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var x, q = new Set(o);
    if (g) for (var W = Re; W !== null; W = W.next) {
      var G, z;
      for (f of (G = (z = W.records) === null || z === void 0 || (z = z.get(e)) === null || z === void 0 ? void 0 : z.deps) !== null && G !== void 0 ? G : []) q.add(f);
    }
    var de = g ? Array.from(q) : o;
    for (f of (x = w) !== null && x !== void 0 ? x : []) q.delete(f) || Hr(e, f);
    if (_) {
      var fe, se;
      for (f of q) ((se = (fe = f).reactions) !== null && se !== void 0 ? se : fe.reactions = []).push(e);
    }
    e.edges = de;
  }
  if (l) {
    var _e, Q = ue;
    ((_e = Q.records) !== null && _e !== void 0 ? _e : Q.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: v,
      v: r,
      e: i,
      wv: bu(e, Q, r, i),
      ac: Be
    } : {
      deps: o,
      dv: v,
      ac: Be
    });
  } else if (e.deps = o, e.dv = v, _t && (e.ac || Be) && va(e), (t & 2) !== 0) {
    var y;
    fa(e, r, i), ue == null || (y = ue.records) === null || y === void 0 || y.delete(e);
  }
}
function ha(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var r, i = _t ? e.ac : null, l = i !== null && I !== null && I.is_fork && !i.signal.aborted, s = Re; s !== null; s = s.next) {
      var a;
      if (s !== ue && !(!((a = s.records) === null || a === void 0) && a.has(e)) && (i === null || l || ml(I, s))) {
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
function wu(e) {
  var t;
  if (O === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, r = ke.get(e);
    return r !== void 0 ? r.wv : (n = Dt == null ? void 0 : Dt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = O.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function bu(e, t, n, r) {
  if (!r) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return _l(!0);
}
function pa(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | dn : r.f & ~dn) & ~gn, gr(r);
  }
  _t && Yt(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function _a(e) {
  for (var t = Re; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function yu(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || _a(e))) {
    for (var r of t) (n === null || !Gn.call(n, r)) && Hr(e, r);
    e.edges = n;
  }
}
function ga(e, t) {
  var n, r = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  Gn.call(r, t) || r.push(t);
}
function Hr(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Da.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Se === null || !Gn.call(Se, t))) {
    var l = t;
    if ((l.f & 512) !== 0 && (l.f ^= 512, ke == null || ke.delete(l)), l.v !== Ce && gr(l), _t && wl(l)) {
      var s;
      ii(), De(l, Tt), l.dv = null;
      for (var a = Re; a !== null; a = a.next) (s = a.records) === null || s === void 0 || s.delete(l);
      ke == null || ke.delete(l);
    }
    So(l), bl(l);
  }
}
function bl(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Hr(e, t[n]);
}
function Kn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    De(e, xt);
    var n = Y;
    Y = e;
    var r = we ? Gt(e.r) : null;
    if (0)
      var i, l, s;
    try {
      (t & 16777232) !== 0 ? uu(e) : hl(e), ta(e);
      var a = da(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = fr, 0)
        for (var o of e.edges) ;
    } finally {
      Y = n, we && Wt(r);
    }
  }
}
async function ku() {
  if (ie) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), sl();
}
function h(e) {
  var t = e.f, n = (t & 2) !== 0, r = !1;
  pi == null || pi.add(e);
  var i = null;
  if (U !== null && !vt && !(Y !== null && (Y.f & 16384) !== 0) && (ht === null || !ht.has(e))) {
    r = n && (e.f & 512) === 0 && (U.f & 512) !== 0;
    var l = U.deps;
    if ((U.f & 2097152) !== 0)
      e.rv < an && (e.rv = an, Se === null && l !== null && l[Ze] === e ? Ze++ : Se === null ? Se = [e] : Se.push(e));
    else {
      i = U;
      var s = U.edges;
      (s === null || !Gn.call(s, e)) && (U.edges = s === null ? [e] : [...s, e]), ga(e, U);
    }
  }
  if (0) {
    if (!vt && ue === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var a;
    if (tracing_mode_flag && !vt && tracing_expressions !== null && U !== null && tracing_expressions.reaction === U && !e.trace) {
      if (a)
        var o, c;
    }
  }
  if (Ct) {
    var v = wa(e);
    if (v !== void 0) {
      if (v.e) throw v.v;
      return v.v;
    }
  }
  var p;
  if (n) {
    var f = e, g = (f.f & Zi) === 0;
    if (r && (f.f |= 512), (t & 512) === 0 && !g && St === 0) {
      St = 1;
      try {
        O === null ? ur(f) : p = Lr(f);
      } finally {
        fu();
      }
    } else O === null ? ur(f) : p = Lr(f);
    if (p !== void 0 && (f.f & 512) === 0 && U !== null && !vt && (U.f & 2097152) !== 0) {
      var _, w = ((_ = Dt) !== null && _ !== void 0 ? _ : Dt = /* @__PURE__ */ new Map()).get(f);
      Dt.set(f, w === void 0 || w === p.wv ? p.wv : -1);
    }
    r && !g && (Ns(f), ma(f));
  } else O !== null && (p = O.get(e));
  if (i !== null && Su(i, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Su(e, t, n) {
  var r = ua(e), i = r.deps;
  r.dv !== null && (i === null || !Gn.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function ma(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ga(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ns(t), ma(t));
}
function wa(e) {
  var t, n, r, i = e.wv > ri || X == null ? void 0 : X.reverted_values.get(e);
  if ((e.f & 2) === 0) return i;
  var l = e, s = (X != null ? X : ei()).derived_cache, a = s.get(l);
  if (a !== void 0) return a;
  var o = i != null ? i : O == null ? void 0 : O.get(l), c = o === void 0 ? (l.f & gn) !== 0 : o.assigned, v = o === void 0 && !c ? l.dv : null, p = (t = l.deps) !== null && t !== void 0 ? t : [], f = c || v !== null, g = (n = v == null ? void 0 : v.length) !== null && n !== void 0 ? n : p.length;
  (r = o) !== null && r !== void 0 || (o = {
    v: l.v,
    wv: l.wv,
    e: (l.f & 8388608) !== 0,
    assigned: (l.f & 67108864) !== 0
  });
  for (var _ = 0; f && _ < g; _++) {
    var w = ba(p[_]);
    f = v === null ? w <= o.wv : w === v[_];
  }
  return f ? a = o : (Zr(l), a = sa, o.wv < a.wv && !o.e && !a.e && l.equals.call(o, a.v) && (a.wv = o.wv)), s.set(l, a), a;
}
function ba(e) {
  var t, n;
  return ((t = (n = wa(e)) !== null && n !== void 0 ? n : O == null ? void 0 : O.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function si(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
  }
}
var xu = [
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
], wv = [
  ...xu,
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
], Tu = ["touchstart", "touchmove"];
function $u(e) {
  return Tu.includes(e);
}
var Eu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], bv = [
  ...Eu,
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
], On = /* @__PURE__ */ Symbol("events"), Br = /* @__PURE__ */ Symbol("propagation stopped at"), ya = /* @__PURE__ */ new Set(), Ki = /* @__PURE__ */ new Set();
function Mu(e, t, n, r = {}) {
  var i = S != null;
  function l(...s) {
    if (i) return Wr(() => n == null ? void 0 : n.apply(this, s));
    var a = s[0];
    if (r.capture || Gi.call(t, a), r.capture || a[Br] !== t) return Wr(() => n == null ? void 0 : n.call(this, a));
  }
  return Zs(t, e, l, r), l;
}
function Au(e, t, n, r, i) {
  var l = {
    capture: r,
    passive: i
  }, s = Mu(e, t, n, l);
  S == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && dl(() => {
    Zo(t, e, s, l);
  });
}
function L(e, t, n) {
  var r;
  ((r = t[On]) !== null && r !== void 0 ? r : t[On] = {})[e] = n;
}
function Jn(e) {
  for (var t = 0; t < e.length; t++) ya.add(e[t]);
  for (var n of Ki) n(e);
}
var kr = /* @__PURE__ */ new Map();
function Cu(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var s = $u(l);
        for (const c of [e, document]) {
          var a = kr.get(c);
          a === void 0 && (a = /* @__PURE__ */ new Map(), kr.set(c, a));
          var o = a.get(l);
          o === void 0 ? (c.addEventListener(l, Gi, { passive: s }), a.set(l, 1)) : a.set(l, o + 1);
        }
      }
    }
  };
  return n(Vr(ya)), Ki.add(n), () => {
    for (var r of t) for (const s of [e, document]) {
      var i = kr.get(s), l = i.get(r);
      --l == 0 ? (s.removeEventListener(r, Gi), i.delete(r), i.size === 0 && kr.delete(s)) : i.set(r, l);
    }
    Ki.delete(n);
  };
}
var _i = null, gi = !1;
function Gi(e) {
  var t, n = this, r = e.cancelBubble;
  if (!(r && e[Br] === n)) {
    r || delete e[Br];
    var i = n.ownerDocument, l = e.type, s = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], a = s[0] || e.target;
    _i = e, gi || (gi = !0, setTimeout(() => {
      gi = !1, _i = null;
    }));
    var o = 0, c = _i === e && e[On];
    if (c) {
      var v = s.indexOf(c);
      if (v !== -1 && (n === document || n === window)) {
        e[On] = n;
        return;
      }
      var p = s.indexOf(n);
      if (p === -1) return;
      v <= p && (o = v);
    }
    if (a = s[o] || e.target, a !== n) {
      Ur(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || i;
        }
      });
      var f = U, g = Y;
      lt(null), $t(null);
      try {
        for (var _, w = []; a !== null && a !== n; ) {
          try {
            var u, m = (u = a[On]) === null || u === void 0 ? void 0 : u[l];
            m != null && (!a.disabled || e.target === a) && m.call(a, e);
          } catch (b) {
            _ ? w.push(b) : _ = b;
          }
          if (e.cancelBubble) {
            r || (e[Br] = n);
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
        a = null, e[On] = n, delete e.currentTarget, lt(f), $t(g);
      }
    }
  }
}
var Cn, mi = ((Cn = globalThis) === null || Cn === void 0 || (Cn = Cn.window) === null || Cn === void 0 ? void 0 : Cn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Pu(e) {
  var t;
  return (t = mi == null ? void 0 : mi.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Bu(e) {
  var t = Fs("template");
  return Yo(t, Pu(e.replaceAll("<!>", "<!---->"))), t.content;
}
function qn(e, t) {
  var n = Y;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function re(e, t) {
  var n = (t & 1) !== 0, r, i = !e.startsWith("<!>");
  return () => {
    if (F)
      return qn(ne, null), ne;
    r === void 0 && (r = Bu(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ Kt(r)));
    var l = Qo(r, !0);
    return n ? qn(/* @__PURE__ */ Kt(l), Us(l)) : qn(l, l), l;
  };
}
function yl() {
  if (F)
    return qn(ne, null), ne;
  var e = _n(), t = zo(""), n = hn();
  return pt(e, t), pt(e, n), qn(t, n), e;
}
function J(e, t) {
  if (F) {
    var n = Y;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = ne), Qr();
    return;
  }
  e !== null && bn(e, t);
}
var Iu = Xr | Wn, ka = !1, yt = /* @__PURE__ */ new WeakMap(), Wi = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), Oe = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Te = /* @__PURE__ */ new WeakSet(), Nu = class {
  constructor(e, t, n, r) {
    var i, l;
    il(this, Te), Z(this, "parent", void 0), Z(this, "is_pending", !1), Z(this, "transform_error", void 0), V(this, yt, void 0), V(this, Wi, F ? ne : null), V(this, qt, void 0), V(this, pr, void 0), V(this, Oe, void 0), V(this, dt, null), V(this, ct, null), V(this, ft, null), V(this, Rn, null), Z(this, "local_pending_count", 0), V(this, Sr, !1), V(this, xr, []), Z(this, "effect_pending", null), Z(this, "effect_pending_subscriber", null), te(yt, this, e), te(qt, this, t), te(pr, this, (s) => {
      var a = Y;
      a.b = this, a.f |= 128, n(s);
    }), this.parent = Y.b, this.transform_error = (i = r != null ? r : (l = this.parent) === null || l === void 0 ? void 0 : l.transform_error) !== null && i !== void 0 ? i : ((s) => s), te(Oe, this, ni(() => {
      if (F) {
        const s = tl(d(Wi, this));
        Qr();
        const a = ie && s === "[!";
        if (s.startsWith("[?")) {
          const o = JSON.parse(s.slice(2));
          C(Te, this, Ou).call(this, o);
        } else a ? C(Te, this, Ru).call(this) : C(Te, this, Lu).call(this);
      } else C(Te, this, xa).call(this);
      if (ie && t.pending) return () => {
        fn.delete(this);
      };
    }, Iu)), F && te(yt, this, ne);
  }
  defer_effect(e) {
    d(xr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(d(dt, this));
  }
  reveal() {
    if (this.is_pending = !1, ie && fn.delete(this), d(ct, this) && zn(d(ct, this), () => {
      te(ct, this, null);
    }), d(Rn, this)) {
      var e = we ? Gt(d(Oe, this).r) : null;
      try {
        bn(d(yt, this), d(Rn, this)), te(Rn, this, null);
      } finally {
        we && Wt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of d(xr, this))
      De(t, Tt), e.push(t);
    d(xr, this).length = 0;
  }
  update_effect_pending(e) {
    ie && (this.local_pending_count += e, !(!this.effect_pending || d(Sr, this)) && (te(Sr, this, !0), Xt(() => {
      te(Sr, this, !1), this.effect_pending && Dr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Ut || !ka || !d(qt, this).onerror && !d(qt, this).failed) throw e;
    ie && (I != null && I.is_fork) ? (d(dt, this) && I.skip_effect(d(dt, this)), d(ct, this) && I.skip_effect(d(ct, this)), d(ft, this) && I.skip_effect(d(ft, this)), I.oncommit(() => {
      C(Te, this, vn).call(this) || C(Te, this, Xl).call(this, e);
    })) : C(Te, this, Xl).call(this, e);
  }
};
function Lu() {
  var e = F;
  try {
    te(dt, this, et(() => d(pr, this).call(this, d(yt, this))));
  } catch (t) {
    e && it(!0), this.error(t);
  }
}
function Ou(e) {
  const t = d(qt, this).failed, { reset: n, invoke_onerror: r } = C(Te, this, Sa).call(this, e);
  Xt(r), t && te(ft, this, et(() => {
    t(d(yt, this), () => e, () => n);
  }));
}
function Sa(e) {
  var t = !1, n = !1;
  const r = () => {
    if (!C(Te, this, vn).call(this)) {
      if (t) {
        no();
        return;
      }
      t = !0, n && fo(), d(ft, this) !== null && zn(d(ft, this), () => {
        te(ft, this, null);
      }), C(Te, this, kl).call(this, () => {
        C(Te, this, xa).call(this);
      });
    }
  };
  return {
    reset: r,
    invoke_onerror: () => {
      if (!C(Te, this, vn).call(this))
        try {
          var l, s;
          n = !0, (l = (s = d(qt, this)).onerror) === null || l === void 0 || l.call(s, e, r), n = !1;
        } catch (a) {
          kt(a, d(Oe, this) && d(Oe, this).parent);
        }
    }
  };
}
function vn() {
  return (d(Oe, this).f & (ks | Pi)) !== 0;
}
function Ru() {
  const e = d(qt, this).pending;
  !ie || !e || (this.is_pending = !0, te(ct, this, et(() => e(d(yt, this)))), Xt(() => {
    if (!C(Te, this, vn).call(this)) {
      var t = we ? Gt(d(Oe, this).r) : null, n = te(Rn, this, _n()), r = hn();
      pt(n, r);
      try {
        te(dt, this, C(Te, this, kl).call(this, () => et(() => d(pr, this).call(this, r))));
        var i = zt.ensure();
        !ie || this.is_ready(i) ? this.reveal() : fn.add(this);
      } catch (l) {
        try {
          this.error(l);
        } catch (s) {
          kt(s, d(Oe, this).parent);
        }
      } finally {
        we && Wt(t);
      }
    }
  }));
}
function xa() {
  try {
    this.local_pending_count = 0, te(dt, this, et(() => {
      d(pr, this).call(this, d(yt, this));
    }));
    const n = ie ? d(qt, this).pending : void 0;
    var e = zt.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = te(Rn, this, _n());
      pl(d(dt, this), t), te(ct, this, et(() => n(d(yt, this)))), fn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function kl(e) {
  var t = Y, n = U, r = $e;
  $t(d(Oe, this)), lt(d(Oe, this)), Dn(d(Oe, this).ctx);
  var i = we ? Gt(d(Oe, this).r) : null;
  try {
    return zt.ensure(), e();
  } finally {
    $t(t), lt(n), Dn(r), we && Wt(i);
  }
}
function Xl(e) {
  if (!ka) return;
  ie && this.is_pending && (this.is_pending = !1, fn.delete(this)), d(dt, this) && (Ge(d(dt, this)), te(dt, this, null)), d(ct, this) && (Ge(d(ct, this)), te(ct, this, null)), d(ft, this) && (Ge(d(ft, this)), te(ft, this, null)), F && (Xe(d(Wi, this)), Qe(), Xe(Ir()));
  let t = d(qt, this).failed;
  const n = (r) => {
    if (C(Te, this, vn).call(this)) return;
    const { reset: i, invoke_onerror: l } = C(Te, this, Sa).call(this, r);
    l(), t && !C(Te, this, vn).call(this) && te(ft, this, C(Te, this, kl).call(this, () => {
      try {
        return et(() => {
          var s = Y;
          s.b = this, s.f |= 128, t(d(yt, this), () => r, () => i);
        });
      } catch (s) {
        return kt(s, d(Oe, this).parent), null;
      }
    }));
  };
  Xt(() => {
    if (!C(Te, this, vn).call(this)) {
      var r;
      try {
        r = this.transform_error(e);
      } catch (i) {
        kt(i, d(Oe, this) && d(Oe, this).parent);
        return;
      }
      r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(n, (i) => kt(i, d(Oe, this) && d(Oe, this).parent)) : n(r);
    }
  });
}
var Yl = !0;
function he(e, t) {
  var n, r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== ((n = e[$r]) !== null && n !== void 0 ? n : e[$r] = yn(e)) && (e[$r] = r, Vo(e, `${r}`));
}
function kn(e, t) {
  return Ta(e, t);
}
function qu(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const r = t.target, i = F, l = ne;
  try {
    for (var s = /* @__PURE__ */ Kt(r); s && (Mt(s) !== 8 || yn(s) !== "["); ) s = /* @__PURE__ */ Et(s);
    if (!s) throw Ut;
    it(!0), Xe(s);
    const a = Ta(e, {
      ...t,
      anchor: s
    });
    return ie && I !== null && I.commit_writes(), it(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Ut && console.warn("Failed to hydrate: ", a), t.recover === !1 && oo(), ol(r), it(!1), kn(e, t);
  } finally {
    it(i), Xe(l);
  }
}
function Ta(e, t) {
  if (we && t.renderer) {
    var n = Gt(t.renderer);
    try {
      return Ql(e, t);
    } finally {
      Wt(n);
    }
  }
  return Ql(e, t);
}
function Ql(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: s = !0, transformError: a, renderer: o }) {
  var c = void 0, v = su(() => {
    var p = n != null ? n : pt(t, hn());
    new Nu(p, { pending: () => {
    } }, (g) => {
      mn({});
      var _ = $e;
      if (l && (_.c = l), i && (r.$$events = i), F && qn(g, null), Yl = s, c = e(g, r) || rl(), Yl = !0, F && (Y.nodes.end = ne, ne === null || Mt(ne) !== 8 || yn(ne) !== "]"))
        throw Yr(), Ut;
      wn();
    }, a);
    var f = o ? null : Cu(t);
    return () => {
      if (f == null || f(), p !== n) {
        var g = Xs(p);
        g && Fo(g, p);
      }
    };
  });
  return zi.set(c, v), c;
}
var zi = /* @__PURE__ */ new WeakMap();
function ju(e, t) {
  const n = zi.get(e);
  return n ? (zi.delete(e), n(t)) : Promise.resolve();
}
var Ht = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), wi = /* @__PURE__ */ new WeakMap(), bi = /* @__PURE__ */ new WeakMap(), yi = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Du = class {
  constructor(e, t = !0) {
    Z(this, "anchor", void 0), V(this, Ht, /* @__PURE__ */ new Map()), V(this, Ft, /* @__PURE__ */ new Map()), V(this, Bt, /* @__PURE__ */ new Map()), V(this, tr, /* @__PURE__ */ new Set()), V(this, wi, !0), V(this, bi, null), V(this, yi, (n) => {
      if (d(Ht, this).has(n)) {
        var r = we ? Gt(d(bi, this)) : null;
        try {
          var i = d(Ht, this).get(n), l = d(Ft, this).get(i);
          if (l)
            Gr(l), d(tr, this).delete(i);
          else {
            var s = d(Bt, this).get(i);
            s && (Gr(s.effect), d(Ft, this).set(i, s.effect), d(Bt, this).delete(i), vl(Us(s.fragment)), bn(this.anchor, s.fragment), l = s.effect, l.f &= ~un);
          }
          d(ki, this).call(this, n);
          for (const [a, o] of d(Ft, this)) {
            if (a === i || d(tr, this).has(a)) continue;
            const c = () => {
              if (Array.from(d(Ht, this).values()).includes(a)) {
                var v = _n();
                pl(o, v), pt(v, hn()), d(Bt, this).set(a, {
                  effect: o,
                  fragment: v
                });
              } else Ge(o);
              d(tr, this).delete(a), d(Ft, this).delete(a);
            };
            d(wi, this) || !l ? (d(tr, this).add(a), zn(o, c, !1)) : c();
          }
        } finally {
          we && Wt(r);
        }
      }
    }), V(this, ki, (n) => {
      for (const i of d(Ht, this).keys()) (i === n || !i.linked) && d(Ht, this).delete(i);
      const r = Array.from(d(Ht, this).values());
      for (const [i, l] of d(Bt, this)) r.includes(i) || (Ge(l.effect), d(Bt, this).delete(i));
    }), this.anchor = e, te(wi, this, t), te(bi, this, S);
  }
  ensure(e, t) {
    var n = I, r = Hs();
    if (t && !d(Ft, this).has(e) && !d(Bt, this).has(e))
      if (r) {
        var i = _n(), l = hn();
        pt(i, l);
        var s = et(() => t(l));
        s.f |= un, n.unskip_new_effect(s), d(Bt, this).set(e, {
          effect: s,
          fragment: i
        });
      } else d(Ft, this).set(e, et(() => t(this.anchor)));
    if (d(Ht, this).set(n, e), r) {
      for (const [a, o] of d(Ft, this)) a === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [a, o] of d(Bt, this)) a === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(d(yi, this)), n.ondiscard(d(ki, this));
    } else
      F && (this.anchor = ne), d(yi, this).call(this, n);
  }
};
function Le(e, t, n = !1) {
  var r;
  F && (r = ne, Qr());
  var i = new Du(e), l = n ? Xr : 0;
  function s(a, o) {
    if (F) {
      var c = tl(r);
      if (a !== parseInt(c.substring(1))) {
        var v = Ir();
        Xe(v), i.anchor = v, it(!1), i.ensure(a, o), it(!0);
        return;
      }
    }
    i.ensure(a, o);
  }
  ni(() => {
    var a = !1;
    t((o, c = 0) => {
      a = !0, s(c, o);
    }), a || s(-1, null);
  }, l);
}
var Zl = [...` 	
\r\f \v\uFEFF`];
function Ku(e, t, n) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), n) {
    for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
    else if (r.length)
      for (var l = i.length, s = 0; (s = r.indexOf(i, s)) >= 0; ) {
        var a = s + l;
        (s === 0 || Zl.includes(r[s - 1])) && (a === r.length || Zl.includes(r[a])) ? r = (s === 0 ? "" : r.substring(0, s)) + r.substring(a + 1) : s = a;
      }
  }
  return r === "" ? null : r;
}
function Gu(e, t) {
  return t;
}
function Wu(e, t, n) {
  for (var r = [], i = t.length, l, s = 0; s < i; s++) {
    let p = t[s];
    zn(p, () => {
      if (l) {
        if (l.pending.delete(p), l.done.add(p), l.pending.size === 0) {
          var f = e.outrogroups;
          Ji(e, Vr(l.done)), f.delete(l), f.size === 0 && (e.outrogroups = null);
        }
      } else r.push(p);
    }, !1);
  }
  if (r.length === i) {
    var a = n !== null && e.pending.size === 0;
    if (a) {
      var o = n, c = Xs(o);
      ol(c), pt(c, o), e.items.clear();
    }
    Ji(e, t, !a);
  } else {
    var v;
    l = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const p of r) l.pending.delete(p);
    ((v = e.outrogroups) !== null && v !== void 0 ? v : e.outrogroups = /* @__PURE__ */ new Set()).add(l);
  }
}
function $a(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const r of n) t.add(e.items.get(r).e);
  return t;
}
function Ji(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? $a(e) : void 0, i = 0; i < t.length; i++) {
    var l = t[i];
    if (r != null && r.has(l)) {
      l.f |= un;
      const s = _n();
      pl(l, s), l !== e.effect.last && (ut(e, l.prev, l.next), ut(e, e.effect.last, l), ut(e, l, null));
    } else Ge(t[i], n);
  }
}
function zu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var es = /* @__PURE__ */ new WeakMap(), ts = {};
function ns() {
  var e = es.get(S != null ? S : ts);
  if (e) return e;
  var t = hn();
  if (S) {
    var n = _n();
    pt(n, t);
  }
  return es.set(S != null ? S : ts, t), t;
}
function jn(e, t, n, r, i, l = null) {
  var s = e, a = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = S;
  if (o) {
    var v = e;
    s = F ? Xe(/* @__PURE__ */ Kt(v)) : pt(v, hn());
  }
  F && Qr();
  var p = null, f = /* @__PURE__ */ Is(() => {
    var T = n();
    return ws(T) ? T : T == null ? [] : Vr(T);
  }), g = /* @__PURE__ */ new Map(), _ = !0;
  function w(T) {
    if ((b.effect.f & 16384) === 0) {
      var x = we ? Gt(c) : null;
      try {
        b.pending.delete(T);
        var q = h(f);
        b.fallback = p, Ju(b, q, s, t, r), p !== null && (q.length === 0 ? (p.f & 33554432) === 0 ? Gr(p) : (p.f ^= un, lr(p, null, s)) : zn(p, () => {
          p = null;
        }));
      } finally {
        we && Wt(x);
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
      if ((x.f & 32) !== 0 && x !== p) {
        var W;
        if ((x.f & 33554432) === 0) break;
        (W = T) !== null && W !== void 0 || (T = $a(b)), !T.has(x) && !zu(b, x) && Ge(x);
      }
      x = q;
    }
  }
  var b = {
    effect: ni(() => {
      var T = h(f), x = T.length;
      let q = !1;
      F && tl(s) === "[!" != (x === 0) && (s = Ir(), Xe(s), it(!1), q = !0);
      for (var W = /* @__PURE__ */ new Set(), G = I, z = Hs(), de = 0; de < x; de += 1) {
        F && Mt(ne) === 8 && yn(ne) === "]" && (s = ne, q = !0, it(!1));
        var fe = T[de], se = r(fe, de);
        if (0)
          var _e;
        var Q = _ ? null : a.get(se);
        Q ? (Q.v && Dr(Q.v, fe), Q.i && Dr(Q.i, de), z && G.unskip_effect(Q.e)) : (Q = Hu(a, _ ? s : ns(), fe, se, de, i, t, n), _ || (Q.e.f |= un, z && G.unskip_new_effect(Q.e)), a.set(se, Q)), W.add(se);
      }
      if (x === 0 && l && !p && (_ ? p = et(() => l(s)) : (p = et(() => l(ns())), p.f |= un, z && G.unskip_new_effect(p))), z && p !== null && (x === 0 ? G.unskip_effect(p) : G.skip_effect(p)), x > W.size && ro("", "", ""), F && x > 0 && Xe(Ir()), !_)
        if (g.set(G, W), z) {
          for (const [y, N] of a) W.has(y) || G.skip_effect(N.e);
          G.oncommit(w), G.ondiscard(u);
        } else w(G);
      q && it(!0), h(f);
    }),
    flags: t,
    items: a,
    pending: g,
    outrogroups: null,
    fallback: p
  };
  _ = !1, F && (s = ne);
}
function nr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Ju(e, t, n, r, i) {
  var l = (r & 8) !== 0, s = t.length, a = e.items, o = nr(e.effect.first), c, v = null, p, f = [], g = [], _, w, u, m;
  if (l) {
    for (m = 0; m < s; m += 1)
      if (_ = t[m], w = i(_, m), u = a.get(w).e, (u.f & 33554432) === 0) {
        var b, T;
        (b = u.nodes) === null || b === void 0 || (b = b.a) === null || b === void 0 || b.measure(), ((T = p) !== null && T !== void 0 ? T : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (m = 0; m < s; m += 1) {
    if (_ = t[m], w = i(_, m), u = a.get(w).e, e.outrogroups !== null) for (const ge of e.outrogroups)
      ge.pending.delete(u), ge.done.delete(u);
    if ((u.f & 8192) !== 0 && (Gr(u), l)) {
      var x, q;
      (x = u.nodes) === null || x === void 0 || (x = x.a) === null || x === void 0 || x.unfix(), ((q = p) !== null && q !== void 0 ? q : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= un, u === o) lr(u, null, n);
      else {
        var W = v ? v.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ut(e, v, u), ut(e, u, W), lr(u, W, n), v = u, f = [], g = [], o = nr(v.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (f.length < g.length) {
          var G = g[0], z;
          v = G.prev;
          var de = f[0], fe = f[f.length - 1];
          for (z = 0; z < f.length; z += 1) lr(f[z], G, n);
          for (z = 0; z < g.length; z += 1) c.delete(g[z]);
          ut(e, de.prev, fe.next), ut(e, v, de), ut(e, fe, G), o = G, v = fe, m -= 1, f = [], g = [];
        } else
          c.delete(u), lr(u, o, n), ut(e, u.prev, u.next), ut(e, u, v === null ? e.effect.first : v.next), ut(e, v, u), v = u;
        continue;
      }
      for (f = [], g = []; o !== null && o !== u; ) {
        var se;
        ((se = c) !== null && se !== void 0 ? se : c = /* @__PURE__ */ new Set()).add(o), g.push(o), o = nr(o.next);
      }
      if (o === null) continue;
    }
    (u.f & 33554432) === 0 && f.push(u), v = u, o = nr(u.next);
  }
  if (e.outrogroups !== null) {
    for (const ge of e.outrogroups) if (ge.pending.size === 0) {
      var _e;
      Ji(e, Vr(ge.done)), (_e = e.outrogroups) === null || _e === void 0 || _e.delete(ge);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var Q = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && Q.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && Q.push(o), o = nr(o.next);
    var y = Q.length;
    if (y > 0) {
      var N = (r & 4) !== 0 && s === 0 ? n : null;
      if (l) {
        var We, st;
        for (m = 0; m < y; m += 1) {
          var Qt, ze = (Qt = Q[m].nodes) === null || Qt === void 0 ? void 0 : Qt.a;
          ze == null || ze.measure(), ze == null || ze.capture_size();
        }
        for (m = 0; m < y; m += 1) (We = Q[m].nodes) === null || We === void 0 || (We = We.a) === null || We === void 0 || We.set_position();
        for (m = 0; m < y; m += 1) (st = Q[m].nodes) === null || st === void 0 || (st = st.a) === null || st === void 0 || st.set_transform();
      }
      Wu(e, Q, N);
    }
  }
  l && Xt(() => {
    if (p !== void 0)
      for (u of p) {
        var ge;
        (ge = u.nodes) === null || ge === void 0 || (ge = ge.a) === null || ge === void 0 || ge.apply();
      }
  });
}
function Hu(e, t, n, r, i, l, s, a) {
  var o = (s & 1) !== 0 ? (s & 16) === 0 ? /* @__PURE__ */ al(n, !1, !1) : dr(n) : null, c = (s & 2) !== 0 ? dr(i) : null;
  return {
    v: o,
    i: c,
    e: et(() => (l(t, o != null ? o : n, c != null ? c : i, a), () => {
      e.delete(r);
    }))
  };
}
function lr(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & 33554432) === 0 ? t.nodes.start : n; r !== null; ) {
      var s = /* @__PURE__ */ Et(r);
      if (bn(l, r), r === i) return;
      r = s;
    }
}
function ut(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function bt(e, t, n, r, i, l) {
  var s = e[Ii];
  if (F || s !== n || s === void 0 || we && S !== null) {
    var a = Ku(n, r, l);
    (!F || a !== ti(e, "class")) && (a == null ? Qs(e, "class") : t ? e.className = a : Vs(e, "class", a)), e[Ii] = n;
  } else if (l && i !== l) for (var o in l) {
    var c = !!l[o];
    (i == null || c !== !!i[o]) && eu(e, o, c);
  }
  return l;
}
var Fu = /* @__PURE__ */ Symbol("is custom element"), Vu = /* @__PURE__ */ Symbol("is html"), Uu = Qa ? "link" : "LINK";
function _r(e) {
  if (F) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Wl(e, "value")) {
          var r = e.value;
          Fe(e, "value", null), e.value = r;
        }
        if (Wl(e, "checked")) {
          var i = e.checked;
          Fe(e, "checked", null), e.checked = i;
        }
      }
    };
    e[sr] = n, Xt(n), la();
  }
}
function Si(e, t) {
  var n = Sl(e);
  n.value === (n.value = t != null ? t : void 0) || S == null && typeof t == "string" && e.value === t || Uo(e, t);
}
function Xu(e, t) {
  var n = Sl(e);
  n.checked !== (n.checked = t != null ? t : void 0) && Xo(e, t);
}
function Fe(e, t, n, r) {
  var i = Sl(e);
  if (F && (i[t] = ti(e, t), t === "src" || t === "srcset" || t === "href" && cl(e) === Uu)) {
    r || Zu(e, t, n != null ? n : "");
    return;
  }
  var l = i[t];
  l !== (i[t] = n) && (n == null ? Qs(e, t) : typeof n != "string" && Qu(e).has(t) ? e[t] = n : F && (typeof n == "number" || typeof n == "boolean") && l === String(n) || Vs(e, t, n));
}
function Sl(e) {
  var t;
  return (t = e[Bi]) !== null && t !== void 0 ? t : e[Bi] = {
    [Fu]: cl(e).includes("-"),
    [Vu]: S == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var rs = /* @__PURE__ */ new Map(), Yu = /* @__PURE__ */ new Set();
function Qu(e) {
  if (S) return Yu;
  var t = ti(e, "is"), n = t || cl(e), r = rs.get(n);
  if (r) return r;
  r = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && rs.set(n, r);
  for (var i, l = e, s = Element.prototype; s !== l; ) {
    i = Ka(l);
    for (var a in i) i[a].set && a !== "innerHTML" && a !== "textContent" && a !== "innerText" && r.add(a);
    l = bs(l);
  }
  return r;
}
function Zu(e, t, n) {
  var r;
}
function Hi(e, t) {
  return e === t || S != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function is(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function ec(e, t) {
  if (S != null) return !0;
  var n = is(e.srcset), r = is(t);
  return r.length === n.length && r.every(([i, l], s) => l === n[s][1] && (Hi(n[s][0], i) || Hi(i, n[s][0])));
}
function xl(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  vu(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = xi(e) ? Ti(l) : l, n(l), I !== null && r.add(I), await ku(), l !== (l = t())) {
      var s, a = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (s = l) !== null && s !== void 0 ? s : "", o !== null) {
        var v = e.value.length;
        a === o && o === c && v > c ? (e.selectionStart = v, e.selectionEnd = v) : (e.selectionStart = a, e.selectionEnd = Math.min(o, v));
      }
    }
  }), (F && e.defaultValue !== e.value || si(t) == null && e.value) && (n(xi(e) ? Ti(e.value) : e.value), I !== null && r.add(I)), fl(() => {
    var i = t();
    e === document.activeElement && r.has(ue) || xi(e) && i === Ti(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i != null ? i : "");
  });
}
function xi(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ti(e) {
  return e === "" ? null : +e;
}
var Ea, In = /* @__PURE__ */ new WeakMap(), Fr = /* @__PURE__ */ new WeakMap(), $i = /* @__PURE__ */ new WeakMap(), ls = /* @__PURE__ */ new WeakSet(), Ma = class {
  constructor(e) {
    il(this, ls), V(this, In, /* @__PURE__ */ new WeakMap()), V(this, Fr, void 0), V(this, $i, void 0), te($i, this, e);
  }
  observe(e, t) {
    var n = d(In, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), d(In, this).set(e, n), C(ls, this, tc).call(this).observe(e, d($i, this)), () => {
      var r = d(In, this).get(e);
      r.delete(t), r.size === 0 && (d(In, this).delete(e), d(Fr, this).unobserve(e));
    };
  }
};
Ea = Ma;
function tc() {
  var e;
  return (e = d(Fr, this)) !== null && e !== void 0 ? e : te(Fr, this, new ResizeObserver((t) => {
    for (var n of t) {
      Ea.entries.set(n.target, n);
      for (var r of d(In, this).get(n.target) || []) r(n);
    }
  }));
}
Z(Ma, "entries", /* @__PURE__ */ new WeakMap());
function Ei(e, t) {
  return e === t || (e == null ? void 0 : e[Tr]) === t;
}
function ai(e = rl(), t, n, r) {
  var i = $e.r, l = Y;
  return au(() => {
    var s, a;
    return fl(() => {
      s = a, a = (r == null ? void 0 : r()) || [], si(() => {
        Ei(n(...a), e) || (t(e, ...a), s && Ei(n(...s), e) && t(null, ...s));
      });
    }), () => {
      let o = l;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        a && Ei(n(...a), e) && t(null, ...a);
      }, v = o.teardown;
      o.teardown = () => {
        c(), v == null || v();
      };
    };
  }), e;
}
function Aa(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), on;
  const r = si(() => e.subscribe(t, n));
  return r.unsubscribe ? () => r.unsubscribe() : r;
}
var Pn = [];
function nc(e, t = on) {
  let n = null;
  const r = /* @__PURE__ */ new Set();
  function i(a) {
    if (Ts(e, a) && (e = a, n)) {
      const o = !Pn.length;
      for (const c of r)
        c[1](), Pn.push(c, e);
      if (o) {
        for (let c = 0; c < Pn.length; c += 2) Pn[c][0](Pn[c + 1]);
        Pn.length = 0;
      }
    }
  }
  function l(a) {
    i(a(e));
  }
  function s(a, o = on) {
    const c = [a, o];
    return r.add(c), r.size === 1 && (n = t(i, l) || on), a(e), () => {
      r.delete(c), r.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: i,
    update: l,
    subscribe: s
  };
}
function rc(e) {
  let t;
  return Aa(e, (n) => t = n)(), t;
}
var Fi = /* @__PURE__ */ Symbol("unmounted");
function ic(e, t, n) {
  var r;
  const i = (r = n[t]) !== null && r !== void 0 ? r : n[t] = {
    store: null,
    source: /* @__PURE__ */ al(void 0),
    unsubscribe: on
  };
  if (i.store !== e && !(Fi in n))
    if (i.unsubscribe(), i.store = e != null ? e : null, e == null)
      i.source.v = void 0, i.unsubscribe = on;
    else {
      var l = !0;
      i.unsubscribe = Aa(e, (s) => {
        l ? i.source.v = s : B(i.source, s);
      }), l = !1;
    }
  return e && Fi in n ? rc(e) : h(i.source);
}
function lc() {
  const e = {};
  function t() {
    dl(() => {
      for (var n in e) e[n].unsubscribe();
      Ur(e, Fi, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function sc(e) {
  return new ac(e);
}
var nn = /* @__PURE__ */ new WeakMap(), mt = /* @__PURE__ */ new WeakMap(), ac = class {
  constructor(e) {
    var t, n;
    V(this, nn, void 0), V(this, mt, void 0);
    var r = /* @__PURE__ */ new Map(), i = (a, o) => {
      var c = /* @__PURE__ */ al(o, !1, !1);
      return r.set(a, c), c;
    };
    const l = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(a, o) {
        var c;
        return h((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o)));
      },
      has(a, o) {
        var c;
        return o === Ua ? !0 : (h((c = r.get(o)) !== null && c !== void 0 ? c : i(o, Reflect.get(a, o))), Reflect.has(a, o));
      },
      set(a, o, c) {
        var v;
        return B((v = r.get(o)) !== null && v !== void 0 ? v : i(o, c), c), Reflect.set(a, o, c);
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
    te(mt, this, e.hydrate ? qu(e.component, s) : kn(e.component, s)), !ie && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && sl(), te(nn, this, l.$$events);
    for (const a of Object.keys(d(mt, this)))
      a === "$set" || a === "$destroy" || a === "$on" || Ur(this, a, {
        get() {
          return d(mt, this)[a];
        },
        set(o) {
          d(mt, this)[a] = o;
        },
        enumerable: !0
      });
    d(mt, this).$set = (a) => {
      Object.assign(l, a);
    }, d(mt, this).$destroy = () => {
      ju(d(mt, this));
    };
  }
  $set(e) {
    d(mt, this).$set(e);
  }
  $on(e, t) {
    d(nn, this)[e] = d(nn, this)[e] || [];
    const n = (...r) => t.call(this, ...r);
    return d(nn, this)[e].push(n), () => {
      d(nn, this)[e] = d(nn, this)[e].filter((r) => r !== n);
    };
  }
  $destroy() {
    d(mt, this).$destroy();
  }
}, oc;
typeof HTMLElement == "function" && (oc = class extends HTMLElement {
  constructor(e, t, n) {
    super(), Z(this, "$$ctor", void 0), Z(this, "$$s", void 0), Z(this, "$$c", void 0), Z(this, "$$cn", !1), Z(this, "$$d", {}), Z(this, "$$r", !1), Z(this, "$$p_d", {}), Z(this, "$$l", {}), Z(this, "$$l_u", /* @__PURE__ */ new Map()), Z(this, "$$me", void 0), Z(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          const l = Fs("slot");
          r !== "default" && (l.name = r), J(i, l);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = uc(this);
      for (const r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
      for (const r of this.attributes) {
        const i = this.$$g_p(r.name);
        i in this.$$d || (this.$$d[i] = Mi(i, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d) !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = sc({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = lu(() => {
        fl(() => {
          this.$$r = !0;
          for (const i of Pl(this.$$c)) {
            var r;
            if (!(!((r = this.$$p_d[i]) === null || r === void 0) && r.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const l = Mi(i, this.$$d[i], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Mi(e, n, this.$$p_d, "toProp"), (r = this.$$c) === null || r === void 0 || r.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Pl(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Mi(e, t, n, r) {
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
function uc(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
Wo();
if (typeof window != "undefined") {
  var ss, Ai, as, Ci;
  ((Ai = (ss = (Ci = (as = globalThis).__svelte) !== null && Ci !== void 0 ? Ci : as.__svelte = {}).v) !== null && Ai !== void 0 ? Ai : ss.v = /* @__PURE__ */ new Set()).add("5");
}
var os = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, cc = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, us = [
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
    run: () => cc("#toggle-search")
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
    run: () => os("#btn-migrate-sqlite")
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
    run: () => os("#tts-open-btn")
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
function vc(e) {
  const t = e.trim().toLowerCase();
  return t ? us.filter((n) => {
    var r;
    return `${n.title} ${(r = n.keywords) !== null && r !== void 0 ? r : ""}`.toLowerCase().includes(t);
  }) : us;
}
var dc = /* @__PURE__ */ re('<span class="cp-hint svelte-43etrz"> </span>'), fc = /* @__PURE__ */ re('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), hc = /* @__PURE__ */ re('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), pc = /* @__PURE__ */ re('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function _c(e, t) {
  mn(t, !0);
  let n = /* @__PURE__ */ le(!1), r = /* @__PURE__ */ le(""), i = /* @__PURE__ */ le(0), l = /* @__PURE__ */ le(void 0);
  const s = /* @__PURE__ */ Ot(() => vc(h(r)));
  function a() {
    B(n, !0), B(r, ""), B(i, 0), queueMicrotask(() => {
      var _;
      return (_ = h(l)) === null || _ === void 0 ? void 0 : _.focus();
    });
  }
  function o() {
    B(n, !1);
  }
  function c(_) {
    const w = h(s)[_];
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
      _.preventDefault(), h(n) ? o() : a();
      return;
    }
    h(n) && (_.key === "Escape" ? (_.preventDefault(), o()) : _.key === "ArrowDown" ? (_.preventDefault(), B(i, (h(i) + 1) % Math.max(h(s).length, 1))) : _.key === "ArrowUp" ? (_.preventDefault(), B(i, (h(i) - 1 + Math.max(h(s).length, 1)) % Math.max(h(s).length, 1))) : _.key === "Enter" && (_.preventDefault(), c(h(i))));
  }
  Ve(() => (window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v)));
  var p = yl(), f = pn(p), g = (_) => {
    var w = pc(), u = A(w), m = k(u, 2), b = A(m);
    _r(b), ai(b, (x) => B(l, x), () => h(l));
    var T = k(b, 2);
    jn(T, 23, () => h(s), (x) => x.id, (x, q, W) => {
      var G = fc(), z = A(G);
      let de;
      var fe = A(z), se = ye(fe, !0), _e = k(fe, 2), Q = (y) => {
        var N = dc(), We = ye(N, !0);
        me(() => he(We, h(q).keywords)), J(y, N);
      };
      Le(_e, (y) => {
        h(q).keywords && y(Q);
      }), M(z), M(G), me(() => {
        de = bt(z, 1, "cp-item svelte-43etrz", null, de, { active: h(W) === h(i) }), Fe(z, "aria-selected", h(W) === h(i)), he(se, h(q).title);
      }), Au("mouseenter", z, () => B(i, h(W), !0)), L("click", z, () => c(h(W))), J(x, G);
    }, (x) => {
      var q = hc();
      J(x, q);
    }), M(T), Qe(2), M(m), M(w), L("click", u, o), L("input", b, () => B(i, 0)), xl(b, () => h(r), (x) => B(r, x)), J(_, w);
  };
  Le(f, (_) => {
    h(n) && _(g);
  }), J(e, p), wn();
}
Jn(["click", "input"]);
var Tl = nc([]), gc = 0;
function cs(e, t, n) {
  return new Promise((r) => {
    Tl.update((i) => [...i, {
      id: ++gc,
      type: e,
      message: t,
      defaultValue: n,
      resolve: r
    }]);
  });
}
function mc(e) {
  Tl.update((t) => {
    const [, ...n] = t, r = t[0];
    return r && r.resolve(e), n;
  });
}
var wc = /* @__PURE__ */ re('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), bc = /* @__PURE__ */ re('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function yc(e, t) {
  mn(t, !0);
  const n = () => ic(Tl, "$confirmQueue", r), [r, i] = lc();
  let l = /* @__PURE__ */ le(""), s = /* @__PURE__ */ le(void 0);
  const a = /* @__PURE__ */ Ot(() => {
    var u;
    return (u = n()[0]) !== null && u !== void 0 ? u : null;
  }), o = /* @__PURE__ */ Ot(() => {
    var u;
    return ((u = h(a)) === null || u === void 0 ? void 0 : u.type) === "prompt";
  });
  Ve(() => {
    if (h(a) && h(a).type === "prompt") {
      var u;
      B(l, (u = h(a).defaultValue) !== null && u !== void 0 ? u : "", !0), queueMicrotask(() => {
        var m, b;
        (m = h(s)) === null || m === void 0 || m.focus(), (b = h(s)) === null || b === void 0 || b.select();
      });
    }
  });
  function c(u) {
    mc(u), B(l, "");
  }
  function v() {
    h(a) && c(h(o) ? h(l) : !0);
  }
  function p() {
    h(a) && c(h(o) ? null : !1);
  }
  function f(u) {
    u.key === "Enter" ? (u.preventDefault(), v()) : u.key === "Escape" && (u.preventDefault(), p());
  }
  var g = yl(), _ = pn(g), w = (u) => {
    var m = bc(), b = A(m), T = k(b, 2), x = A(T), q = ye(x, !0), W = k(x, 2), G = (se) => {
      var _e = wc();
      _r(_e), ai(_e, (Q) => B(s, Q), () => h(s)), xl(_e, () => h(l), (Q) => B(l, Q)), J(se, _e);
    };
    Le(W, (se) => {
      h(o) && se(G);
    });
    var z = k(W, 2), de = A(z), fe = k(de, 2);
    M(z), M(T), M(m), me(() => {
      Fe(m, "aria-label", h(a).message), he(q, h(a).message);
    }), L("click", b, p), L("keydown", T, f), L("click", de, p), L("click", fe, v), J(u, m);
  };
  Le(_, (u) => {
    h(a) && u(w);
  }), J(e, g), wn(), i();
}
Jn(["click", "keydown"]);
var kc = /* @__PURE__ */ re("<!> <!> <!>", 1);
function Sc(e) {
  var t = kc(), n = pn(t);
  var r = k(n, 2);
  _c(r, {});
  var i = k(r, 2);
  yc(i, {}), J(e, t);
}
var $l = "jarvis_agent_traces", El = [
  $l,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var xc = 2592e6, Tc = /* @__PURE__ */ new Set([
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
]), $c = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Nn(e) {
  let t = String(e == null ? "" : e);
  for (const n of $c)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Ml() {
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
function Ec(e) {
  return Tc.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function Vi(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Nn(e);
  if (Array.isArray(e)) return e.map((n) => Vi(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [r, i] of Object.entries(e))
      Ec(r) || (n[r] = Vi(i, t + 1));
    return n;
  }
  return e;
}
function Mc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Nn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Nn(String(e.tool))), e.result != null && (t.result = Nn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = Vi(e.args)), e.model != null && (t.model = Nn(String(e.model))), e.sessionId != null && (t.sessionId = Nn(String(e.sessionId))), t;
}
function Ac(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ca(e, t = Date.now()) {
  const n = t - xc, r = e.filter(Ac).map(Mc).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= n);
  return r.length <= 100 ? r : r.slice(r.length - 100);
}
function Cc() {
  const e = Ml();
  if (!e) return [];
  for (const t of El) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let r;
    try {
      r = JSON.parse(n);
    } catch (l) {
      continue;
    }
    if (!Array.isArray(r)) return [];
    const i = Ca(r);
    try {
      e.setItem($l, JSON.stringify(i));
    } catch (l) {
    }
    return i;
  } catch (n) {
    return [];
  }
  return [];
}
function Pc(e) {
  const t = Ml(), n = Ca(Array.isArray(e) ? e : []);
  if (t) try {
    const r = JSON.stringify(n);
    t.setItem($l, r);
    for (const i of El) try {
      t.setItem(i, r);
    } catch (l) {
    }
  } catch (r) {
  }
  return n;
}
function Bc() {
  const e = Ml();
  if (e) for (const t of El) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var Ui = 280, Xi = 560, Pa = 360, vs = "jarvis_side_panel_width", ds = "jarvis_side_panel_open", Yi = /* @__PURE__ */ new Set();
function Ic(e, t, n, r) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= n && i <= r) return i;
  } catch (i) {
  }
  return t;
}
function Nc(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Lc() {
  const e = Lt({
    rightPanelOpen: Nc(ds, !1),
    rightPanelWidth: Ic(vs, Pa, Ui, Xi),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Cc()
  }), t = () => {
    const r = { ...e };
    Yi.forEach((i) => {
      try {
        i(r);
      } catch (l) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: r }));
  }, n = () => {
    try {
      localStorage.setItem(vs, String(e.rightPanelWidth)), localStorage.setItem(ds, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(Xi, Math.max(Ui, Math.round(r))), n(), t();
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
        Pc(e.agentTrace);
      } catch (i) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Bc();
      } catch (r) {
      }
      t();
    }
  };
}
var ve = Lc();
function Ba(e) {
  return Yi.add(e), () => Yi.delete(e);
}
function Oc() {
  return { ...ve.state };
}
var Rc = {
  min: Ui,
  max: Xi,
  default: Pa
}, qc = /* @__PURE__ */ re("<span>Dừng</span> 🛑", 1), jc = /* @__PURE__ */ re('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Dc = /* @__PURE__ */ re('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Kc(e, t) {
  mn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ Ot(() => ve.state.composerSending);
  function i() {
    const u = h(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function l() {
    var u, m;
    const b = h(n);
    if (b) {
      try {
        localStorage.setItem("jarvis_draft", b.value);
      } catch (T) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }
  function s(u) {
    const m = h(n);
    if (m && u.key === "Enter") {
      var b, T;
      const W = m.value.trim();
      if (W.startsWith("/") && (!((b = (T = window).executeChatSlashCommand) === null || b === void 0) && b.call(T, W))) {
        var x, q;
        u.preventDefault(), m.value = "", m.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (G) {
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
  Ve(() => {
    var u, m;
    if (h(n)) {
      try {
        h(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (b) {
      }
      i(), (u = (m = window).updateTokenCount) === null || u === void 0 || u.call(m);
    }
  }), Ve(() => {
    const u = (m) => {
      const b = m.detail;
      typeof b != "string" || !h(n) || (h(n).value = b, h(n).focus(), l());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), Ve(() => {
    const u = () => {
      var m, b;
      if (h(n)) {
        h(n).value = "", h(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (T) {
        }
        (m = (b = window).updateTokenCount) === null || m === void 0 || m.call(b);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = Dc(), v = A(c);
  ai(v, (u) => B(n, u), () => h(n));
  var p = k(v, 2);
  let f;
  var g = A(p), _ = (u) => {
    var m = qc();
    Qe(), J(u, m);
  }, w = (u) => {
    var m = jc();
    Qe(2), J(u, m);
  };
  Le(g, (u) => {
    h(r) ? u(_) : u(w, -1);
  }), M(p), M(c), me(() => f = bt(p, 1, "svelte-1wgvafh", null, f, { "send-danger": h(r) })), L("input", v, l), L("keydown", v, s), L("click", p, a), J(e, c), wn();
}
Jn([
  "input",
  "keydown",
  "click"
]);
var Gc = /* @__PURE__ */ re('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), Wc = /* @__PURE__ */ re('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), zc = /* @__PURE__ */ re('<div class="citation-source-meta"> </div>'), Jc = /* @__PURE__ */ re('<pre class="citation-source-passage"> </pre>'), Hc = /* @__PURE__ */ re('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), Fc = /* @__PURE__ */ re('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), Vc = /* @__PURE__ */ re('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), Uc = /* @__PURE__ */ re('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), Xc = /* @__PURE__ */ re(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), Yc = /* @__PURE__ */ re('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), fs = /* @__PURE__ */ re("<li><code> </code> </li>"), Qc = /* @__PURE__ */ re('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Zc = /* @__PURE__ */ re('<div class="agent-result"> </div>'), ev = /* @__PURE__ */ re('<button class="link-btn">xoá</button>'), tv = /* @__PURE__ */ re('<li class="muted">Chưa có bước nào.</li>'), nv = /* @__PURE__ */ re(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), rv = /* @__PURE__ */ re('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function iv(e, t) {
  mn(t, !0);
  const n = "jarvis_side_notes", r = "jarvis_artifact_preview";
  let i = /* @__PURE__ */ le(""), l = /* @__PURE__ */ le(!1), s = /* @__PURE__ */ le(null), a = /* @__PURE__ */ le(Lt([])), o = /* @__PURE__ */ le("(12*8+5)/2"), c = /* @__PURE__ */ le(0), v = /* @__PURE__ */ le(""), p = /* @__PURE__ */ le(!1), f = /* @__PURE__ */ le(""), g = /* @__PURE__ */ le(""), _ = /* @__PURE__ */ le(""), w = /* @__PURE__ */ le(null);
  const u = /* @__PURE__ */ Ot(() => ve.state.panelTab), m = /* @__PURE__ */ Ot(() => ve.state.agentTrace), b = /* @__PURE__ */ Ot(() => T(h(g)));
  function T(E) {
    const R = String(E || "").trim();
    return R ? /^<!doctype\s+html/i.test(R) || /^<html[\s>]/i.test(R) ? R : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + R.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Ve(() => {
    const E = () => {
      try {
        var R, j;
        B(p, !!(!((R = window.JarvisAgentChat) === null || R === void 0 || (j = R.isEnabled) === null || j === void 0) && j.call(R)));
      } catch (pe) {
        B(p, !1);
      }
    };
    return E(), window.addEventListener("jarvis:agent-mode", E), () => window.removeEventListener("jarvis:agent-mode", E);
  });
  function x(E) {
    var R, j, pe, qe;
    const Ie = E.currentTarget.checked;
    (R = window.JarvisAgentChat) === null || R === void 0 || (j = R.setEnabled) === null || j === void 0 || j.call(R, Ie), B(p, !!(!((pe = window.JarvisAgentChat) === null || pe === void 0 || (qe = pe.isEnabled) === null || qe === void 0) && qe.call(pe)));
  }
  Ve(() => {
    try {
      B(i, localStorage.getItem(n) || "", !0);
    } catch (E) {
    }
  });
  const q = /* @__PURE__ */ Ot(() => h(i).trim() ? h(i).trim().split(/\s+/).length : 0);
  function W(E) {
    B(i, E.currentTarget.value, !0);
    try {
      localStorage.setItem(n, h(i));
    } catch (R) {
    }
  }
  function G() {
    const E = h(i).trim();
    E && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: E }));
  }
  function z() {
    B(i, "");
    try {
      localStorage.removeItem(n);
    } catch (E) {
    }
  }
  Ve(() => {
    try {
      const E = localStorage.getItem(r) || "";
      E && (B(f, E, !0), B(g, E, !0));
    } catch (E) {
    }
  }), Ve(() => {
    const E = (R) => {
      const j = R.detail, pe = typeof j == "string" ? j : j && typeof j == "object" && (j.html || j.code) || "";
      if (!(typeof pe != "string" || !pe.trim())) {
        B(w, null), B(f, pe, !0), B(g, pe, !0), B(_, typeof j == "object" && j && j.title ? String(j.title) : "", !0);
        try {
          localStorage.setItem(r, pe);
        } catch (qe) {
        }
        ve.setPanelTab("preview"), ve.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", E), () => window.removeEventListener("jarvis:artifact-open", E);
  }), Ve(() => {
    const E = (R) => {
      const j = R.detail;
      !j || typeof j != "object" || (B(w, {
        index: Number(j.index) || 1,
        kind: j.kind === "web" ? "web" : "rag",
        title: String(j.title || "Nguồn"),
        url: String(j.url || ""),
        passage: String(j.passage || ""),
        source: String(j.source || "")
      }, !0), ve.setPanelTab("preview"), ve.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", E), () => window.removeEventListener("jarvis:citation-open", E);
  });
  function de() {
    B(w, null);
  }
  function fe(E) {
    B(f, E.currentTarget.value, !0);
    try {
      h(f) ? localStorage.setItem(r, h(f)) : localStorage.removeItem(r);
    } catch (R) {
    }
  }
  function se() {
    B(g, h(f).trim(), !0);
    try {
      h(g) ? localStorage.setItem(r, h(g)) : localStorage.removeItem(r);
    } catch (E) {
    }
  }
  function _e() {
    B(f, ""), B(g, ""), B(_, "");
    try {
      localStorage.removeItem(r);
    } catch (E) {
    }
  }
  function Q() {
    const E = window.JarvisAgent;
    if (!E) {
      B(a, [], !0), B(c, 0);
      return;
    }
    try {
      var R, j;
      B(a, ((R = E.listTools) === null || R === void 0 ? void 0 : R.call(E)) || [], !0), B(c, (((j = E.mcpServers) === null || j === void 0 ? void 0 : j.call(E)) || []).length, !0);
    } catch (pe) {
      B(a, [], !0), B(c, 0);
    }
  }
  Ve(() => {
    h(u) === "agent" && Q();
  });
  async function y() {
    const E = window.JarvisAgent;
    if (!E) {
      B(v, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    B(v, "…");
    const R = await E.runTool("calculate", { expression: h(o) });
    B(v, R.ok ? `= ${R.result.value}` : `Lỗi: ${R.error}`, !0), ve.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: h(o) },
      result: h(v),
      ok: !!R.ok
    });
  }
  function N() {
    ve.clearAgentTrace();
  }
  function We(E) {
    E.preventDefault(), B(l, !0), E.currentTarget.setPointerCapture(E.pointerId);
  }
  function st(E) {
    if (!h(l) || !h(s)) return;
    const R = h(s).parentElement;
    R && ve.setRightPanelWidth(R.getBoundingClientRect().right - E.clientX);
  }
  function Qt(E) {
    var R, j;
    B(l, !1), (R = (j = E.currentTarget).releasePointerCapture) === null || R === void 0 || R.call(j, E.pointerId);
  }
  var ze = rv();
  bt(ze, 1, "side-panel", null, {}, { open });
  var ge = A(ze);
  let Sn;
  var xn = k(ge, 2), Tn = A(xn), $n = A(Tn);
  let wr;
  var Jt = k($n, 2);
  let Hn;
  var Zt = k(Jt, 2);
  let Fn;
  M(Tn);
  var Vn = k(Tn, 2);
  M(xn);
  var br = k(xn, 2), Un = (E) => {
    var R = Gc(), j = pn(R);
    Jl(j);
    var pe = k(j, 2), qe = A(pe), Ie = ye(qe), je = k(qe, 2), Je = A(je), $ = k(Je, 2);
    M(je), M(pe), me(() => {
      var P;
      Si(j, h(i)), he(Ie, `${(P = h(q)) !== null && P !== void 0 ? P : ""} từ`);
    }), L("input", j, W), L("click", Je, G), L("click", $, z), J(E, R);
  }, Xn = (E) => {
    var R = yl(), j = pn(R), pe = (Ie) => {
      var je = Vc(), Je = A(je), $ = A(Je), P = ye($), ee = k($, 2), D = A(ee), H = (ae) => {
        var Ae = Wc();
        me(() => Fe(Ae, "href", h(w).url)), J(ae, Ae);
      };
      Le(D, (ae) => {
        h(w).url && ae(H);
      });
      var ce = k(D, 2);
      M(ee), M(Je);
      var Ee = k(Je, 2), xe = A(Ee), Me = ye(xe, !0), Ne = k(xe, 2), gt = (ae) => {
        var Ae = zc(), ot = ye(Ae, !0);
        me(() => he(ot, h(w).source)), J(ae, Ae);
      };
      Le(Ne, (ae) => {
        h(w).source && ae(gt);
      });
      var Pt = k(Ne, 2), En = (ae) => {
        var Ae = Jc(), ot = ye(Ae, !0);
        me(() => he(ot, h(w).passage)), J(ae, Ae);
      }, Mn = (ae) => {
        var Ae = Hc();
        J(ae, Ae);
      };
      Le(Pt, (ae) => {
        h(w).passage ? ae(En) : h(w).url || ae(Mn, 1);
      });
      var at = k(Pt, 2), en = (ae) => {
        var Ae = Fc(), ot = ye(Ae, !0);
        me(() => {
          Fe(Ae, "href", h(w).url), he(ot, h(w).url);
        }), J(ae, Ae);
      };
      Le(at, (ae) => {
        h(w).url && ae(en);
      }), M(Ee), M(je), me(() => {
        var ae;
        he(P, `🔗 Nguồn [${(ae = h(w).index) !== null && ae !== void 0 ? ae : ""}]`), he(Me, h(w).title);
      }), L("click", ce, de), J(Ie, je);
    }, qe = (Ie) => {
      var je = Yc(), Je = A(je), $ = k(A(Je), 2), P = A($), ee = k(P, 2);
      M($), M(Je);
      var D = k(Je, 2);
      Jl(D);
      var H = k(D, 2), ce = (xe) => {
        var Me = Uc(), Ne = ye(Me);
        me(() => {
          Fe(Ne, "title", h(_) || "Xem trước artifact"), Fe(Ne, "srcdoc", h(b));
        }), J(xe, Me);
      }, Ee = (xe) => {
        var Me = Xc();
        J(xe, Me);
      };
      Le(H, (xe) => {
        h(g) ? xe(ce) : xe(Ee, -1);
      }), M(je), me(() => Si(D, h(f))), L("click", P, se), L("click", ee, _e), L("input", D, fe), L("keydown", D, (xe) => {
        (xe.ctrlKey || xe.metaKey) && xe.key === "Enter" && (xe.preventDefault(), se());
      }), J(Ie, je);
    };
    Le(j, (Ie) => {
      h(w) ? Ie(pe) : Ie(qe, -1);
    }), J(E, R);
  }, Yn = (E) => {
    var R = nv(), j = A(R), pe = A(j), qe = A(pe);
    _r(qe), Qe(2), M(pe), Qe(2), M(j);
    var Ie = k(j, 2), je = A(Ie), Je = ye(je), $ = k(je, 2), P = A($);
    jn(P, 17, () => h(a), (oe) => oe.name, (oe, be) => {
      var He = fs(), Qn = A(He), yr = ye(Qn, !0), oi = k(Qn);
      M(He), me(() => {
        var Zn;
        he(yr, h(be).name), he(oi, ` — ${(Zn = h(be).description) !== null && Zn !== void 0 ? Zn : ""}`);
      }), J(oe, He);
    });
    var ee = k(P, 2), D = (oe) => {
      var be = Qc();
      J(oe, be);
    };
    Le(ee, (oe) => {
      h(a).length === 0 && oe(D);
    }), M($), M(Ie);
    var H = k(Ie, 2), ce = k(A(H), 2), Ee = A(ce);
    _r(Ee);
    var xe = k(Ee, 2);
    M(ce);
    var Me = k(ce, 2), Ne = (oe) => {
      var be = Zc(), He = ye(be, !0);
      me(() => he(He, h(v))), J(oe, be);
    };
    Le(Me, (oe) => {
      h(v) && oe(Ne);
    }), M(H);
    var gt = k(H, 2), Pt = A(gt), En = A(Pt), Mn = k(En), at = (oe) => {
      var be = ev();
      L("click", be, N), J(oe, be);
    };
    Le(Mn, (oe) => {
      h(m).length && oe(at);
    }), M(Pt);
    var en = k(Pt, 2), ae = A(en);
    jn(ae, 17, () => h(m), Gu, (oe, be) => {
      var He = fs();
      let Qn;
      var yr = A(He), oi = ye(yr, !0), Zn = k(yr);
      M(He), me((ui) => {
        Qn = bt(He, 1, "", null, Qn, { err: h(be).ok === !1 }), he(oi, h(be).tool || h(be).step), he(Zn, ` → ${ui != null ? ui : ""}`);
      }, [() => String(h(be).result).slice(0, 120)]), J(oe, He);
    });
    var Ae = k(ae, 2), ot = (oe) => {
      var be = tv();
      J(oe, be);
    };
    Le(Ae, (oe) => {
      h(m).length === 0 && oe(ot);
    }), M(en), M(gt), M(R), me(() => {
      var oe, be, He;
      Xu(qe, h(p)), he(Je, `Tool đã đăng ký (${(oe = h(a).length) !== null && oe !== void 0 ? oe : ""}) · MCP server: ${(be = h(c)) !== null && be !== void 0 ? be : ""}`), Si(Ee, h(o)), he(En, `Trace (${(He = h(m).length) !== null && He !== void 0 ? He : ""}) `);
    }), L("change", qe, x), L("input", Ee, (oe) => B(o, oe.currentTarget.value, !0)), L("keydown", Ee, (oe) => oe.key === "Enter" && y()), L("click", xe, y), J(E, R);
  };
  Le(br, (E) => {
    h(u) === "notes" ? E(Un) : h(u) === "preview" ? E(Xn, 1) : E(Yn, -1);
  }), M(ze), ai(ze, (E) => B(s, E), () => h(s)), me(() => {
    var E;
    Sn = bt(ge, 1, "panel-resize-handle", null, Sn, { dragging: h(l) }), Fe(ge, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(E = Rc.min) !== null && E !== void 0 ? E : ""}px)`), wr = bt($n, 1, "panel-tab", null, wr, { active: h(u) === "notes" }), Fe($n, "aria-selected", h(u) === "notes"), Hn = bt(Jt, 1, "panel-tab", null, Hn, { active: h(u) === "agent" }), Fe(Jt, "aria-selected", h(u) === "agent"), Fn = bt(Zt, 1, "panel-tab", null, Fn, { active: h(u) === "preview" }), Fe(Zt, "aria-selected", h(u) === "preview");
  }), L("pointerdown", ge, We), L("pointermove", ge, st), L("pointerup", ge, Qt), L("click", $n, () => ve.setPanelTab("notes")), L("click", Jt, () => ve.setPanelTab("agent")), L("click", Zt, () => ve.setPanelTab("preview")), L("click", Vn, () => ve.setRightPanelOpen(!1)), J(e, ze), wn();
}
Jn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var lv = /* @__PURE__ */ re("<span> </span>"), sv = /* @__PURE__ */ re('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), av = /* @__PURE__ */ re('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), ov = /* @__PURE__ */ re('<div class="mp-empty">Không có model khớp.</div>'), uv = /* @__PURE__ */ re('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search"></use></svg> <input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/></div> <div class="sidebar-search-actions"><button id="sidebar-search-btn" class="btn sidebar-search-btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg> Tìm sâu</button> <span id="sidebar-search-count" class="sidebar-search-count"></span></div></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <input type="text" id="model-picker-filter" class="model-picker-filter" placeholder="Lọc model… (tên hoặc id)" aria-label="Lọc model"/> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"><!> <!></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count">0 tin nhắn</div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function cv(e, t) {
  mn(t, !0);
  let n = /* @__PURE__ */ le(null), r = /* @__PURE__ */ le(!1), i = /* @__PURE__ */ le(""), l = /* @__PURE__ */ le(Lt([])), s = /* @__PURE__ */ le("Đang tải…");
  function a($) {
    const P = [], ee = window;
    let D = null;
    try {
      var H;
      D = ((H = ee.getModelMeta) === null || H === void 0 || (H = H.call(ee, $)) === null || H === void 0 ? void 0 : H.model) || null;
    } catch (Me) {
      D = null;
    }
    const ce = String($ || "").toLowerCase();
    ((Array.isArray(D == null ? void 0 : D.inputModalities) ? D.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(ce)) && P.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ee = !!D && (Array.isArray(D.thinkingLevels) || !!D.reasoning || !!D.reasoningBudgets || Array.isArray(D.levels) && D.noReasoning !== !0 || !!D.nvThinking), xe = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(ce);
    return (Ee || xe) && P.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(ce) && P.push({
      text: "Fast",
      cls: "b-fast"
    }), P.slice(0, 3);
  }
  function o() {
    const $ = window.apiKeys;
    if (Array.isArray($)) return $.length;
    try {
      let P = 0;
      for (let ee = 1; ee <= 10; ee++) (localStorage.getItem(`jarvis_api_${ee}`) || "").trim() && P++;
      return P;
    } catch (P) {
      return 0;
    }
  }
  function c() {
    const $ = h(n);
    if (!$) return;
    const P = $.options[$.selectedIndex];
    B(s, P ? P.textContent.trim() : "Chọn model", !0);
  }
  function v() {
    const $ = h(n);
    if (!$) return;
    const P = [], ee = (D, H) => ({
      value: D.value,
      label: D.textContent.trim(),
      provider: H,
      badges: a(D.value)
    });
    Array.from($.children).forEach((D) => {
      if (D.tagName === "OPTGROUP") {
        const H = D, ce = Array.from(H.querySelectorAll("option")).map((Ee) => ee(Ee, Ee.dataset.provider || ""));
        P.push({
          label: H.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || H.label,
          count: ce.length,
          items: ce
        });
      } else if (D.tagName === "OPTION") {
        const H = D;
        let ce = P.find((Ee) => Ee.label === "Khác");
        ce || (ce = {
          label: "Khác",
          count: 0,
          items: []
        }, P.push(ce)), ce.items.push(ee(H, H.dataset.provider || "")), ce.count = ce.items.length;
      }
    }), B(l, P, !0), c();
  }
  const p = /* @__PURE__ */ Ot(() => {
    const $ = h(i).trim().toLowerCase();
    return $ ? h(l).map((P) => ({
      ...P,
      items: P.items.filter((ee) => ee.label.toLowerCase().includes($) || ee.value.toLowerCase().includes($))
    })).filter((P) => P.items.length > 0) : h(l);
  });
  function f($, P) {
    const ee = h(n);
    if (!ee) return;
    const D = Array.from(ee.options), H = D.find((ce) => ce.value === $ && (!P || ce.dataset.provider === P)) || D.find((ce) => ce.value === $);
    H && (ee.selectedIndex = D.indexOf(H), ee.dispatchEvent(new Event("change", { bubbles: !0 })), c(), _(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    B(r, !0), B(i, ""), v(), setTimeout(() => {
      const $ = document.getElementById("model-picker-filter");
      $ == null || $.focus();
    }, 0);
  }
  function _() {
    B(r, !1);
  }
  function w() {
    h(r) ? _() : g();
  }
  function u($) {
    $.key === "Escape" && ($.preventDefault(), _());
  }
  Ve(() => {
    let $ = null, P = 0, ee = !1;
    const D = () => {
      if (ee) return;
      const H = document.getElementById("model-select");
      if (!H) {
        P++ < 50 && setTimeout(D, 100);
        return;
      }
      B(n, H, !0), v(), $ = new MutationObserver(() => v()), $.observe(H, {
        childList: !0,
        subtree: !0
      }), H.addEventListener("change", c);
    };
    return D(), () => {
      ee = !0, $ && $.disconnect();
      const H = document.getElementById("model-select");
      H && H.removeEventListener("change", c);
    };
  }), Ve(() => {
    if (!h(r)) return;
    const $ = (P) => {
      const ee = document.getElementById("model-picker");
      ee && !ee.contains(P.target) && _();
    };
    return document.addEventListener("click", $, !0), () => document.removeEventListener("click", $, !0);
  });
  var m = uv(), b = k(A(m), 2), T = k(A(b), 2), x = k(A(T), 6), q = k(A(x), 4), W = A(q), G = A(W);
  G.value = G.__value = "tavily";
  var z = k(G);
  z.value = z.__value = "serper", M(W), M(q), Qe(12), M(x);
  var de = k(x, 2), fe = k(de, 2), se = k(A(fe), 4), _e = A(se), Q = ye(_e, !0);
  Qe(2), M(se);
  var y = k(se, 2);
  let N;
  var We = A(y), st = A(We), Qt = ye(st), ze = k(st, 2), ge = ye(ze);
  M(We);
  var Sn = k(We, 2);
  _r(Sn);
  var xn = k(Sn, 2), Tn = A(xn);
  jn(Tn, 17, () => h(p), ($) => $.label, ($, P) => {
    var ee = av(), D = pn(ee), H = A(D), ce = k(H), Ee = ye(ce);
    M(D);
    var xe = k(D, 2);
    jn(xe, 17, () => h(P).items, (Me) => Me.provider + "::" + Me.value, (Me, Ne) => {
      var gt = sv(), Pt = A(gt), En = ye(Pt, !0), Mn = k(Pt, 2);
      jn(Mn, 21, () => h(Ne).badges, (at) => at.text, (at, en) => {
        var ae = lv(), Ae = ye(ae, !0);
        me(() => {
          var ot;
          bt(ae, 1, `mbadge ${(ot = h(en).cls) !== null && ot !== void 0 ? ot : ""}`), he(Ae, h(en).text);
        }), J(at, ae);
      }), M(Mn), M(gt), me(() => {
        var at;
        Fe(gt, "aria-selected", h(Ne).value === ((at = h(n)) === null || at === void 0 ? void 0 : at.value)), he(En, h(Ne).label);
      }), L("click", gt, () => f(h(Ne).value, h(Ne).provider)), J(Me, gt);
    }), me(() => {
      var Me, Ne;
      he(H, `${(Me = h(P).label) !== null && Me !== void 0 ? Me : ""} `), he(Ee, `(${(Ne = h(P).items.length) !== null && Ne !== void 0 ? Ne : ""})`);
    }), J($, ee);
  });
  var $n = k(Tn, 2), wr = ($) => {
    var P = ov();
    J($, P);
  };
  Le($n, ($) => {
    h(p).length === 0 && $(wr);
  }), M(xn), M(y), M(fe);
  var Jt = k(fe, 2), Hn = k(A(Jt), 2), Zt = A(Hn);
  Zt.value = Zt.__value = "stream";
  var Fn = k(Zt);
  Fn.value = Fn.__value = "interactions", M(Hn), M(Jt);
  var Vn = k(Jt, 2), br = k(A(Vn), 2), Un = A(br);
  Un.value = Un.__value = "minimal";
  var Xn = k(Un);
  Xn.value = Xn.__value = "low";
  var Yn = k(Xn);
  Yn.value = Yn.__value = "medium";
  var E = k(Yn);
  E.value = E.__value = "high", M(br), M(Vn);
  var R = k(Vn, 2), j = k(A(R), 2), pe = A(j);
  pe.value = pe.__value = "auto", M(j), Qe(2), M(R), Qe(6), M(T), M(b);
  var qe = k(b, 2), Ie = k(A(qe), 2), je = A(Ie), Je = k(je, 2);
  Qe(2), M(Ie), M(qe), M(m), me(($, P) => {
    Fe(se, "aria-expanded", h(r)), he(Q, h(s)), N = bt(y, 1, "model-picker-popover", null, N, { open: h(r) }), he(Qt, `Google: ${$ != null ? $ : ""} key`), he(ge, `${P != null ? P : ""} model`);
  }, [() => o(), () => h(p).reduce(($, P) => $ + P.items.length, 0)]), L("click", de, () => {
    var $, P;
    return ($ = (P = window).openKnowledgeModal) === null || $ === void 0 ? void 0 : $.call(P);
  }), L("click", se, w), L("keydown", y, u), xl(Sn, () => h(i), ($) => B(i, $)), L("click", je, () => {
    var $, P;
    return ($ = (P = window).openCloudSyncModal) === null || $ === void 0 ? void 0 : $.call(P);
  }), L("click", Je, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), J(e, m), wn();
}
Jn(["click", "keydown"]);
var vv = /* @__PURE__ */ re('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function dv(e, t) {
  mn(t, !0);
  let n = /* @__PURE__ */ le("…");
  Ve(() => {
    const y = document.querySelector('meta[name="jarvis-app-version"]');
    y && B(n, y.getAttribute("content") || "…", !0);
  });
  var r = vv(), i = pn(r), l = A(i), s = k(A(l), 2), a = k(A(s), 4), o = ye(a);
  M(s), M(l);
  var c = k(l, 2), v = A(c), p = k(v, 2), f = k(p, 2), g = k(f, 6), _ = A(g), w = k(_, 2), u = A(w), m = k(u, 2), b = k(m, 2);
  Qe(6), M(w), M(g), M(c), M(i);
  var T = k(i, 10), x = k(A(T), 2), q = k(A(x), 10), W = k(q, 2), G = k(W, 2);
  M(x);
  var z = k(x, 2), de = A(z), fe = k(de, 2), se = k(fe, 2), _e = k(se, 2), Q = k(_e, 2);
  M(z), Qe(6), M(T), me(() => {
    var y;
    return he(o, `v${(y = h(n)) !== null && y !== void 0 ? y : ""}`);
  }), L("click", v, () => {
    var y, N;
    return (y = (N = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", p, () => {
    var y, N;
    return (y = (N = window).startLiveVoiceCall) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", f, () => {
    var y, N;
    return (y = (N = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", _, () => {
    var y, N;
    return (y = (N = window).toggleHeaderMore) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", u, () => {
    var y, N;
    return (y = (N = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", m, () => {
    var y, N;
    return (y = (N = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", b, () => {
    var y, N;
    return (y = (N = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", q, () => {
    var y, N;
    return (y = (N = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", W, () => {
    var y, N;
    return (y = (N = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", G, () => {
    var y, N;
    return (y = (N = window).toggleComposerMore) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", de, () => {
    var y, N;
    return (y = (N = window).openKnowledgeModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", fe, () => {
    var y, N;
    return (y = (N = window).openTTSStudioModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", se, () => {
    var y, N;
    return (y = (N = window).openDailyBriefing) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", _e, () => {
    var y, N;
    return (y = (N = window).openLiveTranslateModal) === null || y === void 0 ? void 0 : y.call(N);
  }), L("click", Q, () => {
    var y, N;
    return (y = (N = window).openCloudSyncModal) === null || y === void 0 ? void 0 : y.call(N);
  }), J(e, r), wn();
}
Jn(["click"]);
var Ia = class {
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
function fv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let r;
  for (; r = n.exec(e); ) t.push(r[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Na(e) {
  const t = fv(String(e));
  let n = 0;
  const r = () => t[n], i = () => t[n++];
  function l() {
    const p = r();
    if (p === "(") {
      i();
      const g = c();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return g;
    }
    if (p === void 0 || !/^[0-9.]+$/.test(p)) throw new Error(`Token lạ: ${p}`);
    i();
    const f = Number(p);
    if (!Number.isFinite(f)) throw new Error("Số không hợp lệ");
    return f;
  }
  function s() {
    return r() === "-" ? (i(), -s()) : r() === "+" ? (i(), s()) : a();
  }
  function a() {
    const p = l();
    return r() === "^" ? (i(), Math.pow(p, s())) : p;
  }
  function o() {
    let p = s();
    for (; r() === "*" || r() === "/" || r() === "%"; ) {
      const f = i(), g = s();
      f === "*" ? p *= g : f === "/" ? p /= g : p %= g;
    }
    return p;
  }
  function c() {
    let p = o();
    for (; r() === "+" || r() === "-"; ) {
      const f = i(), g = o();
      p = f === "+" ? p + g : p - g;
    }
    return p;
  }
  const v = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return v;
}
function La(e = {}) {
  const t = new Ia();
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
      value: Na(n)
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
  ToolRegistry: Ia,
  createDefaultRegistry: La,
  safeCalc: Na
});
function Al(e = []) {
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
function Oa(e) {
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
async function Ra(e = {}) {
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
  const o = typeof r.list == "function" ? r.list() : [], c = s || Al(o), v = [];
  let p = [
    ...a,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), f = 0;
  for (let _ = 1; _ <= Math.max(1, i); _++) {
    const w = `${c}

${p}`;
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
    const m = Oa(u);
    if (!m) {
      if (f++, p += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, f >= 2) return {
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
    f = T.ok ? 0 : f + 1;
    const x = {
      step: _,
      tool: b,
      args: m.arguments || {},
      ok: !!T.ok,
      result: T.ok ? T.result : T.error
    };
    if (v.push(x), l == null || l(x, { goal: t }), p += `
Kết quả công cụ [${b}]: ${JSON.stringify(T).slice(0, 4e3)}`, f >= 3) return {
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
  buildSystemPrompt: Al,
  extractJsonAction: Oa,
  runAgent: Ra,
  ...window.JarvisAgent || {}
});
var qa = "jarvis_mcp_servers";
function Cl() {
  try {
    const e = localStorage.getItem(qa), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function ja(e) {
  try {
    return localStorage.setItem(qa, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function hv(e = {}) {
  const { getClient: t } = e, n = Cl();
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
  loadMcpServers: Cl,
  saveMcpServers: ja,
  createMcpHandlers: hv
});
function hs(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? kn(Sc, { target: t }) : null;
}
function ps(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? kn(Kc, { target: t }) : null;
}
function _s(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? kn(cv, { target: t }) : null;
}
function gs(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? kn(dv, { target: t }) : null;
}
function ms(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = kn(iv, { target: t }), r = () => {
    t.style.setProperty("--panel-width", ve.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", ve.state.rightPanelOpen), t.setAttribute("aria-hidden", ve.state.rightPanelOpen ? "false" : "true");
  };
  return r(), Ba(r), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const r = document.getElementById("btn-toggle-side-panel");
    if (!r) return;
    const i = () => {
      const l = ve.state.rightPanelOpen;
      r.setAttribute("aria-pressed", l ? "true" : "false"), r.classList.toggle("active", l);
    };
    r.addEventListener("click", () => ve.toggleRightPanel()), Ba(i), i();
  };
  window.__jarvisIslandReady = !1, window.appConfirm = (r) => cs("confirm", String(r != null ? r : "")).then((i) => i === !0), window.appPrompt = (r, i) => cs("prompt", String(r != null ? r : ""), i).then((l) => typeof l == "string" ? l : null), window.JarvisUI = {
    toggleRightPanel: () => ve.toggleRightPanel(),
    setRightPanelOpen: (r) => ve.setRightPanelOpen(r),
    setRightPanelWidth: (r) => ve.setRightPanelWidth(r),
    setPanelTab: (r) => ve.setPanelTab(r),
    setComposerSending: (r) => ve.setComposerSending(r),
    pushAgentTrace: (r) => ve.pushAgentTrace(r),
    clearAgentTrace: () => ve.clearAgentTrace(),
    getSnapshot: () => Oc()
  }, window.mountJarvisIsland = hs, window.mountJarvisComposer = ps, window.mountJarvisSidePanel = ms, window.mountJarvisSidebar = _s, window.mountJarvisChatView = gs;
  const e = La({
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
    runAgent: (r) => Ra({
      registry: e,
      ...r
    }),
    systemPrompt: () => Al(e.list()),
    mcpServers: () => Cl(),
    setMcpServers: (r) => ja(r)
  };
  const t = () => {
    const r = [
      ["Island", () => {
        document.getElementById("svelte-root") && hs();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && _s();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && gs();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && ps();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && ms();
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
  gs as mountJarvisChatView,
  ps as mountJarvisComposer,
  hs as mountJarvisIsland,
  ms as mountJarvisSidePanel,
  _s as mountJarvisSidebar
};
