var sa = Array.isArray, Ql = Array.prototype.indexOf, Wn = Array.prototype.includes, Qi = Array.from, Ha = Object.keys, Yi = Object.defineProperty, un = Object.getOwnPropertyDescriptor, Yl = Object.getOwnPropertyDescriptors, Is = Object.prototype, Zl = Array.prototype, la = Object.getPrototypeOf, Ja = Object.isExtensible, hn = () => {
};
function eo(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ls() {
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
function to(e, t) {
  if (ci(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (ci(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function no(e) {
  var t = to(e, "string");
  return ci(t) == "symbol" ? t : t + "";
}
function ie(e, t, n) {
  return (t = no(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var vr, Ud = 1 << 24, Mt = 1024, Ct = 2048, We = 4096, oa = 8192, Ns = 16384, ca = 32768, qr = 1 << 25, Zi = 65536, Xd = 1 << 17, Qd = 1 << 18, Fn = 1 << 19, io = 1 << 20, pn = 1 << 25, za = 1 << 21, ua = 1 << 22, mn = 1 << 23, ro = 1 << 27, kn = 1 << 26, $i = /* @__PURE__ */ Symbol("$state"), Bs = /* @__PURE__ */ Symbol("component"), ao = /* @__PURE__ */ Symbol("legacy props"), so = /* @__PURE__ */ Symbol("proxy path"), jr = /* @__PURE__ */ Symbol("attributes"), Dr = /* @__PURE__ */ Symbol("class"), lo = /* @__PURE__ */ Symbol("style"), Ei = /* @__PURE__ */ Symbol("text"), li = /* @__PURE__ */ Symbol("form reset");
var Gr = new class extends Error {
  constructor(...t) {
    super(...t), ie(this, "name", "StaleReactionError"), ie(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), oo = !!(!((vr = globalThis.document) === null || vr === void 0) && vr.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var co = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Zt = {}, Ie = /* @__PURE__ */ Symbol("uninitialized");
function uo() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function vo(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function er(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function fo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var X = !1;
function ot(e) {
  X = e;
}
var se;
function Ye(e) {
  if (e === null)
    throw er(), Zt;
  return se = e;
}
function tr() {
  return Ye(/* @__PURE__ */ It(se));
}
function k(e) {
  if (X) {
    if (/* @__PURE__ */ It(se) !== null)
      throw er(), Zt;
    se = e;
  }
}
function me(e = 1) {
  if (X) {
    for (var t = e, n = se; t--; ) n = /* @__PURE__ */ It(n);
    se = n;
  }
}
function Bi(e = !0) {
  for (var t = 0, n = se; ; ) {
    if (Lt(n) === 8) {
      var i, r = (i = Sn(n)) !== null && i !== void 0 ? i : "";
      if (r === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
    }
    var a = /* @__PURE__ */ It(n);
    e && ka(n), n = a;
  }
}
function da(e) {
  var t;
  if (!e || Lt(e) !== 8)
    throw er(), Zt;
  return (t = Sn(e)) !== null && t !== void 0 ? t : "";
}
function Os(e) {
  return e === this.v;
}
function Rs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function qs(e) {
  return !Rs(e, this.v);
}
function js(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function ho(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function po(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function go() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function _o(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function mo() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function bo() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ds() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function yo() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function wo() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function ko() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function xo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var oe = !1, va = !1;
var xe = !1;
var So = [];
function To(e, t = !1, n = !1) {
  return Mi(e, /* @__PURE__ */ new Map(), "", So, null, n);
}
function Mi(e, t, n, i, r = null, a = !1) {
  if (typeof e == "object" && e !== null) {
    var s = t.get(e);
    if (s !== void 0) return s;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (sa(e)) {
      var l = Array(e.length);
      t.set(e, l), r !== null && t.set(r, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Mi(c, t, n, i, null, a));
      }
      return l;
    }
    if (la(e) === Is) {
      l = {}, t.set(e, l), r !== null && t.set(r, l);
      for (var d of Object.keys(e)) l[d] = Mi(e[d], t, n, i, null, a);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !a) return Mi(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (p) {
    return e;
  }
}
var vn = [];
function Gs() {
  var e = vn;
  vn = [], eo(e);
}
function en(e) {
  if (vn.length === 0 && !oi) {
    var t = vn;
    queueMicrotask(() => {
      t === vn && Gs();
    });
  }
  vn.push(e);
}
function $o() {
  for (; vn.length > 0; ) Gs();
}
var Eo = ~(Ct | We | Mt);
function ze(e, t) {
  e.f = e.f & Eo | t;
}
function _i(e) {
  (e.f & 512) !== 0 || e.edges === null ? ze(e, Mt) : ze(e, We);
}
var Ae = null;
function Jn(e) {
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
    l: va && !t ? {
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
    for (var i of n) cl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ae = t.p, 0)
    var r;
  return fa(e);
}
function fa(e = {}) {
  return Yi(e, Bs, { value: !0 }), e;
}
function mi() {
  return !va || Ae !== null && Ae.l === null;
}
var $ = null;
function Ks(e) {
  $ = e;
}
var Oi = 0, Ci = [];
function zt(e) {
  var t = $;
  return $ = e, Oi += 1, X && e !== null && (ot(!1), Ci.push(Oi)), t;
}
function Wt(e) {
  Ci[Ci.length - 1] === Oi && (Ci.pop(), ot(!0)), Oi -= 1, $ = e;
}
function Hs(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function ha(e, t) {
  Hs(e, t), t.add(e);
}
function Q(e, t, n) {
  Hs(e, t), t.set(e, n);
}
function I(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function ae(e, t, n) {
  return e.set(I(e, t), n), n;
}
function f(e, t) {
  return e.get(I(e, t));
}
function Mo(e, t, n, i) {
  var r = ee, a = t.map(mi() ? pa : zs);
  if (!oe) {
    i(a);
    return;
  }
  var s = e.filter((d) => !d.settled);
  if (s.length > 0) {
    var l = Co(), o = Js();
    (s.length === 1 ? s[0].promise : Promise.all(s.map((d) => d.promise))).then(() => {
      if ((r.f & 16384) === 0) {
        l(s[0].run.get_batch());
        try {
          c();
        } catch (d) {
          $t(d, r);
        }
        Kr();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        i(a);
        return;
      }
      var d = n.map((h) => /* @__PURE__ */ Io(h)), p = null;
      ar(() => {
        for (var h of d) if (Lo(h)) {
          v(h);
          return;
        }
        p !== null ? R.revalidate_branch(p) : p = it(() => {
          try {
            i([...a, ...d]);
          } catch (_) {
            $t(_, r);
          }
        });
      }, Zi);
    }
  }
}
function Co() {
  var e = ee, t = Y, n = Ae, i = R, r = xe ? $ : null;
  if (0) var a;
  return function(l = i) {
    Pt(e), ct(t), Jn(n), xe && Ks(r), l !== null && (e.f & 16384) === 0 && lt(l).activate();
  };
}
var Ao = !1;
function Kr(e = !0) {
  Ao = !1, Pt(null), ct(null), Jn(null), xe && Ks(null), e && (R == null || R.deactivate());
}
var Po = null;
function Js() {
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
function pa(e) {
  var t = 2 | Ct;
  return ee !== null && (ee.f |= Fn), {
    ctx: Ae,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Os,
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
var wt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Io(e, t, n, i) {
  var r = fi(Ie);
  r.f |= ua;
  var a = /* @__PURE__ */ new Set(), s = Po, l = s && R, o = s && [];
  function c(d = !1) {
    var p = o;
    if (p !== null) {
      o = d ? null : [], d && (l = null);
      for (const h of p) h();
    }
  }
  return yc(() => {
    var d, p = ee, h = Ls();
    try {
      var _ = e();
      if (_ === Ie) return;
      var g = Promise.resolve(_), y = Ne == null ? void 0 : Ne.signal;
      g.then((C) => {
        Kr(), y != null && y.aborted || h.resolve(C);
      }, (C) => {
        Kr(), !(y != null && y.aborted || C === Gr && s === null) && h.reject(C === Gr ? wt : C);
      });
    } catch (C) {
      h.reject(C);
    }
    var u = R, b = Js();
    (d = u.async_deriveds.get(p)) === null || d === void 0 || d.reject(wt), a.add(h), u.async_deriveds.set(p, h);
    const w = (C, E = void 0) => {
      if (o !== null && E !== wt) {
        var S;
        if ((S = l) !== null && S !== void 0 || (l = u), lt(u) !== lt(l)) {
          o.push(() => {
            var z = (p.f & 16384) !== 0 || (u.linked ? u.async_deriveds.get(p) !== h : !lt(u).linked);
            w(C, z ? wt : E);
          });
          return;
        }
      }
      if (b(), a.delete(h), E) {
        if (o !== null && l !== null && (a.size > 0 || E === wt) && lt(l) === lt(u) && lt(u).async_deriveds.get(p) === h) {
          l = null, c();
          return;
        } else if (E === wt) return;
      }
      var D = r.equals(C) && !E && (r.f & 8388608) === 0;
      lt(u).capture(r, E != null ? E : C, D, !!E), s !== null && (s.switch(u), s.continued.push(() => c(!0)), s = null), i == null || i(E), i = void 0;
    };
    h.promise.then(w, (C) => w(null, C || "unknown"));
  }), Ta(() => {
    i == null || i(wt), i = void 0;
    for (const d of a) d.reject(wt);
    o !== null && queueMicrotask(() => c(!0));
  }), r;
}
function Lo(e) {
  var t;
  return ((t = G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v === Ie;
}
// @__NO_SIDE_EFFECTS__
function St(e) {
  const t = /* @__PURE__ */ pa(e);
  return oe || gl(t), t;
}
// @__NO_SIDE_EFFECTS__
function zs(e) {
  const t = /* @__PURE__ */ pa(e);
  return t.equals = qs, t;
}
function No(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Fe(t[n]);
  }
}
function nr(e) {
  var t = ee, n = e.parent;
  if (!Bt && n !== null && e.v !== Ie && (n.f & 24576) !== 0)
    return uo(), _i(e), e.v;
  Pt(n);
  var i = vi;
  try {
    return No(e), wl(e);
  } finally {
    Pt(t);
  }
}
function ui(e) {
  var t = e;
  if (or(t)) {
    var n = ue == null ? void 0 : ue.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Wi(i.deps, i.dv) ? (n.delete(t), Sl(t, i)) : nr(t);
  }
}
function Ri(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Le !== null && (e.f & 512) === 0 && (n = $c(e), n !== void 0))
    return n;
  var i = pi, r = ue, a = G.get(e), s = a != null ? a : e, l = a === void 0 ? (e.f & kn) !== 0 : a.assigned, o = r.get_record(e);
  if (l && !Aa((o != null ? o : e).deps, s.wv)) n = s;
  else if (o !== void 0 && Wi(o.deps, o.dv)) n = o;
  else if (a === void 0 && !l && e.dv !== null && Wi(e.deps, e.dv)) n = e;
  else {
    var c, d;
    nr(e), n = (c = (d = r.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Le !== null && Ec(e, n, i), n;
}
function Bo(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ia(n), n.fn !== null && (n.teardown = hn), La(n), Ea(n);
    }
  }
}
function Ws(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && zn(t);
}
var Fs, De = null, dn = null, R = null, Ai = null, Z = null;
function Hr(e) {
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
function Vs(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var G = null, Se = null, ue = null, Jr = null, Pi = /* @__PURE__ */ new Set(), bn = /* @__PURE__ */ new Set(), oi = !1, di = null, qi = null, Us = 0;
var on = null, fr = 0, Oo = 1, ji = null, zr = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), ri = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), ti = /* @__PURE__ */ new WeakMap(), V = /* @__PURE__ */ new WeakSet(), Ft = class Xs {
  constructor() {
    ha(this, V), ie(this, "id", Oo++), ie(this, "started", !1), ie(this, "linked", !0), ie(this, "prev", null), ie(this, "next", null), ie(this, "async_deriveds", /* @__PURE__ */ new Map()), ie(this, "current", /* @__PURE__ */ new Map()), ie(this, "previous", /* @__PURE__ */ new Map()), ie(this, "records", null), ie(this, "folded", []), Q(this, zr, /* @__PURE__ */ new Map()), Q(this, hr, /* @__PURE__ */ new Map()), Q(this, Qe, /* @__PURE__ */ new Map()), Q(this, Dt, []), Q(this, ri, null), Q(this, Kt, /* @__PURE__ */ new Map()), Q(this, qt, []), Q(this, jn, /* @__PURE__ */ new Set()), Q(this, On, /* @__PURE__ */ new Set()), ie(this, "is_fork", !1), ie(this, "merged", null), ie(this, "merge_requests", /* @__PURE__ */ new Set()), Q(this, pr, !1), Q(this, ti, !1), dn === null ? De = dn = this : (dn.next = this, this.prev = dn), dn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (I(V, this, ai).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!oe) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (I(V, this, ai).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!oe) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || I(V, this, ai).call(this, n)) return !1;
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
      (i & 24576) === 0 && !I(V, this, ai).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, We), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, r = !1, a = null) {
    var s = this.previous.get(t), l = zo(this, t);
    s === void 0 && (s = l == null ? void 0 : l.previous.get(t), s === void 0 && (t.v !== Ie || (t.f & 4194306) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & kn) !== 0
    }), s !== void 0 && this.previous.set(t, s)), Bt ? Vs(t) : s !== void 0 && (Z == null || Z.reverted_values.set(t, s), Z == null || Z.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Ca(),
      e: r,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ua) !== 0
    };
    if (this.current.set(t, o), Ii) {
      var c;
      ((c = jt) !== null && c !== void 0 ? c : jt = /* @__PURE__ */ new Set()).add(t);
    }
    G == null || G.set(t, o), i && lr(), Se == null || Se.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && Wo(t, o), i || (on = null, fr = 0, this.mark(t, Ct, a), on = null, ts && vi.size > 0 && Uo === 0 && Xo());
  }
  deactivate() {
    R = Ai = G = Se = ue = null;
  }
  flush() {
    var t = ir(this.previous);
    try {
      if (I(V, this, Fa).call(this), Pi.size > 0) for (const n of Pi)
        Pi.delete(n), n.linked && !f(ti, n) && I(V, n, Fa).call(n);
    } finally {
      Us = 0, Jr = null, di = null, qi = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    I(V, this, Zs).call(this, f(hr, this));
    for (const n of this.async_deriveds.values()) n.reject(wt);
    I(V, this, Gi).call(this), (t = f(ri, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    oe && (ae(pr, this, !0), I(V, this, Go).call(this), this.linked && this.prev !== null && I(V, this, Ko).call(this));
  }
  increment(t) {
    var n;
    if (oe) {
      var i = (n = f(Qe, this).get(t)) !== null && n !== void 0 ? n : 0;
      f(Qe, this).set(t, i + 1);
    }
  }
  decrement(t) {
    oe && (f(Dt, this).push(t), !f(ti, this) && (ae(ti, this, !0), en(() => {
      ae(ti, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    f(zr, this).set(t, st != null && st.size ? st : null);
  }
  ondiscard(t) {
    f(hr, this).set(t, st != null && st.size ? st : null);
  }
  settled() {
    var t;
    return ((t = f(ri, this)) !== null && t !== void 0 ? t : ae(ri, this, Ls())).promise;
  }
  static ensure() {
    if (R === null) {
      const t = R = new Xs();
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
        if (t.id < this.id && I(V, t, Ys).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !G.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && G.set(n, i);
  }
  get_record(t) {
    for (var n, i = (n = this.records) === null || n === void 0 ? void 0 : n.get(t), r = this.folded.length; i === void 0 && r--; ) {
      var a;
      i = (a = this.folded[r].records) === null || a === void 0 ? void 0 : a.get(t);
    }
    return i;
  }
  mark(t, n, i = null) {
    var r = t.reactions;
    if (r !== null) {
      var a = mi(), s = r.length;
      if (fr += s, fr > 1e5 && on === null && (on = /* @__PURE__ */ new Set()), on !== null) {
        if (on.has(t)) return;
        on.add(t);
      }
      for (var l = 0; l < s; l++) {
        var o = r[l], c = o.f;
        if (!(!a && o === ee)) {
          var d = (c & Ct) === 0;
          if (ts && (c & 131072) !== 0)
            this.is_fork || (d && ze(o, n), vi.add(o));
          else if ((c & 2) !== 0) {
            d && ze(o, n);
            var p = o;
            Se == null || Se.delete(p), this.mark(p, We, i);
          } else if (d) {
            var h = o;
            (c & 16) !== 0 && tt !== null && (ze(h, n), tt.add(h)), i !== null ? (ze(h, n), i.push(h)) : this.schedule(h, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Jr = t, ue !== null && ue !== this && t !== Y) {
      I(V, this, Di).call(this, t, (t.f & 2097152) !== 0 ? n : We);
      return;
    }
    if (Ai !== this && Y === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        I(V, this, Di).call(this, t, We);
        return;
      }
      n = We;
    }
    I(V, this, el).call(this, t, n);
  }
};
Fs = Ft;
function Wa() {
  if (!oe) return !1;
  if (this.is_fork) return !0;
  for (const e of f(Qe, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function ai(e) {
  return f(jn, this).has(e) || (e.f & 33554432) !== 0 && !f(On, this).has(e);
}
function Ro() {
  var e = [];
  for (const r of f(qt, this))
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
  return ae(qt, this, []), e;
}
function Fa() {
  for (var e = this; e !== null; ) e = I(V, e, qo).call(e);
}
function qo() {
  var e;
  if (R = Ai = this, f(Dt, this).length > 0) {
    for (const u of f(Dt, this)) {
      var t, n = (t = f(Qe, this).get(u)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? f(Qe, this).delete(u) : f(Qe, this).set(u, n - 1);
    }
    f(Dt, this).length = 0;
  }
  if (Z == null || Z.derived_cache.clear(), oe && this.started && ji !== this.id && I(V, this, Qs).call(this, this.current.keys()), this.started = !0, ji = this.id, f(Kt, this).size > 0) {
    for (const [u, b] of f(Kt, this)) I(V, this, el).call(this, u, b);
    f(Kt, this).clear();
  }
  this.activate();
  for (var i = di = [], r = [], a = qi = []; f(qt, this).length > 0; ) {
    Us++ > 1e3 && (I(V, this, Gi).call(this), Ho());
    for (const u of I(V, this, Ro).call(this)) try {
      I(V, this, jo).call(this, u, i, r);
    } catch (b) {
      throw Wr(u, !0), I(V, this, Wa).call(this) || this.discard(), b;
    }
    if (f(qt, this).length > 0) {
      for (const u of r) f(qt, this).push(u);
      for (const u of i) f(qt, this).push(u);
      r.length = 0, i.length = 0;
    }
  }
  if (R = null, a.length > 0) {
    var s = Fs.ensure();
    for (const u of a) (u.f & 1024) === 0 && s.schedule(u, We);
  }
  if (di = null, qi = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, lt).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, w) => b.id - w.id);
    if (this.merge_requests.clear(), u.length > 0) {
      I(V, this, Ln).call(this, r), I(V, this, Ln).call(this, i);
      for (var l = this, o = u.length; o--; ) {
        var c = u[o];
        c !== l && (I(V, c, Va).call(c, l), l = c);
      }
      return l;
    }
  }
  if (I(V, this, Wa).call(this)) {
    I(V, this, Ln).call(this, r), I(V, this, Ln).call(this, i);
    for (const u of f(jn, this)) Wr(u);
    return a.length > 0 ? R : null;
  }
  const d = I(V, this, Do).call(this);
  if (d)
    return I(V, this, Ln).call(this, r), I(V, this, Ln).call(this, i), I(V, d, Va).call(d, this), d;
  if (oe && bn.size > 0)
    for (const u of bn) u.is_ready(this) && (u.reveal(), u.queue_effects(i));
  I(V, this, tl).call(this, !0), I(V, this, Zs).call(this, f(zr, this));
  var p = Ii, h = jt;
  try {
    Ii = !0;
    var _ = Xa(r);
    xe && Ua !== null && Ua(), Xa(i, _);
  } finally {
    Ii = p, jt = h;
  }
  (e = f(ri, this)) === null || e === void 0 || e.resolve();
  var g = R;
  if (f(Qe, this).size === 0 && (f(qt, this).length === 0 || g !== null) && I(V, this, Gi).call(this), oe && this.commit_writes(), g !== null && Z !== null)
    for (const [u, b] of Z.reverted_values) {
      var y;
      ((y = g.previous.get(u)) === null || y === void 0 ? void 0 : y.wv) !== b.wv && Z.reverted_values.delete(u);
    }
  return g;
}
function Qs(e) {
  if (oe) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const s of t) {
      var i = s.reactions;
      if (i !== null)
        for (const l of i) {
          var r = l.f;
          if ((r & 2) !== 0) {
            (r & 1024) !== 0 && ze(l, We), t.add(l);
            continue;
          }
          var a = l;
          n.has(a) || (n.add(a), (r & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, We));
        }
    }
  }
}
function jo(e, t, n) {
  e.f ^= Mt;
  for (var i = e.first; i !== null; ) {
    var r = i.f, a = (r & 96) !== 0;
    if (!(a && (r & 1024) !== 0 || (r & 139264) !== 0 || I(V, this, ai).call(this, i)) && i.fn !== null) {
      a ? i.f ^= Mt : (r & 4) !== 0 ? t.push(i) : oe && (r & 16777224) !== 0 ? n.push(i) : or(i) && zn(i);
      var s = i.first;
      if (s !== null) {
        i = s;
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
function Do() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && I(V, this, Ys).call(this, e)) return e;
  return null;
}
function Ys(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Va(e) {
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
    var n, i, r, a = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (r = e.records) === null || r === void 0 || r.delete(o), Fi(o, a);
  }
  if (e.async_deriveds.clear(), f(Qe, e).size > 0) {
    for (const [o, c] of f(Qe, e)) {
      var s;
      f(Qe, this).set(o, ((s = f(Qe, this).get(o)) !== null && s !== void 0 ? s : 0) + c);
    }
    f(Qe, e).clear();
  }
  if (f(Dt, e).length > 0) {
    for (const o of f(Dt, e)) f(Dt, this).push(o);
    f(Dt, e).length = 0;
  }
  if (f(Kt, e).size > 0) {
    for (const [o, c] of f(Kt, e)) I(V, this, Di).call(this, o, c);
    f(Kt, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, I(V, e, Gi).call(e);
}
function Di(e, t) {
  (t === 2048 || f(Kt, this).get(e) !== 2048) && f(Kt, this).set(e, t);
}
function Ln(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (Ct | We);
    i !== 0 && (I(V, this, Di).call(this, n, n.dv === null ? We : i), ze(n, Mt));
  }
}
function Go() {
  if (oe) {
    for (let r = De; r !== null; r = r.next)
      if (r !== this) {
        var e = r.id < this.id, t = [];
        for (const [a, s] of this.current) {
          var n = r.current.get(a);
          if (n !== void 0)
            if (e && s.v !== n.v && !n.async) r.current.set(a, s);
            else continue;
          t.push(a);
        }
        if (!(!r.started || r.current.size === 0)) {
          var i = !0;
          for (const a of r.current.keys()) if (!this.current.has(a)) {
            i = !1;
            break;
          }
          i && e ? r.discard() : t.length > 0 && (I(V, r, Qs).call(r, t), Pi.add(r));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Zs(e) {
  cr(() => {
    for (const [n, i] of e) {
      if (i === null) {
        n(this);
        continue;
      }
      var t = ir();
      for (const [r, a] of i) t.reverted_values.has(r) && t.reverted_values.set(r, a);
      try {
        n(this);
      } finally {
        Z = t.parent;
      }
    }
  }), e.clear();
}
function el(e, t) {
  (e.f & 2048) === 0 && ze(e, t), f(qt, this).push(e);
}
function tl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [a, s] of t) {
      if ((a.f & 16386) === 0) {
        var n = (a.f & 4194304) !== 0 && Vr(s) && !Vr(a);
        if (e && !n && (Sl(a, s), (a.f & 4194304) !== 0))
          for (let l = De; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(a))) {
              var r;
              (r = l.async_deriveds.get(a)) === null || r === void 0 || r.reject(wt);
            }
          }
        Lc(a);
      }
      Fi(a, s);
    }
  }
}
function Ko() {
  if (oe) {
    var e = this.prev, t = De;
    e.next = this.next, this.next === null ? dn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = De = this, this.id = t.id - 1;
  }
}
function Gi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? De = t : e.next = t, t === null ? dn = e : t.prev = e, this.linked = !1, I(V, this, tl).call(this);
  }
}
var Ua = null;
function ga(e) {
  var t = oi, n = ue !== R ? ue : null;
  oi = !0;
  try {
    var i;
    for (e && (ga(), i = e()); ; ) {
      if ($o(), R === null) return i;
      R.flush();
    }
  } finally {
    oi = t, ue = n;
  }
}
function Ho() {
  if (0) {
    var e;
    for (const i of R.current.keys()) {
      var t;
      for (const [r, a] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    mo();
  } catch (i) {
    $t(i, Jr);
  }
}
var Ii = !1, jt = null, tt = null, st = null;
function Jo(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Xa(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var r = e[i++];
    if ((r.f & 24576) === 0 && !(R != null && R.is_skipped(r)) && !Jo(r) && or(r)) {
      tt = /* @__PURE__ */ new Set();
      var a = hi;
      if (zn(r), r.edges === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && dl(r), (tt == null ? void 0 : tt.size) > 0) {
        var s = Z;
        t !== null && ir(t);
        var l = st;
        st = new Map(t);
        try {
          for (const d of tt) {
            if ((d.f & 24576) !== 0 || R != null && R.is_skipped(d)) continue;
            const p = [d];
            let h = d.parent;
            for (; h !== null; )
              tt.has(h) && (tt.delete(h), p.push(h)), h = h.parent;
            for (let _ = p.length - 1; _ >= 0; _--) {
              const g = p[_];
              (g.f & 24576) !== 0 || R != null && R.is_skipped(g) || zn(g);
            }
          }
        } finally {
          st = l, tt == null || tt.clear(), Z = s;
        }
      }
      if (hi !== a && R !== null && jt !== null) for (const d of jt) {
        var o = R.current.get(d);
        if (o !== void 0 && o.wv > a) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(d, o);
        }
      }
    }
    jt == null || jt.clear();
  }
  return tt = null, t;
}
function zo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Wo(e, t) {
  lr(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= kn, _i(e));
}
function Fo(e) {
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
    ze(e, Mt);
    for (var n = e.first; n !== null; )
      Wr(n, t), n = n.next;
  }
}
function Qa(e, t) {
  return e.label = t, Vo(e.v, t), e;
}
function Vo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[so];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var vi = /* @__PURE__ */ new Set();
var Uo = 0;
function fi(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Os,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const n = fi(e, t);
  return gl(n), n;
}
// @__NO_SIDE_EFFECTS__
function _a(e, t = !1, n = !0) {
  const i = fi(e);
  if (t || (i.equals = qs), va && n && Ae !== null && Ae.l !== null) {
    var r, a;
    ((a = (r = Ae.l).s) !== null && a !== void 0 ? a : r.s = []).push(i);
  }
  return i;
}
function Li(e) {
  Y !== null && (!vt || (Y.f & 131072) !== 0) && mi() && (Y.f & 4325394) !== 0 && (pt === null || !pt.has(e)) && ko();
}
function O(e, t, n = !1) {
  return Li(e), Qt(e, t, n);
}
function Qt(e, t, n = !1) {
  let i = n ? xt(t) : t;
  return Ki(e, i, qi);
}
function Ki(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, r = G == null ? void 0 : G.get(e);
  if (!i || r !== void 0 && (r.e || !e.equals.call(r, t))) {
    var a = Ft.ensure();
    if ((e.f & 67110914) === 2050 && nr(e), a.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ee !== null))
      var s, l, o;
    mi() && ee !== null && (ee.f & 1024) !== 0 && (ee.f & 96) === 0 && (at === null ? Sc([e]) : at.push(e));
  } else Bt && Vs(e);
  return t;
}
function Xo() {
  Fo(Qo);
}
function Qo() {
  for (const e of vi) {
    (e.f & 1024) !== 0 && ze(e, We);
    let t;
    try {
      t = or(e);
    } catch (n) {
      t = !0;
    }
    t && zn(e);
  }
  vi.clear();
}
function Ya(e) {
  Qt(e, e.v + 1);
}
var Yo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function gr(e) {
  var t;
  return ((t = G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v;
}
function Za(e) {
  var t, n = Bt && e.wv <= sr ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v;
}
function xt(e) {
  if (typeof e != "object" || e === null || $i in e || Bs in e) return e;
  const t = la(e);
  if (t !== Is && t !== Zl) return e;
  var n = /* @__PURE__ */ new Map(), i = sa(e), r = /* @__PURE__ */ le(0), a = null, s = gn, l = (h) => {
    if (gn === s) return h();
    var _ = Y, g = gn;
    ct(null), as(s);
    var y = h();
    return ct(_), as(g), y;
  };
  i && n.set("length", /* @__PURE__ */ le(e.length, a));
  var o = "";
  let c = !1;
  function d(h) {
    if (!c) {
      c = !0, o = h, Qa(r, `${o} version`);
      for (const [_, g] of n) Qa(g, Zo(o, _));
      c = !1;
    }
  }
  var p = (h, _) => l(() => {
    var g = _ != null && _.writable ? _.value : Ie, y = /* @__PURE__ */ le(g, a);
    try {
      y.v = xt(g);
    } catch (u) {
    }
    return y;
  });
  return new Proxy(e, {
    defineProperty(h, _, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && yo(), Li(r);
      var y = n.get(_);
      return y === void 0 ? l(() => {
        var u = /* @__PURE__ */ le(g.value, a);
        return n.set(_, u), u;
      }) : Qt(y, g.value, !0), !0;
    },
    deleteProperty(h, _) {
      Li(r);
      var g = n.get(_);
      return g === void 0 && _ in h && (g = p(_, un(h, _)), n.set(_, g)), g !== void 0 && (Qt(g, Ie), Ya(r)), !0;
    },
    get(h, _, g) {
      var y;
      if (_ === $i) return e;
      var u = n.get(_), b = _ in h;
      if (u === void 0 && (!b || !((y = un(h, _)) === null || y === void 0) && y.writable) && (u = l(() => {
        var C = xt(b ? h[_] : Ie), E = /* @__PURE__ */ le(C, a);
        return E;
      }), n.set(_, u)), u !== void 0) {
        var w = v(u);
        return w === Ie ? void 0 : w;
      }
      return Reflect.get(h, _, g);
    },
    getOwnPropertyDescriptor(h, _) {
      var g;
      (g = this.has) === null || g === void 0 || g.call(this, h, _);
      var y = Reflect.getOwnPropertyDescriptor(h, _), u = n.get(_);
      if (u !== void 0) {
        var b = v(u);
        if (b === Ie) return;
        if (y && "value" in y) y.value = b;
        else return {
          enumerable: !0,
          configurable: !0,
          value: b,
          writable: !0
        };
      }
      return y;
    },
    has(h, _) {
      var g;
      if (_ === $i) return !0;
      var y = n.get(_), u = y === void 0 && Reflect.has(h, _);
      return y !== void 0 || (ee !== null || Y !== null) && (!u || !((g = un(h, _)) === null || g === void 0) && g.writable) ? (y === void 0 && (y = l(() => {
        var b = u ? xt(h[_]) : Ie, w = /* @__PURE__ */ le(b, a);
        return w;
      }), n.set(_, y)), v(y) !== Ie) : u;
    },
    set(h, _, g, y) {
      Li(r);
      var u = n.get(_), b = _ in h;
      if (i && _ === "length") for (var w = g; w < gr(u); w += 1) {
        var C = n.get(w + "");
        C === void 0 && w in h && (C = p(w + "", un(h, w)), n.set(w + "", C)), C !== void 0 && Qt(C, Ie);
      }
      var E = un(h, _);
      if (u === void 0)
        (!b || E != null && E.writable) && (u = p(_, E), Qt(u, xt(g)), n.set(_, u));
      else {
        b = gr(u) !== Ie;
        var S = l(() => xt(g));
        Qt(u, S);
      }
      if (E != null && E.set && E.set.call(y, g), !b) {
        if (i && typeof _ == "string") {
          var D = n.get("length"), z = Number(_);
          Number.isInteger(z) && z >= gr(D) && Qt(D, z + 1);
        }
        Ya(r);
      }
      return !0;
    },
    ownKeys(h) {
      v(r);
      var _ = Reflect.ownKeys(h).filter((u) => {
        var b = n.get(u);
        return b === void 0 || Za(b) !== Ie;
      });
      for (var [g, y] of n) Za(y) !== Ie && !(g in h) && _.push(g);
      return _;
    },
    setPrototypeOf() {
      wo();
    }
  });
}
function Zo(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : Yo.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var es, ec;
var nl = Ds, il = Ds;
function tc() {
  if (es === void 0) {
    es = window, ec = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    nl = un(t, "firstChild").get, il = un(t, "nextSibling").get, Ja(e) && (e[Dr] = void 0, e[jr] = null, e[lo] = void 0, e.__e = void 0), Ja(n) && (n[Ei] = void 0);
  }
}
function Hi() {
  return $ ? $.createText("") : document.createTextNode("");
}
function yn() {
  return $ ? $.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
  return $ ? $.getFirstChild(e) : nl.call(e);
}
// @__NO_SIDE_EFFECTS__
function It(e) {
  return $ ? $.getNextSibling(e) : il.call(e);
}
function T(e, t) {
  if (!X) return /* @__PURE__ */ Jt(e);
  var n = /* @__PURE__ */ Jt(se);
  if (n === null) n = gt(se, Hi());
  else if (t && Lt(n) !== 3) {
    var i = Hi();
    return xn(n, i), Ye(i), i;
  }
  return t && ya(n), Ye(n), n;
}
function At(e, t = !1) {
  if (!X) {
    var n = /* @__PURE__ */ Jt(e);
    return ic(n) && Sn(n) === "" ? /* @__PURE__ */ It(n) : n;
  }
  if (t) {
    if (Lt(se) !== 3) {
      var i = Hi();
      return se && xn(se, i), Ye(i), i;
    }
    ya(se);
  }
  return se;
}
function pe(e, t = !1) {
  if (!X) return /* @__PURE__ */ Jt(e);
  var n = T(e, t);
  return k(e), n;
}
function m(e, t = 1, n = !1) {
  let i = X ? se : e;
  for (var r; t--; )
    r = i, i = /* @__PURE__ */ It(i);
  if (!X) return i;
  if (n) {
    if (Lt(i) !== 3) {
      var a = Hi();
      return i === null ? r && rc(r, a) : xn(i, a), Ye(a), a;
    }
    ya(i);
  }
  return Ye(i), i;
}
function ma(e) {
  if ($) {
    for (var t = $.getFirstChild(e); t !== null; ) {
      var n = $.getNextSibling(t);
      $.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function rl() {
  return !oe && st === null ? !1 : (ee.f & ca) !== 0;
}
function al(e, t, n) {
  return $ ? $.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function wn() {
  return $ ? $.createFragment() : document.createDocumentFragment();
}
function nc(e = "") {
  return $ ? $.createComment(e) : document.createComment(e);
}
function ba(e, t, n = "") {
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
function ya(e) {
  if ($ || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Lt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ic(e) {
  return $ ? !!e && Lt(e) === 8 : e instanceof Comment;
}
function Lt(e) {
  if (e != null) {
    if ($) {
      const t = $.getNodeType(e);
      return co[t];
    }
    return e.nodeType;
  }
}
function wa(e) {
  return $ ? "" : e.nodeName;
}
function sl(e) {
  return $ ? $.getLastChild(e) : e.lastChild;
}
function ll(e) {
  return $ ? $.getParent(e) : e.parentNode;
}
function gt(e, t) {
  return $ ? ($.insert(e, t, null), t) : e.appendChild(t);
}
function xn(e, t) {
  if ($) {
    var n = $.getParent(e);
    $.insert(n, t, e);
    return;
  }
  e.before(t);
}
function rc(e, t) {
  if ($) {
    var n = $.getParent(e), i = $.getNextSibling(e);
    $.insert(n, t, i);
    return;
  }
  e.after(t);
}
function ka(e) {
  if ($) {
    $.remove(e);
    return;
  }
  e.remove();
}
function ac(e, t) {
  return $ ? ($.remove(t), t) : e.removeChild(t);
}
function sc(e, t) {
  if ($) {
    $.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Sn(e) {
  return $ ? $.getText(e) : e.nodeValue;
}
function xa(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function lc(e, t) {
  if ($) {
    xa($, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function oc(e, t) {
  if ($) {
    xa($, e, "checked", t);
    return;
  }
  e.checked = t;
}
function rr(e, t) {
  return $ ? $.getAttribute(e, t) : e.getAttribute(t);
}
function Sa(e, t) {
  if ($) {
    $.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Fr(e, t) {
  return $ ? $.hasAttribute(e, t) : e.hasAttribute(t);
}
function cc(e, t) {
  $ && js("innerHTML"), e.innerHTML = t;
}
function uc(e, t) {
  return $ && js("importNode"), document.importNode(e, t);
}
function ol(e, t, n, i) {
  if ($) {
    $.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function dc(e, t, n, i) {
  if ($) {
    $.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function vc(e, t, n) {
  e.classList.toggle(t, n);
}
function fc(e) {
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
function hc(e) {
  ee === null && (Y === null && _o(e), go()), Bt && po(e);
}
function pc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Nt(e, t) {
  var n = ee;
  n !== null && (n.f & 8192) !== 0 && (e |= oa);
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
    r: $
  }, r = i;
  if ((e & 4) !== 0)
    di !== null ? di.push(i) : Ft.ensure().schedule(i, Ct);
  else if (t !== null) {
    try {
      zn(i);
    } catch (l) {
      throw Fe(i), l;
    }
    r.edges === null && r.teardown === null && r.nodes === null && r.first === r.last && (r.f & 524288) === 0 && (r = r.first, (e & 16) !== 0 && (e & 65536) !== 0 && r !== null && (r.f |= Zi));
  }
  if (r !== null && (r.parent = n, n !== null && pc(r, n), Y !== null && (Y.f & 2) !== 0 && (e & 64) === 0)) {
    var a, s = Y;
    ((a = s.effects) !== null && a !== void 0 ? a : s.effects = []).push(r);
  }
  return i;
}
function gc() {
  return Y !== null && !vt;
}
function Ta(e) {
  const t = Nt(8, null);
  return ze(t, Mt), t.teardown = e, t;
}
function qe(e) {
  hc("$effect");
  var t = ee.f;
  if (!Y && (t & 32) !== 0 && Ae !== null && !Ae.i) {
    var n, i = Ae;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return cl(e);
}
function cl(e) {
  return Nt(4 | io, e);
}
var ts = !1;
function _c(e) {
  Ft.ensure();
  const t = Nt(64 | Fn, e);
  return () => {
    Fe(t);
  };
}
function mc(e) {
  Ft.ensure();
  const t = Nt(64 | Fn, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? Vn(t, () => {
      Fe(t), i(void 0);
    }) : (Fe(t), i(void 0));
  });
}
function bc(e) {
  return Nt(4, e);
}
function yc(e) {
  return Nt(ua | Fn, e);
}
function $a(e, t = 0) {
  return Nt(8 | t, e);
}
function ge(e, t = [], n = [], i = []) {
  Mo(i, t, n, (r) => {
    Nt(8, () => {
      e(...r.map(v));
    });
  });
}
function ar(e, t = 0) {
  var n = Nt(16 | t, e);
  return n;
}
function it(e) {
  return Nt(32 | Fn, e);
}
function ul(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Bt, i = sr, r = Z, a = Y;
    rs(!0), ct(null);
    try {
      t.call(null);
    } catch (s) {
      $t(s, e.parent);
    } finally {
      rs(n, i), Hr(r), ct(a);
    }
  }
}
function Ea(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ia(n);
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
  var n = !1, i = xe ? zt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (kc(e.nodes.start, e.nodes.end), n = !0), e.f |= qr, Ea(e, t && !n), La(e);
    var r = e.nodes && e.nodes.t;
    if (r !== null) for (const s of r) s.stop();
    ul(e);
  } finally {
    xe && Wt(i);
  }
  e.f ^= qr, e.f |= Ns;
  var a = e.parent;
  a !== null && a.first !== null && dl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function kc(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ It(e);
    ka(e), e = n;
  }
}
function dl(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function Vn(e, t, n = !0) {
  var i = [];
  e.f |= 256, vl(e, i, !0);
  var r = () => {
    n && Fe(e), t && t();
  }, a = i.length;
  if (a > 0) {
    var s = Z, l = () => {
      if (!--a) {
        var c = Z;
        try {
          s && (s.derived_cache.clear(), Hr(s)), r();
        } finally {
          s && Hr(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else r();
}
function vl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= oa;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var r = e.first; r !== null; ) {
      var a = r.next;
      if ((r.f & 64) === 0) {
        var s = (r.f & 65536) !== 0 || (r.f & 32) !== 0 && (e.f & 16) !== 0;
        vl(r, t, s ? n : !1);
      }
      r = a;
    }
  }
}
function Ji(e) {
  e.f &= -257, fl(e, !0);
}
function fl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= oa;
    var i = oe && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && Ft.ensure().schedule(e, We);
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & 65536) !== 0 || (r.f & 32) !== 0;
      fl(r, s ? t : !1), r = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Ma(e, t) {
  if (e.nodes) {
    var n = xe ? zt(e.r) : null;
    try {
      for (var i = e.nodes.start, r = e.nodes.end; i !== null; ) {
        var a = i === r ? null : /* @__PURE__ */ It(i);
        gt(t, i), i = a;
      }
    } finally {
      xe && Wt(n);
    }
  }
}
var _r = null;
function ns(e) {
  X && /* @__PURE__ */ Jt(e) !== null && ma(e);
}
var is = !1;
function hl() {
  is || (is = !0, ol(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[li]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function zi(e) {
  var t = Y, n = ee;
  ct(null), Pt(null);
  try {
    return e();
  } finally {
    ct(t), Pt(n);
  }
}
function xc(e, t, n, i = n) {
  e.addEventListener(t, () => zi(n));
  const r = e[li];
  r ? e[li] = () => {
    r(), i(!0);
  } : e[li] = () => i(!0), hl();
}
var Bt = !1, sr = 0;
function rs(e, t = hi) {
  Bt = e, sr = t;
}
var pl = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Y = null, vt = !1;
function ct(e) {
  Y = e;
}
var ee = null;
function Pt(e) {
  ee = e;
}
var pt = null;
function gl(e) {
  if (Y !== null && (!oe && (Y.f & 2097152) !== 0 || (Y.f & 2) !== 0)) {
    var t;
    ((t = pt) !== null && t !== void 0 ? t : pt = /* @__PURE__ */ new Set()).add(e);
  }
}
var Te = null, nt = 0, Ht = null, at = null;
function Sc(e) {
  at = e;
}
var hi = 1, fn = 0, gn = fn;
function as(e) {
  gn = e;
}
var Et = 0, Le = null, pi = 0;
function lr() {
  Et !== 0 && (Le == null || Le.clear(), pi++);
}
function Tc() {
  Et = 0, Le = null;
}
function $c(e) {
  if (Le !== null) {
    var t = Le.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Ec(e, t, n) {
  Le !== null && n === pi && Le.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Ca(e = !1) {
  return e || lr(), ++hi;
}
function _l(e) {
  var t;
  return G === null ? (ui(e), e.wv) : (e.f & 2) !== 0 ? Ri(e).wv : ((t = G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Wi(e, t) {
  if (e !== null) {
    if (Et !== 0 && G !== null) {
      var n;
      Et += t.length, Et > 1e5 && ((n = Le) !== null && n !== void 0 || (Le = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (_l(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Aa(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var r = e[i];
    if ((r.f & 2) === 0) {
      if (_l(r) > t) return !0;
      continue;
    }
    var a = r;
    if (G === null ? ui(r) : a = Ri(r), a.wv > t) {
      if (a === r ? (r.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Aa(a.deps, t, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function ml(e) {
  return (e.f & 4194320) !== 0 && (ue == null ? void 0 : ue.get_record(e)) || e;
}
function or(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Aa(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = ml(e), i = n.deps, r = n.dv;
    if (r === null) return !0;
    if (G === null) {
      var a = Et !== 0, s = pi;
      if (a && (Et += r.length, Et > 1e5)) {
        var l;
        if ((l = Le) !== null && l !== void 0 || (Le = /* @__PURE__ */ new Map()), (t & 512) === 0 && Le.get(e) === null) return !1;
      }
      for (var o = 0, c = r.length; o < c; o++) {
        var d = i[o];
        if (ui(d), d.wv !== r[o]) return !0;
      }
      a && (t & 514) === 2 && s === pi && (Le == null || Le.set(e, null));
    } else if (!Wi(i, r)) return !0;
  }
  return (t & 512) !== 0 && ze(e, Mt), !1;
}
function bl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!oe && pt !== null && pt.has(e)))
    for (var r = 0; r < i.length; r++) {
      var a = i[r];
      if ((a.f & 2) !== 0) {
        var s, l = a;
        if ((s = n) !== null && s !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), bl(l, t, n);
      } else t === a && R.schedule(t, n === void 0 ? Ct : We);
    }
}
var Ne = null, _t = !1;
function tn(e) {
  _t && e && zi(() => e.abort(Gr));
}
function Fi(e, t, n = !1) {
  if (!(!_t || !(t != null && t.ac))) {
    for (var i = De; i !== null; i = i.next) {
      var r;
      if (((r = i.records) === null || r === void 0 ? void 0 : r.get(e)) === t && !(n && (i === ue || Pa(R, i)))) return;
    }
    tn(t.ac), t.ac = null;
  }
}
function Mc(e, t) {
  var n, i = R, r = (t & 2) !== 0;
  if (!(r && Bt)) {
    var a = i === null || !i.is_fork;
    Fi(e, ue == null || (n = ue.records) === null || n === void 0 ? void 0 : n.get(e), !0), (r ? G === null || a && Vr(e) : a) && tn(e.ac);
    for (var s = De; s !== null; s = s.next) {
      var l;
      Pa(i, s) && Fi(e, (l = s.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function yl(e) {
  tn(e.ac), e.ac = Ne;
}
function Vr({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function Pa(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (G === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ia(e) {
  if (!_t || (e.f & 134217728) === 0) return !1;
  e.f ^= ro, tn(e.ac), e.ac = null;
  for (var t = De; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (tn(i.ac), i.ac = null);
  }
  return !0;
}
function Cc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ue !== null && ue === R;
}
function wl(e) {
  const t = R;
  var n = Te, i = nt, r = Ht, a = at, s = Y, l = pt, o = Ae, c = vt, d = gn, p = e.f;
  Te = null, nt = 0, Ht = null, at = null, Y = (p & 96) === 0 ? e : null, pt = null, Jn(e.ctx), vt = !1, gn = ++fn;
  var h = Ne;
  Ne = null, _t && (p & 134217728) !== 0 && Mc(e, p);
  try {
    e.f |= za;
    var _ = e.fn, g = _();
    if (e.f |= ca, ss(e, p, g, !1), mi() && at !== null && !vt && (Te !== null || nt > 0) && (e.f & 6146) === 0) for (var y = 0; y < at.length; y++) bl(at[y], e);
    if (s !== null && s !== e) {
      if (fn++, s.deps !== null) for (let w = 0; w < i; w += 1) s.deps[w].rv = fn;
      if (n !== null) for (const w of n) w.rv = fn;
      at !== null && (a === null ? a = at : a.push(...at));
    }
    return g;
  } catch (w) {
    var u = w;
    try {
      u = fc(w);
    } finally {
      ss(e, p, u, u === w);
    }
    return u;
  } finally {
    var b = Ne == null ? void 0 : Ne.signal;
    _t && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if (R !== null) {
        const w = lt(t);
        w !== R && w.linked && !w.is_fork && R.merge_requests.add(w);
      }
    }), e.f ^= za, Te = n, nt = i, Ht = r, at = a, Y = s, pt = l, Jn(o), vt = c, gn = d, Ne = h;
  }
}
function ss(e, t, n, i) {
  var r = e.deps, a = nt + (Te === null ? 0 : Te.length), s = e.dv;
  if ((e.f & 16384) !== 0) {
    tn(Ne);
    return;
  }
  if (_t && Ne !== null && (e.f & 134217728) === 0 && (tn(Ne), Ne = null), (t & 2) !== 0 && Bt) {
    for (var l = 0, o = 0; o < a; o++) {
      var c = o < nt ? r[o] : Te[o - nt];
      l = Math.max(l, Cl(c));
    }
    pl = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & kn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && G === null && De !== null && De.next !== null && xl(e, t), Te === null && G === null && s !== null && a === (r == null ? void 0 : r.length) && e.edges === r && (t & 4194320) === 0) {
    for (var d = 0; d < a; d++) s[d] = r[d].wv;
    s.length !== a && (s.length = a), (t & 2) !== 0 && kl(e, n, i), _t && (e.ac || Ne) && yl(e);
    return;
  }
  Ac(e, t, a, n, i);
}
function kl(e, t, n) {
  var i = e.f & ~kn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ca(!0), i = n ? i | mn : i & ~mn), e.f = i, _i(e);
}
function Ac(e, t, n, i, r) {
  var a = Cc(t);
  if (G !== null && (t & 2) !== 0) {
    var s = G.get(e);
    s !== void 0 && s.wv !== e.wv && (a = !0);
  }
  var l = e.deps, o = l;
  if (Te !== null || nt !== (l == null ? void 0 : l.length)) {
    var c;
    o = nt === 0 ? Te : l.slice(0, nt).concat((c = Te) !== null && c !== void 0 ? c : []);
  }
  for (var d = !a && G === null && e.dv !== null ? e.dv : [], p = 0; p < n; p++) {
    var h = o[p];
    d[p] = Pc(h), G !== null && (t & 2) !== 0 && (d[p] !== h.wv || (h.f & 1026) === 2) && (a = !0);
  }
  d.length !== n && (d.length = n), !a && G !== null && (t & 2) !== 0 && xl(e, t);
  var _ = a || Tl(e), g = gc() && (e.f & 512) !== 0, y = e.edges;
  if (a && y !== null) {
    if (Te !== null) {
      e.edges = y = y.slice();
      for (h of Te) if (!Wn.call(y, h)) {
        var u, b;
        y.push(h), g && ((b = (u = h).reactions) !== null && b !== void 0 ? b : u.reactions = []).push(e);
      }
    }
  } else if (!_ && y === l) {
    if (y !== null) for (p = nt; p < y.length; p++) Vi(e, y[p]);
    if (g && Te !== null) {
      var w, C;
      for (h of Te) ((C = (w = h).reactions) !== null && C !== void 0 ? C : w.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var E, S = new Set(o);
    if (_) for (var D = De; D !== null; D = D.next) {
      var z, q;
      for (h of (z = (q = D.records) === null || q === void 0 || (q = q.get(e)) === null || q === void 0 ? void 0 : q.deps) !== null && z !== void 0 ? z : []) S.add(h);
    }
    var te = _ ? Array.from(S) : o;
    for (h of (E = y) !== null && E !== void 0 ? E : []) S.delete(h) || Vi(e, h);
    if (g) {
      var fe, he;
      for (h of S) ((he = (fe = h).reactions) !== null && he !== void 0 ? he : fe.reactions = []).push(e);
    }
    e.edges = te;
  }
  if (a) {
    var ke, ne = ue;
    ((ke = ne.records) !== null && ke !== void 0 ? ke : ne.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: r,
      wv: Ic(e, ne, i, r),
      ac: Ne
    } : {
      deps: o,
      dv: d,
      ac: Ne
    });
  } else if (e.deps = o, e.dv = d, _t && (e.ac || Ne) && yl(e), (t & 2) !== 0) {
    var x;
    kl(e, i, r), ue == null || (x = ue.records) === null || x === void 0 || x.delete(e);
  }
}
function xl(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, r = _t ? e.ac : null, a = r !== null && R !== null && R.is_fork && !r.signal.aborted, s = De; s !== null; s = s.next) {
      var l;
      if (s !== ue && !(!((l = s.records) === null || l === void 0) && l.has(e)) && (r === null || a || Pa(R, s))) {
        var o, c, d;
        (o = i) !== null && o !== void 0 || (i = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((d = (c = s).records) !== null && d !== void 0 ? d : c.records = /* @__PURE__ */ new Map()).set(e, i);
      }
    }
    a && i !== void 0 && (i.ac = r, e.ac = null);
  }
}
function Pc(e) {
  var t;
  if (G === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Se.get(e);
    return i !== void 0 ? i.wv : (n = Ht == null ? void 0 : Ht.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Ic(e, t, n, i) {
  if (!i) {
    var r = t.get_record(e);
    if (r !== void 0 && !r.e && e.equals.call(r, n)) return r.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Ca(!0);
}
function Sl(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | mn : i.f & ~mn) & ~kn, _i(i);
  }
  _t && tn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Tl(e) {
  for (var t = De; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Lc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Tl(e))) {
    for (var i of t) (n === null || !Wn.call(n, i)) && Vi(e, i);
    e.edges = n;
  }
}
function $l(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  Wn.call(i, t) || i.push(t);
}
function Vi(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = Ql.call(n, e);
    if (i !== -1) {
      var r = n.length - 1;
      r === 0 ? n = t.reactions = null : (n[i] = n[r], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Te === null || !Wn.call(Te, t))) {
    var a = t;
    if ((a.f & 512) !== 0 && (a.f ^= 512, Se == null || Se.delete(a)), a.v !== Ie && _i(a), _t && Ia(a)) {
      var s;
      lr(), ze(a, Ct), a.dv = null;
      for (var l = De; l !== null; l = l.next) (s = l.records) === null || s === void 0 || s.delete(a);
      Se == null || Se.delete(a);
    }
    Bo(a), La(a);
  }
}
function La(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Vi(e, t[n]);
}
function zn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    ze(e, Mt);
    var n = ee;
    ee = e;
    var i = xe ? zt(e.r) : null;
    if (0)
      var r, a, s;
    try {
      (t & 16777232) !== 0 ? wc(e) : Ea(e), ul(e);
      var l = wl(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = hi, 0)
        for (var o of e.edges) ;
    } finally {
      ee = n, xe && Wt(i);
    }
  }
}
async function Nc() {
  if (oe) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), ga();
}
function v(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  _r == null || _r.add(e);
  var r = null;
  if (Y !== null && !vt && !(ee !== null && (ee.f & 16384) !== 0) && (pt === null || !pt.has(e))) {
    i = n && (e.f & 512) === 0 && (Y.f & 512) !== 0;
    var a = Y.deps;
    if ((Y.f & 2097152) !== 0)
      e.rv < fn && (e.rv = fn, Te === null && a !== null && a[nt] === e ? nt++ : Te === null ? Te = [e] : Te.push(e));
    else {
      r = Y;
      var s = Y.edges;
      (s === null || !Wn.call(s, e)) && (Y.edges = s === null ? [e] : [...s, e]), $l(e, Y);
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
  if (Bt) {
    var d = Ml(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var p;
  if (n) {
    var h = e, _ = (h.f & ca) === 0;
    if (i && (h.f |= 512), (t & 512) === 0 && !_ && Et === 0) {
      Et = 1;
      try {
        G === null ? ui(h) : p = Ri(h);
      } finally {
        Tc();
      }
    } else G === null ? ui(h) : p = Ri(h);
    if (p !== void 0 && (h.f & 512) === 0 && Y !== null && !vt && (Y.f & 2097152) !== 0) {
      var g, y = ((g = Ht) !== null && g !== void 0 ? g : Ht = /* @__PURE__ */ new Map()).get(h);
      Ht.set(h, y === void 0 || y === p.wv ? p.wv : -1);
    }
    i && !_ && (Ws(h), El(h));
  } else G !== null && (p = G.get(e));
  if (r !== null && Bc(r, e, p === void 0 ? e.wv : p.wv), p !== void 0 && p !== e) {
    if (p.e) throw p.v;
    return p.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Bc(e, t, n) {
  var i = ml(e), r = i.deps;
  i.dv !== null && (r === null || !Wn.call(r, t)) && (i.deps = r === null ? [t] : [...r, t], i.dv.push(n));
}
function El(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      $l(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ws(t), El(t));
}
function Ml(e) {
  var t, n, i, r = e.wv > sr || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & 2) === 0) return r;
  var a = e, s = (Z != null ? Z : ir()).derived_cache, l = s.get(a);
  if (l !== void 0) return l;
  var o = r != null ? r : G == null ? void 0 : G.get(a), c = o === void 0 ? (a.f & kn) !== 0 : o.assigned, d = o === void 0 && !c ? a.dv : null, p = (t = a.deps) !== null && t !== void 0 ? t : [], h = c || d !== null, _ = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : p.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: a.v,
    wv: a.wv,
    e: (a.f & 8388608) !== 0,
    assigned: (a.f & 67108864) !== 0
  });
  for (var g = 0; h && g < _; g++) {
    var y = Cl(p[g]);
    h = d === null ? y <= o.wv : y === d[g];
  }
  return h ? l = o : (nr(a), l = pl, o.wv < l.wv && !o.e && !l.e && a.equals.call(o, l.v) && (l.wv = o.wv)), s.set(a, l), l;
}
function Cl(e) {
  var t, n;
  return ((t = (n = Ml(e)) !== null && n !== void 0 ? n : G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function cr(e) {
  var t = vt;
  try {
    return vt = !0, e();
  } finally {
    vt = t;
  }
}
var Oc = [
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
], Zd = [
  ...Oc,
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
], Rc = ["touchstart", "touchmove"];
function qc(e) {
  return Rc.includes(e);
}
var jc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], ev = [
  ...jc,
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
], Dn = /* @__PURE__ */ Symbol("events"), Ni = /* @__PURE__ */ Symbol("propagation stopped at"), Al = /* @__PURE__ */ new Set(), Ur = /* @__PURE__ */ new Set();
function Dc(e, t, n, i = {}) {
  var r = $ != null;
  function a(...s) {
    if (r) return zi(() => n == null ? void 0 : n.apply(this, s));
    var l = s[0];
    if (i.capture || Xr.call(t, l), i.capture || l[Ni] !== t) return zi(() => n == null ? void 0 : n.call(this, l));
  }
  return ol(t, e, a, i), a;
}
function Pl(e, t, n, i, r) {
  var a = {
    capture: i,
    passive: r
  }, s = Dc(e, t, n, a);
  $ == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ta(() => {
    dc(t, e, s, a);
  });
}
function j(e, t, n) {
  var i;
  ((i = t[Dn]) !== null && i !== void 0 ? i : t[Dn] = {})[e] = n;
}
function an(e) {
  for (var t = 0; t < e.length; t++) Al.add(e[t]);
  for (var n of Ur) n(e);
}
var xi = /* @__PURE__ */ new Map();
function Gc(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var r = 0; r < i.length; r++) {
      var a = i[r];
      if (!t.has(a)) {
        t.add(a);
        var s = qc(a);
        for (const c of [e, document]) {
          var l = xi.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), xi.set(c, l));
          var o = l.get(a);
          o === void 0 ? (c.addEventListener(a, Xr, { passive: s }), l.set(a, 1)) : l.set(a, o + 1);
        }
      }
    }
  };
  return n(Qi(Al)), Ur.add(n), () => {
    for (var i of t) for (const s of [e, document]) {
      var r = xi.get(s), a = r.get(i);
      --a == 0 ? (s.removeEventListener(i, Xr), r.delete(i), r.size === 0 && xi.delete(s)) : r.set(i, a);
    }
    Ur.delete(n);
  };
}
var mr = null, br = !1;
function Xr(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Ni] === n)) {
    i || delete e[Ni];
    var r = n.ownerDocument, a = e.type, s = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = s[0] || e.target;
    mr = e, br || (br = !0, setTimeout(() => {
      br = !1, mr = null;
    }));
    var o = 0, c = mr === e && e[Dn];
    if (c) {
      var d = s.indexOf(c);
      if (d !== -1 && (n === document || n === window)) {
        e[Dn] = n;
        return;
      }
      var p = s.indexOf(n);
      if (p === -1) return;
      d <= p && (o = d);
    }
    if (l = s[o] || e.target, l !== n) {
      Yi(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || r;
        }
      });
      var h = Y, _ = ee;
      ct(null), Pt(null);
      try {
        for (var g, y = []; l !== null && l !== n; ) {
          try {
            var u, b = (u = l[Dn]) === null || u === void 0 ? void 0 : u[a];
            b != null && (!l.disabled || e.target === l) && b.call(l, e);
          } catch (w) {
            g ? y.push(w) : g = w;
          }
          if (e.cancelBubble) {
            i || (e[Ni] = n);
            break;
          }
          o++, l = o < s.length ? s[o] : null;
        }
        if (g) {
          for (let w of y) queueMicrotask(() => {
            throw w;
          });
          throw g;
        }
      } finally {
        l = null, e[Dn] = n, delete e.currentTarget, ct(h), Pt(_);
      }
    }
  }
}
var Nn, yr = ((Nn = globalThis) === null || Nn === void 0 || (Nn = Nn.window) === null || Nn === void 0 ? void 0 : Nn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Kc(e) {
  var t;
  return (t = yr == null ? void 0 : yr.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Hc(e) {
  var t = al("template");
  return cc(t, Kc(e.replaceAll("<!>", "<!---->"))), t.content;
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
function F(e, t) {
  var n = (t & 1) !== 0, i, r = !e.startsWith("<!>");
  return () => {
    if (X)
      return Kn(se, null), se;
    i === void 0 && (i = Hc(r ? e : "<!>" + e), n || (i = /* @__PURE__ */ Jt(i)));
    var a = uc(i, !0);
    return n ? Kn(/* @__PURE__ */ Jt(a), sl(a)) : Kn(a, a), a;
  };
}
function Na() {
  if (X)
    return Kn(se, null), se;
  var e = wn(), t = nc(""), n = yn();
  return gt(e, t), gt(e, n), Kn(t, n), e;
}
function J(e, t) {
  if (X) {
    var n = ee;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = se), tr();
    return;
  }
  e !== null && xn(e, t);
}
var Jc = Zi | Fn, Il = !1, Tt = /* @__PURE__ */ new WeakMap(), Qr = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), ft = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), Ce = /* @__PURE__ */ new WeakSet(), zc = class {
  constructor(e, t, n, i) {
    var r, a;
    ha(this, Ce), ie(this, "parent", void 0), ie(this, "is_pending", !1), ie(this, "transform_error", void 0), Q(this, Tt, void 0), Q(this, Qr, X ? se : null), Q(this, Gt, void 0), Q(this, gi, void 0), Q(this, je, void 0), Q(this, ft, null), Q(this, dt, null), Q(this, ht, null), Q(this, Gn, null), ie(this, "local_pending_count", 0), Q(this, Si, !1), Q(this, Ti, []), ie(this, "effect_pending", null), ie(this, "effect_pending_subscriber", null), ae(Tt, this, e), ae(Gt, this, t), ae(gi, this, (s) => {
      var l = ee;
      l.b = this, l.f |= 128, n(s);
    }), this.parent = ee.b, this.transform_error = (r = i != null ? i : (a = this.parent) === null || a === void 0 ? void 0 : a.transform_error) !== null && r !== void 0 ? r : ((s) => s), ae(je, this, ar(() => {
      if (X) {
        const s = da(f(Qr, this));
        tr();
        const l = oe && s === "[!";
        if (s.startsWith("[?")) {
          const o = JSON.parse(s.slice(2));
          I(Ce, this, Fc).call(this, o);
        } else l ? I(Ce, this, Vc).call(this) : I(Ce, this, Wc).call(this);
      } else I(Ce, this, Nl).call(this);
      if (oe && t.pending) return () => {
        bn.delete(this);
      };
    }, Jc)), X && ae(Tt, this, se);
  }
  defer_effect(e) {
    f(Ti, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(f(ft, this));
  }
  reveal() {
    if (this.is_pending = !1, oe && bn.delete(this), f(dt, this) && Vn(f(dt, this), () => {
      ae(dt, this, null);
    }), f(Gn, this)) {
      var e = xe ? zt(f(je, this).r) : null;
      try {
        xn(f(Tt, this), f(Gn, this)), ae(Gn, this, null);
      } finally {
        xe && Wt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of f(Ti, this))
      ze(t, Ct), e.push(t);
    f(Ti, this).length = 0;
  }
  update_effect_pending(e) {
    oe && (this.local_pending_count += e, !(!this.effect_pending || f(Si, this)) && (ae(Si, this, !0), en(() => {
      ae(Si, this, !1), this.effect_pending && Ki(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Zt || !Il || !f(Gt, this).onerror && !f(Gt, this).failed) throw e;
    oe && (R != null && R.is_fork) ? (f(ft, this) && R.skip_effect(f(ft, this)), f(dt, this) && R.skip_effect(f(dt, this)), f(ht, this) && R.skip_effect(f(ht, this)), R.oncommit(() => {
      I(Ce, this, _n).call(this) || I(Ce, this, ls).call(this, e);
    })) : I(Ce, this, ls).call(this, e);
  }
};
function Wc() {
  var e = X;
  try {
    ae(ft, this, it(() => f(gi, this).call(this, f(Tt, this))));
  } catch (t) {
    e && ot(!0), this.error(t);
  }
}
function Fc(e) {
  const t = f(Gt, this).failed, { reset: n, invoke_onerror: i } = I(Ce, this, Ll).call(this, e);
  en(i), t && ae(ht, this, it(() => {
    t(f(Tt, this), () => e, () => n);
  }));
}
function Ll(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!I(Ce, this, _n).call(this)) {
      if (t) {
        fo();
        return;
      }
      t = !0, n && xo(), f(ht, this) !== null && Vn(f(ht, this), () => {
        ae(ht, this, null);
      }), I(Ce, this, Ba).call(this, () => {
        I(Ce, this, Nl).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!I(Ce, this, _n).call(this))
        try {
          var a, s;
          n = !0, (a = (s = f(Gt, this)).onerror) === null || a === void 0 || a.call(s, e, i), n = !1;
        } catch (l) {
          $t(l, f(je, this) && f(je, this).parent);
        }
    }
  };
}
function _n() {
  return (f(je, this).f & (Ns | qr)) !== 0;
}
function Vc() {
  const e = f(Gt, this).pending;
  !oe || !e || (this.is_pending = !0, ae(dt, this, it(() => e(f(Tt, this)))), en(() => {
    if (!I(Ce, this, _n).call(this)) {
      var t = xe ? zt(f(je, this).r) : null, n = ae(Gn, this, wn()), i = yn();
      gt(n, i);
      try {
        ae(ft, this, I(Ce, this, Ba).call(this, () => it(() => f(gi, this).call(this, i))));
        var r = Ft.ensure();
        !oe || this.is_ready(r) ? this.reveal() : bn.add(this);
      } catch (a) {
        try {
          this.error(a);
        } catch (s) {
          $t(s, f(je, this).parent);
        }
      } finally {
        xe && Wt(t);
      }
    }
  }));
}
function Nl() {
  try {
    this.local_pending_count = 0, ae(ft, this, it(() => {
      f(gi, this).call(this, f(Tt, this));
    }));
    const n = oe ? f(Gt, this).pending : void 0;
    var e = Ft.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = ae(Gn, this, wn());
      Ma(f(ft, this), t), ae(dt, this, it(() => n(f(Tt, this)))), bn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Ba(e) {
  var t = ee, n = Y, i = Ae;
  Pt(f(je, this)), ct(f(je, this)), Jn(f(je, this).ctx);
  var r = xe ? zt(f(je, this).r) : null;
  try {
    return Ft.ensure(), e();
  } finally {
    Pt(t), ct(n), Jn(i), xe && Wt(r);
  }
}
function ls(e) {
  if (!Il) return;
  oe && this.is_pending && (this.is_pending = !1, bn.delete(this)), f(ft, this) && (Fe(f(ft, this)), ae(ft, this, null)), f(dt, this) && (Fe(f(dt, this)), ae(dt, this, null)), f(ht, this) && (Fe(f(ht, this)), ae(ht, this, null)), X && (Ye(f(Qr, this)), me(), Ye(Bi()));
  let t = f(Gt, this).failed;
  const n = (i) => {
    if (I(Ce, this, _n).call(this)) return;
    const { reset: r, invoke_onerror: a } = I(Ce, this, Ll).call(this, i);
    a(), t && !I(Ce, this, _n).call(this) && ae(ht, this, I(Ce, this, Ba).call(this, () => {
      try {
        return it(() => {
          var s = ee;
          s.b = this, s.f |= 128, t(f(Tt, this), () => i, () => r);
        });
      } catch (s) {
        return $t(s, f(je, this).parent), null;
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
var os = !0;
function ce(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ei]) !== null && n !== void 0 ? n : e[Ei] = Sn(e)) && (e[Ei] = i, sc(e, `${i}`));
}
function Ze(e, t) {
  return Bl(e, t);
}
function Uc(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, r = X, a = se;
  try {
    for (var s = /* @__PURE__ */ Jt(i); s && (Lt(s) !== 8 || Sn(s) !== "["); ) s = /* @__PURE__ */ It(s);
    if (!s) throw Zt;
    ot(!0), Ye(s);
    const l = Bl(e, {
      ...t,
      anchor: s
    });
    return oe && R !== null && R.commit_writes(), ot(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== Zt && console.warn("Failed to hydrate: ", l), t.recover === !1 && bo(), ma(i), ot(!1), Ze(e, t);
  } finally {
    ot(r), Ye(a);
  }
}
function Bl(e, t) {
  if (xe && t.renderer) {
    var n = zt(t.renderer);
    try {
      return cs(e, t);
    } finally {
      Wt(n);
    }
  }
  return cs(e, t);
}
function cs(e, { target: t, anchor: n, props: i = {}, events: r, context: a, intro: s = !0, transformError: l, renderer: o }) {
  var c = void 0, d = mc(() => {
    var p = n != null ? n : gt(t, yn());
    new zc(p, { pending: () => {
    } }, (_) => {
      nn({});
      var g = Ae;
      if (a && (g.c = a), r && (i.$$events = r), X && Kn(_, null), os = s, c = e(_, i) || fa(), os = !0, X && (ee.nodes.end = se, se === null || Lt(se) !== 8 || Sn(se) !== "]"))
        throw er(), Zt;
      rn();
    }, l);
    var h = o ? null : Gc(t);
    return () => {
      if (h == null || h(), p !== n) {
        var _ = ll(p);
        _ && ac(_, p);
      }
    };
  });
  return Yr.set(c, d), c;
}
var Yr = /* @__PURE__ */ new WeakMap();
function Xc(e, t) {
  const n = Yr.get(e);
  return n ? (Yr.delete(e), n(t)) : Promise.resolve();
}
var Ut = /* @__PURE__ */ new WeakMap(), Xt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), ni = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), Qc = class {
  constructor(e, t = !0) {
    ie(this, "anchor", void 0), Q(this, Ut, /* @__PURE__ */ new Map()), Q(this, Xt, /* @__PURE__ */ new Map()), Q(this, Rt, /* @__PURE__ */ new Map()), Q(this, ni, /* @__PURE__ */ new Set()), Q(this, wr, !0), Q(this, kr, null), Q(this, xr, (n) => {
      if (f(Ut, this).has(n)) {
        var i = xe ? zt(f(kr, this)) : null;
        try {
          var r = f(Ut, this).get(n), a = f(Xt, this).get(r);
          if (a)
            Ji(a), f(ni, this).delete(r);
          else {
            var s = f(Rt, this).get(r);
            s && (Ji(s.effect), f(Xt, this).set(r, s.effect), f(Rt, this).delete(r), ka(sl(s.fragment)), xn(this.anchor, s.fragment), a = s.effect, a.f &= ~pn);
          }
          f(Sr, this).call(this, n);
          for (const [l, o] of f(Xt, this)) {
            if (l === r || f(ni, this).has(l)) continue;
            const c = () => {
              if (Array.from(f(Ut, this).values()).includes(l)) {
                var d = wn();
                Ma(o, d), gt(d, yn()), f(Rt, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else Fe(o);
              f(ni, this).delete(l), f(Xt, this).delete(l);
            };
            f(wr, this) || !a ? (f(ni, this).add(l), Vn(o, c, !1)) : c();
          }
        } finally {
          xe && Wt(i);
        }
      }
    }), Q(this, Sr, (n) => {
      for (const r of f(Ut, this).keys()) (r === n || !r.linked) && f(Ut, this).delete(r);
      const i = Array.from(f(Ut, this).values());
      for (const [r, a] of f(Rt, this)) i.includes(r) || (Fe(a.effect), f(Rt, this).delete(r));
    }), this.anchor = e, ae(wr, this, t), ae(kr, this, $);
  }
  ensure(e, t) {
    var n = R, i = rl();
    if (t && !f(Xt, this).has(e) && !f(Rt, this).has(e))
      if (i) {
        var r = wn(), a = yn();
        gt(r, a);
        var s = it(() => t(a));
        s.f |= pn, n.unskip_new_effect(s), f(Rt, this).set(e, {
          effect: s,
          fragment: r
        });
      } else f(Xt, this).set(e, it(() => t(this.anchor)));
    if (f(Ut, this).set(n, e), i) {
      for (const [l, o] of f(Xt, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of f(Rt, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(f(xr, this)), n.ondiscard(f(Sr, this));
    } else
      X && (this.anchor = se), f(xr, this).call(this, n);
  }
};
function Re(e, t, n = !1) {
  var i;
  X && (i = se, tr());
  var r = new Qc(e), a = n ? Zi : 0;
  function s(l, o) {
    if (X) {
      var c = da(i);
      if (l !== parseInt(c.substring(1))) {
        var d = Bi();
        Ye(d), r.anchor = d, ot(!1), r.ensure(l, o), ot(!0);
        return;
      }
    }
    r.ensure(l, o);
  }
  ar(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, s(c, o);
    }), l || s(-1, null);
  }, a);
}
var us = [...` 	
\r\f \v\uFEFF`];
function Yc(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var r of Object.keys(n)) if (n[r]) i = i ? i + " " + r : r;
    else if (i.length)
      for (var a = r.length, s = 0; (s = i.indexOf(r, s)) >= 0; ) {
        var l = s + a;
        (s === 0 || us.includes(i[s - 1])) && (l === i.length || us.includes(i[l])) ? i = (s === 0 ? "" : i.substring(0, s)) + i.substring(l + 1) : s = l;
      }
  }
  return i === "" ? null : i;
}
function Zc(e, t) {
  return t;
}
function eu(e, t, n) {
  for (var i = [], r = t.length, a, s = 0; s < r; s++) {
    let p = t[s];
    Vn(p, () => {
      if (a) {
        if (a.pending.delete(p), a.done.add(p), a.pending.size === 0) {
          var h = e.outrogroups;
          Zr(e, Qi(a.done)), h.delete(a), h.size === 0 && (e.outrogroups = null);
        }
      } else i.push(p);
    }, !1);
  }
  if (i.length === r) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = ll(o);
      ma(c), gt(c, o), e.items.clear();
    }
    Zr(e, t, !l);
  } else {
    var d;
    a = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const p of i) a.pending.delete(p);
    ((d = e.outrogroups) !== null && d !== void 0 ? d : e.outrogroups = /* @__PURE__ */ new Set()).add(a);
  }
}
function Ol(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function Zr(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? Ol(e) : void 0, r = 0; r < t.length; r++) {
    var a = t[r];
    if (i != null && i.has(a)) {
      a.f |= pn;
      const s = wn();
      Ma(a, s), a !== e.effect.last && (ut(e, a.prev, a.next), ut(e, e.effect.last, a), ut(e, a, null));
    } else Fe(t[r], n);
  }
}
function tu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ds = /* @__PURE__ */ new WeakMap(), vs = {};
function fs() {
  var e = ds.get($ != null ? $ : vs);
  if (e) return e;
  var t = yn();
  if ($) {
    var n = wn();
    gt(n, t);
  }
  return ds.set($ != null ? $ : vs, t), t;
}
function Yt(e, t, n, i, r, a = null) {
  var s = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = $;
  if (o) {
    var d = e;
    s = X ? Ye(/* @__PURE__ */ Jt(d)) : gt(d, yn());
  }
  X && tr();
  var p = null, h = /* @__PURE__ */ zs(() => {
    var C = n();
    return sa(C) ? C : C == null ? [] : Qi(C);
  }), _ = /* @__PURE__ */ new Map(), g = !0;
  function y(C) {
    if ((w.effect.f & 16384) === 0) {
      var E = xe ? zt(c) : null;
      try {
        w.pending.delete(C);
        var S = v(h);
        w.fallback = p, nu(w, S, s, t, i), p !== null && (S.length === 0 ? (p.f & 33554432) === 0 ? Ji(p) : (p.f ^= pn, si(p, null, s)) : Vn(p, () => {
          p = null;
        }));
      } finally {
        xe && Wt(E);
      }
      b();
    }
  }
  function u(C) {
    w.pending.delete(C), (w.effect.f & 16384) === 0 && b();
  }
  function b() {
    for (var C, E = w.effect.last; E !== null; ) {
      var S = E.prev;
      if ((E.f & 32) !== 0 && E !== p) {
        var D;
        if ((E.f & 33554432) === 0) break;
        (D = C) !== null && D !== void 0 || (C = Ol(w)), !C.has(E) && !tu(w, E) && Fe(E);
      }
      E = S;
    }
  }
  var w = {
    effect: ar(() => {
      var C = v(h), E = C.length;
      let S = !1;
      X && da(s) === "[!" != (E === 0) && (s = Bi(), Ye(s), ot(!1), S = !0);
      for (var D = /* @__PURE__ */ new Set(), z = R, q = rl(), te = 0; te < E; te += 1) {
        X && Lt(se) === 8 && Sn(se) === "]" && (s = se, S = !0, ot(!1));
        var fe = C[te], he = i(fe, te);
        if (0)
          var ke;
        var ne = g ? null : l.get(he);
        ne ? (ne.v && Ki(ne.v, fe), ne.i && Ki(ne.i, te), q && z.unskip_effect(ne.e)) : (ne = iu(l, g ? s : fs(), fe, he, te, r, t, n), g || (ne.e.f |= pn, q && z.unskip_new_effect(ne.e)), l.set(he, ne)), D.add(he);
      }
      if (E === 0 && a && !p && (g ? p = it(() => a(s)) : (p = it(() => a(fs())), p.f |= pn, q && z.unskip_new_effect(p))), q && p !== null && (E === 0 ? z.unskip_effect(p) : z.skip_effect(p)), E > D.size && ho("", "", ""), X && E > 0 && Ye(Bi()), !g)
        if (_.set(z, D), q) {
          for (const [x, L] of l) D.has(x) || z.skip_effect(L.e);
          z.oncommit(y), z.ondiscard(u);
        } else y(z);
      S && ot(!0), v(h);
    }),
    flags: t,
    items: l,
    pending: _,
    outrogroups: null,
    fallback: p
  };
  g = !1, X && (s = se);
}
function ii(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function nu(e, t, n, i, r) {
  var a = (i & 8) !== 0, s = t.length, l = e.items, o = ii(e.effect.first), c, d = null, p, h = [], _ = [], g, y, u, b;
  if (a) {
    for (b = 0; b < s; b += 1)
      if (g = t[b], y = r(g, b), u = l.get(y).e, (u.f & 33554432) === 0) {
        var w, C;
        (w = u.nodes) === null || w === void 0 || (w = w.a) === null || w === void 0 || w.measure(), ((C = p) !== null && C !== void 0 ? C : p = /* @__PURE__ */ new Set()).add(u);
      }
  }
  for (b = 0; b < s; b += 1) {
    if (g = t[b], y = r(g, b), u = l.get(y).e, e.outrogroups !== null) for (const be of e.outrogroups)
      be.pending.delete(u), be.done.delete(u);
    if ((u.f & 8192) !== 0 && (Ji(u), a)) {
      var E, S;
      (E = u.nodes) === null || E === void 0 || (E = E.a) === null || E === void 0 || E.unfix(), ((S = p) !== null && S !== void 0 ? S : p = /* @__PURE__ */ new Set()).delete(u);
    }
    if ((u.f & 33554432) !== 0)
      if (u.f ^= pn, u === o) si(u, null, n);
      else {
        var D = d ? d.next : o;
        u === e.effect.last && (e.effect.last = u.prev), u.prev && (u.prev.next = u.next), u.next && (u.next.prev = u.prev), ut(e, d, u), ut(e, u, D), si(u, D, n), d = u, h = [], _ = [], o = ii(d.next);
        continue;
      }
    if (u !== o) {
      if (c !== void 0 && c.has(u)) {
        if (h.length < _.length) {
          var z = _[0], q;
          d = z.prev;
          var te = h[0], fe = h[h.length - 1];
          for (q = 0; q < h.length; q += 1) si(h[q], z, n);
          for (q = 0; q < _.length; q += 1) c.delete(_[q]);
          ut(e, te.prev, fe.next), ut(e, d, te), ut(e, fe, z), o = z, d = fe, b -= 1, h = [], _ = [];
        } else
          c.delete(u), si(u, o, n), ut(e, u.prev, u.next), ut(e, u, d === null ? e.effect.first : d.next), ut(e, d, u), d = u;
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
    for (const be of e.outrogroups) if (be.pending.size === 0) {
      var ke;
      Zr(e, Qi(be.done)), (ke = e.outrogroups) === null || ke === void 0 || ke.delete(be);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var ne = [];
    if (c !== void 0)
      for (u of c) (u.f & 8192) === 0 && ne.push(u);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && ne.push(o), o = ii(o.next);
    var x = ne.length;
    if (x > 0) {
      var L = (i & 4) !== 0 && s === 0 ? n : null;
      if (a) {
        var $e, mt;
        for (b = 0; b < x; b += 1) {
          var sn, Be = (sn = ne[b].nodes) === null || sn === void 0 ? void 0 : sn.a;
          Be == null || Be.measure(), Be == null || Be.capture_size();
        }
        for (b = 0; b < x; b += 1) ($e = ne[b].nodes) === null || $e === void 0 || ($e = $e.a) === null || $e === void 0 || $e.set_position();
        for (b = 0; b < x; b += 1) (mt = ne[b].nodes) === null || mt === void 0 || (mt = mt.a) === null || mt === void 0 || mt.set_transform();
      }
      eu(e, ne, L);
    }
  }
  a && en(() => {
    if (p !== void 0)
      for (u of p) {
        var be;
        (be = u.nodes) === null || be === void 0 || (be = be.a) === null || be === void 0 || be.apply();
      }
  });
}
function iu(e, t, n, i, r, a, s, l) {
  var o = (s & 1) !== 0 ? (s & 16) === 0 ? /* @__PURE__ */ _a(n, !1, !1) : fi(n) : null, c = (s & 2) !== 0 ? fi(r) : null;
  return {
    v: o,
    i: c,
    e: it(() => (a(t, o != null ? o : n, c != null ? c : r, l), () => {
      e.delete(i);
    }))
  };
}
function si(e, t, n) {
  if (e.nodes)
    for (var i = e.nodes.start, r = e.nodes.end, a = t && (t.f & 33554432) === 0 ? t.nodes.start : n; i !== null; ) {
      var s = /* @__PURE__ */ It(i);
      if (xn(a, i), i === r) return;
      i = s;
    }
}
function ut(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function kt(e, t, n, i, r, a) {
  var s = e[Dr];
  if (X || s !== n || s === void 0 || xe && $ !== null) {
    var l = Yc(n, i, a);
    (!X || l !== rr(e, "class")) && (l == null ? Sa(e, "class") : t ? e.className = l : ba(e, "class", l)), e[Dr] = n;
  } else if (a && r !== a) for (var o in a) {
    var c = !!a[o];
    (r == null || c !== !!r[o]) && vc(e, o, c);
  }
  return a;
}
function ru(e, t) {
  if ($) {
    xa($, e, "selected", t);
    return;
  }
  t ? Fr(e, "selected") || ba(e, "selected", "") : Sa(e, "selected");
}
var au = /* @__PURE__ */ Symbol("is custom element"), su = /* @__PURE__ */ Symbol("is html"), lu = oo ? "link" : "LINK";
function Ui(e) {
  if (X) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Fr(e, "value")) {
          var i = e.value;
          He(e, "value", null), e.value = i;
        }
        if (Fr(e, "checked")) {
          var r = e.checked;
          He(e, "checked", null), e.checked = r;
        }
      }
    };
    e[li] = n, en(n), hl();
  }
}
function Tr(e, t) {
  var n = Oa(e);
  n.value === (n.value = t != null ? t : void 0) || $ == null && typeof t == "string" && e.value === t || lc(e, t);
}
function ou(e, t) {
  var n = Oa(e);
  n.checked !== (n.checked = t != null ? t : void 0) && oc(e, t);
}
function He(e, t, n, i) {
  var r = Oa(e);
  if (X && (r[t] = rr(e, t), t === "src" || t === "srcset" || t === "href" && wa(e) === lu)) {
    i || du(e, t, n != null ? n : "");
    return;
  }
  var a = r[t];
  a !== (r[t] = n) && (n == null ? Sa(e, t) : typeof n != "string" && uu(e).has(t) ? e[t] = n : X && (typeof n == "number" || typeof n == "boolean") && a === String(n) || ba(e, t, n));
}
function Oa(e) {
  var t;
  return (t = e[jr]) !== null && t !== void 0 ? t : e[jr] = {
    [au]: wa(e).includes("-"),
    [su]: $ == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var hs = /* @__PURE__ */ new Map(), cu = /* @__PURE__ */ new Set();
function uu(e) {
  if ($) return cu;
  var t = rr(e, "is"), n = t || wa(e), i = hs.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && hs.set(n, i);
  for (var r, a = e, s = Element.prototype; s !== a; ) {
    r = Yl(a);
    for (var l in r) r[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    a = la(a);
  }
  return i;
}
function du(e, t, n) {
  var i;
}
function ea(e, t) {
  return e === t || $ != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function ps(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function vu(e, t) {
  if ($ != null) return !0;
  var n = ps(e.srcset), i = ps(t);
  return i.length === n.length && i.every(([r, a], s) => a === n[s][1] && (ea(n[s][0], r) || ea(r, n[s][0])));
}
function Rl(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  xc(e, "input", async (r) => {
    var a = r ? e.defaultValue : e.value;
    if (a = $r(e) ? Er(a) : a, n(a), R !== null && i.add(R), await Nc(), a !== (a = t())) {
      var s, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (s = a) !== null && s !== void 0 ? s : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (X && e.defaultValue !== e.value || cr(t) == null && e.value) && (n($r(e) ? Er(e.value) : e.value), R !== null && i.add(R)), $a(() => {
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
var ql, Rn = /* @__PURE__ */ new WeakMap(), Xi = /* @__PURE__ */ new WeakMap(), Mr = /* @__PURE__ */ new WeakMap(), gs = /* @__PURE__ */ new WeakSet(), jl = class {
  constructor(e) {
    ha(this, gs), Q(this, Rn, /* @__PURE__ */ new WeakMap()), Q(this, Xi, void 0), Q(this, Mr, void 0), ae(Mr, this, e);
  }
  observe(e, t) {
    var n = f(Rn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), f(Rn, this).set(e, n), I(gs, this, fu).call(this).observe(e, f(Mr, this)), () => {
      var i = f(Rn, this).get(e);
      i.delete(t), i.size === 0 && (f(Rn, this).delete(e), f(Xi, this).unobserve(e));
    };
  }
};
ql = jl;
function fu() {
  var e;
  return (e = f(Xi, this)) !== null && e !== void 0 ? e : ae(Xi, this, new ResizeObserver((t) => {
    for (var n of t) {
      ql.entries.set(n.target, n);
      for (var i of f(Rn, this).get(n.target) || []) i(n);
    }
  }));
}
ie(jl, "entries", /* @__PURE__ */ new WeakMap());
function Cr(e, t) {
  return e === t || (e == null ? void 0 : e[$i]) === t;
}
function Hn(e = fa(), t, n, i) {
  var r = Ae.r, a = ee;
  return bc(() => {
    var s, l;
    return $a(() => {
      s = l, l = (i == null ? void 0 : i()) || [], cr(() => {
        Cr(n(...l), e) || (t(e, ...l), s && Cr(n(...s), e) && t(null, ...s));
      });
    }), () => {
      let o = a;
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
function Dl(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), hn;
  const i = cr(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Bn = [];
function hu(e, t = hn) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function r(l) {
    if (Rs(e, l) && (e = l, n)) {
      const o = !Bn.length;
      for (const c of i)
        c[1](), Bn.push(c, e);
      if (o) {
        for (let c = 0; c < Bn.length; c += 2) Bn[c][0](Bn[c + 1]);
        Bn.length = 0;
      }
    }
  }
  function a(l) {
    r(l(e));
  }
  function s(l, o = hn) {
    const c = [l, o];
    return i.add(c), i.size === 1 && (n = t(r, a) || hn), l(e), () => {
      i.delete(c), i.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: r,
    update: a,
    subscribe: s
  };
}
function pu(e) {
  let t;
  return Dl(e, (n) => t = n)(), t;
}
var ta = /* @__PURE__ */ Symbol("unmounted");
function gu(e, t, n) {
  var i;
  const r = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ _a(void 0),
    unsubscribe: hn
  };
  if (r.store !== e && !(ta in n))
    if (r.unsubscribe(), r.store = e != null ? e : null, e == null)
      r.source.v = void 0, r.unsubscribe = hn;
    else {
      var a = !0;
      r.unsubscribe = Dl(e, (s) => {
        a ? r.source.v = s : O(r.source, s);
      }), a = !1;
    }
  return e && ta in n ? pu(e) : v(r.source);
}
function _u() {
  const e = {};
  function t() {
    Ta(() => {
      for (var n in e) e[n].unsubscribe();
      Yi(e, ta, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function mu(e) {
  return new bu(e);
}
var cn = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ new WeakMap(), bu = class {
  constructor(e) {
    var t, n;
    Q(this, cn, void 0), Q(this, yt, void 0);
    var i = /* @__PURE__ */ new Map(), r = (l, o) => {
      var c = /* @__PURE__ */ _a(o, !1, !1);
      return i.set(l, c), c;
    };
    const a = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(l, o) {
        var c;
        return v((c = i.get(o)) !== null && c !== void 0 ? c : r(o, Reflect.get(l, o)));
      },
      has(l, o) {
        var c;
        return o === ao ? !0 : (v((c = i.get(o)) !== null && c !== void 0 ? c : r(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var d;
        return O((d = i.get(o)) !== null && d !== void 0 ? d : r(o, c), c), Reflect.set(l, o, c);
      }
    }), s = {
      target: e.target,
      anchor: e.anchor,
      props: a,
      context: e.context,
      intro: (t = e.intro) !== null && t !== void 0 ? t : !1,
      recover: e.recover,
      transformError: e.transformError
    };
    ae(yt, this, e.hydrate ? Uc(e.component, s) : Ze(e.component, s)), !oe && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && ga(), ae(cn, this, a.$$events);
    for (const l of Object.keys(f(yt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || Yi(this, l, {
        get() {
          return f(yt, this)[l];
        },
        set(o) {
          f(yt, this)[l] = o;
        },
        enumerable: !0
      });
    f(yt, this).$set = (l) => {
      Object.assign(a, l);
    }, f(yt, this).$destroy = () => {
      Xc(f(yt, this));
    };
  }
  $set(e) {
    f(yt, this).$set(e);
  }
  $on(e, t) {
    f(cn, this)[e] = f(cn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return f(cn, this)[e].push(n), () => {
      f(cn, this)[e] = f(cn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    f(yt, this).$destroy();
  }
}, yu;
typeof HTMLElement == "function" && (yu = class extends HTMLElement {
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
          const a = al("slot");
          i !== "default" && (a.name = i), J(r, a);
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
      this.$$c = mu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = _c(() => {
        $a(() => {
          this.$$r = !0;
          for (const r of Ha(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[r]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[r] = this.$$c[r];
            const a = Ar(r, this.$$d[r], this.$$p_d, "toAttribute");
            a == null ? this.removeAttribute(this.$$p_d[r].attribute || r) : this.setAttribute(this.$$p_d[r].attribute || r, a);
          }
          this.$$r = !1;
        });
      });
      for (const i in this.$$l) for (const r of this.$$l[i]) {
        const a = this.$$c.$on(i, r);
        this.$$l_u.set(r, a);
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
    return Ha(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Ar(e, t, n, i) {
  var r;
  const a = (r = n[e]) === null || r === void 0 ? void 0 : r.type;
  if (t = a === "Boolean" && typeof t != "boolean" ? t != null : t, !i || !n[e]) return t;
  if (i === "toAttribute") switch (a) {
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
  else switch (a) {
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
tc();
if (typeof window != "undefined") {
  var _s, Pr, ms, Ir;
  ((Pr = (_s = (Ir = (ms = globalThis).__svelte) !== null && Ir !== void 0 ? Ir : ms.__svelte = {}).v) !== null && Pr !== void 0 ? Pr : _s.v = /* @__PURE__ */ new Set()).add("5");
}
var bs = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, ku = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, ys = [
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
    run: () => ku("#toggle-search")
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
    run: () => bs("#btn-migrate-sqlite")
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
    run: () => bs("#tts-open-btn")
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
      const r = window.JarvisAgentChat, a = !!(!(r == null || (e = r.isEnabled) === null || e === void 0) && e.call(r));
      r == null || (t = r.setEnabled) === null || t === void 0 || t.call(r, !a), (n = (i = window).showToast) === null || n === void 0 || n.call(i, a ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function xu(e) {
  const t = e.trim().toLowerCase();
  return t ? ys.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : ys;
}
var Su = /* @__PURE__ */ F('<span class="cp-hint svelte-43etrz"> </span>'), Tu = /* @__PURE__ */ F('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), $u = /* @__PURE__ */ F('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Eu = /* @__PURE__ */ F('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Mu(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(!1), i = /* @__PURE__ */ le(""), r = /* @__PURE__ */ le(0), a = /* @__PURE__ */ le(void 0);
  const s = /* @__PURE__ */ St(() => xu(v(i)));
  function l() {
    O(n, !0), O(i, ""), O(r, 0), queueMicrotask(() => {
      var g;
      return (g = v(a)) === null || g === void 0 ? void 0 : g.focus();
    });
  }
  function o() {
    O(n, !1);
  }
  function c(g) {
    const y = v(s)[g];
    if (y) {
      o();
      try {
        y.run();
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
    v(n) && (g.key === "Escape" ? (g.preventDefault(), o()) : g.key === "ArrowDown" ? (g.preventDefault(), O(r, (v(r) + 1) % Math.max(v(s).length, 1))) : g.key === "ArrowUp" ? (g.preventDefault(), O(r, (v(r) - 1 + Math.max(v(s).length, 1)) % Math.max(v(s).length, 1))) : g.key === "Enter" && (g.preventDefault(), c(v(r))));
  }
  qe(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var p = Na(), h = At(p), _ = (g) => {
    var y = Eu(), u = T(y), b = m(u, 2), w = T(b);
    Ui(w), Hn(w, (E) => O(a, E), () => v(a));
    var C = m(w, 2);
    Yt(C, 23, () => v(s), (E) => E.id, (E, S, D) => {
      var z = Tu(), q = T(z);
      let te;
      var fe = T(q), he = pe(fe, !0), ke = m(fe, 2), ne = (x) => {
        var L = Su(), $e = pe(L, !0);
        ge(() => ce($e, v(S).keywords)), J(x, L);
      };
      Re(ke, (x) => {
        v(S).keywords && x(ne);
      }), k(q), k(z), ge(() => {
        te = kt(q, 1, "cp-item svelte-43etrz", null, te, { active: v(D) === v(r) }), He(q, "aria-selected", v(D) === v(r)), ce(he, v(S).title);
      }), Pl("mouseenter", q, () => O(r, v(D), !0)), j("click", q, () => c(v(D))), J(E, z);
    }, (E) => {
      var S = $u();
      J(E, S);
    }), k(C), me(2), k(b), k(y), j("click", u, o), j("input", w, () => O(r, 0)), Rl(w, () => v(i), (E) => O(i, E)), J(g, y);
  };
  Re(h, (g) => {
    v(n) && g(_);
  }), J(e, p), rn();
}
an(["click", "input"]);
var Ra = hu([]), Cu = 0;
function ws(e, t, n) {
  return new Promise((i) => {
    Ra.update((r) => [...r, {
      id: ++Cu,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function Au(e) {
  Ra.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var Pu = /* @__PURE__ */ F('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Iu = /* @__PURE__ */ F('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Lu = /* @__PURE__ */ F('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Nu(e, t) {
  nn(t, !0);
  const n = () => gu(Ra, "$confirmQueue", i), [i, r] = _u();
  let a = /* @__PURE__ */ le(""), s = /* @__PURE__ */ le(void 0), l = /* @__PURE__ */ le(void 0), o = /* @__PURE__ */ le(void 0), c = null;
  const d = /* @__PURE__ */ St(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), p = /* @__PURE__ */ St(() => {
    var S;
    return ((S = v(d)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function h(S) {
    Au(S), O(a, "");
  }
  function _() {
    v(d) && h(v(p) ? v(a) : !0);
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
          var z;
          O(a, (z = S.defaultValue) !== null && z !== void 0 ? z : "", !0), queueMicrotask(() => {
            var q, te;
            (q = v(s)) === null || q === void 0 || q.focus(), (te = v(s)) === null || te === void 0 || te.select();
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
  function y(S) {
    S.preventDefault(), g();
  }
  function u(S) {
    S.target === v(l) && g();
  }
  function b(S) {
    S.key === "Enter" ? (S.preventDefault(), _()) : S.key === "Escape" && (S.preventDefault(), g());
  }
  var w = Lu(), C = T(w), E = (S) => {
    var D = Iu(), z = T(D), q = pe(z, !0), te = m(z, 2), fe = (x) => {
      var L = Pu();
      Ui(L), Hn(L, ($e) => O(s, $e), () => v(s)), Rl(L, () => v(a), ($e) => O(a, $e)), J(x, L);
    };
    Re(te, (x) => {
      v(p) && x(fe);
    });
    var he = m(te, 2), ke = T(he), ne = m(ke, 2);
    Hn(ne, (x) => O(o, x), () => v(o)), k(he), k(D), ge(() => ce(q, v(d).message)), j("click", ke, g), j("click", ne, _), J(S, D);
  };
  Re(C, (S) => {
    v(d) && S(E);
  }), k(w), Hn(w, (S) => O(l, S), () => v(l)), ge(() => {
    var S;
    return He(w, "aria-label", ((S = v(d)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), Pl("cancel", w, y), j("click", w, u), j("keydown", w, b), J(e, w), rn(), r();
}
an(["click", "keydown"]);
var Bu = /* @__PURE__ */ F("<!> <!> <!>", 1);
function Ou(e) {
  var t = Bu(), n = At(t);
  var i = m(n, 2);
  Mu(i, {});
  var r = m(i, 2);
  Nu(r, {}), J(e, t);
}
var qa = "jarvis_agent_traces", ja = [
  qa,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Ru = 2592e6, qu = /* @__PURE__ */ new Set([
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
]), ju = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function qn(e) {
  let t = String(e == null ? "" : e);
  for (const n of ju)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Da() {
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
function Du(e) {
  return qu.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function na(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return qn(e);
  if (Array.isArray(e)) return e.map((n) => na(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, r] of Object.entries(e))
      Du(i) || (n[i] = na(r, t + 1));
    return n;
  }
  return e;
}
function Gu(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: qn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = qn(String(e.tool))), e.result != null && (t.result = qn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = na(e.args)), e.model != null && (t.model = qn(String(e.model))), e.sessionId != null && (t.sessionId = qn(String(e.sessionId))), t;
}
function Ku(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Gl(e, t = Date.now()) {
  const n = t - Ru, i = e.filter(Ku).map(Gu).filter(Boolean).filter((r) => !Number.isFinite(r.ts) || r.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function Hu() {
  const e = Da();
  if (!e) return [];
  for (const t of ja) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (a) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const r = Gl(i);
    try {
      e.setItem(qa, JSON.stringify(r));
    } catch (a) {
    }
    return r;
  } catch (n) {
    return [];
  }
  return [];
}
function Ju(e) {
  const t = Da(), n = Gl(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(qa, i);
    for (const r of ja) try {
      t.setItem(r, i);
    } catch (a) {
    }
  } catch (i) {
  }
  return n;
}
function zu() {
  const e = Da();
  if (e) for (const t of ja) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var ia = 280, ra = 560, Kl = 360, ks = "jarvis_side_panel_width", xs = "jarvis_side_panel_open", aa = /* @__PURE__ */ new Set();
function Wu(e, t, n, i) {
  try {
    const r = Number(localStorage.getItem(e));
    if (Number.isFinite(r) && r >= n && r <= i) return r;
  } catch (r) {
  }
  return t;
}
function Fu(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Vu() {
  const e = xt({
    rightPanelOpen: Fu(xs, !1),
    rightPanelWidth: Wu(ks, Kl, ia, ra),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Hu()
  }), t = () => {
    const i = { ...e };
    aa.forEach((r) => {
      try {
        r(i);
      } catch (a) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(ks, String(e.rightPanelWidth)), localStorage.setItem(xs, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(ra, Math.max(ia, Math.round(i))), n(), t();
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
        zu();
      } catch (i) {
      }
      t();
    }
  };
}
var ve = Vu();
function Hl(e) {
  return aa.add(e), () => aa.delete(e);
}
function Uu() {
  return { ...ve.state };
}
var Xu = {
  min: ia,
  max: ra,
  default: Kl
}, Qu = /* @__PURE__ */ F("<span>Dừng</span> 🛑", 1), Yu = /* @__PURE__ */ F('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Zu = /* @__PURE__ */ F('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function ed(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(null), i = /* @__PURE__ */ St(() => ve.state.composerSending);
  function r() {
    const u = v(n);
    u && (u.style.height = "auto", u.style.height = Math.min(u.scrollHeight, 150) + "px");
  }
  function a() {
    var u, b;
    const w = v(n);
    if (w) {
      try {
        localStorage.setItem("jarvis_draft", w.value);
      } catch (C) {
      }
      r(), (u = (b = window).updateTokenCount) === null || u === void 0 || u.call(b);
    }
  }
  function s(u) {
    const b = v(n);
    if (b && u.key === "Enter") {
      var w, C;
      const D = b.value.trim();
      if (D.startsWith("/") && (!((w = (C = window).executeChatSlashCommand) === null || w === void 0) && w.call(C, D))) {
        var E, S;
        u.preventDefault(), b.value = "", b.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (z) {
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
      } catch (w) {
      }
      r(), (u = (b = window).updateTokenCount) === null || u === void 0 || u.call(b);
    }
  }), qe(() => {
    const u = (b) => {
      const w = b.detail;
      typeof w != "string" || !v(n) || (v(n).value = w, v(n).focus(), a());
    };
    return window.addEventListener("jarvis:composer-set-text", u), () => window.removeEventListener("jarvis:composer-set-text", u);
  }), qe(() => {
    const u = () => {
      var b, w;
      if (v(n)) {
        v(n).value = "", v(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (C) {
        }
        (b = (w = window).updateTokenCount) === null || b === void 0 || b.call(w);
      }
    };
    return window.addEventListener("jarvis:composer-clear", u), () => window.removeEventListener("jarvis:composer-clear", u);
  });
  var c = Zu(), d = T(c);
  Hn(d, (u) => O(n, u), () => v(n));
  var p = m(d, 2);
  let h;
  var _ = T(p), g = (u) => {
    var b = Qu();
    me(), J(u, b);
  }, y = (u) => {
    var b = Yu();
    me(2), J(u, b);
  };
  Re(_, (u) => {
    v(i) ? u(g) : u(y, -1);
  }), k(p), k(c), ge(() => h = kt(p, 1, "svelte-1wgvafh", null, h, { "send-danger": v(i) })), j("input", d, a), j("keydown", d, s), j("click", p, l), J(e, c), rn();
}
an([
  "input",
  "keydown",
  "click"
]);
var td = /* @__PURE__ */ F('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), nd = /* @__PURE__ */ F('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), id = /* @__PURE__ */ F('<div class="citation-source-meta"> </div>'), rd = /* @__PURE__ */ F('<pre class="citation-source-passage"> </pre>'), ad = /* @__PURE__ */ F('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), sd = /* @__PURE__ */ F('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), ld = /* @__PURE__ */ F('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), od = /* @__PURE__ */ F('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), cd = /* @__PURE__ */ F(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), ud = /* @__PURE__ */ F('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Ss = /* @__PURE__ */ F("<li><code> </code> </li>"), dd = /* @__PURE__ */ F('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), vd = /* @__PURE__ */ F('<div class="agent-result"> </div>'), fd = /* @__PURE__ */ F('<button class="link-btn">xoá</button>'), hd = /* @__PURE__ */ F('<li class="muted">Chưa có bước nào.</li>'), pd = /* @__PURE__ */ F(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), gd = /* @__PURE__ */ F('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function _d(e, t) {
  nn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let r = /* @__PURE__ */ le(""), a = /* @__PURE__ */ le(!1), s = /* @__PURE__ */ le(null), l = /* @__PURE__ */ le(xt([])), o = /* @__PURE__ */ le("(12*8+5)/2"), c = /* @__PURE__ */ le(0), d = /* @__PURE__ */ le(""), p = /* @__PURE__ */ le(!1), h = /* @__PURE__ */ le(""), _ = /* @__PURE__ */ le(""), g = /* @__PURE__ */ le(""), y = /* @__PURE__ */ le(null);
  const u = /* @__PURE__ */ St(() => ve.state.panelTab), b = /* @__PURE__ */ St(() => ve.state.agentTrace), w = /* @__PURE__ */ St(() => C(v(_)));
  function C(P) {
    const K = String(P || "").trim();
    return K ? /^<!doctype\s+html/i.test(K) || /^<html[\s>]/i.test(K) ? K : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + K.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  qe(() => {
    const P = () => {
      try {
        var K, H;
        O(p, !!(!((K = window.JarvisAgentChat) === null || K === void 0 || (H = K.isEnabled) === null || H === void 0) && H.call(K)));
      } catch (ye) {
        O(p, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function E(P) {
    var K, H, ye, Ge;
    const Oe = P.currentTarget.checked;
    (K = window.JarvisAgentChat) === null || K === void 0 || (H = K.setEnabled) === null || H === void 0 || H.call(K, Oe), O(p, !!(!((ye = window.JarvisAgentChat) === null || ye === void 0 || (Ge = ye.isEnabled) === null || Ge === void 0) && Ge.call(ye)));
  }
  qe(() => {
    try {
      O(r, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const S = /* @__PURE__ */ St(() => v(r).trim() ? v(r).trim().split(/\s+/).length : 0);
  function D(P) {
    O(r, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, v(r));
    } catch (K) {
    }
  }
  function z() {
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
      const H = K.detail, ye = typeof H == "string" ? H : H && typeof H == "object" && (H.html || H.code) || "";
      if (!(typeof ye != "string" || !ye.trim())) {
        O(y, null), O(h, ye, !0), O(_, ye, !0), O(g, typeof H == "object" && H && H.title ? String(H.title) : "", !0);
        try {
          localStorage.setItem(i, ye);
        } catch (Ge) {
        }
        ve.setPanelTab("preview"), ve.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", P), () => window.removeEventListener("jarvis:artifact-open", P);
  }), qe(() => {
    const P = (K) => {
      const H = K.detail;
      !H || typeof H != "object" || (O(y, {
        index: Number(H.index) || 1,
        kind: H.kind === "web" ? "web" : "rag",
        title: String(H.title || "Nguồn"),
        url: String(H.url || ""),
        passage: String(H.passage || ""),
        source: String(H.source || "")
      }, !0), ve.setPanelTab("preview"), ve.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", P), () => window.removeEventListener("jarvis:citation-open", P);
  });
  function te() {
    O(y, null);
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
  function ke() {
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
      var K, H;
      O(l, ((K = P.listTools) === null || K === void 0 ? void 0 : K.call(P)) || [], !0), O(c, (((H = P.mcpServers) === null || H === void 0 ? void 0 : H.call(P)) || []).length, !0);
    } catch (ye) {
      O(l, [], !0), O(c, 0);
    }
  }
  qe(() => {
    v(u) === "agent" && ne();
  });
  async function x() {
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
    P.preventDefault(), O(a, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function mt(P) {
    if (!v(a) || !v(s)) return;
    const K = v(s).parentElement;
    K && ve.setRightPanelWidth(K.getBoundingClientRect().right - P.clientX);
  }
  function sn(P) {
    var K, H;
    O(a, !1), (K = (H = P.currentTarget).releasePointerCapture) === null || K === void 0 || K.call(H, P.pointerId);
  }
  var Be = gd();
  kt(Be, 1, "side-panel", null, {}, { open });
  var be = T(Be);
  let Tn;
  var $n = m(be, 2), Un = T($n), En = T(Un);
  let bi;
  var ln = m(En, 2);
  let Mn;
  var Cn = m(ln, 2);
  let An;
  k(Un);
  var yi = m(Un, 2);
  k($n);
  var Xn = m($n, 2), wi = (P) => {
    var K = td(), H = At(K);
    ns(H);
    var ye = m(H, 2), Ge = T(ye), Oe = pe(Ge), Ke = m(Ge, 2), Ve = T(Ke), et = m(Ve, 2);
    k(Ke), k(ye), ge(() => {
      var Ue;
      Tr(H, v(r)), ce(Oe, `${(Ue = v(S)) !== null && Ue !== void 0 ? Ue : ""} từ`);
    }), j("input", H, D), j("click", Ve, z), j("click", et, q), J(P, K);
  }, Qn = (P) => {
    var K = Na(), H = At(K), ye = (Oe) => {
      var Ke = ld(), Ve = T(Ke), et = T(Ve), Ue = pe(et), Vt = m(et, 2), M = T(Vt), A = (de) => {
        var _e = nd();
        ge(() => He(_e, "href", v(y).url)), J(de, _e);
      };
      Re(M, (de) => {
        v(y).url && de(A);
      });
      var U = m(M, 2);
      k(Vt), k(Ve);
      var N = m(Ve, 2), B = T(N), W = pe(B, !0), Ee = m(B, 2), rt = (de) => {
        var _e = id(), bt = pe(_e, !0);
        ge(() => ce(bt, v(y).source)), J(de, _e);
      };
      Re(Ee, (de) => {
        v(y).source && de(rt);
      });
      var Me = m(Ee, 2), Xe = (de) => {
        var _e = rd(), bt = pe(_e, !0);
        ge(() => ce(bt, v(y).passage)), J(de, _e);
      }, Ot = (de) => {
        var _e = ad();
        J(de, _e);
      };
      Re(Me, (de) => {
        v(y).passage ? de(Xe) : v(y).url || de(Ot, 1);
      });
      var Pn = m(Me, 2), In = (de) => {
        var _e = sd(), bt = pe(_e, !0);
        ge(() => {
          He(_e, "href", v(y).url), ce(bt, v(y).url);
        }), J(de, _e);
      };
      Re(Pn, (de) => {
        v(y).url && de(In);
      }), k(N), k(Ke), ge(() => {
        var de;
        ce(Ue, `🔗 Nguồn [${(de = v(y).index) !== null && de !== void 0 ? de : ""}]`), ce(W, v(y).title);
      }), j("click", U, te), J(Oe, Ke);
    }, Ge = (Oe) => {
      var Ke = ud(), Ve = T(Ke), et = m(T(Ve), 2), Ue = T(et), Vt = m(Ue, 2);
      k(et), k(Ve);
      var M = m(Ve, 2);
      ns(M);
      var A = m(M, 2), U = (B) => {
        var W = od(), Ee = pe(W);
        ge(() => {
          He(Ee, "title", v(g) || "Xem trước artifact"), He(Ee, "srcdoc", v(w));
        }), J(B, W);
      }, N = (B) => {
        var W = cd();
        J(B, W);
      };
      Re(A, (B) => {
        v(_) ? B(U) : B(N, -1);
      }), k(Ke), ge(() => Tr(M, v(h))), j("click", Ue, he), j("click", Vt, ke), j("input", M, fe), j("keydown", M, (B) => {
        (B.ctrlKey || B.metaKey) && B.key === "Enter" && (B.preventDefault(), he());
      }), J(Oe, Ke);
    };
    Re(H, (Oe) => {
      v(y) ? Oe(ye) : Oe(Ge, -1);
    }), J(P, K);
  }, Yn = (P) => {
    var K = pd(), H = T(K), ye = T(H), Ge = T(ye);
    Ui(Ge), me(2), k(ye), me(2), k(H);
    var Oe = m(H, 2), Ke = T(Oe), Ve = pe(Ke), et = m(Ke, 2), Ue = T(et);
    Yt(Ue, 17, () => v(l), (re) => re.name, (re, we) => {
      var Pe = Ss(), Zn = T(Pe), ki = pe(Zn, !0), ur = m(Zn);
      k(Pe), ge(() => {
        var ei;
        ce(ki, v(we).name), ce(ur, ` — ${(ei = v(we).description) !== null && ei !== void 0 ? ei : ""}`);
      }), J(re, Pe);
    });
    var Vt = m(Ue, 2), M = (re) => {
      var we = dd();
      J(re, we);
    };
    Re(Vt, (re) => {
      v(l).length === 0 && re(M);
    }), k(et), k(Oe);
    var A = m(Oe, 2), U = m(T(A), 2), N = T(U);
    Ui(N);
    var B = m(N, 2);
    k(U);
    var W = m(U, 2), Ee = (re) => {
      var we = vd(), Pe = pe(we, !0);
      ge(() => ce(Pe, v(d))), J(re, we);
    };
    Re(W, (re) => {
      v(d) && re(Ee);
    }), k(A);
    var rt = m(A, 2), Me = T(rt), Xe = T(Me), Ot = m(Xe), Pn = (re) => {
      var we = fd();
      j("click", we, L), J(re, we);
    };
    Re(Ot, (re) => {
      v(b).length && re(Pn);
    }), k(Me);
    var In = m(Me, 2), de = T(In);
    Yt(de, 17, () => v(b), Zc, (re, we) => {
      var Pe = Ss();
      let Zn;
      var ki = T(Pe), ur = pe(ki, !0), ei = m(ki);
      k(Pe), ge((dr) => {
        Zn = kt(Pe, 1, "", null, Zn, { err: v(we).ok === !1 }), ce(ur, v(we).tool || v(we).step), ce(ei, ` → ${dr != null ? dr : ""}`);
      }, [() => String(v(we).result).slice(0, 120)]), J(re, Pe);
    });
    var _e = m(de, 2), bt = (re) => {
      var we = hd();
      J(re, we);
    };
    Re(_e, (re) => {
      v(b).length === 0 && re(bt);
    }), k(In), k(rt), k(K), ge(() => {
      var re, we, Pe;
      ou(Ge, v(p)), ce(Ve, `Tool đã đăng ký (${(re = v(l).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(we = v(c)) !== null && we !== void 0 ? we : ""}`), Tr(N, v(o)), ce(Xe, `Trace (${(Pe = v(b).length) !== null && Pe !== void 0 ? Pe : ""}) `);
    }), j("change", Ge, E), j("input", N, (re) => O(o, re.currentTarget.value, !0)), j("keydown", N, (re) => re.key === "Enter" && x()), j("click", B, x), J(P, K);
  };
  Re(Xn, (P) => {
    v(u) === "notes" ? P(wi) : v(u) === "preview" ? P(Qn, 1) : P(Yn, -1);
  }), k(Be), Hn(Be, (P) => O(s, P), () => v(s)), ge(() => {
    var P;
    Tn = kt(be, 1, "panel-resize-handle", null, Tn, { dragging: v(a) }), He(be, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = Xu.min) !== null && P !== void 0 ? P : ""}px)`), bi = kt(En, 1, "panel-tab", null, bi, { active: v(u) === "notes" }), He(En, "aria-selected", v(u) === "notes"), Mn = kt(ln, 1, "panel-tab", null, Mn, { active: v(u) === "agent" }), He(ln, "aria-selected", v(u) === "agent"), An = kt(Cn, 1, "panel-tab", null, An, { active: v(u) === "preview" }), He(Cn, "aria-selected", v(u) === "preview");
  }), j("pointerdown", be, $e), j("pointermove", be, mt), j("pointerup", be, sn), j("click", En, () => ve.setPanelTab("notes")), j("click", ln, () => ve.setPanelTab("agent")), j("click", Cn, () => ve.setPanelTab("preview")), j("click", yi, () => ve.setRightPanelOpen(!1)), J(e, Be), rn();
}
an([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var md = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function bd() {
  return xt({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var Je = bd();
function yd(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return To(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Ts(e, t) {
  e === "sessions" ? Je.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? Je.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? Je.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? Je.activeId = t != null ? t : null : e === "sessionFilter" && (Je.sessionFilter = t == null ? "" : String(t));
}
function wd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of md) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => Je[t],
        set: (n) => Ts(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: Je,
      snapshot: yd,
      get: (t) => Je[t],
      set: (t, n) => Ts(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var kd = /* @__PURE__ */ F("<option>(Không có phiên khớp)</option>"), xd = /* @__PURE__ */ F("<option> </option>"), Sd = /* @__PURE__ */ F("<span> </span>"), Td = /* @__PURE__ */ F('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), $d = /* @__PURE__ */ F('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Ed = /* @__PURE__ */ F('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Md(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le(null), i = /* @__PURE__ */ le(!1), r = /* @__PURE__ */ le(xt([])), a = /* @__PURE__ */ le("Đang tải…");
  function s(M) {
    const A = [], U = window;
    let N = null;
    try {
      var B;
      N = ((B = U.getModelMeta) === null || B === void 0 || (B = B.call(U, M)) === null || B === void 0 ? void 0 : B.model) || null;
    } catch (Me) {
      N = null;
    }
    const W = String(M || "").toLowerCase();
    ((Array.isArray(N == null ? void 0 : N.inputModalities) ? N.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(W)) && A.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Ee = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), rt = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(W);
    return (Ee || rt) && A.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(W) && A.push({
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
    O(a, A ? A.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const M = v(n);
    if (!M) return;
    const A = [], U = (N, B) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: B,
      badges: s(N.value)
    });
    Array.from(M.children).forEach((N) => {
      if (N.tagName === "OPTGROUP") {
        const B = N, W = Array.from(B.querySelectorAll("option")).map((Ee) => U(Ee, Ee.dataset.provider || ""));
        A.push({
          label: B.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || B.label,
          count: W.length,
          items: W
        });
      } else if (N.tagName === "OPTION") {
        const B = N;
        let W = A.find((Ee) => Ee.label === "Khác");
        W || (W = {
          label: "Khác",
          count: 0,
          items: []
        }, A.push(W)), W.items.push(U(B, B.dataset.provider || "")), W.count = W.items.length;
      }
    }), O(r, A, !0), o();
  }
  function d(M, A) {
    return M ? String(M.name || "").toLowerCase().includes(A) ? !0 : (M.his || []).some((U) => String(U.model || "").toLowerCase().includes(A) ? !0 : String(U.text || "").toLowerCase().includes(A)) : !1;
  }
  const p = /* @__PURE__ */ St(() => {
    const M = (Je.sessionFilter || "").trim().toLowerCase(), A = Je.sessions || [];
    let U = A;
    if (M) {
      const N = A.filter((W) => d(W, M)), B = A.find((W) => W.id === Je.activeId);
      U = B && !N.includes(B) ? [B, ...N] : N;
    }
    return U.map((N) => {
      var B, W;
      const Ee = N.pinned ? "📌 " : N.color ? "● " : "";
      return {
        id: String((B = N.id) !== null && B !== void 0 ? B : ""),
        label: `${Ee}${(W = N.name) !== null && W !== void 0 ? W : ""}`
      };
    });
  }), h = /* @__PURE__ */ St(() => {
    const M = Je.sessions.find((N) => N.id === Je.activeId), A = window.apiKeys, U = (M == null ? void 0 : M.engine) === "interactions" && (M != null && M.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(A) ? A.indexOf(M.assignedApiKey) : -1) + 1}` : "";
    return `${Je.chatHistory.length} tin nhắn${U}`;
  });
  qe(() => {
    const M = Je.activeId, A = document.getElementById("session-select");
    A && M && A.value !== M && (A.value = M);
  }), qe(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function _(M, A) {
    const U = v(n);
    if (!U) return;
    const N = Array.from(U.options), B = N.find((W) => W.value === M && (!A || W.dataset.provider === A)) || N.find((W) => W.value === M);
    B && (U.selectedIndex = N.indexOf(B), U.dispatchEvent(new Event("change", { bubbles: !0 })), o(), y(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    O(i, !0), c();
  }
  function y() {
    O(i, !1);
  }
  function u() {
    v(i) ? y() : g();
  }
  function b(M) {
    M.key === "Escape" && (M.preventDefault(), y());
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
      U && !U.contains(A.target) && y();
    };
    return document.addEventListener("click", M, !0), () => document.removeEventListener("click", M, !0);
  });
  var w = Ed(), C = m(T(w), 2), E = m(T(C), 2), S = m(T(E), 2), D = T(S), z = (M) => {
    var A = kd();
    A.value = A.__value = "", J(M, A);
  }, q = (M) => {
    var A = Na(), U = At(A);
    Yt(U, 17, () => v(p), (N) => N.id, (N, B) => {
      var W = xd(), Ee = pe(W, !0), rt = {};
      ge(() => {
        if (ru(W, v(B).id === Je.activeId), ce(Ee, v(B).label), rt !== (rt = v(B).id)) {
          var Me;
          W.value = (Me = W.__value = rt) !== null && Me !== void 0 ? Me : "";
        }
      }), J(N, W);
    }), J(M, A);
  };
  Re(D, (M) => {
    v(p).length === 0 ? M(z) : M(q, -1);
  }), k(S);
  var te = m(S, 4), fe = m(T(te), 4), he = T(fe), ke = T(he);
  ke.value = ke.__value = "tavily";
  var ne = m(ke);
  ne.value = ne.__value = "serper", k(he), k(fe), me(12), k(te);
  var x = m(te, 2), L = m(x, 2), $e = m(T(L), 4), mt = T($e), sn = pe(mt, !0);
  me(2), k($e);
  var Be = m($e, 2);
  let be;
  var Tn = T(Be), $n = T(Tn), Un = pe($n), En = m($n, 2), bi = pe(En);
  k(Tn);
  var ln = m(Tn, 2);
  Yt(ln, 21, () => v(r), (M) => M.label, (M, A) => {
    var U = $d(), N = At(U), B = T(N), W = m(B), Ee = pe(W);
    k(N);
    var rt = m(N, 2);
    Yt(rt, 17, () => v(A).items, (Me) => Me.provider + "::" + Me.value, (Me, Xe) => {
      var Ot = Td(), Pn = T(Ot), In = pe(Pn, !0), de = m(Pn, 2);
      Yt(de, 21, () => v(Xe).badges, (_e) => _e.text, (_e, bt) => {
        var re = Sd(), we = pe(re, !0);
        ge(() => {
          var Pe;
          kt(re, 1, `mbadge ${(Pe = v(bt).cls) !== null && Pe !== void 0 ? Pe : ""}`), ce(we, v(bt).text);
        }), J(_e, re);
      }), k(de), k(Ot), ge(() => {
        var _e;
        He(Ot, "aria-selected", v(Xe).value === ((_e = v(n)) === null || _e === void 0 ? void 0 : _e.value)), ce(In, v(Xe).label);
      }), j("click", Ot, () => _(v(Xe).value, v(Xe).provider)), J(Me, Ot);
    }), ge(() => {
      var Me, Xe;
      ce(B, `${(Me = v(A).label) !== null && Me !== void 0 ? Me : ""} `), ce(Ee, `(${(Xe = v(A).items.length) !== null && Xe !== void 0 ? Xe : ""})`);
    }), J(M, U);
  }), k(ln), k(Be), k(L);
  var Mn = m(L, 2), Cn = m(T(Mn), 2), An = T(Cn);
  An.value = An.__value = "stream";
  var yi = m(An);
  yi.value = yi.__value = "interactions", k(Cn), k(Mn);
  var Xn = m(Mn, 2), wi = m(T(Xn), 2), Qn = T(wi);
  Qn.value = Qn.__value = "minimal";
  var Yn = m(Qn);
  Yn.value = Yn.__value = "low";
  var P = m(Yn);
  P.value = P.__value = "medium";
  var K = m(P);
  K.value = K.__value = "high", k(wi), k(Xn);
  var H = m(Xn, 2), ye = m(T(H), 2), Ge = T(ye);
  Ge.value = Ge.__value = "auto", k(ye), me(2), k(H), me(6), k(E), k(C);
  var Oe = m(C, 2), Ke = T(Oe), Ve = pe(Ke, !0), et = m(Ke, 2), Ue = T(et), Vt = m(Ue, 2);
  me(2), k(et), k(Oe), k(w), ge((M, A) => {
    He($e, "aria-expanded", v(i)), ce(sn, v(a)), be = kt(Be, 1, "model-picker-popover", null, be, { open: v(i) }), ce(Un, `Google: ${M != null ? M : ""} key`), ce(bi, `${A != null ? A : ""} model`), ce(Ve, v(h));
  }, [() => l(), () => v(r).reduce((M, A) => M + A.items.length, 0)]), j("click", x, () => {
    var M, A;
    return (M = (A = window).openKnowledgeModal) === null || M === void 0 ? void 0 : M.call(A);
  }), j("click", $e, u), j("keydown", Be, b), j("click", Ue, () => {
    var M, A;
    return (M = (A = window).openCloudSyncModal) === null || M === void 0 ? void 0 : M.call(A);
  }), j("click", Vt, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), J(e, w), rn();
}
an(["click", "keydown"]);
var Cd = /* @__PURE__ */ F('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Ad(e, t) {
  nn(t, !0);
  let n = /* @__PURE__ */ le("…");
  qe(() => {
    const x = document.querySelector('meta[name="jarvis-app-version"]');
    x && O(n, x.getAttribute("content") || "…", !0);
  });
  var i = Cd(), r = At(i), a = T(r), s = m(T(a), 2), l = m(T(s), 4), o = pe(l);
  k(s), k(a);
  var c = m(a, 2), d = T(c), p = m(d, 2), h = m(p, 2), _ = m(h, 6), g = T(_), y = m(g, 2), u = T(y), b = m(u, 2), w = m(b, 2);
  me(6), k(y), k(_), k(c), k(r);
  var C = m(r, 10), E = m(T(C), 2), S = m(T(E), 10), D = m(S, 2), z = m(D, 2);
  k(E);
  var q = m(E, 2), te = T(q), fe = m(te, 2), he = m(fe, 2), ke = m(he, 2), ne = m(ke, 2);
  k(q), me(6), k(C), ge(() => {
    var x;
    return ce(o, `v${(x = v(n)) !== null && x !== void 0 ? x : ""}`);
  }), j("click", d, () => {
    var x, L;
    return (x = (L = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", p, () => {
    var x, L;
    return (x = (L = window).startLiveVoiceCall) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", h, () => {
    var x, L;
    return (x = (L = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", g, () => {
    var x, L;
    return (x = (L = window).toggleHeaderMore) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", u, () => {
    var x, L;
    return (x = (L = window).openLiveTranslateModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", b, () => {
    var x, L;
    return (x = (L = window).openDailyBriefing) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", w, () => {
    var x, L;
    return (x = (L = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", S, () => {
    var x, L;
    return (x = (L = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", D, () => {
    var x, L;
    return (x = (L = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", z, () => {
    var x, L;
    return (x = (L = window).toggleComposerMore) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", te, () => {
    var x, L;
    return (x = (L = window).openKnowledgeModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", fe, () => {
    var x, L;
    return (x = (L = window).openTTSStudioModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", he, () => {
    var x, L;
    return (x = (L = window).openDailyBriefing) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", ke, () => {
    var x, L;
    return (x = (L = window).openLiveTranslateModal) === null || x === void 0 ? void 0 : x.call(L);
  }), j("click", ne, () => {
    var x, L;
    return (x = (L = window).openCloudSyncModal) === null || x === void 0 ? void 0 : x.call(L);
  }), J(e, i), rn();
}
an(["click"]);
var Pd = /* @__PURE__ */ F('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), Id = /* @__PURE__ */ F('<div class="settings-nav-root" style="display: contents"></div>');
function Ld(e, t) {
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
  function i(a) {
    try {
      window.dispatchEvent(new CustomEvent("jarvis:settings-nav", { detail: {
        action: "open",
        category: a
      } }));
    } catch (s) {
    }
  }
  var r = Id();
  Yt(r, 21, () => n, (a) => a.id, (a, s) => {
    var l = Pd(), o = T(l), c = pe(o, !0), d = m(o, 2), p = T(d), h = pe(p, !0), _ = m(p, 2), g = pe(_, !0);
    k(d), me(2), k(l), ge(() => {
      He(l, "data-category", v(s).id), He(l, "aria-label", v(s).ariaLabel), ce(c, v(s).icon), ce(h, v(s).name), ce(g, v(s).subtitle);
    }), j("click", l, () => i(v(s).id)), J(a, l);
  }), k(r), J(e, r), rn();
}
an(["click"]);
var Nd = /* @__PURE__ */ F(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function Bd(e) {
  function t() {
    var _;
    const g = window;
    (_ = g.openMcpServersModal) === null || _ === void 0 || _.call(g);
  }
  var n = Nd(), i = m(At(n), 2), r = T(i), a = m(T(r), 2), s = T(a), l = m(T(s), 2), o = T(l);
  o.value = o.__value = "tavily";
  var c = m(o);
  c.value = c.__value = "serper", k(l), k(s), me(8), k(a), k(r);
  var d = m(r, 2), p = m(T(d), 2), h = T(p);
  me(4), k(p), k(d), k(i), j("click", h, t), J(e, n);
}
an(["click"]);
var Od = /* @__PURE__ */ F('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Rd(e) {
  var t = Od();
  me(2), J(e, t);
}
var qd = /* @__PURE__ */ F('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function jd(e) {
  var t = qd();
  me(2), J(e, t);
}
var Dd = /* @__PURE__ */ F('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function Gd(e) {
  var t = Dd();
  me(2), J(e, t);
}
var Kd = /* @__PURE__ */ F(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function Hd(e) {
  var t = Kd(), n = m(At(t), 2), i = m(T(n), 4), r = m(T(i), 2), a = m(T(r), 2), s = m(T(a), 4), l = m(T(s)), o = T(l);
  o.value = o.__value = "light";
  var c = m(o);
  c.value = c.__value = "minimal";
  var d = m(c);
  d.value = d.__value = "none", k(l), k(s);
  var p = m(s, 2), h = m(T(p)), _ = T(h);
  _.value = _.__value = "gentle";
  var g = m(_);
  g.value = g.__value = "bright";
  var y = m(g);
  y.value = y.__value = "silent", k(h), k(p);
  var u = m(p, 2), b = m(T(u)), w = T(b);
  w.value = w.__value = "off";
  var C = m(w);
  C.value = C.__value = "light";
  var E = m(C);
  E.value = E.__value = "strong", k(b), k(u), me(2), k(a);
  var S = m(a, 2), D = m(T(S), 2), z = m(T(D)), q = T(z);
  q.value = q.__value = "full";
  var te = m(q);
  te.value = te.__value = "subtle";
  var fe = m(te);
  fe.value = fe.__value = "off", k(z), k(D), me(2), k(S), k(r), k(i), k(n), J(e, t);
}
var Jd = /* @__PURE__ */ F(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function zd(e) {
  var t = Jd(), n = m(At(t), 2), i = T(n), r = m(T(i), 4), a = m(T(r), 2), s = T(a);
  s.value = s.__value = "comfortable";
  var l = m(s);
  l.value = l.__value = "compact", k(a), me(2), k(r), me(2), k(i), me(8), k(n), J(e, t);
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
    const a = Array.isArray((i = r.parameters) === null || i === void 0 ? void 0 : i.required) ? r.parameters.required : [];
    for (const c of a) if (t == null || t[c] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${c}'`
    };
    const s = Promise.resolve().then(() => r.handler(t)).then((c) => ({
      ok: !0,
      result: c
    })).catch((c) => ({
      ok: !1,
      error: String((c == null ? void 0 : c.message) || c)
    }));
    if (!n) return s;
    let l;
    const o = new Promise((c) => {
      l = setTimeout(() => c({
        ok: !1,
        error: `Tool ${e}: timeout ${n}ms`
      }), n);
    });
    try {
      return await Promise.race([s, o]);
    } finally {
      clearTimeout(l);
    }
  }
};
function Wd(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function zl(e) {
  const t = Wd(String(e));
  let n = 0;
  const i = () => t[n], r = () => t[n++];
  function a() {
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
  function s() {
    return i() === "-" ? (r(), -s()) : i() === "+" ? (r(), s()) : l();
  }
  function l() {
    const p = a();
    return i() === "^" ? (r(), Math.pow(p, s())) : p;
  }
  function o() {
    let p = s();
    for (; i() === "*" || i() === "/" || i() === "%"; ) {
      const h = r(), _ = s();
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
      value: zl(n)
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
      var a, s, l, o;
      return {
        text: ((a = r.item) === null || a === void 0 ? void 0 : a.text) || "",
        title: ((s = r.item) === null || s === void 0 ? void 0 : s.title) || ((l = r.item) === null || l === void 0 ? void 0 : l.docName) || "",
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
  safeCalc: zl
});
function Ga(e = []) {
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
function Fl(e) {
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
  let a = r(n);
  if (!a) {
    const o = n.indexOf("{"), c = n.lastIndexOf("}");
    o >= 0 && c > o && (a = r(n.slice(o, c + 1)));
  }
  if (!a || typeof a != "object") return null;
  const s = a.action === "final" || a.action === "tool" ? a.action : void 0, l = a.name || a.tool;
  return !s && !l && !a.answer ? null : {
    action: s,
    name: l,
    arguments: a.arguments || a.args || a.input || {},
    answer: (t = a.answer) !== null && t !== void 0 ? t : a.response
  };
}
async function Vl(e = {}) {
  const { goal: t, llm: n, registry: i, maxSteps: r = 50, onStep: a, systemPrompt: s, history: l = [] } = e;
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
  const o = typeof i.list == "function" ? i.list() : [], c = s || Ga(o), d = [];
  let p = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), h = 0;
  for (let g = 1; g <= Math.max(1, r); g++) {
    const y = `${c}

${p}`;
    let u;
    try {
      u = await n(y);
    } catch (S) {
      return d.push({
        step: g,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(S == null ? void 0 : S.message) || S}`
      }), a == null || a(d[d.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: d
      };
    }
    const b = Fl(u);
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
      }), a == null || a(d[d.length - 1], { goal: t }), {
        done: !0,
        answer: S,
        steps: d
      };
    }
    const w = b.name;
    if (!w) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
    };
    const C = await i.execute(w, b.arguments || {});
    h = C.ok ? 0 : h + 1;
    const E = {
      step: g,
      tool: w,
      args: b.arguments || {},
      ok: !!C.ok,
      result: C.ok ? C.result : C.error
    };
    if (d.push(E), a == null || a(E, { goal: t }), p += `
Kết quả công cụ [${w}]: ${JSON.stringify(C).slice(0, 4e3)}`, h >= 3) return {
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
  buildSystemPrompt: Ga,
  extractJsonAction: Fl,
  runAgent: Vl,
  ...window.JarvisAgent || {}
});
var Ul = "jarvis_mcp_servers";
function Ka() {
  try {
    const e = localStorage.getItem(Ul), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function Xl(e) {
  try {
    return localStorage.setItem(Ul, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function Fd(e = {}) {
  const { getClient: t } = e, n = Ka();
  if (!n.length) return null;
  let i = null;
  const r = () => (i || (i = (async () => {
    let a = null;
    return t || ({ McpClient: a } = await import("./mcp-client-DAPmEDQy.js")), n.map((s) => {
      const l = t ? t(s) : new a(s);
      return {
        name: s.name || s.url,
        client: l
      };
    });
  })()), i);
  return {
    list: async () => {
      const a = [];
      for (const { name: s, client: l } of await r()) try {
        (await l.listTools() || []).forEach((o) => a.push({
          server: s,
          ...o
        }));
      } catch (o) {
        a.push({
          server: s,
          error: String((o == null ? void 0 : o.message) || o)
        });
      }
      return a;
    },
    call: async (a, s) => {
      let l;
      for (const { client: o } of await r()) try {
        return await o.callTool(a, s);
      } catch (c) {
        l = c;
      }
      throw l || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${a}`);
    }
  };
}
typeof window != "undefined" && (window.JarvisMcpTools = {
  loadMcpServers: Ka,
  saveMcpServers: Xl,
  createMcpHandlers: Fd
});
function $s(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Ze(Ou, { target: t }) : null;
}
function Es(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Ze(ed, { target: t }) : null;
}
function Ms(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Ze(Md, { target: t }) : null;
}
function Cs(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Ze(Ad, { target: t }) : null;
}
function Lr(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ze(Ld, { target: t });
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
    const a = Ze(Bd, { target: t });
    t.dataset.svelteSettingsTools = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (s) {
    }
    return a;
  } catch (a) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsTools, console.error("[SvelteIsland] SettingsToolsPage mount failed:", a), null;
  }
}
function Vd(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const a = Ze(Rd, { target: t });
    t.dataset.svelteSettingsChatLive = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (s) {
    }
    return a;
  } catch (a) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsChatLive, console.error("[SvelteIsland] SettingsChatLivePage mount failed:", a), null;
  }
}
function Br(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const a = Ze(jd, { target: t });
    t.dataset.svelteSettingsMemoryData = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (s) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (s) {
    }
    return a;
  } catch (a) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsMemoryData, console.error("[SvelteIsland] SettingsMemoryDataPage mount failed:", a), null;
  }
}
function Or(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const a = Ze(Gd, { target: t });
    t.dataset.svelteSettingsSystem = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (s) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (s) {
    }
    return a;
  } catch (a) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsSystem, console.error("[SvelteIsland] SettingsSystemPage mount failed:", a), null;
  }
}
function As(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Ze(Hd, { target: t });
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
      var a, s;
      (a = (s = window).initVoiceMotionSettings) === null || a === void 0 || a.call(s);
    } catch (o) {
    }
    return l;
  } catch (l) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsPersonaVoice, console.error("[SvelteIsland] SettingsPersonaVoicePage mount failed:", l), null;
  }
}
function Rr(e) {
  const t = e != null ? e : document.getElementById("settings-category-giao-dien");
  if (!t || t.dataset.svelteSettingsAppearance === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const a = Ze(zd, { target: t });
    t.dataset.svelteSettingsAppearance = "1";
    try {
      var i, r;
      (i = (r = window).initCollapsibleSections) === null || i === void 0 || i.call(r);
    } catch (s) {
    }
    try {
      document.dispatchEvent(new CustomEvent("jarvis:partial-injected", { detail: { name: "settings" } }));
    } catch (s) {
    }
    return a;
  } catch (a) {
    return t.innerHTML = n, delete t.dataset.svelteSettingsAppearance, console.error("[SvelteIsland] SettingsAppearancePage mount failed:", a), null;
  }
}
function Ps(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Ze(_d, { target: t });
  let i = ve.state.rightPanelOpen;
  const r = (a = !1) => {
    const s = ve.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", ve.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", s), t.setAttribute("aria-hidden", s ? "false" : "true");
    }, o = s !== i;
    if (i = s, a && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(l);
        return;
      } catch (d) {
      }
    }
    l();
  };
  return r(!1), Hl(() => r(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const r = () => {
      const a = ve.state.rightPanelOpen;
      i.setAttribute("aria-pressed", a ? "true" : "false"), i.classList.toggle("active", a);
    };
    i.addEventListener("click", () => ve.toggleRightPanel()), Hl(r), r();
  };
  wd(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => ws("confirm", String(i != null ? i : "")).then((r) => r === !0), window.appPrompt = (i, r) => ws("prompt", String(i != null ? i : ""), r).then((a) => typeof a == "string" ? a : null), window.JarvisUI = {
    toggleRightPanel: () => ve.toggleRightPanel(),
    setRightPanelOpen: (i) => ve.setRightPanelOpen(i),
    setRightPanelWidth: (i) => ve.setRightPanelWidth(i),
    setPanelTab: (i) => ve.setPanelTab(i),
    setComposerSending: (i) => ve.setComposerSending(i),
    pushAgentTrace: (i) => ve.pushAgentTrace(i),
    clearAgentTrace: () => ve.clearAgentTrace(),
    getSnapshot: () => Uu()
  }, window.mountJarvisIsland = $s, window.mountJarvisComposer = Es, window.mountJarvisSidePanel = Ps, window.mountJarvisSidebar = Ms, window.mountJarvisChatView = Cs, window.mountJarvisSettingsNav = Lr, window.mountJarvisSettingsTools = Nr, window.mountJarvisSettingsChatLive = Vd, window.mountJarvisSettingsMemoryData = Br, window.mountJarvisSettingsSystem = Or, window.mountJarvisSettingsPersonaVoice = As, window.mountJarvisSettingsAppearance = Rr;
  const e = Wl({
    ragSearch: (i, r) => {
      var a, s, l;
      return (a = (s = window.JarvisRAG) === null || s === void 0 || (l = s.searchSimilar) === null || l === void 0 ? void 0 : l.call(s, i, r)) !== null && a !== void 0 ? a : Promise.resolve([]);
    },
    mcp: {
      list: async () => {
        var i;
        const r = (i = window.JarvisMcpTools) === null || i === void 0 ? void 0 : i.createMcpHandlers();
        return r ? r.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (i, r) => {
        var a;
        const s = (a = window.JarvisMcpTools) === null || a === void 0 ? void 0 : a.createMcpHandlers();
        return s ? s.call(i, r) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (i, r) => e.execute(i, r),
    runAgent: (i) => Vl({
      registry: e,
      ...i
    }),
    systemPrompt: () => Ga(e.list()),
    mcpServers: () => Ka(),
    setMcpServers: (i) => Xl(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && $s();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Ms();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Cs();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Es();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Ps();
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
        As();
      }],
      ["SettingsAppearancePage", () => {
        Rr();
      }]
    ];
    for (const [r, a] of i) try {
      a();
    } catch (s) {
      console.error("[SvelteIsland] mount failed:", r, s);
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
        Lr(), Nr(), Br(), Or(), Rr();
      } catch (a) {
        console.error("[SvelteIsland] Settings lazy mount failed:", a);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Cs as mountJarvisChatView,
  Es as mountJarvisComposer,
  $s as mountJarvisIsland,
  Rr as mountJarvisSettingsAppearance,
  Vd as mountJarvisSettingsChatLive,
  Br as mountJarvisSettingsMemoryData,
  Lr as mountJarvisSettingsNav,
  As as mountJarvisSettingsPersonaVoice,
  Or as mountJarvisSettingsSystem,
  Nr as mountJarvisSettingsTools,
  Ps as mountJarvisSidePanel,
  Ms as mountJarvisSidebar
};
