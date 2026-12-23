var oa = Array.isArray, to = Array.prototype.indexOf, Wn = Array.prototype.includes, Qi = Array.from, Wa = Object.keys, Yi = Object.defineProperty, un = Object.getOwnPropertyDescriptor, no = Object.getOwnPropertyDescriptors, Bs = Object.prototype, io = Array.prototype, ca = Object.getPrototypeOf, Va = Object.isExtensible, pn = () => {
};
function ro(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Os() {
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
function ao(e, t) {
  if (ci(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (ci(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function so(e) {
  var t = ao(e, "string");
  return ci(t) == "symbol" ? t : t + "";
}
function ie(e, t, n) {
  return (t = so(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var vr, av = 1 << 24, At = 1024, Ct = 2048, Ve = 4096, ua = 8192, Rs = 16384, da = 32768, Kr = 1 << 25, Zi = 65536, sv = 1 << 17, lv = 1 << 18, Vn = 1 << 19, lo = 1 << 20, hn = 1 << 25, Fa = 1 << 21, va = 1 << 22, mn = 1 << 23, oo = 1 << 27, kn = 1 << 26, $i = /* @__PURE__ */ Symbol("$state"), qs = /* @__PURE__ */ Symbol("component"), co = /* @__PURE__ */ Symbol("legacy props"), uo = /* @__PURE__ */ Symbol("proxy path"), Dr = /* @__PURE__ */ Symbol("attributes"), jr = /* @__PURE__ */ Symbol("class"), vo = /* @__PURE__ */ Symbol("style"), Mi = /* @__PURE__ */ Symbol("text"), li = /* @__PURE__ */ Symbol("form reset");
var Gr = new class extends Error {
  constructor(...t) {
    super(...t), ie(this, "name", "StaleReactionError"), ie(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), fo = !!(!((vr = globalThis.document) === null || vr === void 0) && vr.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var po = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, en = {}, Ie = /* @__PURE__ */ Symbol("uninitialized");
function ho() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function go(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function er(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function bo() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var X = !1;
function ct(e) {
  X = e;
}
var le;
function Ze(e) {
  if (e === null)
    throw er(), en;
  return le = e;
}
function tr() {
  return Ze(/* @__PURE__ */ It(le));
}
function w(e) {
  if (X) {
    if (/* @__PURE__ */ It(le) !== null)
      throw er(), en;
    le = e;
  }
}
function ce(e = 1) {
  if (X) {
    for (var t = e, n = le; t--; ) n = /* @__PURE__ */ It(n);
    le = n;
  }
}
function Bi(e = !0) {
  for (var t = 0, n = le; ; ) {
    if (Lt(n) === 8) {
      var i, r = (i = Sn(n)) !== null && i !== void 0 ? i : "";
      if (r === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
    }
    var a = /* @__PURE__ */ It(n);
    e && Sa(n), n = a;
  }
}
function fa(e) {
  var t;
  if (!e || Lt(e) !== 8)
    throw er(), en;
  return (t = Sn(e)) !== null && t !== void 0 ? t : "";
}
function Ks(e) {
  return e === this.v;
}
function Ds(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function js(e) {
  return !Ds(e, this.v);
}
function Gs(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function mo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function _o(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function yo() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function wo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ko() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function xo() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Hs() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function So() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function To() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function $o() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Mo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var oe = !1, pa = !1;
var xe = !1;
var Eo = [];
function Ao(e, t = !1, n = !1) {
  return Ei(e, /* @__PURE__ */ new Map(), "", Eo, null, n);
}
function Ei(e, t, n, i, r = null, a = !1) {
  if (typeof e == "object" && e !== null) {
    var s = t.get(e);
    if (s !== void 0) return s;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (oa(e)) {
      var l = Array(e.length);
      t.set(e, l), r !== null && t.set(r, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Ei(c, t, n, i, null, a));
      }
      return l;
    }
    if (ca(e) === Bs) {
      l = {}, t.set(e, l), r !== null && t.set(r, l);
      for (var u of Object.keys(e)) l[u] = Ei(e[u], t, n, i, null, a);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !a) return Ei(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (h) {
    return e;
  }
}
var vn = [];
function Js() {
  var e = vn;
  vn = [], ro(e);
}
function tn(e) {
  if (vn.length === 0 && !oi) {
    var t = vn;
    queueMicrotask(() => {
      t === vn && Js();
    });
  }
  vn.push(e);
}
function Co() {
  for (; vn.length > 0; ) Js();
}
var Po = ~(Ct | Ve | At);
function We(e, t) {
  e.f = e.f & Po | t;
}
function bi(e) {
  (e.f & 512) !== 0 || e.edges === null ? We(e, At) : We(e, Ve);
}
var Ce = null;
function Jn(e) {
  Ce = e;
}
function rn(e, t = !1, n) {
  Ce = {
    p: Ce,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: ee,
    l: pa && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function an(e) {
  var t = Ce, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) vl(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ce = t.p, 0)
    var r;
  return ha(e);
}
function ha(e = {}) {
  return Yi(e, qs, { value: !0 }), e;
}
function mi() {
  return !pa || Ce !== null && Ce.l === null;
}
var $ = null;
function zs(e) {
  $ = e;
}
var Oi = 0, Ai = [];
function Wt(e) {
  var t = $;
  return $ = e, Oi += 1, X && e !== null && (ct(!1), Ai.push(Oi)), t;
}
function Vt(e) {
  Ai[Ai.length - 1] === Oi && (Ai.pop(), ct(!0)), Oi -= 1, $ = e;
}
function Ws(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function ga(e, t) {
  Ws(e, t), t.add(e);
}
function Q(e, t, n) {
  Ws(e, t), t.set(e, n);
}
function I(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function se(e, t, n) {
  return e.set(I(e, t), n), n;
}
function p(e, t) {
  return e.get(I(e, t));
}
function Io(e, t, n, i) {
  var r = ee, a = t.map(mi() ? ba : Fs);
  if (!oe) {
    i(a);
    return;
  }
  var s = e.filter((u) => !u.settled);
  if (s.length > 0) {
    var l = Lo(), o = Vs();
    (s.length === 1 ? s[0].promise : Promise.all(s.map((u) => u.promise))).then(() => {
      if ((r.f & 16384) === 0) {
        l(s[0].run.get_batch());
        try {
          c();
        } catch (u) {
          Mt(u, r);
        }
        Hr();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((f) => f.failed)) {
      if (n.length === 0) {
        i(a);
        return;
      }
      var u = n.map((f) => /* @__PURE__ */ Oo(f)), h = null;
      ar(() => {
        for (var f of u) if (Ro(f)) {
          v(f);
          return;
        }
        h !== null ? R.revalidate_branch(h) : h = rt(() => {
          try {
            i([...a, ...u]);
          } catch (b) {
            Mt(b, r);
          }
        });
      }, Zi);
    }
  }
}
function Lo() {
  var e = ee, t = Y, n = Ce, i = R, r = xe ? $ : null;
  if (0) var a;
  return function(l = i) {
    Pt(e), ut(t), Jn(n), xe && zs(r), l !== null && (e.f & 16384) === 0 && ot(l).activate();
  };
}
var No = !1;
function Hr(e = !0) {
  No = !1, Pt(null), ut(null), Jn(null), xe && zs(null), e && (R == null || R.deactivate());
}
var Bo = null;
function Vs() {
  var e = ee, t = e.b, n = ot(R);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), ot(n).decrement(e);
  };
}
function ot(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function ba(e) {
  var t = 2 | Ct;
  return ee !== null && (ee.f |= Vn), {
    ctx: Ce,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ks,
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
var xt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Oo(e, t, n, i) {
  var r = fi(Ie);
  r.f |= va;
  var a = /* @__PURE__ */ new Set(), s = Bo, l = s && R, o = s && [];
  function c(u = !1) {
    var h = o;
    if (h !== null) {
      o = u ? null : [], u && (l = null);
      for (const f of h) f();
    }
  }
  return Sc(() => {
    var u, h = ee, f = Os();
    try {
      var b = e();
      if (b === Ie) return;
      var g = Promise.resolve(b), y = Be == null ? void 0 : Be.signal;
      g.then((A) => {
        Hr(), y != null && y.aborted || f.resolve(A);
      }, (A) => {
        Hr(), !(y != null && y.aborted || A === Gr && s === null) && f.reject(A === Gr ? xt : A);
      });
    } catch (A) {
      f.reject(A);
    }
    var d = R, _ = Vs();
    (u = d.async_deriveds.get(h)) === null || u === void 0 || u.reject(xt), a.add(f), d.async_deriveds.set(h, f);
    const x = (A, M = void 0) => {
      if (o !== null && M !== xt) {
        var S;
        if ((S = l) !== null && S !== void 0 || (l = d), ot(d) !== ot(l)) {
          o.push(() => {
            var W = (h.f & 16384) !== 0 || (d.linked ? d.async_deriveds.get(h) !== f : !ot(d).linked);
            x(A, W ? xt : M);
          });
          return;
        }
      }
      if (_(), a.delete(f), M) {
        if (o !== null && l !== null && (a.size > 0 || M === xt) && ot(l) === ot(d) && ot(d).async_deriveds.get(h) === f) {
          l = null, c();
          return;
        } else if (M === xt) return;
      }
      var D = r.equals(A) && !M && (r.f & 8388608) === 0;
      ot(d).capture(r, M != null ? M : A, D, !!M), s !== null && (s.switch(d), s.continued.push(() => c(!0)), s = null), i == null || i(M), i = void 0;
    };
    f.promise.then(x, (A) => x(null, A || "unknown"));
  }), Ma(() => {
    i == null || i(xt), i = void 0;
    for (const u of a) u.reject(xt);
    o !== null && queueMicrotask(() => c(!0));
  }), r;
}
function Ro(e) {
  var t;
  return ((t = G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v === Ie;
}
// @__NO_SIDE_EFFECTS__
function Tt(e) {
  const t = /* @__PURE__ */ ba(e);
  return oe || _l(t), t;
}
// @__NO_SIDE_EFFECTS__
function Fs(e) {
  const t = /* @__PURE__ */ ba(e);
  return t.equals = js, t;
}
function qo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Fe(t[n]);
  }
}
function nr(e) {
  var t = ee, n = e.parent;
  if (!Bt && n !== null && e.v !== Ie && (n.f & 24576) !== 0)
    return ho(), bi(e), e.v;
  Pt(n);
  var i = vi;
  try {
    return qo(e), Sl(e);
  } finally {
    Pt(t);
  }
}
function ui(e) {
  var t = e;
  if (or(t)) {
    var n = de == null ? void 0 : de.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Wi(i.deps, i.dv) ? (n.delete(t), Ml(t, i)) : nr(t);
  }
}
function Ri(e) {
  var t = Se, n = t.get(e);
  if (n !== void 0 || Ne !== null && (e.f & 512) === 0 && (n = Cc(e), n !== void 0))
    return n;
  var i = hi, r = de, a = G.get(e), s = a != null ? a : e, l = a === void 0 ? (e.f & kn) !== 0 : a.assigned, o = r.get_record(e);
  if (l && !Ia((o != null ? o : e).deps, s.wv)) n = s;
  else if (o !== void 0 && Wi(o.deps, o.dv)) n = o;
  else if (a === void 0 && !l && e.dv !== null && Wi(e.deps, e.dv)) n = e;
  else {
    var c, u;
    nr(e), n = (c = (u = r.records) === null || u === void 0 ? void 0 : u.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : Ne !== null && Pc(e, n, i), n;
}
function Ko(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Na(n), n.fn !== null && (n.teardown = pn), Ba(n), Aa(n);
    }
  }
}
function Us(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && zn(t);
}
var Xs, je = null, dn = null, R = null, Ci = null, Z = null;
function Jr(e) {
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
function Qs(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var G = null, Se = null, de = null, zr = null, Pi = /* @__PURE__ */ new Set(), _n = /* @__PURE__ */ new Set(), oi = !1, di = null, qi = null, Ys = 0;
var on = null, fr = 0, Do = 1, Ki = null, Wr = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), Ye = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new WeakMap(), ri = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), hr = /* @__PURE__ */ new WeakMap(), ti = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new WeakSet(), Ft = class Zs {
  constructor() {
    ga(this, F), ie(this, "id", Do++), ie(this, "started", !1), ie(this, "linked", !0), ie(this, "prev", null), ie(this, "next", null), ie(this, "async_deriveds", /* @__PURE__ */ new Map()), ie(this, "current", /* @__PURE__ */ new Map()), ie(this, "previous", /* @__PURE__ */ new Map()), ie(this, "records", null), ie(this, "folded", []), Q(this, Wr, /* @__PURE__ */ new Map()), Q(this, pr, /* @__PURE__ */ new Map()), Q(this, Ye, /* @__PURE__ */ new Map()), Q(this, Dt, []), Q(this, ri, null), Q(this, Ht, /* @__PURE__ */ new Map()), Q(this, qt, []), Q(this, Kn, /* @__PURE__ */ new Set()), Q(this, On, /* @__PURE__ */ new Set()), ie(this, "is_fork", !1), ie(this, "merged", null), ie(this, "merge_requests", /* @__PURE__ */ new Set()), Q(this, hr, !1), Q(this, ti, !1), dn === null ? je = dn = this : (dn.next = this, this.prev = dn), dn = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (I(F, this, ai).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!oe) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (I(F, this, ai).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!oe) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || I(F, this, ai).call(this, n)) return !1;
    for (var i = je; i !== null; i = i.next)
      if (!(i !== this && !p(hr, i))) {
        for (const r of p(Ye, i).keys()) if (this.is_blocked_by(r, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    p(Kn, this).add(t), p(On, this).delete(t);
  }
  unskip_effect(t) {
    (p(Kn, this).delete(t) || !p(On, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((n) => p(Kn, n).has(t)))) && this.revalidate_branch(t), p(On, this).add(t);
  }
  unskip_new_effect(t) {
    p(On, this).add(t);
  }
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var i = n.f;
      (i & 24576) === 0 && !I(F, this, ai).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, Ve), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, r = !1, a = null) {
    var s = this.previous.get(t), l = Uo(this, t);
    s === void 0 && (s = l == null ? void 0 : l.previous.get(t), s === void 0 && (t.v !== Ie || (t.f & 4194306) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & mn) !== 0,
      assigned: (t.f & kn) !== 0
    }), s !== void 0 && this.previous.set(t, s)), Bt ? Qs(t) : s !== void 0 && (Z == null || Z.reverted_values.set(t, s), Z == null || Z.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Pa(),
      e: r,
      assigned: (t.f & 2) !== 0,
      async: (t.f & va) !== 0
    };
    if (this.current.set(t, o), Ii) {
      var c;
      ((c = Kt) !== null && c !== void 0 ? c : Kt = /* @__PURE__ */ new Set()).add(t);
    }
    G == null || G.set(t, o), i && lr(), Se == null || Se.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && Xo(t, o), i || (on = null, fr = 0, this.mark(t, Ct, a), on = null, is && vi.size > 0 && Zo === 0 && ec());
  }
  deactivate() {
    R = Ci = G = Se = de = null;
  }
  flush() {
    var t = ir(this.previous);
    try {
      if (I(F, this, Xa).call(this), Pi.size > 0) for (const n of Pi)
        Pi.delete(n), n.linked && !p(ti, n) && I(F, n, Xa).call(n);
    } finally {
      Ys = 0, zr = null, di = null, qi = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    I(F, this, nl).call(this, p(pr, this));
    for (const n of this.async_deriveds.values()) n.reject(xt);
    I(F, this, ji).call(this), (t = p(ri, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    oe && (se(hr, this, !0), I(F, this, zo).call(this), this.linked && this.prev !== null && I(F, this, Wo).call(this));
  }
  increment(t) {
    var n;
    if (oe) {
      var i = (n = p(Ye, this).get(t)) !== null && n !== void 0 ? n : 0;
      p(Ye, this).set(t, i + 1);
    }
  }
  decrement(t) {
    oe && (p(Dt, this).push(t), !p(ti, this) && (se(ti, this, !0), tn(() => {
      se(ti, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    p(Wr, this).set(t, lt != null && lt.size ? lt : null);
  }
  ondiscard(t) {
    p(pr, this).set(t, lt != null && lt.size ? lt : null);
  }
  settled() {
    var t;
    return ((t = p(ri, this)) !== null && t !== void 0 ? t : se(ri, this, Os())).promise;
  }
  static ensure() {
    if (R === null) {
      const t = R = new Zs();
      Ci === null && !oi && tn(() => {
        t.started || t.flush();
      });
    }
    return R;
  }
  activate() {
    if (R = this, de = this, Ki !== this.id && (Ki = null), !oe) {
      G = Se = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      G = Se = null;
      return;
    }
    G = new Map(this.current), Se = /* @__PURE__ */ new Map();
    for (let t = je; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && I(F, t, tl).call(t, this)) this.folded.push(t);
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
          var u = (c & Ct) === 0;
          if (is && (c & 131072) !== 0)
            this.is_fork || (u && We(o, n), vi.add(o));
          else if ((c & 2) !== 0) {
            u && We(o, n);
            var h = o;
            Se == null || Se.delete(h), this.mark(h, Ve, i);
          } else if (u) {
            var f = o;
            (c & 16) !== 0 && tt !== null && (We(f, n), tt.add(f)), i !== null ? (We(f, n), i.push(f)) : this.schedule(f, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (zr = t, de !== null && de !== this && t !== Y) {
      I(F, this, Di).call(this, t, (t.f & 2097152) !== 0 ? n : Ve);
      return;
    }
    if (Ci !== this && Y === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        I(F, this, Di).call(this, t, Ve);
        return;
      }
      n = Ve;
    }
    I(F, this, il).call(this, t, n);
  }
};
Xs = Ft;
function Ua() {
  if (!oe) return !1;
  if (this.is_fork) return !0;
  for (const e of p(Ye, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function ai(e) {
  return p(Kn, this).has(e) || (e.f & 33554432) !== 0 && !p(On, this).has(e);
}
function jo() {
  var e = [];
  for (const r of p(qt, this))
    if (!((r.f & 16384) !== 0 || (r.f & 6144) === 0)) {
      for (var t = r, n = !1; t.parent !== null; ) {
        t = t.parent;
        var i = t.f;
        if ((i & 96) !== 0) {
          if ((i & 1024) === 0) {
            n = !0;
            break;
          }
          t.f ^= At;
        }
      }
      n || e.push(t);
    }
  return se(qt, this, []), e;
}
function Xa() {
  for (var e = this; e !== null; ) e = I(F, e, Go).call(e);
}
function Go() {
  var e;
  if (R = Ci = this, p(Dt, this).length > 0) {
    for (const d of p(Dt, this)) {
      var t, n = (t = p(Ye, this).get(d)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? p(Ye, this).delete(d) : p(Ye, this).set(d, n - 1);
    }
    p(Dt, this).length = 0;
  }
  if (Z == null || Z.derived_cache.clear(), oe && this.started && Ki !== this.id && I(F, this, el).call(this, this.current.keys()), this.started = !0, Ki = this.id, p(Ht, this).size > 0) {
    for (const [d, _] of p(Ht, this)) I(F, this, il).call(this, d, _);
    p(Ht, this).clear();
  }
  this.activate();
  for (var i = di = [], r = [], a = qi = []; p(qt, this).length > 0; ) {
    Ys++ > 1e3 && (I(F, this, ji).call(this), Vo());
    for (const d of I(F, this, jo).call(this)) try {
      I(F, this, Ho).call(this, d, i, r);
    } catch (_) {
      throw Vr(d, !0), I(F, this, Ua).call(this) || this.discard(), _;
    }
    if (p(qt, this).length > 0) {
      for (const d of r) p(qt, this).push(d);
      for (const d of i) p(qt, this).push(d);
      r.length = 0, i.length = 0;
    }
  }
  if (R = null, a.length > 0) {
    var s = Xs.ensure();
    for (const d of a) (d.f & 1024) === 0 && s.schedule(d, Ve);
  }
  if (di = null, qi = null, this.merge_requests.size > 0) {
    const d = Array.from(this.merge_requests, ot).filter((_) => _ !== this && _.linked && !_.is_fork).sort((_, x) => _.id - x.id);
    if (this.merge_requests.clear(), d.length > 0) {
      I(F, this, Ln).call(this, r), I(F, this, Ln).call(this, i);
      for (var l = this, o = d.length; o--; ) {
        var c = d[o];
        c !== l && (I(F, c, Qa).call(c, l), l = c);
      }
      return l;
    }
  }
  if (I(F, this, Ua).call(this)) {
    I(F, this, Ln).call(this, r), I(F, this, Ln).call(this, i);
    for (const d of p(Kn, this)) Vr(d);
    return a.length > 0 ? R : null;
  }
  const u = I(F, this, Jo).call(this);
  if (u)
    return I(F, this, Ln).call(this, r), I(F, this, Ln).call(this, i), I(F, u, Qa).call(u, this), u;
  if (oe && _n.size > 0)
    for (const d of _n) d.is_ready(this) && (d.reveal(), d.queue_effects(i));
  I(F, this, rl).call(this, !0), I(F, this, nl).call(this, p(Wr, this));
  var h = Ii, f = Kt;
  try {
    Ii = !0;
    var b = Za(r);
    xe && Ya !== null && Ya(), Za(i, b);
  } finally {
    Ii = h, Kt = f;
  }
  (e = p(ri, this)) === null || e === void 0 || e.resolve();
  var g = R;
  if (p(Ye, this).size === 0 && (p(qt, this).length === 0 || g !== null) && I(F, this, ji).call(this), oe && this.commit_writes(), g !== null && Z !== null)
    for (const [d, _] of Z.reverted_values) {
      var y;
      ((y = g.previous.get(d)) === null || y === void 0 ? void 0 : y.wv) !== _.wv && Z.reverted_values.delete(d);
    }
  return g;
}
function el(e) {
  if (oe) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const s of t) {
      var i = s.reactions;
      if (i !== null)
        for (const l of i) {
          var r = l.f;
          if ((r & 2) !== 0) {
            (r & 1024) !== 0 && We(l, Ve), t.add(l);
            continue;
          }
          var a = l;
          n.has(a) || (n.add(a), (r & 155648) === 0 && !this.is_skipped(a) && this.schedule(a, Ve));
        }
    }
  }
}
function Ho(e, t, n) {
  e.f ^= At;
  for (var i = e.first; i !== null; ) {
    var r = i.f, a = (r & 96) !== 0;
    if (!(a && (r & 1024) !== 0 || (r & 139264) !== 0 || I(F, this, ai).call(this, i)) && i.fn !== null) {
      a ? i.f ^= At : (r & 4) !== 0 ? t.push(i) : oe && (r & 16777224) !== 0 ? n.push(i) : or(i) && zn(i);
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
function Jo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && I(F, this, tl).call(this, e)) return e;
  return null;
}
function tl(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Qa(e) {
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
    var n, i, r, a = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (r = e.records) === null || r === void 0 || r.delete(o), Vi(o, a);
  }
  if (e.async_deriveds.clear(), p(Ye, e).size > 0) {
    for (const [o, c] of p(Ye, e)) {
      var s;
      p(Ye, this).set(o, ((s = p(Ye, this).get(o)) !== null && s !== void 0 ? s : 0) + c);
    }
    p(Ye, e).clear();
  }
  if (p(Dt, e).length > 0) {
    for (const o of p(Dt, e)) p(Dt, this).push(o);
    p(Dt, e).length = 0;
  }
  if (p(Ht, e).size > 0) {
    for (const [o, c] of p(Ht, e)) I(F, this, Di).call(this, o, c);
    p(Ht, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, I(F, e, ji).call(e);
}
function Di(e, t) {
  (t === 2048 || p(Ht, this).get(e) !== 2048) && p(Ht, this).set(e, t);
}
function Ln(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (Ct | Ve);
    i !== 0 && (I(F, this, Di).call(this, n, n.dv === null ? Ve : i), We(n, At));
  }
}
function zo() {
  if (oe) {
    for (let r = je; r !== null; r = r.next)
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
          i && e ? r.discard() : t.length > 0 && (I(F, r, el).call(r, t), Pi.add(r));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function nl(e) {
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
function il(e, t) {
  (e.f & 2048) === 0 && We(e, t), p(qt, this).push(e);
}
function rl(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [a, s] of t) {
      if ((a.f & 16386) === 0) {
        var n = (a.f & 4194304) !== 0 && Xr(s) && !Xr(a);
        if (e && !n && (Ml(a, s), (a.f & 4194304) !== 0))
          for (let l = je; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(a))) {
              var r;
              (r = l.async_deriveds.get(a)) === null || r === void 0 || r.reject(xt);
            }
          }
        Rc(a);
      }
      Vi(a, s);
    }
  }
}
function Wo() {
  if (oe) {
    var e = this.prev, t = je;
    e.next = this.next, this.next === null ? dn = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = je = this, this.id = t.id - 1;
  }
}
function ji() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? je = t : e.next = t, t === null ? dn = e : t.prev = e, this.linked = !1, I(F, this, rl).call(this);
  }
}
var Ya = null;
function ma(e) {
  var t = oi, n = de !== R ? de : null;
  oi = !0;
  try {
    var i;
    for (e && (ma(), i = e()); ; ) {
      if (Co(), R === null) return i;
      R.flush();
    }
  } finally {
    oi = t, de = n;
  }
}
function Vo() {
  if (0) {
    var e;
    for (const i of R.current.keys()) {
      var t;
      for (const [r, a] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    ko();
  } catch (i) {
    Mt(i, zr);
  }
}
var Ii = !1, Kt = null, tt = null, lt = null;
function Fo(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Za(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var r = e[i++];
    if ((r.f & 24576) === 0 && !(R != null && R.is_skipped(r)) && !Fo(r) && or(r)) {
      tt = /* @__PURE__ */ new Set();
      var a = pi;
      if (zn(r), r.edges === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && pl(r), (tt == null ? void 0 : tt.size) > 0) {
        var s = Z;
        t !== null && ir(t);
        var l = lt;
        lt = new Map(t);
        try {
          for (const u of tt) {
            if ((u.f & 24576) !== 0 || R != null && R.is_skipped(u)) continue;
            const h = [u];
            let f = u.parent;
            for (; f !== null; )
              tt.has(f) && (tt.delete(f), h.push(f)), f = f.parent;
            for (let b = h.length - 1; b >= 0; b--) {
              const g = h[b];
              (g.f & 24576) !== 0 || R != null && R.is_skipped(g) || zn(g);
            }
          }
        } finally {
          lt = l, tt == null || tt.clear(), Z = s;
        }
      }
      if (pi !== a && R !== null && Kt !== null) for (const u of Kt) {
        var o = R.current.get(u);
        if (o !== void 0 && o.wv > a) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(u, o);
        }
      }
    }
    Kt == null || Kt.clear();
  }
  return tt = null, t;
}
function Uo(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function Xo(e, t) {
  lr(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | mn : e.f & ~mn, (e.f & 2) !== 0 && (e.f |= kn, bi(e));
}
function Qo(e) {
  var t = G, n = Se, i = de;
  G = Se = de = null;
  try {
    e();
  } finally {
    G = t, Se = n, de = i;
  }
}
function Vr(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    We(e, At);
    for (var n = e.first; n !== null; )
      Vr(n, t), n = n.next;
  }
}
function es(e, t) {
  return e.label = t, Yo(e.v, t), e;
}
function Yo(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[uo];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var vi = /* @__PURE__ */ new Set();
var Zo = 0;
function fi(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ks,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const n = fi(e, t);
  return _l(n), n;
}
// @__NO_SIDE_EFFECTS__
function _a(e, t = !1, n = !0) {
  const i = fi(e);
  if (t || (i.equals = js), pa && n && Ce !== null && Ce.l !== null) {
    var r, a;
    ((a = (r = Ce.l).s) !== null && a !== void 0 ? a : r.s = []).push(i);
  }
  return i;
}
function Li(e) {
  Y !== null && (!pt || (Y.f & 131072) !== 0) && mi() && (Y.f & 4325394) !== 0 && (bt === null || !bt.has(e)) && $o();
}
function B(e, t, n = !1) {
  return Li(e), Zt(e, t, n);
}
function Zt(e, t, n = !1) {
  let i = n ? St(t) : t;
  return Gi(e, i, qi);
}
function Gi(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, r = G == null ? void 0 : G.get(e);
  if (!i || r !== void 0 && (r.e || !e.equals.call(r, t))) {
    var a = Ft.ensure();
    if ((e.f & 67110914) === 2050 && nr(e), a.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || ee !== null))
      var s, l, o;
    mi() && ee !== null && (ee.f & 1024) !== 0 && (ee.f & 96) === 0 && (st === null ? Ec([e]) : st.push(e));
  } else Bt && Qs(e);
  return t;
}
function ec() {
  Qo(tc);
}
function tc() {
  for (const e of vi) {
    (e.f & 1024) !== 0 && We(e, Ve);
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
function ts(e) {
  Zt(e, e.v + 1);
}
var nc = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function gr(e) {
  var t;
  return ((t = G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v;
}
function ns(e) {
  var t, n = Bt && e.wv <= sr ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).v;
}
function St(e) {
  if (typeof e != "object" || e === null || $i in e || qs in e) return e;
  const t = ca(e);
  if (t !== Bs && t !== io) return e;
  var n = /* @__PURE__ */ new Map(), i = oa(e), r = /* @__PURE__ */ ae(0), a = null, s = gn, l = (f) => {
    if (gn === s) return f();
    var b = Y, g = gn;
    ut(null), ls(s);
    var y = f();
    return ut(b), ls(g), y;
  };
  i && n.set("length", /* @__PURE__ */ ae(e.length, a));
  var o = "";
  let c = !1;
  function u(f) {
    if (!c) {
      c = !0, o = f, es(r, `${o} version`);
      for (const [b, g] of n) es(g, ic(o, b));
      c = !1;
    }
  }
  var h = (f, b) => l(() => {
    var g = b != null && b.writable ? b.value : Ie, y = /* @__PURE__ */ ae(g, a);
    try {
      y.v = St(g);
    } catch (d) {
    }
    return y;
  });
  return new Proxy(e, {
    defineProperty(f, b, g) {
      (!("value" in g) || g.configurable === !1 || g.enumerable === !1 || g.writable === !1) && So(), Li(r);
      var y = n.get(b);
      return y === void 0 ? l(() => {
        var d = /* @__PURE__ */ ae(g.value, a);
        return n.set(b, d), d;
      }) : Zt(y, g.value, !0), !0;
    },
    deleteProperty(f, b) {
      Li(r);
      var g = n.get(b);
      return g === void 0 && b in f && (g = h(b, un(f, b)), n.set(b, g)), g !== void 0 && (Zt(g, Ie), ts(r)), !0;
    },
    get(f, b, g) {
      var y;
      if (b === $i) return e;
      var d = n.get(b), _ = b in f;
      if (d === void 0 && (!_ || !((y = un(f, b)) === null || y === void 0) && y.writable) && (d = l(() => {
        var A = St(_ ? f[b] : Ie), M = /* @__PURE__ */ ae(A, a);
        return M;
      }), n.set(b, d)), d !== void 0) {
        var x = v(d);
        return x === Ie ? void 0 : x;
      }
      return Reflect.get(f, b, g);
    },
    getOwnPropertyDescriptor(f, b) {
      var g;
      (g = this.has) === null || g === void 0 || g.call(this, f, b);
      var y = Reflect.getOwnPropertyDescriptor(f, b), d = n.get(b);
      if (d !== void 0) {
        var _ = v(d);
        if (_ === Ie) return;
        if (y && "value" in y) y.value = _;
        else return {
          enumerable: !0,
          configurable: !0,
          value: _,
          writable: !0
        };
      }
      return y;
    },
    has(f, b) {
      var g;
      if (b === $i) return !0;
      var y = n.get(b), d = y === void 0 && Reflect.has(f, b);
      return y !== void 0 || (ee !== null || Y !== null) && (!d || !((g = un(f, b)) === null || g === void 0) && g.writable) ? (y === void 0 && (y = l(() => {
        var _ = d ? St(f[b]) : Ie, x = /* @__PURE__ */ ae(_, a);
        return x;
      }), n.set(b, y)), v(y) !== Ie) : d;
    },
    set(f, b, g, y) {
      Li(r);
      var d = n.get(b), _ = b in f;
      if (i && b === "length") for (var x = g; x < gr(d); x += 1) {
        var A = n.get(x + "");
        A === void 0 && x in f && (A = h(x + "", un(f, x)), n.set(x + "", A)), A !== void 0 && Zt(A, Ie);
      }
      var M = un(f, b);
      if (d === void 0)
        (!_ || M != null && M.writable) && (d = h(b, M), Zt(d, St(g)), n.set(b, d));
      else {
        _ = gr(d) !== Ie;
        var S = l(() => St(g));
        Zt(d, S);
      }
      if (M != null && M.set && M.set.call(y, g), !_) {
        if (i && typeof b == "string") {
          var D = n.get("length"), W = Number(b);
          Number.isInteger(W) && W >= gr(D) && Zt(D, W + 1);
        }
        ts(r);
      }
      return !0;
    },
    ownKeys(f) {
      v(r);
      var b = Reflect.ownKeys(f).filter((d) => {
        var _ = n.get(d);
        return _ === void 0 || ns(_) !== Ie;
      });
      for (var [g, y] of n) ns(y) !== Ie && !(g in f) && b.push(g);
      return b;
    },
    setPrototypeOf() {
      To();
    }
  });
}
function ic(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : nc.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Fr, rc;
var al = Hs, sl = Hs;
function ac() {
  if (Fr === void 0) {
    Fr = window, rc = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    al = un(t, "firstChild").get, sl = un(t, "nextSibling").get, Va(e) && (e[jr] = void 0, e[Dr] = null, e[vo] = void 0, e.__e = void 0), Va(n) && (n[Mi] = void 0);
  }
}
function Hi() {
  return $ ? $.createText("") : document.createTextNode("");
}
function yn() {
  return $ ? $.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
  return $ ? $.getFirstChild(e) : al.call(e);
}
// @__NO_SIDE_EFFECTS__
function It(e) {
  return $ ? $.getNextSibling(e) : sl.call(e);
}
function k(e, t) {
  if (!X) return /* @__PURE__ */ zt(e);
  var n = /* @__PURE__ */ zt(le);
  if (n === null) n = mt(le, Hi());
  else if (t && Lt(n) !== 3) {
    var i = Hi();
    return xn(n, i), Ze(i), i;
  }
  return t && ka(n), Ze(n), n;
}
function it(e, t = !1) {
  if (!X) {
    var n = /* @__PURE__ */ zt(e);
    return lc(n) && Sn(n) === "" ? /* @__PURE__ */ It(n) : n;
  }
  if (t) {
    if (Lt(le) !== 3) {
      var i = Hi();
      return le && xn(le, i), Ze(i), i;
    }
    ka(le);
  }
  return le;
}
function pe(e, t = !1) {
  if (!X) return /* @__PURE__ */ zt(e);
  var n = k(e, t);
  return w(e), n;
}
function m(e, t = 1, n = !1) {
  let i = X ? le : e;
  for (var r; t--; )
    r = i, i = /* @__PURE__ */ It(i);
  if (!X) return i;
  if (n) {
    if (Lt(i) !== 3) {
      var a = Hi();
      return i === null ? r && oc(r, a) : xn(i, a), Ze(a), a;
    }
    ka(i);
  }
  return Ze(i), i;
}
function ya(e) {
  if ($) {
    for (var t = $.getFirstChild(e); t !== null; ) {
      var n = $.getNextSibling(t);
      $.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function ll() {
  return !oe && lt === null ? !1 : (ee.f & da) !== 0;
}
function ol(e, t, n) {
  return $ ? $.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function wn() {
  return $ ? $.createFragment() : document.createDocumentFragment();
}
function sc(e = "") {
  return $ ? $.createComment(e) : document.createComment(e);
}
function wa(e, t, n = "") {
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
function ka(e) {
  if ($ || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Lt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function lc(e) {
  return $ ? !!e && Lt(e) === 8 : e instanceof Comment;
}
function Lt(e) {
  if (e != null) {
    if ($) {
      const t = $.getNodeType(e);
      return po[t];
    }
    return e.nodeType;
  }
}
function xa(e) {
  return $ ? "" : e.nodeName;
}
function cl(e) {
  return $ ? $.getLastChild(e) : e.lastChild;
}
function ul(e) {
  return $ ? $.getParent(e) : e.parentNode;
}
function mt(e, t) {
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
function oc(e, t) {
  if ($) {
    var n = $.getParent(e), i = $.getNextSibling(e);
    $.insert(n, t, i);
    return;
  }
  e.after(t);
}
function Sa(e) {
  if ($) {
    $.remove(e);
    return;
  }
  e.remove();
}
function cc(e, t) {
  return $ ? ($.remove(t), t) : e.removeChild(t);
}
function uc(e, t) {
  if ($) {
    $.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Sn(e) {
  return $ ? $.getText(e) : e.nodeValue;
}
function Ta(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function dc(e, t) {
  if ($) {
    Ta($, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function vc(e, t) {
  if ($) {
    Ta($, e, "checked", t);
    return;
  }
  e.checked = t;
}
function rr(e, t) {
  return $ ? $.getAttribute(e, t) : e.getAttribute(t);
}
function $a(e, t) {
  if ($) {
    $.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Ur(e, t) {
  return $ ? $.hasAttribute(e, t) : e.hasAttribute(t);
}
function fc(e, t) {
  $ && Gs("innerHTML"), e.innerHTML = t;
}
function pc(e, t) {
  return $ && Gs("importNode"), document.importNode(e, t);
}
function dl(e, t, n, i) {
  if ($) {
    $.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function hc(e, t, n, i) {
  if ($) {
    $.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function gc(e, t, n) {
  e.classList.toggle(t, n);
}
function bc(e) {
  var t = ee;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Mt(e, t);
}
function Mt(e, t) {
  if (e === en) throw e;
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
function mc(e) {
  ee === null && (Y === null && wo(e), yo()), Bt && _o(e);
}
function _c(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Nt(e, t) {
  var n = ee;
  n !== null && (n.f & 8192) !== 0 && (e |= ua);
  var i = {
    ctx: Ce,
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
  if (r !== null && (r.parent = n, n !== null && _c(r, n), Y !== null && (Y.f & 2) !== 0 && (e & 64) === 0)) {
    var a, s = Y;
    ((a = s.effects) !== null && a !== void 0 ? a : s.effects = []).push(r);
  }
  return i;
}
function yc() {
  return Y !== null && !pt;
}
function Ma(e) {
  const t = Nt(8, null);
  return We(t, At), t.teardown = e, t;
}
function Ke(e) {
  mc("$effect");
  var t = ee.f;
  if (!Y && (t & 32) !== 0 && Ce !== null && !Ce.i) {
    var n, i = Ce;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return vl(e);
}
function vl(e) {
  return Nt(4 | lo, e);
}
var is = !1;
function wc(e) {
  Ft.ensure();
  const t = Nt(64 | Vn, e);
  return () => {
    Fe(t);
  };
}
function kc(e) {
  Ft.ensure();
  const t = Nt(64 | Vn, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? Fn(t, () => {
      Fe(t), i(void 0);
    }) : (Fe(t), i(void 0));
  });
}
function xc(e) {
  return Nt(4, e);
}
function Sc(e) {
  return Nt(va | Vn, e);
}
function Ea(e, t = 0) {
  return Nt(8 | t, e);
}
function be(e, t = [], n = [], i = []) {
  Io(i, t, n, (r) => {
    Nt(8, () => {
      e(...r.map(v));
    });
  });
}
function ar(e, t = 0) {
  var n = Nt(16 | t, e);
  return n;
}
function rt(e) {
  return Nt(32 | Vn, e);
}
function fl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Bt, i = sr, r = Z, a = Y;
    ss(!0), ut(null);
    try {
      t.call(null);
    } catch (s) {
      Mt(s, e.parent);
    } finally {
      ss(n, i), Jr(r), ut(a);
    }
  }
}
function Aa(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Na(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Fe(n, t), n = i;
  }
}
function Tc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Fe(t), t = n;
  }
}
function Fe(e, t = !0) {
  var n = !1, i = xe ? Wt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && ($c(e.nodes.start, e.nodes.end), n = !0), e.f |= Kr, Aa(e, t && !n), Ba(e);
    var r = e.nodes && e.nodes.t;
    if (r !== null) for (const s of r) s.stop();
    fl(e);
  } finally {
    xe && Vt(i);
  }
  e.f ^= Kr, e.f |= Rs;
  var a = e.parent;
  a !== null && a.first !== null && pl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function $c(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ It(e);
    Sa(e), e = n;
  }
}
function pl(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function Fn(e, t, n = !0) {
  var i = [];
  e.f |= 256, hl(e, i, !0);
  var r = () => {
    n && Fe(e), t && t();
  }, a = i.length;
  if (a > 0) {
    var s = Z, l = () => {
      if (!--a) {
        var c = Z;
        try {
          s && (s.derived_cache.clear(), Jr(s)), r();
        } finally {
          s && Jr(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else r();
}
function hl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ua;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var r = e.first; r !== null; ) {
      var a = r.next;
      if ((r.f & 64) === 0) {
        var s = (r.f & 65536) !== 0 || (r.f & 32) !== 0 && (e.f & 16) !== 0;
        hl(r, t, s ? n : !1);
      }
      r = a;
    }
  }
}
function Ji(e) {
  e.f &= -257, gl(e, !0);
}
function gl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ua;
    var i = oe && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && Ft.ensure().schedule(e, Ve);
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & 65536) !== 0 || (r.f & 32) !== 0;
      gl(r, s ? t : !1), r = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Ca(e, t) {
  if (e.nodes) {
    var n = xe ? Wt(e.r) : null;
    try {
      for (var i = e.nodes.start, r = e.nodes.end; i !== null; ) {
        var a = i === r ? null : /* @__PURE__ */ It(i);
        mt(t, i), i = a;
      }
    } finally {
      xe && Vt(n);
    }
  }
}
var br = null;
function rs(e) {
  X && /* @__PURE__ */ zt(e) !== null && ya(e);
}
var as = !1;
function bl() {
  as || (as = !0, dl(document, "reset", (e) => {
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
  ut(null), Pt(null);
  try {
    return e();
  } finally {
    ut(t), Pt(n);
  }
}
function Mc(e, t, n, i = n) {
  e.addEventListener(t, () => zi(n));
  const r = e[li];
  r ? e[li] = () => {
    r(), i(!0);
  } : e[li] = () => i(!0), bl();
}
var Bt = !1, sr = 0;
function ss(e, t = pi) {
  Bt = e, sr = t;
}
var ml = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, Y = null, pt = !1;
function ut(e) {
  Y = e;
}
var ee = null;
function Pt(e) {
  ee = e;
}
var bt = null;
function _l(e) {
  if (Y !== null && (!oe && (Y.f & 2097152) !== 0 || (Y.f & 2) !== 0)) {
    var t;
    ((t = bt) !== null && t !== void 0 ? t : bt = /* @__PURE__ */ new Set()).add(e);
  }
}
var Te = null, nt = 0, Jt = null, st = null;
function Ec(e) {
  st = e;
}
var pi = 1, fn = 0, gn = fn;
function ls(e) {
  gn = e;
}
var Et = 0, Ne = null, hi = 0;
function lr() {
  Et !== 0 && (Ne == null || Ne.clear(), hi++);
}
function Ac() {
  Et = 0, Ne = null;
}
function Cc(e) {
  if (Ne !== null) {
    var t = Ne.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Pc(e, t, n) {
  Ne !== null && n === hi && Ne.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Pa(e = !1) {
  return e || lr(), ++pi;
}
function yl(e) {
  var t;
  return G === null ? (ui(e), e.wv) : (e.f & 2) !== 0 ? Ri(e).wv : ((t = G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Wi(e, t) {
  if (e !== null) {
    if (Et !== 0 && G !== null) {
      var n;
      Et += t.length, Et > 1e5 && ((n = Ne) !== null && n !== void 0 || (Ne = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (yl(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Ia(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var r = e[i];
    if ((r.f & 2) === 0) {
      if (yl(r) > t) return !0;
      continue;
    }
    var a = r;
    if (G === null ? ui(r) : a = Ri(r), a.wv > t) {
      if (a === r ? (r.f & 67108864) !== 0 : !("dv" in a)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(a)) continue;
      if (Ia(a.deps, t, n)) return !0;
      n.add(a);
    }
  }
  return !1;
}
function wl(e) {
  return (e.f & 4194320) !== 0 && (de == null ? void 0 : de.get_record(e)) || e;
}
function or(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ia(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = wl(e), i = n.deps, r = n.dv;
    if (r === null) return !0;
    if (G === null) {
      var a = Et !== 0, s = hi;
      if (a && (Et += r.length, Et > 1e5)) {
        var l;
        if ((l = Ne) !== null && l !== void 0 || (Ne = /* @__PURE__ */ new Map()), (t & 512) === 0 && Ne.get(e) === null) return !1;
      }
      for (var o = 0, c = r.length; o < c; o++) {
        var u = i[o];
        if (ui(u), u.wv !== r[o]) return !0;
      }
      a && (t & 514) === 2 && s === hi && (Ne == null || Ne.set(e, null));
    } else if (!Wi(i, r)) return !0;
  }
  return (t & 512) !== 0 && We(e, At), !1;
}
function kl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!oe && bt !== null && bt.has(e)))
    for (var r = 0; r < i.length; r++) {
      var a = i[r];
      if ((a.f & 2) !== 0) {
        var s, l = a;
        if ((s = n) !== null && s !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), kl(l, t, n);
      } else t === a && R.schedule(t, n === void 0 ? Ct : Ve);
    }
}
var Be = null, _t = !1;
function nn(e) {
  _t && e && zi(() => e.abort(Gr));
}
function Vi(e, t, n = !1) {
  if (!(!_t || !(t != null && t.ac))) {
    for (var i = je; i !== null; i = i.next) {
      var r;
      if (((r = i.records) === null || r === void 0 ? void 0 : r.get(e)) === t && !(n && (i === de || La(R, i)))) return;
    }
    nn(t.ac), t.ac = null;
  }
}
function Ic(e, t) {
  var n, i = R, r = (t & 2) !== 0;
  if (!(r && Bt)) {
    var a = i === null || !i.is_fork;
    Vi(e, de == null || (n = de.records) === null || n === void 0 ? void 0 : n.get(e), !0), (r ? G === null || a && Xr(e) : a) && nn(e.ac);
    for (var s = je; s !== null; s = s.next) {
      var l;
      La(i, s) && Vi(e, (l = s.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function xl(e) {
  nn(e.ac), e.ac = Be;
}
function Xr({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function La(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (G === null || t.previous.size === 0 || e.folded.includes(t));
}
function Na(e) {
  if (!_t || (e.f & 134217728) === 0) return !1;
  e.f ^= oo, nn(e.ac), e.ac = null;
  for (var t = je; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (nn(i.ac), i.ac = null);
  }
  return !0;
}
function Lc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : de !== null && de === R;
}
function Sl(e) {
  const t = R;
  var n = Te, i = nt, r = Jt, a = st, s = Y, l = bt, o = Ce, c = pt, u = gn, h = e.f;
  Te = null, nt = 0, Jt = null, st = null, Y = (h & 96) === 0 ? e : null, bt = null, Jn(e.ctx), pt = !1, gn = ++fn;
  var f = Be;
  Be = null, _t && (h & 134217728) !== 0 && Ic(e, h);
  try {
    e.f |= Fa;
    var b = e.fn, g = b();
    if (e.f |= da, os(e, h, g, !1), mi() && st !== null && !pt && (Te !== null || nt > 0) && (e.f & 6146) === 0) for (var y = 0; y < st.length; y++) kl(st[y], e);
    if (s !== null && s !== e) {
      if (fn++, s.deps !== null) for (let x = 0; x < i; x += 1) s.deps[x].rv = fn;
      if (n !== null) for (const x of n) x.rv = fn;
      st !== null && (a === null ? a = st : a.push(...st));
    }
    return g;
  } catch (x) {
    var d = x;
    try {
      d = bc(x);
    } finally {
      os(e, h, d, d === x);
    }
    return d;
  } finally {
    var _ = Be == null ? void 0 : Be.signal;
    _t && t !== null && _ !== void 0 && _.addEventListener("abort", () => {
      if (R !== null) {
        const x = ot(t);
        x !== R && x.linked && !x.is_fork && R.merge_requests.add(x);
      }
    }), e.f ^= Fa, Te = n, nt = i, Jt = r, st = a, Y = s, bt = l, Jn(o), pt = c, gn = u, Be = f;
  }
}
function os(e, t, n, i) {
  var r = e.deps, a = nt + (Te === null ? 0 : Te.length), s = e.dv;
  if ((e.f & 16384) !== 0) {
    nn(Be);
    return;
  }
  if (_t && Be !== null && (e.f & 134217728) === 0 && (nn(Be), Be = null), (t & 2) !== 0 && Bt) {
    for (var l = 0, o = 0; o < a; o++) {
      var c = o < nt ? r[o] : Te[o - nt];
      l = Math.max(l, Il(c));
    }
    ml = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & kn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && G === null && je !== null && je.next !== null && $l(e, t), Te === null && G === null && s !== null && a === (r == null ? void 0 : r.length) && e.edges === r && (t & 4194320) === 0) {
    for (var u = 0; u < a; u++) s[u] = r[u].wv;
    s.length !== a && (s.length = a), (t & 2) !== 0 && Tl(e, n, i), _t && (e.ac || Be) && xl(e);
    return;
  }
  Nc(e, t, a, n, i);
}
function Tl(e, t, n) {
  var i = e.f & ~kn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Pa(!0), i = n ? i | mn : i & ~mn), e.f = i, bi(e);
}
function Nc(e, t, n, i, r) {
  var a = Lc(t);
  if (G !== null && (t & 2) !== 0) {
    var s = G.get(e);
    s !== void 0 && s.wv !== e.wv && (a = !0);
  }
  var l = e.deps, o = l;
  if (Te !== null || nt !== (l == null ? void 0 : l.length)) {
    var c;
    o = nt === 0 ? Te : l.slice(0, nt).concat((c = Te) !== null && c !== void 0 ? c : []);
  }
  for (var u = !a && G === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var f = o[h];
    u[h] = Bc(f), G !== null && (t & 2) !== 0 && (u[h] !== f.wv || (f.f & 1026) === 2) && (a = !0);
  }
  u.length !== n && (u.length = n), !a && G !== null && (t & 2) !== 0 && $l(e, t);
  var b = a || El(e), g = yc() && (e.f & 512) !== 0, y = e.edges;
  if (a && y !== null) {
    if (Te !== null) {
      e.edges = y = y.slice();
      for (f of Te) if (!Wn.call(y, f)) {
        var d, _;
        y.push(f), g && ((_ = (d = f).reactions) !== null && _ !== void 0 ? _ : d.reactions = []).push(e);
      }
    }
  } else if (!b && y === l) {
    if (y !== null) for (h = nt; h < y.length; h++) Fi(e, y[h]);
    if (g && Te !== null) {
      var x, A;
      for (f of Te) ((A = (x = f).reactions) !== null && A !== void 0 ? A : x.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var M, S = new Set(o);
    if (b) for (var D = je; D !== null; D = D.next) {
      var W, q;
      for (f of (W = (q = D.records) === null || q === void 0 || (q = q.get(e)) === null || q === void 0 ? void 0 : q.deps) !== null && W !== void 0 ? W : []) S.add(f);
    }
    var te = b ? Array.from(S) : o;
    for (f of (M = y) !== null && M !== void 0 ? M : []) S.delete(f) || Fi(e, f);
    if (g) {
      var he, ge;
      for (f of S) ((ge = (he = f).reactions) !== null && ge !== void 0 ? ge : he.reactions = []).push(e);
    }
    e.edges = te;
  }
  if (a) {
    var ke, ne = de;
    ((ke = ne.records) !== null && ke !== void 0 ? ke : ne.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: u,
      v: i,
      e: r,
      wv: Oc(e, ne, i, r),
      ac: Be
    } : {
      deps: o,
      dv: u,
      ac: Be
    });
  } else if (e.deps = o, e.dv = u, _t && (e.ac || Be) && xl(e), (t & 2) !== 0) {
    var T;
    Tl(e, i, r), de == null || (T = de.records) === null || T === void 0 || T.delete(e);
  }
}
function $l(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, r = _t ? e.ac : null, a = r !== null && R !== null && R.is_fork && !r.signal.aborted, s = je; s !== null; s = s.next) {
      var l;
      if (s !== de && !(!((l = s.records) === null || l === void 0) && l.has(e)) && (r === null || a || La(R, s))) {
        var o, c, u;
        (o = i) !== null && o !== void 0 || (i = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((u = (c = s).records) !== null && u !== void 0 ? u : c.records = /* @__PURE__ */ new Map()).set(e, i);
      }
    }
    a && i !== void 0 && (i.ac = r, e.ac = null);
  }
}
function Bc(e) {
  var t;
  if (G === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Se.get(e);
    return i !== void 0 ? i.wv : (n = Jt == null ? void 0 : Jt.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Oc(e, t, n, i) {
  if (!i) {
    var r = t.get_record(e);
    if (r !== void 0 && !r.e && e.equals.call(r, n)) return r.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Pa(!0);
}
function Ml(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | mn : i.f & ~mn) & ~kn, bi(i);
  }
  _t && nn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function El(e) {
  for (var t = je; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Rc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || El(e))) {
    for (var i of t) (n === null || !Wn.call(n, i)) && Fi(e, i);
    e.edges = n;
  }
}
function Al(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  Wn.call(i, t) || i.push(t);
}
function Fi(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = to.call(n, e);
    if (i !== -1) {
      var r = n.length - 1;
      r === 0 ? n = t.reactions = null : (n[i] = n[r], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Te === null || !Wn.call(Te, t))) {
    var a = t;
    if ((a.f & 512) !== 0 && (a.f ^= 512, Se == null || Se.delete(a)), a.v !== Ie && bi(a), _t && Na(a)) {
      var s;
      lr(), We(a, Ct), a.dv = null;
      for (var l = je; l !== null; l = l.next) (s = l.records) === null || s === void 0 || s.delete(a);
      Se == null || Se.delete(a);
    }
    Ko(a), Ba(a);
  }
}
function Ba(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Fi(e, t[n]);
}
function zn(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    We(e, At);
    var n = ee;
    ee = e;
    var i = xe ? Wt(e.r) : null;
    if (0)
      var r, a, s;
    try {
      (t & 16777232) !== 0 ? Tc(e) : Aa(e), fl(e);
      var l = Sl(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = pi, 0)
        for (var o of e.edges) ;
    } finally {
      ee = n, xe && Vt(i);
    }
  }
}
async function qc() {
  if (oe) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), ma();
}
function v(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  br == null || br.add(e);
  var r = null;
  if (Y !== null && !pt && !(ee !== null && (ee.f & 16384) !== 0) && (bt === null || !bt.has(e))) {
    i = n && (e.f & 512) === 0 && (Y.f & 512) !== 0;
    var a = Y.deps;
    if ((Y.f & 2097152) !== 0)
      e.rv < fn && (e.rv = fn, Te === null && a !== null && a[nt] === e ? nt++ : Te === null ? Te = [e] : Te.push(e));
    else {
      r = Y;
      var s = Y.edges;
      (s === null || !Wn.call(s, e)) && (Y.edges = s === null ? [e] : [...s, e]), Al(e, Y);
    }
  }
  if (0) {
    if (!pt && de === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !pt && tracing_expressions !== null && Y !== null && tracing_expressions.reaction === Y && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Bt) {
    var u = Pl(e);
    if (u !== void 0) {
      if (u.e) throw u.v;
      return u.v;
    }
  }
  var h;
  if (n) {
    var f = e, b = (f.f & da) === 0;
    if (i && (f.f |= 512), (t & 512) === 0 && !b && Et === 0) {
      Et = 1;
      try {
        G === null ? ui(f) : h = Ri(f);
      } finally {
        Ac();
      }
    } else G === null ? ui(f) : h = Ri(f);
    if (h !== void 0 && (f.f & 512) === 0 && Y !== null && !pt && (Y.f & 2097152) !== 0) {
      var g, y = ((g = Jt) !== null && g !== void 0 ? g : Jt = /* @__PURE__ */ new Map()).get(f);
      Jt.set(f, y === void 0 || y === h.wv ? h.wv : -1);
    }
    i && !b && (Us(f), Cl(f));
  } else G !== null && (h = G.get(e));
  if (r !== null && Kc(r, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Kc(e, t, n) {
  var i = wl(e), r = i.deps;
  i.dv !== null && (r === null || !Wn.call(r, t)) && (i.deps = r === null ? [t] : [...r, t], i.dv.push(n));
}
function Cl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Al(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Us(t), Cl(t));
}
function Pl(e) {
  var t, n, i, r = e.wv > sr || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & 2) === 0) return r;
  var a = e, s = (Z != null ? Z : ir()).derived_cache, l = s.get(a);
  if (l !== void 0) return l;
  var o = r != null ? r : G == null ? void 0 : G.get(a), c = o === void 0 ? (a.f & kn) !== 0 : o.assigned, u = o === void 0 && !c ? a.dv : null, h = (t = a.deps) !== null && t !== void 0 ? t : [], f = c || u !== null, b = (n = u == null ? void 0 : u.length) !== null && n !== void 0 ? n : h.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: a.v,
    wv: a.wv,
    e: (a.f & 8388608) !== 0,
    assigned: (a.f & 67108864) !== 0
  });
  for (var g = 0; f && g < b; g++) {
    var y = Il(h[g]);
    f = u === null ? y <= o.wv : y === u[g];
  }
  return f ? l = o : (nr(a), l = ml, o.wv < l.wv && !o.e && !l.e && a.equals.call(o, l.v) && (l.wv = o.wv)), s.set(a, l), l;
}
function Il(e) {
  var t, n;
  return ((t = (n = Pl(e)) !== null && n !== void 0 ? n : G == null ? void 0 : G.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function cr(e) {
  var t = pt;
  try {
    return pt = !0, e();
  } finally {
    pt = t;
  }
}
var Dc = [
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
], cv = [
  ...Dc,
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
], jc = ["touchstart", "touchmove"];
function Gc(e) {
  return jc.includes(e);
}
var Hc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], uv = [
  ...Hc,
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
], Dn = /* @__PURE__ */ Symbol("events"), Ni = /* @__PURE__ */ Symbol("propagation stopped at"), Ll = /* @__PURE__ */ new Set(), Qr = /* @__PURE__ */ new Set();
function Jc(e, t, n, i = {}) {
  var r = $ != null;
  function a(...s) {
    if (r) return zi(() => n == null ? void 0 : n.apply(this, s));
    var l = s[0];
    if (i.capture || Yr.call(t, l), i.capture || l[Ni] !== t) return zi(() => n == null ? void 0 : n.call(this, l));
  }
  return dl(t, e, a, i), a;
}
function Oa(e, t, n, i, r) {
  var a = {
    capture: i,
    passive: r
  }, s = Jc(e, t, n, a);
  $ == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ma(() => {
    hc(t, e, s, a);
  });
}
function K(e, t, n) {
  var i;
  ((i = t[Dn]) !== null && i !== void 0 ? i : t[Dn] = {})[e] = n;
}
function Ut(e) {
  for (var t = 0; t < e.length; t++) Ll.add(e[t]);
  for (var n of Qr) n(e);
}
var xi = /* @__PURE__ */ new Map();
function zc(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var r = 0; r < i.length; r++) {
      var a = i[r];
      if (!t.has(a)) {
        t.add(a);
        var s = Gc(a);
        for (const c of [e, document]) {
          var l = xi.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), xi.set(c, l));
          var o = l.get(a);
          o === void 0 ? (c.addEventListener(a, Yr, { passive: s }), l.set(a, 1)) : l.set(a, o + 1);
        }
      }
    }
  };
  return n(Qi(Ll)), Qr.add(n), () => {
    for (var i of t) for (const s of [e, document]) {
      var r = xi.get(s), a = r.get(i);
      --a == 0 ? (s.removeEventListener(i, Yr), r.delete(i), r.size === 0 && xi.delete(s)) : r.set(i, a);
    }
    Qr.delete(n);
  };
}
var mr = null, _r = !1;
function Yr(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Ni] === n)) {
    i || delete e[Ni];
    var r = n.ownerDocument, a = e.type, s = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = s[0] || e.target;
    mr = e, _r || (_r = !0, setTimeout(() => {
      _r = !1, mr = null;
    }));
    var o = 0, c = mr === e && e[Dn];
    if (c) {
      var u = s.indexOf(c);
      if (u !== -1 && (n === document || n === window)) {
        e[Dn] = n;
        return;
      }
      var h = s.indexOf(n);
      if (h === -1) return;
      u <= h && (o = u);
    }
    if (l = s[o] || e.target, l !== n) {
      Yi(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || r;
        }
      });
      var f = Y, b = ee;
      ut(null), Pt(null);
      try {
        for (var g, y = []; l !== null && l !== n; ) {
          try {
            var d, _ = (d = l[Dn]) === null || d === void 0 ? void 0 : d[a];
            _ != null && (!l.disabled || e.target === l) && _.call(l, e);
          } catch (x) {
            g ? y.push(x) : g = x;
          }
          if (e.cancelBubble) {
            i || (e[Ni] = n);
            break;
          }
          o++, l = o < s.length ? s[o] : null;
        }
        if (g) {
          for (let x of y) queueMicrotask(() => {
            throw x;
          });
          throw g;
        }
      } finally {
        l = null, e[Dn] = n, delete e.currentTarget, ut(f), Pt(b);
      }
    }
  }
}
var Nn, yr = ((Nn = globalThis) === null || Nn === void 0 || (Nn = Nn.window) === null || Nn === void 0 ? void 0 : Nn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Wc(e) {
  var t;
  return (t = yr == null ? void 0 : yr.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Vc(e) {
  var t = ol("template");
  return fc(t, Wc(e.replaceAll("<!>", "<!---->"))), t.content;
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
function z(e, t) {
  var n = (t & 1) !== 0, i, r = !e.startsWith("<!>");
  return () => {
    if (X)
      return Gn(le, null), le;
    i === void 0 && (i = Vc(r ? e : "<!>" + e), n || (i = /* @__PURE__ */ zt(i)));
    var a = pc(i, !0);
    return n ? Gn(/* @__PURE__ */ zt(a), cl(a)) : Gn(a, a), a;
  };
}
function Ra() {
  if (X)
    return Gn(le, null), le;
  var e = wn(), t = sc(""), n = yn();
  return mt(e, t), mt(e, n), Gn(t, n), e;
}
function j(e, t) {
  if (X) {
    var n = ee;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = le), tr();
    return;
  }
  e !== null && xn(e, t);
}
var Fc = Zi | Vn, Nl = !1, $t = /* @__PURE__ */ new WeakMap(), Zr = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakMap(), De = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), vt = /* @__PURE__ */ new WeakMap(), gt = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), Ae = /* @__PURE__ */ new WeakSet(), Uc = class {
  constructor(e, t, n, i) {
    var r, a;
    ga(this, Ae), ie(this, "parent", void 0), ie(this, "is_pending", !1), ie(this, "transform_error", void 0), Q(this, $t, void 0), Q(this, Zr, X ? le : null), Q(this, jt, void 0), Q(this, gi, void 0), Q(this, De, void 0), Q(this, ht, null), Q(this, vt, null), Q(this, gt, null), Q(this, jn, null), ie(this, "local_pending_count", 0), Q(this, Si, !1), Q(this, Ti, []), ie(this, "effect_pending", null), ie(this, "effect_pending_subscriber", null), se($t, this, e), se(jt, this, t), se(gi, this, (s) => {
      var l = ee;
      l.b = this, l.f |= 128, n(s);
    }), this.parent = ee.b, this.transform_error = (r = i != null ? i : (a = this.parent) === null || a === void 0 ? void 0 : a.transform_error) !== null && r !== void 0 ? r : ((s) => s), se(De, this, ar(() => {
      if (X) {
        const s = fa(p(Zr, this));
        tr();
        const l = oe && s === "[!";
        if (s.startsWith("[?")) {
          const o = JSON.parse(s.slice(2));
          I(Ae, this, Qc).call(this, o);
        } else l ? I(Ae, this, Yc).call(this) : I(Ae, this, Xc).call(this);
      } else I(Ae, this, Ol).call(this);
      if (oe && t.pending) return () => {
        _n.delete(this);
      };
    }, Fc)), X && se($t, this, le);
  }
  defer_effect(e) {
    p(Ti, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(p(ht, this));
  }
  reveal() {
    if (this.is_pending = !1, oe && _n.delete(this), p(vt, this) && Fn(p(vt, this), () => {
      se(vt, this, null);
    }), p(jn, this)) {
      var e = xe ? Wt(p(De, this).r) : null;
      try {
        xn(p($t, this), p(jn, this)), se(jn, this, null);
      } finally {
        xe && Vt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of p(Ti, this))
      We(t, Ct), e.push(t);
    p(Ti, this).length = 0;
  }
  update_effect_pending(e) {
    oe && (this.local_pending_count += e, !(!this.effect_pending || p(Si, this)) && (se(Si, this, !0), tn(() => {
      se(Si, this, !1), this.effect_pending && Gi(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === en || !Nl || !p(jt, this).onerror && !p(jt, this).failed) throw e;
    oe && (R != null && R.is_fork) ? (p(ht, this) && R.skip_effect(p(ht, this)), p(vt, this) && R.skip_effect(p(vt, this)), p(gt, this) && R.skip_effect(p(gt, this)), R.oncommit(() => {
      I(Ae, this, bn).call(this) || I(Ae, this, cs).call(this, e);
    })) : I(Ae, this, cs).call(this, e);
  }
};
function Xc() {
  var e = X;
  try {
    se(ht, this, rt(() => p(gi, this).call(this, p($t, this))));
  } catch (t) {
    e && ct(!0), this.error(t);
  }
}
function Qc(e) {
  const t = p(jt, this).failed, { reset: n, invoke_onerror: i } = I(Ae, this, Bl).call(this, e);
  tn(i), t && se(gt, this, rt(() => {
    t(p($t, this), () => e, () => n);
  }));
}
function Bl(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!I(Ae, this, bn).call(this)) {
      if (t) {
        bo();
        return;
      }
      t = !0, n && Mo(), p(gt, this) !== null && Fn(p(gt, this), () => {
        se(gt, this, null);
      }), I(Ae, this, qa).call(this, () => {
        I(Ae, this, Ol).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!I(Ae, this, bn).call(this))
        try {
          var a, s;
          n = !0, (a = (s = p(jt, this)).onerror) === null || a === void 0 || a.call(s, e, i), n = !1;
        } catch (l) {
          Mt(l, p(De, this) && p(De, this).parent);
        }
    }
  };
}
function bn() {
  return (p(De, this).f & (Rs | Kr)) !== 0;
}
function Yc() {
  const e = p(jt, this).pending;
  !oe || !e || (this.is_pending = !0, se(vt, this, rt(() => e(p($t, this)))), tn(() => {
    if (!I(Ae, this, bn).call(this)) {
      var t = xe ? Wt(p(De, this).r) : null, n = se(jn, this, wn()), i = yn();
      mt(n, i);
      try {
        se(ht, this, I(Ae, this, qa).call(this, () => rt(() => p(gi, this).call(this, i))));
        var r = Ft.ensure();
        !oe || this.is_ready(r) ? this.reveal() : _n.add(this);
      } catch (a) {
        try {
          this.error(a);
        } catch (s) {
          Mt(s, p(De, this).parent);
        }
      } finally {
        xe && Vt(t);
      }
    }
  }));
}
function Ol() {
  try {
    this.local_pending_count = 0, se(ht, this, rt(() => {
      p(gi, this).call(this, p($t, this));
    }));
    const n = oe ? p(jt, this).pending : void 0;
    var e = Ft.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = se(jn, this, wn());
      Ca(p(ht, this), t), se(vt, this, rt(() => n(p($t, this)))), _n.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function qa(e) {
  var t = ee, n = Y, i = Ce;
  Pt(p(De, this)), ut(p(De, this)), Jn(p(De, this).ctx);
  var r = xe ? Wt(p(De, this).r) : null;
  try {
    return Ft.ensure(), e();
  } finally {
    Pt(t), ut(n), Jn(i), xe && Vt(r);
  }
}
function cs(e) {
  if (!Nl) return;
  oe && this.is_pending && (this.is_pending = !1, _n.delete(this)), p(ht, this) && (Fe(p(ht, this)), se(ht, this, null)), p(vt, this) && (Fe(p(vt, this)), se(vt, this, null)), p(gt, this) && (Fe(p(gt, this)), se(gt, this, null)), X && (Ze(p(Zr, this)), ce(), Ze(Bi()));
  let t = p(jt, this).failed;
  const n = (i) => {
    if (I(Ae, this, bn).call(this)) return;
    const { reset: r, invoke_onerror: a } = I(Ae, this, Bl).call(this, i);
    a(), t && !I(Ae, this, bn).call(this) && se(gt, this, I(Ae, this, qa).call(this, () => {
      try {
        return rt(() => {
          var s = ee;
          s.b = this, s.f |= 128, t(p($t, this), () => i, () => r);
        });
      } catch (s) {
        return Mt(s, p(De, this).parent), null;
      }
    }));
  };
  tn(() => {
    if (!I(Ae, this, bn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (r) {
        Mt(r, p(De, this) && p(De, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (r) => Mt(r, p(De, this) && p(De, this).parent)) : n(i);
    }
  });
}
var us = !0;
function ue(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Mi]) !== null && n !== void 0 ? n : e[Mi] = Sn(e)) && (e[Mi] = i, uc(e, `${i}`));
}
function Ge(e, t) {
  return Rl(e, t);
}
function Zc(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, r = X, a = le;
  try {
    for (var s = /* @__PURE__ */ zt(i); s && (Lt(s) !== 8 || Sn(s) !== "["); ) s = /* @__PURE__ */ It(s);
    if (!s) throw en;
    ct(!0), Ze(s);
    const l = Rl(e, {
      ...t,
      anchor: s
    });
    return oe && R !== null && R.commit_writes(), ct(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== en && console.warn("Failed to hydrate: ", l), t.recover === !1 && xo(), ya(i), ct(!1), Ge(e, t);
  } finally {
    ct(r), Ze(a);
  }
}
function Rl(e, t) {
  if (xe && t.renderer) {
    var n = Wt(t.renderer);
    try {
      return ds(e, t);
    } finally {
      Vt(n);
    }
  }
  return ds(e, t);
}
function ds(e, { target: t, anchor: n, props: i = {}, events: r, context: a, intro: s = !0, transformError: l, renderer: o }) {
  var c = void 0, u = kc(() => {
    var h = n != null ? n : mt(t, yn());
    new Uc(h, { pending: () => {
    } }, (b) => {
      rn({});
      var g = Ce;
      if (a && (g.c = a), r && (i.$$events = r), X && Gn(b, null), us = s, c = e(b, i) || ha(), us = !0, X && (ee.nodes.end = le, le === null || Lt(le) !== 8 || Sn(le) !== "]"))
        throw er(), en;
      an();
    }, l);
    var f = o ? null : zc(t);
    return () => {
      if (f == null || f(), h !== n) {
        var b = ul(h);
        b && cc(b, h);
      }
    };
  });
  return ea.set(c, u), c;
}
var ea = /* @__PURE__ */ new WeakMap();
function eu(e, t) {
  const n = ea.get(e);
  return n ? (ea.delete(e), n(t)) : Promise.resolve();
}
var Qt = /* @__PURE__ */ new WeakMap(), Yt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), ni = /* @__PURE__ */ new WeakMap(), wr = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), tu = class {
  constructor(e, t = !0) {
    ie(this, "anchor", void 0), Q(this, Qt, /* @__PURE__ */ new Map()), Q(this, Yt, /* @__PURE__ */ new Map()), Q(this, Rt, /* @__PURE__ */ new Map()), Q(this, ni, /* @__PURE__ */ new Set()), Q(this, wr, !0), Q(this, kr, null), Q(this, xr, (n) => {
      if (p(Qt, this).has(n)) {
        var i = xe ? Wt(p(kr, this)) : null;
        try {
          var r = p(Qt, this).get(n), a = p(Yt, this).get(r);
          if (a)
            Ji(a), p(ni, this).delete(r);
          else {
            var s = p(Rt, this).get(r);
            s && (Ji(s.effect), p(Yt, this).set(r, s.effect), p(Rt, this).delete(r), Sa(cl(s.fragment)), xn(this.anchor, s.fragment), a = s.effect, a.f &= ~hn);
          }
          p(Sr, this).call(this, n);
          for (const [l, o] of p(Yt, this)) {
            if (l === r || p(ni, this).has(l)) continue;
            const c = () => {
              if (Array.from(p(Qt, this).values()).includes(l)) {
                var u = wn();
                Ca(o, u), mt(u, yn()), p(Rt, this).set(l, {
                  effect: o,
                  fragment: u
                });
              } else Fe(o);
              p(ni, this).delete(l), p(Yt, this).delete(l);
            };
            p(wr, this) || !a ? (p(ni, this).add(l), Fn(o, c, !1)) : c();
          }
        } finally {
          xe && Vt(i);
        }
      }
    }), Q(this, Sr, (n) => {
      for (const r of p(Qt, this).keys()) (r === n || !r.linked) && p(Qt, this).delete(r);
      const i = Array.from(p(Qt, this).values());
      for (const [r, a] of p(Rt, this)) i.includes(r) || (Fe(a.effect), p(Rt, this).delete(r));
    }), this.anchor = e, se(wr, this, t), se(kr, this, $);
  }
  ensure(e, t) {
    var n = R, i = ll();
    if (t && !p(Yt, this).has(e) && !p(Rt, this).has(e))
      if (i) {
        var r = wn(), a = yn();
        mt(r, a);
        var s = rt(() => t(a));
        s.f |= hn, n.unskip_new_effect(s), p(Rt, this).set(e, {
          effect: s,
          fragment: r
        });
      } else p(Yt, this).set(e, rt(() => t(this.anchor)));
    if (p(Qt, this).set(n, e), i) {
      for (const [l, o] of p(Yt, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of p(Rt, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(p(xr, this)), n.ondiscard(p(Sr, this));
    } else
      X && (this.anchor = le), p(xr, this).call(this, n);
  }
};
function qe(e, t, n = !1) {
  var i;
  X && (i = le, tr());
  var r = new tu(e), a = n ? Zi : 0;
  function s(l, o) {
    if (X) {
      var c = fa(i);
      if (l !== parseInt(c.substring(1))) {
        var u = Bi();
        Ze(u), r.anchor = u, ct(!1), r.ensure(l, o), ct(!0);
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
var vs = [...` 	
\r\f \v\uFEFF`];
function nu(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var r of Object.keys(n)) if (n[r]) i = i ? i + " " + r : r;
    else if (i.length)
      for (var a = r.length, s = 0; (s = i.indexOf(r, s)) >= 0; ) {
        var l = s + a;
        (s === 0 || vs.includes(i[s - 1])) && (l === i.length || vs.includes(i[l])) ? i = (s === 0 ? "" : i.substring(0, s)) + i.substring(l + 1) : s = l;
      }
  }
  return i === "" ? null : i;
}
function ql(e, t) {
  return t;
}
function iu(e, t, n) {
  for (var i = [], r = t.length, a, s = 0; s < r; s++) {
    let h = t[s];
    Fn(h, () => {
      if (a) {
        if (a.pending.delete(h), a.done.add(h), a.pending.size === 0) {
          var f = e.outrogroups;
          ta(e, Qi(a.done)), f.delete(a), f.size === 0 && (e.outrogroups = null);
        }
      } else i.push(h);
    }, !1);
  }
  if (i.length === r) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = ul(o);
      ya(c), mt(c, o), e.items.clear();
    }
    ta(e, t, !l);
  } else {
    var u;
    a = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const h of i) a.pending.delete(h);
    ((u = e.outrogroups) !== null && u !== void 0 ? u : e.outrogroups = /* @__PURE__ */ new Set()).add(a);
  }
}
function Kl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function ta(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? Kl(e) : void 0, r = 0; r < t.length; r++) {
    var a = t[r];
    if (i != null && i.has(a)) {
      a.f |= hn;
      const s = wn();
      Ca(a, s), a !== e.effect.last && (dt(e, a.prev, a.next), dt(e, e.effect.last, a), dt(e, a, null));
    } else Fe(t[r], n);
  }
}
function ru(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var fs = /* @__PURE__ */ new WeakMap(), ps = {};
function hs() {
  var e = fs.get($ != null ? $ : ps);
  if (e) return e;
  var t = yn();
  if ($) {
    var n = wn();
    mt(n, t);
  }
  return fs.set($ != null ? $ : ps, t), t;
}
function Gt(e, t, n, i, r, a = null) {
  var s = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = $;
  if (o) {
    var u = e;
    s = X ? Ze(/* @__PURE__ */ zt(u)) : mt(u, yn());
  }
  X && tr();
  var h = null, f = /* @__PURE__ */ Fs(() => {
    var A = n();
    return oa(A) ? A : A == null ? [] : Qi(A);
  }), b = /* @__PURE__ */ new Map(), g = !0;
  function y(A) {
    if ((x.effect.f & 16384) === 0) {
      var M = xe ? Wt(c) : null;
      try {
        x.pending.delete(A);
        var S = v(f);
        x.fallback = h, au(x, S, s, t, i), h !== null && (S.length === 0 ? (h.f & 33554432) === 0 ? Ji(h) : (h.f ^= hn, si(h, null, s)) : Fn(h, () => {
          h = null;
        }));
      } finally {
        xe && Vt(M);
      }
      _();
    }
  }
  function d(A) {
    x.pending.delete(A), (x.effect.f & 16384) === 0 && _();
  }
  function _() {
    for (var A, M = x.effect.last; M !== null; ) {
      var S = M.prev;
      if ((M.f & 32) !== 0 && M !== h) {
        var D;
        if ((M.f & 33554432) === 0) break;
        (D = A) !== null && D !== void 0 || (A = Kl(x)), !A.has(M) && !ru(x, M) && Fe(M);
      }
      M = S;
    }
  }
  var x = {
    effect: ar(() => {
      var A = v(f), M = A.length;
      let S = !1;
      X && fa(s) === "[!" != (M === 0) && (s = Bi(), Ze(s), ct(!1), S = !0);
      for (var D = /* @__PURE__ */ new Set(), W = R, q = ll(), te = 0; te < M; te += 1) {
        X && Lt(le) === 8 && Sn(le) === "]" && (s = le, S = !0, ct(!1));
        var he = A[te], ge = i(he, te);
        if (0)
          var ke;
        var ne = g ? null : l.get(ge);
        ne ? (ne.v && Gi(ne.v, he), ne.i && Gi(ne.i, te), q && W.unskip_effect(ne.e)) : (ne = su(l, g ? s : hs(), he, ge, te, r, t, n), g || (ne.e.f |= hn, q && W.unskip_new_effect(ne.e)), l.set(ge, ne)), D.add(ge);
      }
      if (M === 0 && a && !h && (g ? h = rt(() => a(s)) : (h = rt(() => a(hs())), h.f |= hn, q && W.unskip_new_effect(h))), q && h !== null && (M === 0 ? W.unskip_effect(h) : W.skip_effect(h)), M > D.size && mo("", "", ""), X && M > 0 && Ze(Bi()), !g)
        if (b.set(W, D), q) {
          for (const [T, L] of l) D.has(T) || W.skip_effect(L.e);
          W.oncommit(y), W.ondiscard(d);
        } else y(W);
      S && ct(!0), v(f);
    }),
    flags: t,
    items: l,
    pending: b,
    outrogroups: null,
    fallback: h
  };
  g = !1, X && (s = le);
}
function ii(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function au(e, t, n, i, r) {
  var a = (i & 8) !== 0, s = t.length, l = e.items, o = ii(e.effect.first), c, u = null, h, f = [], b = [], g, y, d, _;
  if (a) {
    for (_ = 0; _ < s; _ += 1)
      if (g = t[_], y = r(g, _), d = l.get(y).e, (d.f & 33554432) === 0) {
        var x, A;
        (x = d.nodes) === null || x === void 0 || (x = x.a) === null || x === void 0 || x.measure(), ((A = h) !== null && A !== void 0 ? A : h = /* @__PURE__ */ new Set()).add(d);
      }
  }
  for (_ = 0; _ < s; _ += 1) {
    if (g = t[_], y = r(g, _), d = l.get(y).e, e.outrogroups !== null) for (const _e of e.outrogroups)
      _e.pending.delete(d), _e.done.delete(d);
    if ((d.f & 8192) !== 0 && (Ji(d), a)) {
      var M, S;
      (M = d.nodes) === null || M === void 0 || (M = M.a) === null || M === void 0 || M.unfix(), ((S = h) !== null && S !== void 0 ? S : h = /* @__PURE__ */ new Set()).delete(d);
    }
    if ((d.f & 33554432) !== 0)
      if (d.f ^= hn, d === o) si(d, null, n);
      else {
        var D = u ? u.next : o;
        d === e.effect.last && (e.effect.last = d.prev), d.prev && (d.prev.next = d.next), d.next && (d.next.prev = d.prev), dt(e, u, d), dt(e, d, D), si(d, D, n), u = d, f = [], b = [], o = ii(u.next);
        continue;
      }
    if (d !== o) {
      if (c !== void 0 && c.has(d)) {
        if (f.length < b.length) {
          var W = b[0], q;
          u = W.prev;
          var te = f[0], he = f[f.length - 1];
          for (q = 0; q < f.length; q += 1) si(f[q], W, n);
          for (q = 0; q < b.length; q += 1) c.delete(b[q]);
          dt(e, te.prev, he.next), dt(e, u, te), dt(e, he, W), o = W, u = he, _ -= 1, f = [], b = [];
        } else
          c.delete(d), si(d, o, n), dt(e, d.prev, d.next), dt(e, d, u === null ? e.effect.first : u.next), dt(e, u, d), u = d;
        continue;
      }
      for (f = [], b = []; o !== null && o !== d; ) {
        var ge;
        ((ge = c) !== null && ge !== void 0 ? ge : c = /* @__PURE__ */ new Set()).add(o), b.push(o), o = ii(o.next);
      }
      if (o === null) continue;
    }
    (d.f & 33554432) === 0 && f.push(d), u = d, o = ii(d.next);
  }
  if (e.outrogroups !== null) {
    for (const _e of e.outrogroups) if (_e.pending.size === 0) {
      var ke;
      ta(e, Qi(_e.done)), (ke = e.outrogroups) === null || ke === void 0 || ke.delete(_e);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var ne = [];
    if (c !== void 0)
      for (d of c) (d.f & 8192) === 0 && ne.push(d);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && ne.push(o), o = ii(o.next);
    var T = ne.length;
    if (T > 0) {
      var L = (i & 4) !== 0 && s === 0 ? n : null;
      if (a) {
        var $e, yt;
        for (_ = 0; _ < T; _ += 1) {
          var sn, Oe = (sn = ne[_].nodes) === null || sn === void 0 ? void 0 : sn.a;
          Oe == null || Oe.measure(), Oe == null || Oe.capture_size();
        }
        for (_ = 0; _ < T; _ += 1) ($e = ne[_].nodes) === null || $e === void 0 || ($e = $e.a) === null || $e === void 0 || $e.set_position();
        for (_ = 0; _ < T; _ += 1) (yt = ne[_].nodes) === null || yt === void 0 || (yt = yt.a) === null || yt === void 0 || yt.set_transform();
      }
      iu(e, ne, L);
    }
  }
  a && tn(() => {
    if (h !== void 0)
      for (d of h) {
        var _e;
        (_e = d.nodes) === null || _e === void 0 || (_e = _e.a) === null || _e === void 0 || _e.apply();
      }
  });
}
function su(e, t, n, i, r, a, s, l) {
  var o = (s & 1) !== 0 ? (s & 16) === 0 ? /* @__PURE__ */ _a(n, !1, !1) : fi(n) : null, c = (s & 2) !== 0 ? fi(r) : null;
  return {
    v: o,
    i: c,
    e: rt(() => (a(t, o != null ? o : n, c != null ? c : r, l), () => {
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
function dt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function ft(e, t, n, i, r, a) {
  var s = e[jr];
  if (X || s !== n || s === void 0 || xe && $ !== null) {
    var l = nu(n, i, a);
    (!X || l !== rr(e, "class")) && (l == null ? $a(e, "class") : t ? e.className = l : wa(e, "class", l)), e[jr] = n;
  } else if (a && r !== a) for (var o in a) {
    var c = !!a[o];
    (r == null || c !== !!r[o]) && gc(e, o, c);
  }
  return a;
}
function lu(e, t) {
  if ($) {
    Ta($, e, "selected", t);
    return;
  }
  t ? Ur(e, "selected") || wa(e, "selected", "") : $a(e, "selected");
}
var ou = /* @__PURE__ */ Symbol("is custom element"), cu = /* @__PURE__ */ Symbol("is html"), uu = fo ? "link" : "LINK";
function Ui(e) {
  if (X) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, Ur(e, "value")) {
          var i = e.value;
          Le(e, "value", null), e.value = i;
        }
        if (Ur(e, "checked")) {
          var r = e.checked;
          Le(e, "checked", null), e.checked = r;
        }
      }
    };
    e[li] = n, tn(n), bl();
  }
}
function Tr(e, t) {
  var n = Ka(e);
  n.value === (n.value = t != null ? t : void 0) || $ == null && typeof t == "string" && e.value === t || dc(e, t);
}
function du(e, t) {
  var n = Ka(e);
  n.checked !== (n.checked = t != null ? t : void 0) && vc(e, t);
}
function Le(e, t, n, i) {
  var r = Ka(e);
  if (X && (r[t] = rr(e, t), t === "src" || t === "srcset" || t === "href" && xa(e) === uu)) {
    i || pu(e, t, n != null ? n : "");
    return;
  }
  var a = r[t];
  a !== (r[t] = n) && (n == null ? $a(e, t) : typeof n != "string" && fu(e).has(t) ? e[t] = n : X && (typeof n == "number" || typeof n == "boolean") && a === String(n) || wa(e, t, n));
}
function Ka(e) {
  var t;
  return (t = e[Dr]) !== null && t !== void 0 ? t : e[Dr] = {
    [ou]: xa(e).includes("-"),
    [cu]: $ == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var gs = /* @__PURE__ */ new Map(), vu = /* @__PURE__ */ new Set();
function fu(e) {
  if ($) return vu;
  var t = rr(e, "is"), n = t || xa(e), i = gs.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && gs.set(n, i);
  for (var r, a = e, s = Element.prototype; s !== a; ) {
    r = no(a);
    for (var l in r) r[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    a = ca(a);
  }
  return i;
}
function pu(e, t, n) {
  var i;
}
function na(e, t) {
  return e === t || $ != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function bs(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function hu(e, t) {
  if ($ != null) return !0;
  var n = bs(e.srcset), i = bs(t);
  return i.length === n.length && i.every(([r, a], s) => a === n[s][1] && (na(n[s][0], r) || na(r, n[s][0])));
}
function Dl(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Mc(e, "input", async (r) => {
    var a = r ? e.defaultValue : e.value;
    if (a = $r(e) ? Mr(a) : a, n(a), R !== null && i.add(R), await qc(), a !== (a = t())) {
      var s, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (s = a) !== null && s !== void 0 ? s : "", o !== null) {
        var u = e.value.length;
        l === o && o === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(o, u));
      }
    }
  }), (X && e.defaultValue !== e.value || cr(t) == null && e.value) && (n($r(e) ? Mr(e.value) : e.value), R !== null && i.add(R)), Ea(() => {
    var r = t();
    e === document.activeElement && i.has(de) || $r(e) && r === Mr(e.value) || e.type === "date" && !r && !e.value || r !== e.value && (e.value = r != null ? r : "");
  });
}
function $r(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Mr(e) {
  return e === "" ? null : +e;
}
var jl, Rn = /* @__PURE__ */ new WeakMap(), Xi = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakSet(), Gl = class {
  constructor(e) {
    ga(this, ms), Q(this, Rn, /* @__PURE__ */ new WeakMap()), Q(this, Xi, void 0), Q(this, Er, void 0), se(Er, this, e);
  }
  observe(e, t) {
    var n = p(Rn, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), p(Rn, this).set(e, n), I(ms, this, gu).call(this).observe(e, p(Er, this)), () => {
      var i = p(Rn, this).get(e);
      i.delete(t), i.size === 0 && (p(Rn, this).delete(e), p(Xi, this).unobserve(e));
    };
  }
};
jl = Gl;
function gu() {
  var e;
  return (e = p(Xi, this)) !== null && e !== void 0 ? e : se(Xi, this, new ResizeObserver((t) => {
    for (var n of t) {
      jl.entries.set(n.target, n);
      for (var i of p(Rn, this).get(n.target) || []) i(n);
    }
  }));
}
ie(Gl, "entries", /* @__PURE__ */ new WeakMap());
function Ar(e, t) {
  return e === t || (e == null ? void 0 : e[$i]) === t;
}
function Hn(e = ha(), t, n, i) {
  var r = Ce.r, a = ee;
  return xc(() => {
    var s, l;
    return Ea(() => {
      s = l, l = (i == null ? void 0 : i()) || [], cr(() => {
        Ar(n(...l), e) || (t(e, ...l), s && Ar(n(...s), e) && t(null, ...s));
      });
    }), () => {
      let o = a;
      for (; o !== r && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && Ar(n(...l), e) && t(null, ...l);
      }, u = o.teardown;
      o.teardown = () => {
        c(), u == null || u();
      };
    };
  }), e;
}
function Hl(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), pn;
  const i = cr(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Bn = [];
function bu(e, t = pn) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function r(l) {
    if (Ds(e, l) && (e = l, n)) {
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
  function s(l, o = pn) {
    const c = [l, o];
    return i.add(c), i.size === 1 && (n = t(r, a) || pn), l(e), () => {
      i.delete(c), i.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: r,
    update: a,
    subscribe: s
  };
}
function mu(e) {
  let t;
  return Hl(e, (n) => t = n)(), t;
}
var ia = /* @__PURE__ */ Symbol("unmounted");
function _u(e, t, n) {
  var i;
  const r = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ _a(void 0),
    unsubscribe: pn
  };
  if (r.store !== e && !(ia in n))
    if (r.unsubscribe(), r.store = e != null ? e : null, e == null)
      r.source.v = void 0, r.unsubscribe = pn;
    else {
      var a = !0;
      r.unsubscribe = Hl(e, (s) => {
        a ? r.source.v = s : B(r.source, s);
      }), a = !1;
    }
  return e && ia in n ? mu(e) : v(r.source);
}
function yu() {
  const e = {};
  function t() {
    Ma(() => {
      for (var n in e) e[n].unsubscribe();
      Yi(e, ia, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function wu(e) {
  return new ku(e);
}
var cn = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), ku = class {
  constructor(e) {
    var t, n;
    Q(this, cn, void 0), Q(this, kt, void 0);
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
        return o === co ? !0 : (v((c = i.get(o)) !== null && c !== void 0 ? c : r(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var u;
        return B((u = i.get(o)) !== null && u !== void 0 ? u : r(o, c), c), Reflect.set(l, o, c);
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
    se(kt, this, e.hydrate ? Zc(e.component, s) : Ge(e.component, s)), !oe && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && ma(), se(cn, this, a.$$events);
    for (const l of Object.keys(p(kt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || Yi(this, l, {
        get() {
          return p(kt, this)[l];
        },
        set(o) {
          p(kt, this)[l] = o;
        },
        enumerable: !0
      });
    p(kt, this).$set = (l) => {
      Object.assign(a, l);
    }, p(kt, this).$destroy = () => {
      eu(p(kt, this));
    };
  }
  $set(e) {
    p(kt, this).$set(e);
  }
  $on(e, t) {
    p(cn, this)[e] = p(cn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return p(cn, this)[e].push(n), () => {
      p(cn, this)[e] = p(cn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    p(kt, this).$destroy();
  }
}, xu;
typeof HTMLElement == "function" && (xu = class extends HTMLElement {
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
          const a = ol("slot");
          i !== "default" && (a.name = i), j(r, a);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = Su(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const r = this.$$g_p(i.name);
        r in this.$$d || (this.$$d[r] = Cr(r, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = wu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = wc(() => {
        Ea(() => {
          this.$$r = !0;
          for (const r of Wa(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[r]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[r] = this.$$c[r];
            const a = Cr(r, this.$$d[r], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Cr(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Wa(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Cr(e, t, n, i) {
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
function Su(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
ac();
if (typeof window != "undefined") {
  var _s, Pr, ys, Ir;
  ((Pr = (_s = (Ir = (ys = globalThis).__svelte) !== null && Ir !== void 0 ? Ir : ys.__svelte = {}).v) !== null && Pr !== void 0 ? Pr : _s.v = /* @__PURE__ */ new Set()).add("5");
}
var ws = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, Tu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, ks = [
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
    run: () => Tu("#toggle-search")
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
    run: () => ws("#btn-migrate-sqlite")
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
    run: () => ws("#tts-open-btn")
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
function $u(e) {
  const t = e.trim().toLowerCase();
  return t ? ks.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : ks;
}
var Mu = /* @__PURE__ */ z('<span class="cp-hint svelte-43etrz"> </span>'), Eu = /* @__PURE__ */ z('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Au = /* @__PURE__ */ z('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Cu = /* @__PURE__ */ z('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Pu(e, t) {
  rn(t, !0);
  let n = /* @__PURE__ */ ae(!1), i = /* @__PURE__ */ ae(""), r = /* @__PURE__ */ ae(0), a = /* @__PURE__ */ ae(void 0);
  const s = /* @__PURE__ */ Tt(() => $u(v(i)));
  function l() {
    B(n, !0), B(i, ""), B(r, 0), queueMicrotask(() => {
      var g;
      return (g = v(a)) === null || g === void 0 ? void 0 : g.focus();
    });
  }
  function o() {
    B(n, !1);
  }
  function c(g) {
    const y = v(s)[g];
    if (y) {
      o();
      try {
        y.run();
      } catch (d) {
        console.warn("[CommandPalette] command failed:", d);
      }
    }
  }
  function u(g) {
    if ((g.ctrlKey || g.metaKey) && (g.key === "k" || g.key === "K")) {
      g.preventDefault(), v(n) ? o() : l();
      return;
    }
    v(n) && (g.key === "Escape" ? (g.preventDefault(), o()) : g.key === "ArrowDown" ? (g.preventDefault(), B(r, (v(r) + 1) % Math.max(v(s).length, 1))) : g.key === "ArrowUp" ? (g.preventDefault(), B(r, (v(r) - 1 + Math.max(v(s).length, 1)) % Math.max(v(s).length, 1))) : g.key === "Enter" && (g.preventDefault(), c(v(r))));
  }
  Ke(() => (window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u)));
  var h = Ra(), f = it(h), b = (g) => {
    var y = Cu(), d = k(y), _ = m(d, 2), x = k(_);
    Ui(x), Hn(x, (M) => B(a, M), () => v(a));
    var A = m(x, 2);
    Gt(A, 23, () => v(s), (M) => M.id, (M, S, D) => {
      var W = Eu(), q = k(W);
      let te;
      var he = k(q), ge = pe(he, !0), ke = m(he, 2), ne = (T) => {
        var L = Mu(), $e = pe(L, !0);
        be(() => ue($e, v(S).keywords)), j(T, L);
      };
      qe(ke, (T) => {
        v(S).keywords && T(ne);
      }), w(q), w(W), be(() => {
        te = ft(q, 1, "cp-item svelte-43etrz", null, te, { active: v(D) === v(r) }), Le(q, "aria-selected", v(D) === v(r)), ue(ge, v(S).title);
      }), Oa("mouseenter", q, () => B(r, v(D), !0)), K("click", q, () => c(v(D))), j(M, W);
    }, (M) => {
      var S = Au();
      j(M, S);
    }), w(A), ce(2), w(_), w(y), K("click", d, o), K("input", x, () => B(r, 0)), Dl(x, () => v(i), (M) => B(i, M)), j(g, y);
  };
  qe(f, (g) => {
    v(n) && g(b);
  }), j(e, h), an();
}
Ut(["click", "input"]);
var Da = bu([]), Iu = 0;
function xs(e, t, n) {
  return new Promise((i) => {
    Da.update((r) => [...r, {
      id: ++Iu,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function Lu(e) {
  Da.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var Nu = /* @__PURE__ */ z('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Bu = /* @__PURE__ */ z('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Ou = /* @__PURE__ */ z('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Ru(e, t) {
  rn(t, !0);
  const n = () => _u(Da, "$confirmQueue", i), [i, r] = yu();
  let a = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(void 0), l = /* @__PURE__ */ ae(void 0), o = /* @__PURE__ */ ae(void 0), c = null;
  const u = /* @__PURE__ */ Tt(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), h = /* @__PURE__ */ Tt(() => {
    var S;
    return ((S = v(u)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function f(S) {
    Lu(S), B(a, "");
  }
  function b() {
    v(u) && f(v(h) ? v(a) : !0);
  }
  function g() {
    v(u) && f(v(h) ? null : !1);
  }
  Ke(() => {
    const S = v(u), D = v(l);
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
          var W;
          B(a, (W = S.defaultValue) !== null && W !== void 0 ? W : "", !0), queueMicrotask(() => {
            var q, te;
            (q = v(s)) === null || q === void 0 || q.focus(), (te = v(s)) === null || te === void 0 || te.select();
          });
        } else queueMicrotask(() => {
          var q;
          return (q = v(o)) === null || q === void 0 ? void 0 : q.focus();
        });
    }
  }), Ke(() => {
    const S = v(l);
    if (!(!S || !v(u)))
      return S.__jarvisCloseHandler = g, () => {
        S.__jarvisCloseHandler === g && (S.__jarvisCloseHandler = null);
      };
  });
  function y(S) {
    S.preventDefault(), g();
  }
  function d(S) {
    S.target === v(l) && g();
  }
  function _(S) {
    S.key === "Enter" ? (S.preventDefault(), b()) : S.key === "Escape" && (S.preventDefault(), g());
  }
  var x = Ou(), A = k(x), M = (S) => {
    var D = Bu(), W = k(D), q = pe(W, !0), te = m(W, 2), he = (T) => {
      var L = Nu();
      Ui(L), Hn(L, ($e) => B(s, $e), () => v(s)), Dl(L, () => v(a), ($e) => B(a, $e)), j(T, L);
    };
    qe(te, (T) => {
      v(h) && T(he);
    });
    var ge = m(te, 2), ke = k(ge), ne = m(ke, 2);
    Hn(ne, (T) => B(o, T), () => v(o)), w(ge), w(D), be(() => ue(q, v(u).message)), K("click", ke, g), K("click", ne, b), j(S, D);
  };
  qe(A, (S) => {
    v(u) && S(M);
  }), w(x), Hn(x, (S) => B(l, S), () => v(l)), be(() => {
    var S;
    return Le(x, "aria-label", ((S = v(u)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), Oa("cancel", x, y), K("click", x, d), K("keydown", x, _), j(e, x), an(), r();
}
Ut(["click", "keydown"]);
var qu = /* @__PURE__ */ z("<!> <!> <!>", 1);
function Ku(e) {
  var t = qu(), n = it(t);
  var i = m(n, 2);
  Pu(i, {});
  var r = m(i, 2);
  Ru(r, {}), j(e, t);
}
var ja = "jarvis_agent_traces", Ga = [
  ja,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Du = 2592e6, ju = /* @__PURE__ */ new Set([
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
]), Gu = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function qn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Gu)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Ha() {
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
function Hu(e) {
  return ju.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function ra(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return qn(e);
  if (Array.isArray(e)) return e.map((n) => ra(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, r] of Object.entries(e))
      Hu(i) || (n[i] = ra(r, t + 1));
    return n;
  }
  return e;
}
function Ju(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: qn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = qn(String(e.tool))), e.result != null && (t.result = qn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = ra(e.args)), e.model != null && (t.model = qn(String(e.model))), e.sessionId != null && (t.sessionId = qn(String(e.sessionId))), t;
}
function zu(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Jl(e, t = Date.now()) {
  const n = t - Du, i = e.filter(zu).map(Ju).filter(Boolean).filter((r) => !Number.isFinite(r.ts) || r.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function Wu() {
  const e = Ha();
  if (!e) return [];
  for (const t of Ga) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (a) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const r = Jl(i);
    try {
      e.setItem(ja, JSON.stringify(r));
    } catch (a) {
    }
    return r;
  } catch (n) {
    return [];
  }
  return [];
}
function Vu(e) {
  const t = Ha(), n = Jl(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(ja, i);
    for (const r of Ga) try {
      t.setItem(r, i);
    } catch (a) {
    }
  } catch (i) {
  }
  return n;
}
function Fu() {
  const e = Ha();
  if (e) for (const t of Ga) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var aa = 280, sa = 560, zl = 360, Ss = "jarvis_side_panel_width", Ts = "jarvis_side_panel_open", la = /* @__PURE__ */ new Set();
function Uu(e, t, n, i) {
  try {
    const r = Number(localStorage.getItem(e));
    if (Number.isFinite(r) && r >= n && r <= i) return r;
  } catch (r) {
  }
  return t;
}
function Xu(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function Qu() {
  const e = St({
    rightPanelOpen: Xu(Ts, !1),
    rightPanelWidth: Uu(Ss, zl, aa, sa),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: Wu()
  }), t = () => {
    const i = { ...e };
    la.forEach((r) => {
      try {
        r(i);
      } catch (a) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(Ss, String(e.rightPanelWidth)), localStorage.setItem(Ts, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(sa, Math.max(aa, Math.round(i))), n(), t();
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
        Vu(e.agentTrace);
      } catch (r) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        Fu();
      } catch (i) {
      }
      t();
    }
  };
}
var fe = Qu();
function Wl(e) {
  return la.add(e), () => la.delete(e);
}
function Yu() {
  return { ...fe.state };
}
var Zu = {
  min: aa,
  max: sa,
  default: zl
}, ed = /* @__PURE__ */ z("<span>Dừng</span> 🛑", 1), td = /* @__PURE__ */ z('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), nd = /* @__PURE__ */ z('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function id(e, t) {
  rn(t, !0);
  let n = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ Tt(() => fe.state.composerSending);
  function r() {
    const d = v(n);
    d && (d.style.height = "auto", d.style.height = Math.min(d.scrollHeight, 150) + "px");
  }
  function a() {
    var d, _;
    const x = v(n);
    if (x) {
      try {
        localStorage.setItem("jarvis_draft", x.value);
      } catch (A) {
      }
      r(), (d = (_ = window).updateTokenCount) === null || d === void 0 || d.call(_);
    }
  }
  function s(d) {
    const _ = v(n);
    if (_ && d.key === "Enter") {
      var x, A;
      const D = _.value.trim();
      if (D.startsWith("/") && (!((x = (A = window).executeChatSlashCommand) === null || x === void 0) && x.call(A, D))) {
        var M, S;
        d.preventDefault(), _.value = "", _.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (W) {
        }
        (M = (S = window).updateTokenCount) === null || M === void 0 || M.call(S);
        return;
      }
      (d.ctrlKey || d.metaKey) && (d.preventDefault(), o());
    }
  }
  function l() {
    o();
  }
  function o() {
    window.dispatchEvent(new CustomEvent("jarvis:composer-send"));
  }
  Ke(() => {
    var d, _;
    if (v(n)) {
      try {
        v(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (x) {
      }
      r(), (d = (_ = window).updateTokenCount) === null || d === void 0 || d.call(_);
    }
  }), Ke(() => {
    const d = (_) => {
      const x = _.detail;
      typeof x != "string" || !v(n) || (v(n).value = x, v(n).focus(), a());
    };
    return window.addEventListener("jarvis:composer-set-text", d), () => window.removeEventListener("jarvis:composer-set-text", d);
  }), Ke(() => {
    const d = () => {
      var _, x;
      if (v(n)) {
        v(n).value = "", v(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (A) {
        }
        (_ = (x = window).updateTokenCount) === null || _ === void 0 || _.call(x);
      }
    };
    return window.addEventListener("jarvis:composer-clear", d), () => window.removeEventListener("jarvis:composer-clear", d);
  });
  var c = nd(), u = k(c);
  Hn(u, (d) => B(n, d), () => v(n));
  var h = m(u, 2);
  let f;
  var b = k(h), g = (d) => {
    var _ = ed();
    ce(), j(d, _);
  }, y = (d) => {
    var _ = td();
    ce(2), j(d, _);
  };
  qe(b, (d) => {
    v(i) ? d(g) : d(y, -1);
  }), w(h), w(c), be(() => f = ft(h, 1, "svelte-1wgvafh", null, f, { "send-danger": v(i) })), K("input", u, a), K("keydown", u, s), K("click", h, l), j(e, c), an();
}
Ut([
  "input",
  "keydown",
  "click"
]);
var rd = /* @__PURE__ */ z('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), ad = /* @__PURE__ */ z('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), sd = /* @__PURE__ */ z('<div class="citation-source-meta"> </div>'), ld = /* @__PURE__ */ z('<pre class="citation-source-passage"> </pre>'), od = /* @__PURE__ */ z('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), cd = /* @__PURE__ */ z('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), ud = /* @__PURE__ */ z('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), dd = /* @__PURE__ */ z('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), vd = /* @__PURE__ */ z(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), fd = /* @__PURE__ */ z('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), $s = /* @__PURE__ */ z("<li><code> </code> </li>"), pd = /* @__PURE__ */ z('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), hd = /* @__PURE__ */ z('<div class="agent-result"> </div>'), gd = /* @__PURE__ */ z('<button class="link-btn">xoá</button>'), bd = /* @__PURE__ */ z('<li class="muted">Chưa có bước nào.</li>'), md = /* @__PURE__ */ z(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), _d = /* @__PURE__ */ z('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function yd(e, t) {
  rn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let r = /* @__PURE__ */ ae(""), a = /* @__PURE__ */ ae(!1), s = /* @__PURE__ */ ae(null), l = /* @__PURE__ */ ae(St([])), o = /* @__PURE__ */ ae("(12*8+5)/2"), c = /* @__PURE__ */ ae(0), u = /* @__PURE__ */ ae(""), h = /* @__PURE__ */ ae(!1), f = /* @__PURE__ */ ae(""), b = /* @__PURE__ */ ae(""), g = /* @__PURE__ */ ae(""), y = /* @__PURE__ */ ae(null);
  const d = /* @__PURE__ */ Tt(() => fe.state.panelTab), _ = /* @__PURE__ */ Tt(() => fe.state.agentTrace), x = /* @__PURE__ */ Tt(() => A(v(b)));
  function A(P) {
    const H = String(P || "").trim();
    return H ? /^<!doctype\s+html/i.test(H) || /^<html[\s>]/i.test(H) ? H : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + H.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Ke(() => {
    const P = () => {
      try {
        var H, J;
        B(h, !!(!((H = window.JarvisAgentChat) === null || H === void 0 || (J = H.isEnabled) === null || J === void 0) && J.call(H)));
      } catch (ye) {
        B(h, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function M(P) {
    var H, J, ye, He;
    const Re = P.currentTarget.checked;
    (H = window.JarvisAgentChat) === null || H === void 0 || (J = H.setEnabled) === null || J === void 0 || J.call(H, Re), B(h, !!(!((ye = window.JarvisAgentChat) === null || ye === void 0 || (He = ye.isEnabled) === null || He === void 0) && He.call(ye)));
  }
  Ke(() => {
    try {
      B(r, localStorage.getItem(n) || "", !0);
    } catch (P) {
    }
  });
  const S = /* @__PURE__ */ Tt(() => v(r).trim() ? v(r).trim().split(/\s+/).length : 0);
  function D(P) {
    B(r, P.currentTarget.value, !0);
    try {
      localStorage.setItem(n, v(r));
    } catch (H) {
    }
  }
  function W() {
    const P = v(r).trim();
    P && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: P }));
  }
  function q() {
    B(r, "");
    try {
      localStorage.removeItem(n);
    } catch (P) {
    }
  }
  Ke(() => {
    try {
      const P = localStorage.getItem(i) || "";
      P && (B(f, P, !0), B(b, P, !0));
    } catch (P) {
    }
  }), Ke(() => {
    const P = (H) => {
      const J = H.detail, ye = typeof J == "string" ? J : J && typeof J == "object" && (J.html || J.code) || "";
      if (!(typeof ye != "string" || !ye.trim())) {
        B(y, null), B(f, ye, !0), B(b, ye, !0), B(g, typeof J == "object" && J && J.title ? String(J.title) : "", !0);
        try {
          localStorage.setItem(i, ye);
        } catch (He) {
        }
        fe.setPanelTab("preview"), fe.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", P), () => window.removeEventListener("jarvis:artifact-open", P);
  }), Ke(() => {
    const P = (H) => {
      const J = H.detail;
      !J || typeof J != "object" || (B(y, {
        index: Number(J.index) || 1,
        kind: J.kind === "web" ? "web" : "rag",
        title: String(J.title || "Nguồn"),
        url: String(J.url || ""),
        passage: String(J.passage || ""),
        source: String(J.source || "")
      }, !0), fe.setPanelTab("preview"), fe.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", P), () => window.removeEventListener("jarvis:citation-open", P);
  });
  function te() {
    B(y, null);
  }
  function he(P) {
    B(f, P.currentTarget.value, !0);
    try {
      v(f) ? localStorage.setItem(i, v(f)) : localStorage.removeItem(i);
    } catch (H) {
    }
  }
  function ge() {
    B(b, v(f).trim(), !0);
    try {
      v(b) ? localStorage.setItem(i, v(b)) : localStorage.removeItem(i);
    } catch (P) {
    }
  }
  function ke() {
    B(f, ""), B(b, ""), B(g, "");
    try {
      localStorage.removeItem(i);
    } catch (P) {
    }
  }
  function ne() {
    const P = window.JarvisAgent;
    if (!P) {
      B(l, [], !0), B(c, 0);
      return;
    }
    try {
      var H, J;
      B(l, ((H = P.listTools) === null || H === void 0 ? void 0 : H.call(P)) || [], !0), B(c, (((J = P.mcpServers) === null || J === void 0 ? void 0 : J.call(P)) || []).length, !0);
    } catch (ye) {
      B(l, [], !0), B(c, 0);
    }
  }
  Ke(() => {
    v(d) === "agent" && ne();
  });
  async function T() {
    const P = window.JarvisAgent;
    if (!P) {
      B(u, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    B(u, "…");
    const H = await P.runTool("calculate", { expression: v(o) });
    B(u, H.ok ? `= ${H.result.value}` : `Lỗi: ${H.error}`, !0), fe.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: v(o) },
      result: v(u),
      ok: !!H.ok
    });
  }
  function L() {
    fe.clearAgentTrace();
  }
  function $e(P) {
    P.preventDefault(), B(a, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function yt(P) {
    if (!v(a) || !v(s)) return;
    const H = v(s).parentElement;
    H && fe.setRightPanelWidth(H.getBoundingClientRect().right - P.clientX);
  }
  function sn(P) {
    var H, J;
    B(a, !1), (H = (J = P.currentTarget).releasePointerCapture) === null || H === void 0 || H.call(J, P.pointerId);
  }
  var Oe = _d();
  ft(Oe, 1, "side-panel", null, {}, { open });
  var _e = k(Oe);
  let Tn;
  var $n = m(_e, 2), Un = k($n), Mn = k(Un);
  let _i;
  var ln = m(Mn, 2);
  let En;
  var An = m(ln, 2);
  let Cn;
  w(Un);
  var yi = m(Un, 2);
  w($n);
  var Xn = m($n, 2), wi = (P) => {
    var H = rd(), J = it(H);
    rs(J);
    var ye = m(J, 2), He = k(ye), Re = pe(He), Je = m(He, 2), Ue = k(Je), et = m(Ue, 2);
    w(Je), w(ye), be(() => {
      var Xe;
      Tr(J, v(r)), ue(Re, `${(Xe = v(S)) !== null && Xe !== void 0 ? Xe : ""} từ`);
    }), K("input", J, D), K("click", Ue, W), K("click", et, q), j(P, H);
  }, Qn = (P) => {
    var H = Ra(), J = it(H), ye = (Re) => {
      var Je = ud(), Ue = k(Je), et = k(Ue), Xe = pe(et), Xt = m(et, 2), E = k(Xt), C = (ve) => {
        var me = ad();
        be(() => Le(me, "href", v(y).url)), j(ve, me);
      };
      qe(E, (ve) => {
        v(y).url && ve(C);
      });
      var U = m(E, 2);
      w(Xt), w(Ue);
      var N = m(Ue, 2), O = k(N), V = pe(O, !0), Me = m(O, 2), at = (ve) => {
        var me = sd(), wt = pe(me, !0);
        be(() => ue(wt, v(y).source)), j(ve, me);
      };
      qe(Me, (ve) => {
        v(y).source && ve(at);
      });
      var Ee = m(Me, 2), Qe = (ve) => {
        var me = ld(), wt = pe(me, !0);
        be(() => ue(wt, v(y).passage)), j(ve, me);
      }, Ot = (ve) => {
        var me = od();
        j(ve, me);
      };
      qe(Ee, (ve) => {
        v(y).passage ? ve(Qe) : v(y).url || ve(Ot, 1);
      });
      var Pn = m(Ee, 2), In = (ve) => {
        var me = cd(), wt = pe(me, !0);
        be(() => {
          Le(me, "href", v(y).url), ue(wt, v(y).url);
        }), j(ve, me);
      };
      qe(Pn, (ve) => {
        v(y).url && ve(In);
      }), w(N), w(Je), be(() => {
        var ve;
        ue(Xe, `🔗 Nguồn [${(ve = v(y).index) !== null && ve !== void 0 ? ve : ""}]`), ue(V, v(y).title);
      }), K("click", U, te), j(Re, Je);
    }, He = (Re) => {
      var Je = fd(), Ue = k(Je), et = m(k(Ue), 2), Xe = k(et), Xt = m(Xe, 2);
      w(et), w(Ue);
      var E = m(Ue, 2);
      rs(E);
      var C = m(E, 2), U = (O) => {
        var V = dd(), Me = pe(V);
        be(() => {
          Le(Me, "title", v(g) || "Xem trước artifact"), Le(Me, "srcdoc", v(x));
        }), j(O, V);
      }, N = (O) => {
        var V = vd();
        j(O, V);
      };
      qe(C, (O) => {
        v(b) ? O(U) : O(N, -1);
      }), w(Je), be(() => Tr(E, v(f))), K("click", Xe, ge), K("click", Xt, ke), K("input", E, he), K("keydown", E, (O) => {
        (O.ctrlKey || O.metaKey) && O.key === "Enter" && (O.preventDefault(), ge());
      }), j(Re, Je);
    };
    qe(J, (Re) => {
      v(y) ? Re(ye) : Re(He, -1);
    }), j(P, H);
  }, Yn = (P) => {
    var H = md(), J = k(H), ye = k(J), He = k(ye);
    Ui(He), ce(2), w(ye), ce(2), w(J);
    var Re = m(J, 2), Je = k(Re), Ue = pe(Je), et = m(Je, 2), Xe = k(et);
    Gt(Xe, 17, () => v(l), (re) => re.name, (re, we) => {
      var Pe = $s(), Zn = k(Pe), ki = pe(Zn, !0), ur = m(Zn);
      w(Pe), be(() => {
        var ei;
        ue(ki, v(we).name), ue(ur, ` — ${(ei = v(we).description) !== null && ei !== void 0 ? ei : ""}`);
      }), j(re, Pe);
    });
    var Xt = m(Xe, 2), E = (re) => {
      var we = pd();
      j(re, we);
    };
    qe(Xt, (re) => {
      v(l).length === 0 && re(E);
    }), w(et), w(Re);
    var C = m(Re, 2), U = m(k(C), 2), N = k(U);
    Ui(N);
    var O = m(N, 2);
    w(U);
    var V = m(U, 2), Me = (re) => {
      var we = hd(), Pe = pe(we, !0);
      be(() => ue(Pe, v(u))), j(re, we);
    };
    qe(V, (re) => {
      v(u) && re(Me);
    }), w(C);
    var at = m(C, 2), Ee = k(at), Qe = k(Ee), Ot = m(Qe), Pn = (re) => {
      var we = gd();
      K("click", we, L), j(re, we);
    };
    qe(Ot, (re) => {
      v(_).length && re(Pn);
    }), w(Ee);
    var In = m(Ee, 2), ve = k(In);
    Gt(ve, 17, () => v(_), ql, (re, we) => {
      var Pe = $s();
      let Zn;
      var ki = k(Pe), ur = pe(ki, !0), ei = m(ki);
      w(Pe), be((dr) => {
        Zn = ft(Pe, 1, "", null, Zn, { err: v(we).ok === !1 }), ue(ur, v(we).tool || v(we).step), ue(ei, ` → ${dr != null ? dr : ""}`);
      }, [() => String(v(we).result).slice(0, 120)]), j(re, Pe);
    });
    var me = m(ve, 2), wt = (re) => {
      var we = bd();
      j(re, we);
    };
    qe(me, (re) => {
      v(_).length === 0 && re(wt);
    }), w(In), w(at), w(H), be(() => {
      var re, we, Pe;
      du(He, v(h)), ue(Ue, `Tool đã đăng ký (${(re = v(l).length) !== null && re !== void 0 ? re : ""}) · MCP server: ${(we = v(c)) !== null && we !== void 0 ? we : ""}`), Tr(N, v(o)), ue(Qe, `Trace (${(Pe = v(_).length) !== null && Pe !== void 0 ? Pe : ""}) `);
    }), K("change", He, M), K("input", N, (re) => B(o, re.currentTarget.value, !0)), K("keydown", N, (re) => re.key === "Enter" && T()), K("click", O, T), j(P, H);
  };
  qe(Xn, (P) => {
    v(d) === "notes" ? P(wi) : v(d) === "preview" ? P(Qn, 1) : P(Yn, -1);
  }), w(Oe), Hn(Oe, (P) => B(s, P), () => v(s)), be(() => {
    var P;
    Tn = ft(_e, 1, "panel-resize-handle", null, Tn, { dragging: v(a) }), Le(_e, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(P = Zu.min) !== null && P !== void 0 ? P : ""}px)`), _i = ft(Mn, 1, "panel-tab", null, _i, { active: v(d) === "notes" }), Le(Mn, "aria-selected", v(d) === "notes"), En = ft(ln, 1, "panel-tab", null, En, { active: v(d) === "agent" }), Le(ln, "aria-selected", v(d) === "agent"), Cn = ft(An, 1, "panel-tab", null, Cn, { active: v(d) === "preview" }), Le(An, "aria-selected", v(d) === "preview");
  }), K("pointerdown", _e, $e), K("pointermove", _e, yt), K("pointerup", _e, sn), K("click", Mn, () => fe.setPanelTab("notes")), K("click", ln, () => fe.setPanelTab("agent")), K("click", An, () => fe.setPanelTab("preview")), K("click", yi, () => fe.setRightPanelOpen(!1)), j(e, Oe), an();
}
Ut([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var wd = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function kd() {
  return St({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var ze = kd();
function xd(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return Ao(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Ms(e, t) {
  e === "sessions" ? ze.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? ze.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? ze.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? ze.activeId = t != null ? t : null : e === "sessionFilter" && (ze.sessionFilter = t == null ? "" : String(t));
}
function Sd() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of wd) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => ze[t],
        set: (n) => Ms(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: ze,
      snapshot: xd,
      get: (t) => ze[t],
      set: (t, n) => Ms(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Td = /* @__PURE__ */ z("<option>(Không có phiên khớp)</option>"), $d = /* @__PURE__ */ z("<option> </option>"), Md = /* @__PURE__ */ z("<span> </span>"), Ed = /* @__PURE__ */ z('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Ad = /* @__PURE__ */ z('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Cd = /* @__PURE__ */ z('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Pd(e, t) {
  rn(t, !0);
  let n = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ ae(!1), r = /* @__PURE__ */ ae(St([])), a = /* @__PURE__ */ ae("Đang tải…");
  function s(E) {
    const C = [], U = window;
    let N = null;
    try {
      var O;
      N = ((O = U.getModelMeta) === null || O === void 0 || (O = O.call(U, E)) === null || O === void 0 ? void 0 : O.model) || null;
    } catch (Ee) {
      N = null;
    }
    const V = String(E || "").toLowerCase();
    ((Array.isArray(N == null ? void 0 : N.inputModalities) ? N.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(V)) && C.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Me = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), at = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(V);
    return (Me || at) && C.push({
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
      for (let U = 1; U <= 10; U++) {
        var E;
        (((E = window.localStorage) === null || E === void 0 ? void 0 : E.getItem(`jarvis_api_${U}`)) || "").trim() && C++;
      }
      return C;
    } catch (C) {
      return 0;
    }
  }
  function o() {
    const E = v(n);
    if (!E) return;
    const C = E.options[E.selectedIndex];
    B(a, C ? C.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const E = v(n);
    if (!E) return;
    const C = [], U = (N, O) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: O,
      badges: s(N.value)
    });
    Array.from(E.children).forEach((N) => {
      if (N.tagName === "OPTGROUP") {
        const O = N, V = Array.from(O.querySelectorAll("option")).map((Me) => U(Me, Me.dataset.provider || ""));
        C.push({
          label: O.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || O.label,
          count: V.length,
          items: V
        });
      } else if (N.tagName === "OPTION") {
        const O = N;
        let V = C.find((Me) => Me.label === "Khác");
        V || (V = {
          label: "Khác",
          count: 0,
          items: []
        }, C.push(V)), V.items.push(U(O, O.dataset.provider || "")), V.count = V.items.length;
      }
    }), B(r, C, !0), o();
  }
  function u(E, C) {
    return E ? String(E.name || "").toLowerCase().includes(C) ? !0 : (E.his || []).some((U) => String(U.model || "").toLowerCase().includes(C) ? !0 : String(U.text || "").toLowerCase().includes(C)) : !1;
  }
  const h = /* @__PURE__ */ Tt(() => {
    const E = (ze.sessionFilter || "").trim().toLowerCase(), C = ze.sessions || [];
    let U = C;
    if (E) {
      const N = C.filter((V) => u(V, E)), O = C.find((V) => V.id === ze.activeId);
      U = O && !N.includes(O) ? [O, ...N] : N;
    }
    return U.map((N) => {
      var O, V;
      const Me = N.pinned ? "📌 " : N.color ? "● " : "";
      return {
        id: String((O = N.id) !== null && O !== void 0 ? O : ""),
        label: `${Me}${(V = N.name) !== null && V !== void 0 ? V : ""}`
      };
    });
  }), f = /* @__PURE__ */ Tt(() => {
    const E = ze.sessions.find((N) => N.id === ze.activeId), C = window.apiKeys, U = (E == null ? void 0 : E.engine) === "interactions" && (E != null && E.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(C) ? C.indexOf(E.assignedApiKey) : -1) + 1}` : "";
    return `${ze.chatHistory.length} tin nhắn${U}`;
  });
  Ke(() => {
    const E = ze.activeId, C = document.getElementById("session-select");
    C && E && C.value !== E && (C.value = E);
  }), Ke(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function b(E, C) {
    const U = v(n);
    if (!U) return;
    const N = Array.from(U.options), O = N.find((V) => V.value === E && (!C || V.dataset.provider === C)) || N.find((V) => V.value === E);
    O && (U.selectedIndex = N.indexOf(O), U.dispatchEvent(new Event("change", { bubbles: !0 })), o(), y(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function g() {
    B(i, !0), c();
  }
  function y() {
    B(i, !1);
  }
  function d() {
    v(i) ? y() : g();
  }
  function _(E) {
    E.key === "Escape" && (E.preventDefault(), y());
  }
  Ke(() => {
    let E = null, C = 0, U = !1;
    const N = () => {
      if (U) return;
      const O = document.getElementById("model-select");
      if (!O) {
        C++ < 50 && setTimeout(N, 100);
        return;
      }
      B(n, O, !0), c(), E = new MutationObserver(() => c()), E.observe(O, {
        childList: !0,
        subtree: !0
      }), O.addEventListener("change", o);
    };
    return N(), () => {
      U = !0, E && E.disconnect();
      const O = document.getElementById("model-select");
      O && O.removeEventListener("change", o);
    };
  }), Ke(() => {
    if (!v(i)) return;
    const E = (C) => {
      const U = document.getElementById("model-picker");
      U && !U.contains(C.target) && y();
    };
    return document.addEventListener("click", E, !0), () => document.removeEventListener("click", E, !0);
  });
  var x = Cd(), A = m(k(x), 2), M = m(k(A), 2), S = m(k(M), 2), D = k(S), W = (E) => {
    var C = Td();
    C.value = C.__value = "", j(E, C);
  }, q = (E) => {
    var C = Ra(), U = it(C);
    Gt(U, 17, () => v(h), (N) => N.id, (N, O) => {
      var V = $d(), Me = pe(V, !0), at = {};
      be(() => {
        if (lu(V, v(O).id === ze.activeId), ue(Me, v(O).label), at !== (at = v(O).id)) {
          var Ee;
          V.value = (Ee = V.__value = at) !== null && Ee !== void 0 ? Ee : "";
        }
      }), j(N, V);
    }), j(E, C);
  };
  qe(D, (E) => {
    v(h).length === 0 ? E(W) : E(q, -1);
  }), w(S);
  var te = m(S, 4), he = m(k(te), 4), ge = k(he), ke = k(ge);
  ke.value = ke.__value = "tavily";
  var ne = m(ke);
  ne.value = ne.__value = "serper", w(ge), w(he), ce(12), w(te);
  var T = m(te, 2), L = m(T, 2), $e = m(k(L), 4), yt = k($e), sn = pe(yt, !0);
  ce(2), w($e);
  var Oe = m($e, 2);
  let _e;
  var Tn = k(Oe), $n = k(Tn), Un = pe($n), Mn = m($n, 2), _i = pe(Mn);
  w(Tn);
  var ln = m(Tn, 2);
  Gt(ln, 21, () => v(r), (E) => E.label, (E, C) => {
    var U = Ad(), N = it(U), O = k(N), V = m(O), Me = pe(V);
    w(N);
    var at = m(N, 2);
    Gt(at, 17, () => v(C).items, (Ee) => Ee.provider + "::" + Ee.value, (Ee, Qe) => {
      var Ot = Ed(), Pn = k(Ot), In = pe(Pn, !0), ve = m(Pn, 2);
      Gt(ve, 21, () => v(Qe).badges, (me) => me.text, (me, wt) => {
        var re = Md(), we = pe(re, !0);
        be(() => {
          var Pe;
          ft(re, 1, `mbadge ${(Pe = v(wt).cls) !== null && Pe !== void 0 ? Pe : ""}`), ue(we, v(wt).text);
        }), j(me, re);
      }), w(ve), w(Ot), be(() => {
        var me;
        Le(Ot, "aria-selected", v(Qe).value === ((me = v(n)) === null || me === void 0 ? void 0 : me.value)), ue(In, v(Qe).label);
      }), K("click", Ot, () => b(v(Qe).value, v(Qe).provider)), j(Ee, Ot);
    }), be(() => {
      var Ee, Qe;
      ue(O, `${(Ee = v(C).label) !== null && Ee !== void 0 ? Ee : ""} `), ue(Me, `(${(Qe = v(C).items.length) !== null && Qe !== void 0 ? Qe : ""})`);
    }), j(E, U);
  }), w(ln), w(Oe), w(L);
  var En = m(L, 2), An = m(k(En), 2), Cn = k(An);
  Cn.value = Cn.__value = "stream";
  var yi = m(Cn);
  yi.value = yi.__value = "interactions", w(An), w(En);
  var Xn = m(En, 2), wi = m(k(Xn), 2), Qn = k(wi);
  Qn.value = Qn.__value = "minimal";
  var Yn = m(Qn);
  Yn.value = Yn.__value = "low";
  var P = m(Yn);
  P.value = P.__value = "medium";
  var H = m(P);
  H.value = H.__value = "high", w(wi), w(Xn);
  var J = m(Xn, 2), ye = m(k(J), 2), He = k(ye);
  He.value = He.__value = "auto", w(ye), ce(2), w(J), ce(6), w(M), w(A);
  var Re = m(A, 2), Je = k(Re), Ue = pe(Je, !0), et = m(Je, 2), Xe = k(et), Xt = m(Xe, 2);
  ce(2), w(et), w(Re), w(x), be((E, C) => {
    Le($e, "aria-expanded", v(i)), ue(sn, v(a)), _e = ft(Oe, 1, "model-picker-popover", null, _e, { open: v(i) }), ue(Un, `Google: ${E != null ? E : ""} key`), ue(_i, `${C != null ? C : ""} model`), ue(Ue, v(f));
  }, [() => l(), () => v(r).reduce((E, C) => E + C.items.length, 0)]), K("click", T, () => {
    var E, C;
    return (E = (C = window).openKnowledgeModal) === null || E === void 0 ? void 0 : E.call(C);
  }), K("click", $e, d), K("keydown", Oe, _), K("click", Xe, () => {
    var E, C;
    return (E = (C = window).openCloudSyncModal) === null || E === void 0 ? void 0 : E.call(C);
  }), K("click", Xt, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), j(e, x), an();
}
Ut(["click", "keydown"]);
var Id = /* @__PURE__ */ z('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Ld(e, t) {
  rn(t, !0);
  let n = /* @__PURE__ */ ae("…");
  Ke(() => {
    const T = document.querySelector('meta[name="jarvis-app-version"]');
    T && B(n, T.getAttribute("content") || "…", !0);
  });
  var i = Id(), r = it(i), a = k(r), s = m(k(a), 2), l = m(k(s), 4), o = pe(l);
  w(s), w(a);
  var c = m(a, 2), u = k(c), h = m(u, 2), f = m(h, 2), b = m(f, 6), g = k(b), y = m(g, 2), d = k(y), _ = m(d, 2), x = m(_, 2);
  ce(6), w(y), w(b), w(c), w(r);
  var A = m(r, 10), M = m(k(A), 2), S = m(k(M), 10), D = m(S, 2), W = m(D, 2);
  w(M);
  var q = m(M, 2), te = k(q), he = m(te, 2), ge = m(he, 2), ke = m(ge, 2), ne = m(ke, 2);
  w(q), ce(6), w(A), be(() => {
    var T;
    return ue(o, `v${(T = v(n)) !== null && T !== void 0 ? T : ""}`);
  }), K("click", u, () => {
    var T, L;
    return (T = (L = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", h, () => {
    var T, L;
    return (T = (L = window).startLiveVoiceCall) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", f, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", g, () => {
    var T, L;
    return (T = (L = window).toggleHeaderMore) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", d, () => {
    var T, L;
    return (T = (L = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", _, () => {
    var T, L;
    return (T = (L = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", x, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", S, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", D, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", W, () => {
    var T, L;
    return (T = (L = window).toggleComposerMore) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", te, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", he, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", ge, () => {
    var T, L;
    return (T = (L = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", ke, () => {
    var T, L;
    return (T = (L = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(L);
  }), K("click", ne, () => {
    var T, L;
    return (T = (L = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j(e, i), an();
}
Ut(["click"]);
var Nd = /* @__PURE__ */ z('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), Bd = /* @__PURE__ */ z('<div class="settings-nav-root" style="display: contents"></div>');
function Vl(e, t) {
  rn(t, !0);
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
  var r = Bd();
  Gt(r, 21, () => n, (a) => a.id, (a, s) => {
    var l = Nd(), o = k(l), c = pe(o, !0), u = m(o, 2), h = k(u), f = pe(h, !0), b = m(h, 2), g = pe(b, !0);
    w(u), ce(2), w(l), be(() => {
      Le(l, "data-category", v(s).id), Le(l, "aria-label", v(s).ariaLabel), ue(c, v(s).icon), ue(f, v(s).name), ue(g, v(s).subtitle);
    }), K("click", l, () => i(v(s).id)), j(a, l);
  }), w(r), j(e, r), an();
}
Ut(["click"]);
var Od = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function Rd(e) {
  function t() {
    var b;
    const g = window;
    (b = g.openMcpServersModal) === null || b === void 0 || b.call(g);
  }
  var n = Od(), i = m(it(n), 2), r = k(i), a = m(k(r), 2), s = k(a), l = m(k(s), 2), o = k(l);
  o.value = o.__value = "tavily";
  var c = m(o);
  c.value = c.__value = "serper", w(l), w(s), ce(8), w(a), w(r);
  var u = m(r, 2), h = m(k(u), 2), f = k(h);
  ce(4), w(h), w(u), w(i), K("click", f, t), j(e, n);
}
Ut(["click"]);
var qd = /* @__PURE__ */ z('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Kd(e) {
  var t = qd();
  ce(2), j(e, t);
}
var Dd = /* @__PURE__ */ z('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function jd(e) {
  var t = Dd();
  ce(2), j(e, t);
}
var Gd = /* @__PURE__ */ z('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function Hd(e) {
  var t = Gd();
  ce(2), j(e, t);
}
var Jd = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function zd(e) {
  var t = Jd(), n = m(it(t), 2), i = m(k(n), 4), r = m(k(i), 2), a = m(k(r), 2), s = m(k(a), 4), l = m(k(s)), o = k(l);
  o.value = o.__value = "light";
  var c = m(o);
  c.value = c.__value = "minimal";
  var u = m(c);
  u.value = u.__value = "none", w(l), w(s);
  var h = m(s, 2), f = m(k(h)), b = k(f);
  b.value = b.__value = "gentle";
  var g = m(b);
  g.value = g.__value = "bright";
  var y = m(g);
  y.value = y.__value = "silent", w(f), w(h);
  var d = m(h, 2), _ = m(k(d)), x = k(_);
  x.value = x.__value = "off";
  var A = m(x);
  A.value = A.__value = "light";
  var M = m(A);
  M.value = M.__value = "strong", w(_), w(d), ce(2), w(a);
  var S = m(a, 2), D = m(k(S), 2), W = m(k(D)), q = k(W);
  q.value = q.__value = "full";
  var te = m(q);
  te.value = te.__value = "subtle";
  var he = m(te);
  he.value = he.__value = "off", w(W), w(D), ce(2), w(S), w(r), w(i), w(n), j(e, t);
}
var Wd = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function Vd(e) {
  var t = Wd(), n = m(it(t), 2), i = k(n), r = m(k(i), 4), a = m(k(r), 2), s = k(a);
  s.value = s.__value = "comfortable";
  var l = m(s);
  l.value = l.__value = "compact", w(a), ce(2), w(r), ce(2), w(i), ce(8), w(n), j(e, t);
}
var Fd = /* @__PURE__ */ z(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔑 10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">💾 Lưu Cấu Hình</button> <button id="btn-check-keys" class="btn">🔍 Kiểm tra Keys</button> <button id="btn-check-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">⚙️ Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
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
function Ud(e) {
  var t = Fd(), n = m(it(t), 2), i = m(k(n), 2), r = m(k(i), 2), a = m(k(r), 10), s = m(k(a), 2), l = k(s), o = m(k(l), 2), c = k(o);
  c.value = c.__value = "auto", w(o), w(l), ce(4), w(s);
  var u = m(s, 2), h = k(u), f = m(k(h), 2), b = k(f);
  b.value = b.__value = "auto", w(f), w(h), ce(6), w(u);
  var g = m(u, 2), y = k(g), d = m(k(y), 2), _ = k(d);
  _.value = _.__value = "auto", w(d), w(y), ce(8), w(g);
  var x = m(g, 2), A = k(x), M = m(k(A), 2), S = k(M);
  S.value = S.__value = "auto", w(M), w(A), ce(6), w(x), w(a), w(r), w(i), ce(2), w(n), j(e, t);
}
var Xd = /* @__PURE__ */ z('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function Qd(e) {
  var t = Xd(), n = m(it(t), 2), i = m(k(n), 2), r = k(i);
  Vl(r, {}), w(i), ce(2), w(n), j(e, t);
}
var Yd = /* @__PURE__ */ z('<button type="button"> </button>'), Zd = /* @__PURE__ */ z('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function ev(e) {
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
  let n = /* @__PURE__ */ ae("memory");
  function i(l) {
    var o, c;
    B(n, l, !0), (o = window.JarvisRAGKnowledgeModal) === null || o === void 0 || (c = o.switchRagTab) === null || c === void 0 || c.call(o, l);
  }
  function r(l) {
    var o;
    const c = (o = l.detail) === null || o === void 0 ? void 0 : o.tab;
    c && t.some((u) => u.id === c) && B(n, c, !0);
  }
  var a = Zd();
  Oa("jarvis-rag-tab-changed", Fr, r);
  var s = m(it(a), 2);
  Gt(s, 21, () => t, ql, (l, o) => {
    var c = Yd();
    let u;
    var h = pe(c, !0);
    be(() => {
      u = ft(c, 1, "rag-tab-btn", null, u, { active: v(n) === v(o).id }), Le(c, "data-tab", v(o).id), Le(c, "id", `rag-tab-${v(o).id}`), ue(h, v(o).label);
    }), K("click", c, () => i(v(o).id)), j(l, c);
  }), w(s), ce(2), j(e, a);
}
Ut(["click"]);
var Fl = class {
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
function tv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Ul(e) {
  const t = tv(String(e));
  let n = 0;
  const i = () => t[n], r = () => t[n++];
  function a() {
    const h = i();
    if (h === "(") {
      r();
      const b = c();
      if (r() !== ")") throw new Error("Thiếu đóng ngoặc");
      return b;
    }
    if (h === void 0 || !/^[0-9.]+$/.test(h)) throw new Error(`Token lạ: ${h}`);
    r();
    const f = Number(h);
    if (!Number.isFinite(f)) throw new Error("Số không hợp lệ");
    return f;
  }
  function s() {
    return i() === "-" ? (r(), -s()) : i() === "+" ? (r(), s()) : l();
  }
  function l() {
    const h = a();
    return i() === "^" ? (r(), Math.pow(h, s())) : h;
  }
  function o() {
    let h = s();
    for (; i() === "*" || i() === "/" || i() === "%"; ) {
      const f = r(), b = s();
      f === "*" ? h *= b : f === "/" ? h /= b : h %= b;
    }
    return h;
  }
  function c() {
    let h = o();
    for (; i() === "+" || i() === "-"; ) {
      const f = r(), b = o();
      h = f === "+" ? h + b : h - b;
    }
    return h;
  }
  const u = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return u;
}
function Xl(e = {}) {
  const t = new Fl();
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
      value: Ul(n)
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
  ToolRegistry: Fl,
  createDefaultRegistry: Xl,
  safeCalc: Ul
});
function Ja(e = []) {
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
function Ql(e) {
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
async function Yl(e = {}) {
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
  const o = typeof i.list == "function" ? i.list() : [], c = s || Ja(o), u = [];
  let h = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), f = 0;
  for (let g = 1; g <= Math.max(1, r); g++) {
    const y = `${c}

${h}`;
    let d;
    try {
      d = await n(y);
    } catch (S) {
      return u.push({
        step: g,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(S == null ? void 0 : S.message) || S}`
      }), a == null || a(u[u.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: u
      };
    }
    const _ = Ql(d);
    if (!_) {
      if (f++, h += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, f >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: u,
        rawReply: d
      };
      continue;
    }
    if (_.action === "final" || _.action !== "tool" && _.answer) {
      var b;
      const S = (b = _.answer) !== null && b !== void 0 ? b : "";
      return u.push({
        step: g,
        tool: null,
        ok: !0,
        result: S,
        final: !0
      }), a == null || a(u[u.length - 1], { goal: t }), {
        done: !0,
        answer: S,
        steps: u
      };
    }
    const x = _.name;
    if (!x) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: u
    };
    const A = await i.execute(x, _.arguments || {});
    f = A.ok ? 0 : f + 1;
    const M = {
      step: g,
      tool: x,
      args: _.arguments || {},
      ok: !!A.ok,
      result: A.ok ? A.result : A.error
    };
    if (u.push(M), a == null || a(M, { goal: t }), h += `
Kết quả công cụ [${x}]: ${JSON.stringify(A).slice(0, 4e3)}`, f >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: u
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${r} bước mà chưa kết luận`,
    steps: u
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: Ja,
  extractJsonAction: Ql,
  runAgent: Yl,
  ...window.JarvisAgent || {}
});
var Zl = "jarvis_mcp_servers";
function za() {
  try {
    const e = localStorage.getItem(Zl), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function eo(e) {
  try {
    return localStorage.setItem(Zl, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function nv(e = {}) {
  const { getClient: t } = e, n = za();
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
  loadMcpServers: za,
  saveMcpServers: eo,
  createMcpHandlers: nv
});
function Es(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Ge(Ku, { target: t }) : null;
}
function As(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Ge(id, { target: t }) : null;
}
function Cs(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Ge(Pd, { target: t }) : null;
}
function Ps(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Ge(Ld, { target: t }) : null;
}
function iv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Ge(Vl, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function Lr(e) {
  const t = e != null ? e : document.getElementById("settings-shell-root");
  if (!t || t.dataset.svelteSettingsShell === "1") return null;
  const n = t.innerHTML;
  try {
    const i = document.querySelector("#settings-modal > .modal-scroll-body"), r = i ? Array.from(i.children) : [];
    t.replaceChildren();
    const a = Ge(Qd, { target: t });
    t.dataset.svelteSettingsShell = "1";
    const s = t.querySelector("#settings-category-list-shell");
    s && (s.id = "settings-category-list", s.dataset.svelteSettingsNav = "1");
    const l = t.querySelector("#settings-search-input-shell");
    l && (l.id = "settings-search-input");
    const o = t.querySelector("#settings-search-empty-shell");
    o && (o.id = "settings-search-empty");
    const c = t.querySelector("#settings-shell-pages-slot");
    if (c) {
      const u = t.querySelector("#settings-shell-scroll-body");
      if (u) for (const h of r) u.append(h);
      i == null || i.remove(), c.remove();
    }
    return a;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsShell mount failed:", i), null;
  }
}
function Nr(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const a = Ge(Rd, { target: t });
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
function rv(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const a = Ge(Kd, { target: t });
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
    const a = Ge(jd, { target: t });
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
    const a = Ge(Hd, { target: t });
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
function Is(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Ge(zd, { target: t });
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
    const a = Ge(Vd, { target: t });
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
function Ls(e) {
  const t = e != null ? e : document.getElementById("settings-category-model-api-key");
  if (!t || t.dataset.svelteSettingsModelApiKey === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const a = Ge(Ud, { target: t });
    t.dataset.svelteSettingsModelApiKey = "1";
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
    return t.innerHTML = n, delete t.dataset.svelteSettingsModelApiKey, console.error("[SvelteIsland] SettingsModelApiKeyPage mount failed:", a), null;
  }
}
function qr(e) {
  const t = e != null ? e : document.getElementById("knowledge-modal-svelte-root");
  if (!t || t.dataset.svelteRagKnowledgeModal === "1") return null;
  const n = t.closest("#knowledge-modal"), i = n == null ? void 0 : n.querySelector(":scope > .rag-modal-body");
  if (!n || !i) return null;
  const r = t.innerHTML;
  try {
    var a, s;
    const l = Array.from(i.children);
    t.replaceChildren(), (a = n.querySelector(":scope > .modal-header")) === null || a === void 0 || a.remove(), (s = n.querySelector(":scope > .rag-tabs-header")) === null || s === void 0 || s.remove(), i.remove();
    const o = Ge(ev, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((u) => c.append(u)), t.dataset.svelteRagKnowledgeModal = "1", o;
  } catch (l) {
    return t.innerHTML = r, console.error("[SvelteIsland] RagKnowledgeModal mount failed:", l), null;
  }
}
function Ns(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Ge(yd, { target: t });
  let i = fe.state.rightPanelOpen;
  const r = (a = !1) => {
    const s = fe.state.rightPanelOpen, l = () => {
      t.style.setProperty("--panel-width", fe.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", s), t.setAttribute("aria-hidden", s ? "false" : "true");
    }, o = s !== i;
    if (i = s, a && o) {
      const c = window.JarvisViewTransition;
      if (c && typeof c.run == "function") try {
        c.run(l);
        return;
      } catch (u) {
      }
    }
    l();
  };
  return r(!1), Wl(() => r(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const r = () => {
      const a = fe.state.rightPanelOpen;
      i.setAttribute("aria-pressed", a ? "true" : "false"), i.classList.toggle("active", a);
    };
    i.addEventListener("click", () => fe.toggleRightPanel()), Wl(r), r();
  };
  Sd(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => xs("confirm", String(i != null ? i : "")).then((r) => r === !0), window.appPrompt = (i, r) => xs("prompt", String(i != null ? i : ""), r).then((a) => typeof a == "string" ? a : null), window.JarvisUI = {
    toggleRightPanel: () => fe.toggleRightPanel(),
    setRightPanelOpen: (i) => fe.setRightPanelOpen(i),
    setRightPanelWidth: (i) => fe.setRightPanelWidth(i),
    setPanelTab: (i) => fe.setPanelTab(i),
    setComposerSending: (i) => fe.setComposerSending(i),
    pushAgentTrace: (i) => fe.pushAgentTrace(i),
    clearAgentTrace: () => fe.clearAgentTrace(),
    getSnapshot: () => Yu()
  }, window.mountJarvisIsland = Es, window.mountJarvisComposer = As, window.mountJarvisSidePanel = Ns, window.mountJarvisSidebar = Cs, window.mountJarvisChatView = Ps, window.mountJarvisSettingsNav = iv, window.mountJarvisSettingsShell = Lr, window.mountJarvisSettingsTools = Nr, window.mountJarvisSettingsChatLive = rv, window.mountJarvisSettingsMemoryData = Br, window.mountJarvisSettingsSystem = Or, window.mountJarvisSettingsPersonaVoice = Is, window.mountJarvisSettingsAppearance = Rr, window.mountJarvisSettingsModelApiKey = Ls, window.mountJarvisRagKnowledgeModal = qr;
  const e = Xl({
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
    runAgent: (i) => Yl({
      registry: e,
      ...i
    }),
    systemPrompt: () => Ja(e.list()),
    mcpServers: () => za(),
    setMcpServers: (i) => eo(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && Es();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Cs();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Ps();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && As();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Ns();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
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
        Is();
      }],
      ["SettingsAppearancePage", () => {
        Rr();
      }],
      ["RagKnowledgeModal", () => {
        qr();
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
    const a = i == null || (r = i.detail) === null || r === void 0 ? void 0 : r.name;
    if (a === "rag") {
      try {
        qr();
      } catch (s) {
        console.error("[SvelteIsland] RAG lazy mount failed:", s);
      }
      return;
    }
    if (a === "settings")
      try {
        Lr(), Nr(), Br(), Or(), Rr(), Ls();
      } catch (s) {
        console.error("[SvelteIsland] Settings lazy mount failed:", s);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Ps as mountJarvisChatView,
  As as mountJarvisComposer,
  Es as mountJarvisIsland,
  qr as mountJarvisRagKnowledgeModal,
  Rr as mountJarvisSettingsAppearance,
  rv as mountJarvisSettingsChatLive,
  Br as mountJarvisSettingsMemoryData,
  Ls as mountJarvisSettingsModelApiKey,
  iv as mountJarvisSettingsNav,
  Is as mountJarvisSettingsPersonaVoice,
  Lr as mountJarvisSettingsShell,
  Or as mountJarvisSettingsSystem,
  Nr as mountJarvisSettingsTools,
  Ns as mountJarvisSidePanel,
  Cs as mountJarvisSidebar
};
