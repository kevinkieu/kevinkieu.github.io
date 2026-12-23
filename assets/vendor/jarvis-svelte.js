var gs = Array.isArray, co = Array.prototype.indexOf, ai = Array.prototype.includes, na = Array.from, Qs = Object.keys, ia = Object.defineProperty, kn = Object.getOwnPropertyDescriptor, uo = Object.getOwnPropertyDescriptors, Hr = Object.prototype, vo = Array.prototype, bs = Object.getPrototypeOf, Ys = Object.isExtensible, Ln = () => {
};
function po(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function jr() {
  var e, t;
  return {
    promise: new Promise((n, i) => {
      e = n, t = i;
    }),
    resolve: e,
    reject: t
  };
}
function gi(e) {
  "@babel/helpers - typeof";
  return gi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, gi(e);
}
function fo(e, t) {
  if (gi(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (gi(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ho(e) {
  var t = fo(e, "string");
  return gi(t) == "symbol" ? t : t + "";
}
function se(e, t, n) {
  return (t = ho(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var ga, Tv = 1 << 24, Dt = 1024, Ht = 2048, Ze = 4096, ms = 8192, Jr = 16384, _s = 32768, Fa = 1 << 25, aa = 65536, Mv = 1 << 17, $v = 1 << 18, si = 1 << 19, go = 1 << 20, Nn = 1 << 25, Zs = 1 << 21, ys = 1 << 22, On = 1 << 23, bo = 1 << 27, Dn = 1 << 26, pi = /* @__PURE__ */ Symbol("$state"), zr = /* @__PURE__ */ Symbol("component"), Vr = /* @__PURE__ */ Symbol("legacy props"), mo = /* @__PURE__ */ Symbol("proxy path"), Ua = /* @__PURE__ */ Symbol("attributes"), Xa = /* @__PURE__ */ Symbol("class"), _o = /* @__PURE__ */ Symbol("style"), Ii = /* @__PURE__ */ Symbol("text"), fi = /* @__PURE__ */ Symbol("form reset");
var Qa = new class extends Error {
  constructor(...t) {
    super(...t), se(this, "name", "StaleReactionError"), se(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), yo = !!(!((ga = globalThis.document) === null || ga === void 0) && ga.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var wo = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, xn = {}, Re = /* @__PURE__ */ Symbol("uninitialized");
function ko() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function xo(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function sa(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function So() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var ee = !1;
function pt(e) {
  ee = e;
}
var oe;
function nt(e) {
  if (e === null)
    throw sa(), xn;
  return oe = e;
}
function ra() {
  return nt(/* @__PURE__ */ Jt(oe));
}
function _(e) {
  if (ee) {
    if (/* @__PURE__ */ Jt(oe) !== null)
      throw sa(), xn;
    oe = e;
  }
}
function U(e = 1) {
  if (ee) {
    for (var t = e, n = oe; t--; ) n = /* @__PURE__ */ Jt(n);
    oe = n;
  }
}
function qi(e = !0) {
  for (var t = 0, n = oe; ; ) {
    if (zt(n) === 8) {
      var i, a = (i = jn(n)) !== null && i !== void 0 ? i : "";
      if (a === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (a === "[" || a === "[!" || a.startsWith("[?") || a[0] === "[" && !isNaN(Number(a.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Jt(n);
    e && Ps(n), n = s;
  }
}
function ws(e) {
  var t;
  if (!e || zt(e) !== 8)
    throw sa(), xn;
  return (t = jn(e)) !== null && t !== void 0 ? t : "";
}
function Wr(e) {
  return e === this.v;
}
function Fr(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ur(e) {
  return !Fr(e, this.v);
}
function Xr(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function To(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Mo(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function $o() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Eo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Co() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ao() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Qr() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Po(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Io() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Lo() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function No() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Bo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var de = !1, la = !1;
var $e = !1;
var Ko = [];
function Oo(e, t = !1, n = !1) {
  return Li(e, /* @__PURE__ */ new Map(), "", Ko, null, n);
}
function Li(e, t, n, i, a = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var r = t.get(e);
    if (r !== void 0) return r;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (gs(e)) {
      var l = Array(e.length);
      t.set(e, l), a !== null && t.set(a, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Li(c, t, n, i, null, s));
      }
      return l;
    }
    if (bs(e) === Hr) {
      l = {}, t.set(e, l), a !== null && t.set(a, l);
      for (var d of Object.keys(e)) l[d] = Li(e[d], t, n, i, null, s);
      return l;
    }
    if (e instanceof Date)
      return e.getTime(), structuredClone(e);
    if (typeof e.toJSON == "function" && !s) return Li(e.toJSON(), t, n, i, e);
  }
  if (e instanceof EventTarget) return e;
  try {
    return structuredClone(e);
  } catch (f) {
    return e;
  }
}
var Pn = [];
function Yr() {
  var e = Pn;
  Pn = [], po(e);
}
function Sn(e) {
  if (Pn.length === 0 && !hi) {
    var t = Pn;
    queueMicrotask(() => {
      t === Pn && Yr();
    });
  }
  Pn.push(e);
}
function Ro() {
  for (; Pn.length > 0; ) Yr();
}
var Go = ~(Ht | Ze | Dt);
function Xe(e, t) {
  e.f = e.f & Go | t;
}
function Ti(e) {
  (e.f & 512) !== 0 || e.edges === null ? Xe(e, Dt) : Xe(e, Ze);
}
var Ke = null;
function ni(e) {
  Ke = e;
}
function cn(e, t = !1, n) {
  Ke = {
    p: Ke,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: te,
    l: la && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function dn(e) {
  var t = Ke, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) _l(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ke = t.p, 0)
    var a;
  return ks(e);
}
function ks(e = {}) {
  return ia(e, zr, { value: !0 }), e;
}
function Mi() {
  return !la || Ke !== null && Ke.l === null;
}
var E = null;
function Zr(e) {
  E = e;
}
var Di = 0, Ni = [];
function un(e) {
  var t = E;
  return E = e, Di += 1, ee && e !== null && (pt(!1), Ni.push(Di)), t;
}
function vn(e) {
  Ni[Ni.length - 1] === Di && (Ni.pop(), pt(!0)), Di -= 1, E = e;
}
function el(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function xs(e, t) {
  el(e, t), t.add(e);
}
function ne(e, t, n) {
  el(e, t), t.set(e, n);
}
function B(e, t, n) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function le(e, t, n) {
  return e.set(B(e, t), n), n;
}
function g(e, t) {
  return e.get(B(e, t));
}
function qo(e, t, n, i) {
  var a = te, s = t.map(Mi() ? bi : Ss);
  if (!de) {
    i(s);
    return;
  }
  var r = e.filter((d) => !d.settled);
  if (r.length > 0) {
    var l = Do(), o = tl();
    (r.length === 1 ? r[0].promise : Promise.all(r.map((d) => d.promise))).then(() => {
      if ((a.f & 16384) === 0) {
        l(r[0].run.get_batch());
        try {
          c();
        } catch (d) {
          Gt(d, a);
        }
        Ya();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((p) => p.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var d = n.map((p) => /* @__PURE__ */ Jo(p)), f = null;
      ua(() => {
        for (var p of d) if (zo(p)) {
          h(p);
          return;
        }
        f !== null ? q.revalidate_branch(f) : f = ot(() => {
          try {
            i([...s, ...d]);
          } catch (m) {
            Gt(m, a);
          }
        });
      }, aa);
    }
  }
}
function Do() {
  var e = te, t = ie, n = Ke, i = q, a = $e ? E : null;
  if (0) var s;
  return function(l = i) {
    jt(e), ft(t), ni(n), $e && Zr(a), l !== null && (e.f & 16384) === 0 && vt(l).activate();
  };
}
var Ho = !1;
function Ya(e = !0) {
  Ho = !1, jt(null), ft(null), ni(null), $e && Zr(null), e && (q == null || q.deactivate());
}
var jo = null;
function tl() {
  var e = te, t = e.b, n = vt(q);
  return n.increment(e), t == null || t.update_effect_pending(1), () => {
    t == null || t.update_effect_pending(-1), vt(n).decrement(e);
  };
}
function vt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function bi(e) {
  var t = 2 | Ht;
  return te !== null && (te.f |= si), {
    ctx: Ke,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Wr,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: Re,
    wv: 0,
    parent: te,
    ac: null
  };
}
var Kt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Jo(e, t, n, i) {
  var a = wi(Re);
  a.f |= ys;
  var s = /* @__PURE__ */ new Set(), r = jo, l = r && q, o = r && [];
  function c(d = !1) {
    var f = o;
    if (f !== null) {
      o = d ? null : [], d && (l = null);
      for (const p of f) p();
    }
  }
  return Ic(() => {
    var d, f = te, p = jr();
    try {
      var m = e();
      if (m === Re) return;
      var b = Promise.resolve(m), k = je == null ? void 0 : je.signal;
      b.then(($) => {
        Ya(), k != null && k.aborted || p.resolve($);
      }, ($) => {
        Ya(), !(k != null && k.aborted || $ === Qa && r === null) && p.reject($ === Qa ? Kt : $);
      });
    } catch ($) {
      p.reject($);
    }
    var v = q, w = tl();
    (d = v.async_deriveds.get(f)) === null || d === void 0 || d.reject(Kt), s.add(p), v.async_deriveds.set(f, p);
    const x = ($, M = void 0) => {
      if (o !== null && M !== Kt) {
        var S;
        if ((S = l) !== null && S !== void 0 || (l = v), vt(v) !== vt(l)) {
          o.push(() => {
            var D = (f.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(f) !== p : !vt(v).linked);
            x($, D ? Kt : M);
          });
          return;
        }
      }
      if (w(), s.delete(p), M) {
        if (o !== null && l !== null && (s.size > 0 || M === Kt) && vt(l) === vt(v) && vt(v).async_deriveds.get(f) === p) {
          l = null, c();
          return;
        } else if (M === Kt) return;
      }
      var A = a.equals($) && !M && (a.f & 8388608) === 0;
      vt(v).capture(a, M != null ? M : $, A, !!M), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i(M), i = void 0;
    };
    p.promise.then(x, ($) => x(null, $ || "unknown"));
  }), Ns(() => {
    i == null || i(Kt), i = void 0;
    for (const d of s) d.reject(Kt);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function zo(e) {
  var t;
  return ((t = V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v === Re;
}
// @__NO_SIDE_EFFECTS__
function Ot(e) {
  const t = /* @__PURE__ */ bi(e);
  return de || Ml(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ss(e) {
  const t = /* @__PURE__ */ bi(e);
  return t.equals = Ur, t;
}
function Vo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) et(t[n]);
  }
}
function oa(e) {
  var t = te, n = e.parent;
  if (!Mt && n !== null && e.v !== Re && (n.f & 24576) !== 0)
    return ko(), Ti(e), e.v;
  jt(n);
  var i = yi;
  try {
    return Vo(e), Pl(e);
  } finally {
    jt(t);
  }
}
function mi(e) {
  var t = e;
  if (fa(t)) {
    var n = fe == null ? void 0 : fe.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Qi(i.deps, i.dv) ? (n.delete(t), Nl(t, i)) : oa(t);
  }
}
function Hi(e) {
  var t = Ae, n = t.get(e);
  if (n !== void 0 || He !== null && (e.f & 512) === 0 && (n = Rc(e), n !== void 0))
    return n;
  var i = xi, a = fe, s = V.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & Dn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !Gs((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && Qi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && Qi(e.deps, e.dv)) n = e;
  else {
    var c, d;
    oa(e), n = (c = (d = a.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : He !== null && Gc(e, n, i), n;
}
function Wo(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Ds(n), n.fn !== null && (n.teardown = Ln), Hs(n), Ks(n);
    }
  }
}
function nl(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ii(t);
}
var il, Fe = null, An = null, q = null, Bi = null, ae = null;
function Za(e) {
  ae = e;
}
function ca(e) {
  var t = ae = {
    reverted_values: new Map(ae == null ? void 0 : ae.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: ae
  };
  for (const [n, i] of e != null ? e : []) t.reverted_values.set(n, i);
  return t;
}
function al(e) {
  for (var t = ae; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var V = null, Ae = null, fe = null, es = null, Ki = /* @__PURE__ */ new Set(), Rn = /* @__PURE__ */ new Set(), hi = !1, _i = null, ji = null, sl = 0;
var En = null, ba = 0, Fo = 1, Ji = null, ts = /* @__PURE__ */ new WeakMap(), ma = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap(), di = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), en = /* @__PURE__ */ new WeakMap(), Qn = /* @__PURE__ */ new WeakMap(), Fn = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakSet(), pn = class rl {
  constructor() {
    xs(this, X), se(this, "id", Fo++), se(this, "started", !1), se(this, "linked", !0), se(this, "prev", null), se(this, "next", null), se(this, "async_deriveds", /* @__PURE__ */ new Map()), se(this, "current", /* @__PURE__ */ new Map()), se(this, "previous", /* @__PURE__ */ new Map()), se(this, "records", null), se(this, "folded", []), ne(this, ts, /* @__PURE__ */ new Map()), ne(this, ma, /* @__PURE__ */ new Map()), ne(this, tt, /* @__PURE__ */ new Map()), ne(this, nn, []), ne(this, di, null), ne(this, rn, /* @__PURE__ */ new Map()), ne(this, en, []), ne(this, Qn, /* @__PURE__ */ new Set()), ne(this, Fn, /* @__PURE__ */ new Set()), se(this, "is_fork", !1), se(this, "merged", null), se(this, "merge_requests", /* @__PURE__ */ new Set()), ne(this, _a, !1), ne(this, li, !1), An === null ? Fe = An = this : (An.next = this, this.prev = An), An = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (B(X, this, ui).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!de) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (B(X, this, ui).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!de) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || B(X, this, ui).call(this, n)) return !1;
    for (var i = Fe; i !== null; i = i.next)
      if (!(i !== this && !g(_a, i))) {
        for (const a of g(tt, i).keys()) if (this.is_blocked_by(a, t)) return !1;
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
      (i & 24576) === 0 && !B(X, this, ui).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, Ze), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = ic(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== Re || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & On) !== 0,
      assigned: (t.f & Dn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), Mt ? al(t) : r !== void 0 && (ae == null || ae.reverted_values.set(t, r), ae == null || ae.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Rs(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ys) !== 0
    };
    if (this.current.set(t, o), Oi) {
      var c;
      ((c = tn) !== null && c !== void 0 ? c : tn = /* @__PURE__ */ new Set()).add(t);
    }
    V == null || V.set(t, o), i && pa(), Ae == null || Ae.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && ac(t, o), i || (En = null, ba = 0, this.mark(t, Ht, s), En = null, cr && yi.size > 0 && lc === 0 && oc());
  }
  deactivate() {
    q = Bi = V = Ae = fe = null;
  }
  flush() {
    var t = ca(this.previous);
    try {
      if (B(X, this, tr).call(this), Ki.size > 0) for (const n of Ki)
        Ki.delete(n), n.linked && !g(li, n) && B(X, n, tr).call(n);
    } finally {
      sl = 0, es = null, _i = null, ji = null, ae = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    B(X, this, cl).call(this, g(ma, this));
    for (const n of this.async_deriveds.values()) n.reject(Kt);
    B(X, this, Vi).call(this), (t = g(di, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    de && (le(_a, this, !0), B(X, this, Zo).call(this), this.linked && this.prev !== null && B(X, this, ec).call(this));
  }
  increment(t) {
    var n;
    if (de) {
      var i = (n = g(tt, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(tt, this).set(t, i + 1);
    }
  }
  decrement(t) {
    de && (g(nn, this).push(t), !g(li, this) && (le(li, this, !0), Sn(() => {
      le(li, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(ts, this).set(t, ut != null && ut.size ? ut : null);
  }
  ondiscard(t) {
    g(ma, this).set(t, ut != null && ut.size ? ut : null);
  }
  settled() {
    var t;
    return ((t = g(di, this)) !== null && t !== void 0 ? t : le(di, this, jr())).promise;
  }
  static ensure() {
    if (q === null) {
      const t = q = new rl();
      Bi === null && !hi && Sn(() => {
        t.started || t.flush();
      });
    }
    return q;
  }
  activate() {
    if (q = this, fe = this, Ji !== this.id && (Ji = null), !de) {
      V = Ae = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      V = Ae = null;
      return;
    }
    V = new Map(this.current), Ae = /* @__PURE__ */ new Map();
    for (let t = Fe; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && B(X, t, ol).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !V.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && V.set(n, i);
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
      var s = Mi(), r = a.length;
      if (ba += r, ba > 1e5 && En === null && (En = /* @__PURE__ */ new Set()), En !== null) {
        if (En.has(t)) return;
        En.add(t);
      }
      for (var l = 0; l < r; l++) {
        var o = a[l], c = o.f;
        if (!(!s && o === te)) {
          var d = (c & Ht) === 0;
          if (cr && (c & 131072) !== 0)
            this.is_fork || (d && Xe(o, n), yi.add(o));
          else if ((c & 2) !== 0) {
            d && Xe(o, n);
            var f = o;
            Ae == null || Ae.delete(f), this.mark(f, Ze, i);
          } else if (d) {
            var p = o;
            (c & 16) !== 0 && rt !== null && (Xe(p, n), rt.add(p)), i !== null ? (Xe(p, n), i.push(p)) : this.schedule(p, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (es = t, fe !== null && fe !== this && t !== ie) {
      B(X, this, zi).call(this, t, (t.f & 2097152) !== 0 ? n : Ze);
      return;
    }
    if (Bi !== this && ie === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        B(X, this, zi).call(this, t, Ze);
        return;
      }
      n = Ze;
    }
    B(X, this, dl).call(this, t, n);
  }
};
il = pn;
function er() {
  if (!de) return !1;
  if (this.is_fork) return !0;
  for (const e of g(tt, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function ui(e) {
  return g(Qn, this).has(e) || (e.f & 33554432) !== 0 && !g(Fn, this).has(e);
}
function Uo() {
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
function tr() {
  for (var e = this; e !== null; ) e = B(X, e, Xo).call(e);
}
function Xo() {
  var e;
  if (q = Bi = this, g(nn, this).length > 0) {
    for (const v of g(nn, this)) {
      var t, n = (t = g(tt, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(tt, this).delete(v) : g(tt, this).set(v, n - 1);
    }
    g(nn, this).length = 0;
  }
  if (ae == null || ae.derived_cache.clear(), de && this.started && Ji !== this.id && B(X, this, ll).call(this, this.current.keys()), this.started = !0, Ji = this.id, g(rn, this).size > 0) {
    for (const [v, w] of g(rn, this)) B(X, this, dl).call(this, v, w);
    g(rn, this).clear();
  }
  this.activate();
  for (var i = _i = [], a = [], s = ji = []; g(en, this).length > 0; ) {
    sl++ > 1e3 && (B(X, this, Vi).call(this), tc());
    for (const v of B(X, this, Uo).call(this)) try {
      B(X, this, Qo).call(this, v, i, a);
    } catch (w) {
      throw ns(v, !0), B(X, this, er).call(this) || this.discard(), w;
    }
    if (g(en, this).length > 0) {
      for (const v of a) g(en, this).push(v);
      for (const v of i) g(en, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (q = null, s.length > 0) {
    var r = il.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, Ze);
  }
  if (_i = null, ji = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, vt).filter((w) => w !== this && w.linked && !w.is_fork).sort((w, x) => w.id - x.id);
    if (this.merge_requests.clear(), v.length > 0) {
      B(X, this, zn).call(this, a), B(X, this, zn).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (B(X, c, nr).call(c, l), l = c);
      }
      return l;
    }
  }
  if (B(X, this, er).call(this)) {
    B(X, this, zn).call(this, a), B(X, this, zn).call(this, i);
    for (const v of g(Qn, this)) ns(v);
    return s.length > 0 ? q : null;
  }
  const d = B(X, this, Yo).call(this);
  if (d)
    return B(X, this, zn).call(this, a), B(X, this, zn).call(this, i), B(X, d, nr).call(d, this), d;
  if (de && Rn.size > 0)
    for (const v of Rn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  B(X, this, ul).call(this, !0), B(X, this, cl).call(this, g(ts, this));
  var f = Oi, p = tn;
  try {
    Oi = !0;
    var m = ar(a);
    $e && ir !== null && ir(), ar(i, m);
  } finally {
    Oi = f, tn = p;
  }
  (e = g(di, this)) === null || e === void 0 || e.resolve();
  var b = q;
  if (g(tt, this).size === 0 && (g(en, this).length === 0 || b !== null) && B(X, this, Vi).call(this), de && this.commit_writes(), b !== null && ae !== null)
    for (const [v, w] of ae.reverted_values) {
      var k;
      ((k = b.previous.get(v)) === null || k === void 0 ? void 0 : k.wv) !== w.wv && ae.reverted_values.delete(v);
    }
  return b;
}
function ll(e) {
  if (de) {
    var t = new Set(e), n = /* @__PURE__ */ new Set();
    for (const r of t) {
      var i = r.reactions;
      if (i !== null)
        for (const l of i) {
          var a = l.f;
          if ((a & 2) !== 0) {
            (a & 1024) !== 0 && Xe(l, Ze), t.add(l);
            continue;
          }
          var s = l;
          n.has(s) || (n.add(s), (a & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, Ze));
        }
    }
  }
}
function Qo(e, t, n) {
  e.f ^= Dt;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || B(X, this, ui).call(this, i)) && i.fn !== null) {
      s ? i.f ^= Dt : (a & 4) !== 0 ? t.push(i) : de && (a & 16777224) !== 0 ? n.push(i) : fa(i) && ii(i);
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
function Yo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && B(X, this, ol).call(this, e)) return e;
  return null;
}
function ol(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function nr(e) {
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
    var n, i, a, s = (n = this.records) === null || n === void 0 ? void 0 : n.get(o);
    ((i = this.records) !== null && i !== void 0 ? i : this.records = /* @__PURE__ */ new Map()).set(o, c), (a = e.records) === null || a === void 0 || a.delete(o), Yi(o, s);
  }
  if (e.async_deriveds.clear(), g(tt, e).size > 0) {
    for (const [o, c] of g(tt, e)) {
      var r;
      g(tt, this).set(o, ((r = g(tt, this).get(o)) !== null && r !== void 0 ? r : 0) + c);
    }
    g(tt, e).clear();
  }
  if (g(nn, e).length > 0) {
    for (const o of g(nn, e)) g(nn, this).push(o);
    g(nn, e).length = 0;
  }
  if (g(rn, e).size > 0) {
    for (const [o, c] of g(rn, e)) B(X, this, zi).call(this, o, c);
    g(rn, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, B(X, e, Vi).call(e);
}
function zi(e, t) {
  (t === 2048 || g(rn, this).get(e) !== 2048) && g(rn, this).set(e, t);
}
function zn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (Ht | Ze);
    i !== 0 && (B(X, this, zi).call(this, n, n.dv === null ? Ze : i), Xe(n, Dt));
  }
}
function Zo() {
  if (de) {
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
          i && e ? a.discard() : t.length > 0 && (B(X, a, ll).call(a, t), Ki.add(a));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function cl(e) {
  $i(() => {
    for (const [n, i] of e) {
      if (i === null) {
        n(this);
        continue;
      }
      var t = ca();
      for (const [a, s] of i) t.reverted_values.has(a) && t.reverted_values.set(a, s);
      try {
        n(this);
      } finally {
        ae = t.parent;
      }
    }
  }), e.clear();
}
function dl(e, t) {
  (e.f & 2048) === 0 && Xe(e, t), g(en, this).push(e);
}
function ul(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && as(r) && !as(s);
        if (e && !n && (Nl(s, r), (s.f & 4194304) !== 0))
          for (let l = Fe; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(Kt);
            }
          }
        zc(s);
      }
      Yi(s, r);
    }
  }
}
function ec() {
  if (de) {
    var e = this.prev, t = Fe;
    e.next = this.next, this.next === null ? An = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Fe = this, this.id = t.id - 1;
  }
}
function Vi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Fe = t : e.next = t, t === null ? An = e : t.prev = e, this.linked = !1, B(X, this, ul).call(this);
  }
}
var ir = null;
function Ts(e) {
  var t = hi, n = fe !== q ? fe : null;
  hi = !0;
  try {
    var i;
    for (e && (Ts(), i = e()); ; ) {
      if (Ro(), q === null) return i;
      q.flush();
    }
  } finally {
    hi = t, fe = n;
  }
}
function tc() {
  if (0) {
    var e;
    for (const i of q.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    Co();
  } catch (i) {
    Gt(i, es);
  }
}
var Oi = !1, tn = null, rt = null, ut = null;
function nc(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function ar(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var i = 0; i < n; ) {
    var a = e[i++];
    if ((a.f & 24576) === 0 && !(q != null && q.is_skipped(a)) && !nc(a) && fa(a)) {
      rt = /* @__PURE__ */ new Set();
      var s = ki;
      if (ii(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && wl(a), (rt == null ? void 0 : rt.size) > 0) {
        var r = ae;
        t !== null && ca(t);
        var l = ut;
        ut = new Map(t);
        try {
          for (const d of rt) {
            if ((d.f & 24576) !== 0 || q != null && q.is_skipped(d)) continue;
            const f = [d];
            let p = d.parent;
            for (; p !== null; )
              rt.has(p) && (rt.delete(p), f.push(p)), p = p.parent;
            for (let m = f.length - 1; m >= 0; m--) {
              const b = f[m];
              (b.f & 24576) !== 0 || q != null && q.is_skipped(b) || ii(b);
            }
          }
        } finally {
          ut = l, rt == null || rt.clear(), ae = r;
        }
      }
      if (ki !== s && q !== null && tn !== null) for (const d of tn) {
        var o = q.current.get(d);
        if (o !== void 0 && o.wv > s) {
          var c;
          ((c = t) !== null && c !== void 0 ? c : t = /* @__PURE__ */ new Map()).set(d, o);
        }
      }
    }
    tn == null || tn.clear();
  }
  return rt = null, t;
}
function ic(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function ac(e, t) {
  pa(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | On : e.f & ~On, (e.f & 2) !== 0 && (e.f |= Dn, Ti(e));
}
function sc(e) {
  var t = V, n = Ae, i = fe;
  V = Ae = fe = null;
  try {
    e();
  } finally {
    V = t, Ae = n, fe = i;
  }
}
function ns(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    Xe(e, Dt);
    for (var n = e.first; n !== null; )
      ns(n, t), n = n.next;
  }
}
function sr(e, t) {
  return e.label = t, rc(e.v, t), e;
}
function rc(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[mo];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var yi = /* @__PURE__ */ new Set();
var lc = 0;
function wi(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Wr,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function re(e, t) {
  const n = wi(e, t);
  return Ml(n), n;
}
// @__NO_SIDE_EFFECTS__
function Ms(e, t = !1, n = !0) {
  const i = wi(e);
  if (t || (i.equals = Ur), la && n && Ke !== null && Ke.l !== null) {
    var a, s;
    ((s = (a = Ke.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function Ri(e) {
  ie !== null && (!yt || (ie.f & 131072) !== 0) && Mi() && (ie.f & 4325394) !== 0 && (xt === null || !xt.has(e)) && No();
}
function R(e, t, n = !1) {
  return Ri(e), wn(e, t, n);
}
function wn(e, t, n = !1) {
  let i = n ? _t(t) : t;
  return Wi(e, i, ji);
}
function Wi(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = V == null ? void 0 : V.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = pn.ensure();
    if ((e.f & 67110914) === 2050 && oa(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || te !== null))
      var r, l, o;
    Mi() && te !== null && (te.f & 1024) !== 0 && (te.f & 96) === 0 && (dt === null ? Kc([e]) : dt.push(e));
  } else Mt && al(e);
  return t;
}
function oc() {
  sc(cc);
}
function cc() {
  for (const e of yi) {
    (e.f & 1024) !== 0 && Xe(e, Ze);
    let t;
    try {
      t = fa(e);
    } catch (n) {
      t = !0;
    }
    t && ii(e);
  }
  yi.clear();
}
function rr(e) {
  wn(e, e.v + 1);
}
var dc = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function ya(e) {
  var t;
  return ((t = V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v;
}
function lr(e) {
  var t, n = Mt && e.wv <= va ? ae == null ? void 0 : ae.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).v;
}
function _t(e) {
  if (typeof e != "object" || e === null || pi in e || zr in e) return e;
  const t = bs(e);
  if (t !== Hr && t !== vo) return e;
  var n = /* @__PURE__ */ new Map(), i = gs(e), a = /* @__PURE__ */ re(0), s = null, r = Bn, l = (p) => {
    if (Bn === r) return p();
    var m = ie, b = Bn;
    ft(null), pr(r);
    var k = p();
    return ft(m), pr(b), k;
  };
  i && n.set("length", /* @__PURE__ */ re(e.length, s));
  var o = "";
  let c = !1;
  function d(p) {
    if (!c) {
      c = !0, o = p, sr(a, `${o} version`);
      for (const [m, b] of n) sr(b, uc(o, m));
      c = !1;
    }
  }
  var f = (p, m) => l(() => {
    var b = m != null && m.writable ? m.value : Re, k = /* @__PURE__ */ re(b, s);
    try {
      k.v = _t(b);
    } catch (v) {
    }
    return k;
  });
  return new Proxy(e, {
    defineProperty(p, m, b) {
      (!("value" in b) || b.configurable === !1 || b.enumerable === !1 || b.writable === !1) && Io(), Ri(a);
      var k = n.get(m);
      return k === void 0 ? l(() => {
        var v = /* @__PURE__ */ re(b.value, s);
        return n.set(m, v), v;
      }) : wn(k, b.value, !0), !0;
    },
    deleteProperty(p, m) {
      Ri(a);
      var b = n.get(m);
      return b === void 0 && m in p && (b = f(m, kn(p, m)), n.set(m, b)), b !== void 0 && (wn(b, Re), rr(a)), !0;
    },
    get(p, m, b) {
      var k;
      if (m === pi) return e;
      var v = n.get(m), w = m in p;
      if (v === void 0 && (!w || !((k = kn(p, m)) === null || k === void 0) && k.writable) && (v = l(() => {
        var $ = _t(w ? p[m] : Re), M = /* @__PURE__ */ re($, s);
        return M;
      }), n.set(m, v)), v !== void 0) {
        var x = h(v);
        return x === Re ? void 0 : x;
      }
      return Reflect.get(p, m, b);
    },
    getOwnPropertyDescriptor(p, m) {
      var b;
      (b = this.has) === null || b === void 0 || b.call(this, p, m);
      var k = Reflect.getOwnPropertyDescriptor(p, m), v = n.get(m);
      if (v !== void 0) {
        var w = h(v);
        if (w === Re) return;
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
      if (m === pi) return !0;
      var k = n.get(m), v = k === void 0 && Reflect.has(p, m);
      return k !== void 0 || (te !== null || ie !== null) && (!v || !((b = kn(p, m)) === null || b === void 0) && b.writable) ? (k === void 0 && (k = l(() => {
        var w = v ? _t(p[m]) : Re, x = /* @__PURE__ */ re(w, s);
        return x;
      }), n.set(m, k)), h(k) !== Re) : v;
    },
    set(p, m, b, k) {
      Ri(a);
      var v = n.get(m), w = m in p;
      if (i && m === "length") for (var x = b; x < ya(v); x += 1) {
        var $ = n.get(x + "");
        $ === void 0 && x in p && ($ = f(x + "", kn(p, x)), n.set(x + "", $)), $ !== void 0 && wn($, Re);
      }
      var M = kn(p, m);
      if (v === void 0)
        (!w || M != null && M.writable) && (v = f(m, M), wn(v, _t(b)), n.set(m, v));
      else {
        w = ya(v) !== Re;
        var S = l(() => _t(b));
        wn(v, S);
      }
      if (M != null && M.set && M.set.call(k, b), !w) {
        if (i && typeof m == "string") {
          var A = n.get("length"), D = Number(m);
          Number.isInteger(D) && D >= ya(A) && wn(A, D + 1);
        }
        rr(a);
      }
      return !0;
    },
    ownKeys(p) {
      h(a);
      var m = Reflect.ownKeys(p).filter((v) => {
        var w = n.get(v);
        return w === void 0 || lr(w) !== Re;
      });
      for (var [b, k] of n) lr(k) !== Re && !(b in p) && m.push(b);
      return m;
    },
    setPrototypeOf() {
      Lo();
    }
  });
}
function uc(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : dc.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var or, vc;
var vl = Qr, pl = Qr;
function pc() {
  if (or === void 0) {
    or = window, vc = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    vl = kn(t, "firstChild").get, pl = kn(t, "nextSibling").get, Ys(e) && (e[Xa] = void 0, e[Ua] = null, e[_o] = void 0, e.__e = void 0), Ys(n) && (n[Ii] = void 0);
  }
}
function Fi() {
  return E ? E.createText("") : document.createTextNode("");
}
function Gn() {
  return E ? E.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function on(e) {
  return E ? E.getFirstChild(e) : vl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
  return E ? E.getNextSibling(e) : pl.call(e);
}
function y(e, t) {
  if (!ee) return /* @__PURE__ */ on(e);
  var n = /* @__PURE__ */ on(oe);
  if (n === null) n = St(oe, Fi());
  else if (t && zt(n) !== 3) {
    var i = Fi();
    return Hn(n, i), nt(i), i;
  }
  return t && Cs(n), nt(n), n;
}
function Qe(e, t = !1) {
  if (!ee) {
    var n = /* @__PURE__ */ on(e);
    return hc(n) && jn(n) === "" ? /* @__PURE__ */ Jt(n) : n;
  }
  if (t) {
    if (zt(oe) !== 3) {
      var i = Fi();
      return oe && Hn(oe, i), nt(i), i;
    }
    Cs(oe);
  }
  return oe;
}
function me(e, t = !1) {
  if (!ee) return /* @__PURE__ */ on(e);
  var n = y(e, t);
  return _(e), n;
}
function u(e, t = 1, n = !1) {
  let i = ee ? oe : e;
  for (var a; t--; )
    a = i, i = /* @__PURE__ */ Jt(i);
  if (!ee) return i;
  if (n) {
    if (zt(i) !== 3) {
      var s = Fi();
      return i === null ? a && gc(a, s) : Hn(i, s), nt(s), s;
    }
    Cs(i);
  }
  return nt(i), i;
}
function $s(e) {
  if (E) {
    for (var t = E.getFirstChild(e); t !== null; ) {
      var n = E.getNextSibling(t);
      E.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function fl() {
  return !de && ut === null ? !1 : (te.f & _s) !== 0;
}
function hl(e, t, n) {
  return E ? E.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function qn() {
  return E ? E.createFragment() : document.createDocumentFragment();
}
function fc(e = "") {
  return E ? E.createComment(e) : document.createComment(e);
}
function Es(e, t, n = "") {
  if (E) {
    E.setAttribute(e, t, n);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Cs(e) {
  if (E || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && zt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function hc(e) {
  return E ? !!e && zt(e) === 8 : e instanceof Comment;
}
function zt(e) {
  if (e != null) {
    if (E) {
      const t = E.getNodeType(e);
      return wo[t];
    }
    return e.nodeType;
  }
}
function As(e) {
  return E ? "" : e.nodeName;
}
function gl(e) {
  return E ? E.getLastChild(e) : e.lastChild;
}
function bl(e) {
  return E ? E.getParent(e) : e.parentNode;
}
function St(e, t) {
  return E ? (E.insert(e, t, null), t) : e.appendChild(t);
}
function Hn(e, t) {
  if (E) {
    var n = E.getParent(e);
    E.insert(n, t, e);
    return;
  }
  e.before(t);
}
function gc(e, t) {
  if (E) {
    var n = E.getParent(e), i = E.getNextSibling(e);
    E.insert(n, t, i);
    return;
  }
  e.after(t);
}
function Ps(e) {
  if (E) {
    E.remove(e);
    return;
  }
  e.remove();
}
function bc(e, t) {
  return E ? (E.remove(t), t) : e.removeChild(t);
}
function mc(e, t) {
  if (E) {
    E.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function jn(e) {
  return E ? E.getText(e) : e.nodeValue;
}
function Is(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function _c(e, t) {
  if (E) {
    Is(E, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function yc(e, t) {
  if (E) {
    Is(E, e, "checked", t);
    return;
  }
  e.checked = t;
}
function da(e, t) {
  return E ? E.getAttribute(e, t) : e.getAttribute(t);
}
function Ls(e, t) {
  if (E) {
    E.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function is(e, t) {
  return E ? E.hasAttribute(e, t) : e.hasAttribute(t);
}
function wc(e, t) {
  E && Xr("innerHTML"), e.innerHTML = t;
}
function kc(e, t) {
  return E && Xr("importNode"), document.importNode(e, t);
}
function ml(e, t, n, i) {
  if (E) {
    E.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function xc(e, t, n, i) {
  if (E) {
    E.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function Sc(e, t, n) {
  e.classList.toggle(t, n);
}
function Tc(e) {
  var t = te;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Gt(e, t);
}
function Gt(e, t) {
  if (e === xn) throw e;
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
function Mc(e) {
  te === null && (ie === null && Eo(e), $o()), Mt && Mo(e);
}
function $c(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Vt(e, t) {
  var n = te;
  n !== null && (n.f & 8192) !== 0 && (e |= ms);
  var i = {
    ctx: Ke,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Ht | 512,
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
    r: E
  }, a = i;
  if ((e & 4) !== 0)
    _i !== null ? _i.push(i) : pn.ensure().schedule(i, Ht);
  else if (t !== null) {
    try {
      ii(i);
    } catch (l) {
      throw et(i), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && (a.f & 524288) === 0 && (a = a.first, (e & 16) !== 0 && (e & 65536) !== 0 && a !== null && (a.f |= aa));
  }
  if (a !== null && (a.parent = n, n !== null && $c(a, n), ie !== null && (ie.f & 2) !== 0 && (e & 64) === 0)) {
    var s, r = ie;
    ((s = r.effects) !== null && s !== void 0 ? s : r.effects = []).push(a);
  }
  return i;
}
function Ec() {
  return ie !== null && !yt;
}
function Ns(e) {
  const t = Vt(8, null);
  return Xe(t, Dt), t.teardown = e, t;
}
function De(e) {
  Mc("$effect");
  var t = te.f;
  if (!ie && (t & 32) !== 0 && Ke !== null && !Ke.i) {
    var n, i = Ke;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return _l(e);
}
function _l(e) {
  return Vt(4 | go, e);
}
var cr = !1;
function Cc(e) {
  pn.ensure();
  const t = Vt(64 | si, e);
  return () => {
    et(t);
  };
}
function Ac(e) {
  pn.ensure();
  const t = Vt(64 | si, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? ri(t, () => {
      et(t), i(void 0);
    }) : (et(t), i(void 0));
  });
}
function Pc(e) {
  return Vt(4, e);
}
function Ic(e) {
  return Vt(ys | si, e);
}
function Bs(e, t = 0) {
  return Vt(8 | t, e);
}
function ke(e, t = [], n = [], i = []) {
  qo(i, t, n, (a) => {
    Vt(8, () => {
      e(...a.map(h));
    });
  });
}
function ua(e, t = 0) {
  var n = Vt(16 | t, e);
  return n;
}
function ot(e) {
  return Vt(32 | si, e);
}
function yl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Mt, i = va, a = ae, s = ie;
    vr(!0), ft(null);
    try {
      t.call(null);
    } catch (r) {
      Gt(r, e.parent);
    } finally {
      vr(n, i), Za(a), ft(s);
    }
  }
}
function Ks(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Ds(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : et(n, t), n = i;
  }
}
function Lc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && et(t), t = n;
  }
}
function et(e, t = !0) {
  var n = !1, i = $e ? un(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Nc(e.nodes.start, e.nodes.end), n = !0), e.f |= Fa, Ks(e, t && !n), Hs(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    yl(e);
  } finally {
    $e && vn(i);
  }
  e.f ^= Fa, e.f |= Jr;
  var s = e.parent;
  s !== null && s.first !== null && wl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Nc(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Jt(e);
    Ps(e), e = n;
  }
}
function wl(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function ri(e, t, n = !0) {
  var i = [];
  e.f |= 256, kl(e, i, !0);
  var a = () => {
    n && et(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var r = ae, l = () => {
      if (!--s) {
        var c = ae;
        try {
          r && (r.derived_cache.clear(), Za(r)), a();
        } finally {
          r && Za(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else a();
}
function kl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= ms;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var a = e.first; a !== null; ) {
      var s = a.next;
      if ((a.f & 64) === 0) {
        var r = (a.f & 65536) !== 0 || (a.f & 32) !== 0 && (e.f & 16) !== 0;
        kl(a, t, r ? n : !1);
      }
      a = s;
    }
  }
}
function Ui(e) {
  e.f &= -257, xl(e, !0);
}
function xl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ms;
    var i = de && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && pn.ensure().schedule(e, Ze);
    for (var a = e.first; a !== null; ) {
      var s = a.next, r = (a.f & 65536) !== 0 || (a.f & 32) !== 0;
      xl(a, r ? t : !1), a = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Os(e, t) {
  if (e.nodes) {
    var n = $e ? un(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ Jt(i);
        St(t, i), i = s;
      }
    } finally {
      $e && vn(n);
    }
  }
}
var wa = null;
function dr(e) {
  ee && /* @__PURE__ */ on(e) !== null && $s(e);
}
var ur = !1;
function Sl() {
  ur || (ur = !0, ml(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const n of e.target.elements) {
        var t;
        (t = n[fi]) === null || t === void 0 || t.call(n);
      }
    });
  }, { capture: !0 }));
}
function Xi(e) {
  var t = ie, n = te;
  ft(null), jt(null);
  try {
    return e();
  } finally {
    ft(t), jt(n);
  }
}
function Bc(e, t, n, i = n) {
  e.addEventListener(t, () => Xi(n));
  const a = e[fi];
  a ? e[fi] = () => {
    a(), i(!0);
  } : e[fi] = () => i(!0), Sl();
}
var Mt = !1, va = 0;
function vr(e, t = ki) {
  Mt = e, va = t;
}
var Tl = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, ie = null, yt = !1;
function ft(e) {
  ie = e;
}
var te = null;
function jt(e) {
  te = e;
}
var xt = null;
function Ml(e) {
  if (ie !== null && (!de && (ie.f & 2097152) !== 0 || (ie.f & 2) !== 0)) {
    var t;
    ((t = xt) !== null && t !== void 0 ? t : xt = /* @__PURE__ */ new Set()).add(e);
  }
}
var Pe = null, lt = 0, ln = null, dt = null;
function Kc(e) {
  dt = e;
}
var ki = 1, In = 0, Bn = In;
function pr(e) {
  Bn = e;
}
var qt = 0, He = null, xi = 0;
function pa() {
  qt !== 0 && (He == null || He.clear(), xi++);
}
function Oc() {
  qt = 0, He = null;
}
function Rc(e) {
  if (He !== null) {
    var t = He.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Gc(e, t, n) {
  He !== null && n === xi && He.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Rs(e = !1) {
  return e || pa(), ++ki;
}
function $l(e) {
  var t;
  return V === null ? (mi(e), e.wv) : (e.f & 2) !== 0 ? Hi(e).wv : ((t = V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Qi(e, t) {
  if (e !== null) {
    if (qt !== 0 && V !== null) {
      var n;
      qt += t.length, qt > 1e5 && ((n = He) !== null && n !== void 0 || (He = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if ($l(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Gs(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var a = e[i];
    if ((a.f & 2) === 0) {
      if ($l(a) > t) return !0;
      continue;
    }
    var s = a;
    if (V === null ? mi(a) : s = Hi(a), s.wv > t) {
      if (s === a ? (a.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Gs(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function El(e) {
  return (e.f & 4194320) !== 0 && (fe == null ? void 0 : fe.get_record(e)) || e;
}
function fa(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Gs(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = El(e), i = n.deps, a = n.dv;
    if (a === null) return !0;
    if (V === null) {
      var s = qt !== 0, r = xi;
      if (s && (qt += a.length, qt > 1e5)) {
        var l;
        if ((l = He) !== null && l !== void 0 || (He = /* @__PURE__ */ new Map()), (t & 512) === 0 && He.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var d = i[o];
        if (mi(d), d.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === xi && (He == null || He.set(e, null));
    } else if (!Qi(i, a)) return !0;
  }
  return (t & 512) !== 0 && Xe(e, Dt), !1;
}
function Cl(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!de && xt !== null && xt.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), Cl(l, t, n);
      } else t === s && q.schedule(t, n === void 0 ? Ht : Ze);
    }
}
var je = null, Tt = !1;
function Tn(e) {
  Tt && e && Xi(() => e.abort(Qa));
}
function Yi(e, t, n = !1) {
  if (!(!Tt || !(t != null && t.ac))) {
    for (var i = Fe; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === fe || qs(q, i)))) return;
    }
    Tn(t.ac), t.ac = null;
  }
}
function qc(e, t) {
  var n, i = q, a = (t & 2) !== 0;
  if (!(a && Mt)) {
    var s = i === null || !i.is_fork;
    Yi(e, fe == null || (n = fe.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? V === null || s && as(e) : s) && Tn(e.ac);
    for (var r = Fe; r !== null; r = r.next) {
      var l;
      qs(i, r) && Yi(e, (l = r.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function Al(e) {
  Tn(e.ac), e.ac = je;
}
function as({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function qs(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (V === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ds(e) {
  if (!Tt || (e.f & 134217728) === 0) return !1;
  e.f ^= bo, Tn(e.ac), e.ac = null;
  for (var t = Fe; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (Tn(i.ac), i.ac = null);
  }
  return !0;
}
function Dc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : fe !== null && fe === q;
}
function Pl(e) {
  const t = q;
  var n = Pe, i = lt, a = ln, s = dt, r = ie, l = xt, o = Ke, c = yt, d = Bn, f = e.f;
  Pe = null, lt = 0, ln = null, dt = null, ie = (f & 96) === 0 ? e : null, xt = null, ni(e.ctx), yt = !1, Bn = ++In;
  var p = je;
  je = null, Tt && (f & 134217728) !== 0 && qc(e, f);
  try {
    e.f |= Zs;
    var m = e.fn, b = m();
    if (e.f |= _s, fr(e, f, b, !1), Mi() && dt !== null && !yt && (Pe !== null || lt > 0) && (e.f & 6146) === 0) for (var k = 0; k < dt.length; k++) Cl(dt[k], e);
    if (r !== null && r !== e) {
      if (In++, r.deps !== null) for (let x = 0; x < i; x += 1) r.deps[x].rv = In;
      if (n !== null) for (const x of n) x.rv = In;
      dt !== null && (s === null ? s = dt : s.push(...dt));
    }
    return b;
  } catch (x) {
    var v = x;
    try {
      v = Tc(x);
    } finally {
      fr(e, f, v, v === x);
    }
    return v;
  } finally {
    var w = je == null ? void 0 : je.signal;
    Tt && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (q !== null) {
        const x = vt(t);
        x !== q && x.linked && !x.is_fork && q.merge_requests.add(x);
      }
    }), e.f ^= Zs, Pe = n, lt = i, ln = a, dt = s, ie = r, xt = l, ni(o), yt = c, Bn = d, je = p;
  }
}
function fr(e, t, n, i) {
  var a = e.deps, s = lt + (Pe === null ? 0 : Pe.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    Tn(je);
    return;
  }
  if (Tt && je !== null && (e.f & 134217728) === 0 && (Tn(je), je = null), (t & 2) !== 0 && Mt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < lt ? a[o] : Pe[o - lt];
      l = Math.max(l, Gl(c));
    }
    Tl = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & Dn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && V === null && Fe !== null && Fe.next !== null && Ll(e, t), Pe === null && V === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) r[d] = a[d].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && Il(e, n, i), Tt && (e.ac || je) && Al(e);
    return;
  }
  Hc(e, t, s, n, i);
}
function Il(e, t, n) {
  var i = e.f & ~Dn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Rs(!0), i = n ? i | On : i & ~On), e.f = i, Ti(e);
}
function Hc(e, t, n, i, a) {
  var s = Dc(t);
  if (V !== null && (t & 2) !== 0) {
    var r = V.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (Pe !== null || lt !== (l == null ? void 0 : l.length)) {
    var c;
    o = lt === 0 ? Pe : l.slice(0, lt).concat((c = Pe) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && V === null && e.dv !== null ? e.dv : [], f = 0; f < n; f++) {
    var p = o[f];
    d[f] = jc(p), V !== null && (t & 2) !== 0 && (d[f] !== p.wv || (p.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && V !== null && (t & 2) !== 0 && Ll(e, t);
  var m = s || Bl(e), b = Ec() && (e.f & 512) !== 0, k = e.edges;
  if (s && k !== null) {
    if (Pe !== null) {
      e.edges = k = k.slice();
      for (p of Pe) if (!ai.call(k, p)) {
        var v, w;
        k.push(p), b && ((w = (v = p).reactions) !== null && w !== void 0 ? w : v.reactions = []).push(e);
      }
    }
  } else if (!m && k === l) {
    if (k !== null) for (f = lt; f < k.length; f++) Zi(e, k[f]);
    if (b && Pe !== null) {
      var x, $;
      for (p of Pe) (($ = (x = p).reactions) !== null && $ !== void 0 ? $ : x.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var M, S = new Set(o);
    if (m) for (var A = Fe; A !== null; A = A.next) {
      var D, O;
      for (p of (D = (O = A.records) === null || O === void 0 || (O = O.get(e)) === null || O === void 0 ? void 0 : O.deps) !== null && D !== void 0 ? D : []) S.add(p);
    }
    var Q = m ? Array.from(S) : o;
    for (p of (M = k) !== null && M !== void 0 ? M : []) S.delete(p) || Zi(e, p);
    if (b) {
      var ue, ve;
      for (p of S) ((ve = (ue = p).reactions) !== null && ve !== void 0 ? ve : ue.reactions = []).push(e);
    }
    e.edges = Q;
  }
  if (s) {
    var _e, Y = fe;
    ((_e = Y.records) !== null && _e !== void 0 ? _e : Y.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: a,
      wv: Jc(e, Y, i, a),
      ac: je
    } : {
      deps: o,
      dv: d,
      ac: je
    });
  } else if (e.deps = o, e.dv = d, Tt && (e.ac || je) && Al(e), (t & 2) !== 0) {
    var T;
    Il(e, i, a), fe == null || (T = fe.records) === null || T === void 0 || T.delete(e);
  }
}
function Ll(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = Tt ? e.ac : null, s = a !== null && q !== null && q.is_fork && !a.signal.aborted, r = Fe; r !== null; r = r.next) {
      var l;
      if (r !== fe && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || qs(q, r))) {
        var o, c, d;
        (o = i) !== null && o !== void 0 || (i = {
          deps: e.deps,
          dv: n.slice(),
          v: e.v,
          wv: e.wv,
          e: (t & 8388608) !== 0
        }), ((d = (c = r).records) !== null && d !== void 0 ? d : c.records = /* @__PURE__ */ new Map()).set(e, i);
      }
    }
    s && i !== void 0 && (i.ac = a, e.ac = null);
  }
}
function jc(e) {
  var t;
  if (V === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Ae.get(e);
    return i !== void 0 ? i.wv : (n = ln == null ? void 0 : ln.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Jc(e, t, n, i) {
  if (!i) {
    var a = t.get_record(e);
    if (a !== void 0 && !a.e && e.equals.call(a, n)) return a.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Rs(!0);
}
function Nl(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | On : i.f & ~On) & ~Dn, Ti(i);
  }
  Tt && Tn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Bl(e) {
  for (var t = Fe; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function zc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Bl(e))) {
    for (var i of t) (n === null || !ai.call(n, i)) && Zi(e, i);
    e.edges = n;
  }
}
function Kl(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  ai.call(i, t) || i.push(t);
}
function Zi(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = co.call(n, e);
    if (i !== -1) {
      var a = n.length - 1;
      a === 0 ? n = t.reactions = null : (n[i] = n[a], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Pe === null || !ai.call(Pe, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Ae == null || Ae.delete(s)), s.v !== Re && Ti(s), Tt && Ds(s)) {
      var r;
      pa(), Xe(s, Ht), s.dv = null;
      for (var l = Fe; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
      Ae == null || Ae.delete(s);
    }
    Wo(s), Hs(s);
  }
}
function Hs(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++) Zi(e, t[n]);
}
function ii(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    Xe(e, Dt);
    var n = te;
    te = e;
    var i = $e ? un(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? Lc(e) : Ks(e), yl(e);
      var l = Pl(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = ki, 0)
        for (var o of e.edges) ;
    } finally {
      te = n, $e && vn(i);
    }
  }
}
async function Vc() {
  if (de) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Ts();
}
function h(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  wa == null || wa.add(e);
  var a = null;
  if (ie !== null && !yt && !(te !== null && (te.f & 16384) !== 0) && (xt === null || !xt.has(e))) {
    i = n && (e.f & 512) === 0 && (ie.f & 512) !== 0;
    var s = ie.deps;
    if ((ie.f & 2097152) !== 0)
      e.rv < In && (e.rv = In, Pe === null && s !== null && s[lt] === e ? lt++ : Pe === null ? Pe = [e] : Pe.push(e));
    else {
      a = ie;
      var r = ie.edges;
      (r === null || !ai.call(r, e)) && (ie.edges = r === null ? [e] : [...r, e]), Kl(e, ie);
    }
  }
  if (0) {
    if (!yt && fe === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !yt && tracing_expressions !== null && ie !== null && tracing_expressions.reaction === ie && !e.trace) {
      if (l)
        var o, c;
    }
  }
  if (Mt) {
    var d = Rl(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var f;
  if (n) {
    var p = e, m = (p.f & _s) === 0;
    if (i && (p.f |= 512), (t & 512) === 0 && !m && qt === 0) {
      qt = 1;
      try {
        V === null ? mi(p) : f = Hi(p);
      } finally {
        Oc();
      }
    } else V === null ? mi(p) : f = Hi(p);
    if (f !== void 0 && (p.f & 512) === 0 && ie !== null && !yt && (ie.f & 2097152) !== 0) {
      var b, k = ((b = ln) !== null && b !== void 0 ? b : ln = /* @__PURE__ */ new Map()).get(p);
      ln.set(p, k === void 0 || k === f.wv ? f.wv : -1);
    }
    i && !m && (nl(p), Ol(p));
  } else V !== null && (f = V.get(e));
  if (a !== null && Wc(a, e, f === void 0 ? e.wv : f.wv), f !== void 0 && f !== e) {
    if (f.e) throw f.v;
    return f.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Wc(e, t, n) {
  var i = El(e), a = i.deps;
  i.dv !== null && (a === null || !ai.call(a, t)) && (i.deps = a === null ? [t] : [...a, t], i.dv.push(n));
}
function Ol(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Kl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (nl(t), Ol(t));
}
function Rl(e) {
  var t, n, i, a = e.wv > va || ae == null ? void 0 : ae.reverted_values.get(e);
  if ((e.f & 2) === 0) return a;
  var s = e, r = (ae != null ? ae : ca()).derived_cache, l = r.get(s);
  if (l !== void 0) return l;
  var o = a != null ? a : V == null ? void 0 : V.get(s), c = o === void 0 ? (s.f & Dn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, f = (t = s.deps) !== null && t !== void 0 ? t : [], p = c || d !== null, m = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : f.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var b = 0; p && b < m; b++) {
    var k = Gl(f[b]);
    p = d === null ? k <= o.wv : k === d[b];
  }
  return p ? l = o : (oa(s), l = Tl, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function Gl(e) {
  var t, n;
  return ((t = (n = Rl(e)) !== null && n !== void 0 ? n : V == null ? void 0 : V.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function $i(e) {
  var t = yt;
  try {
    return yt = !0, e();
  } finally {
    yt = t;
  }
}
var Fc = [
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
  ...Fc,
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
], Uc = ["touchstart", "touchmove"];
function Xc(e) {
  return Uc.includes(e);
}
var Qc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Av = [
  ...Qc,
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
], Yn = /* @__PURE__ */ Symbol("events"), Gi = /* @__PURE__ */ Symbol("propagation stopped at"), ql = /* @__PURE__ */ new Set(), ss = /* @__PURE__ */ new Set();
function Yc(e, t, n, i = {}) {
  var a = E != null;
  function s(...r) {
    if (a) return Xi(() => n == null ? void 0 : n.apply(this, r));
    var l = r[0];
    if (i.capture || rs.call(t, l), i.capture || l[Gi] !== t) return Xi(() => n == null ? void 0 : n.call(this, l));
  }
  return ml(t, e, s, i), s;
}
function Dl(e, t, n, i, a) {
  var s = {
    capture: i,
    passive: a
  }, r = Yc(e, t, n, s);
  E == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ns(() => {
    xc(t, e, r, s);
  });
}
function H(e, t, n) {
  var i;
  ((i = t[Yn]) !== null && i !== void 0 ? i : t[Yn] = {})[e] = n;
}
function fn(e) {
  for (var t = 0; t < e.length; t++) ql.add(e[t]);
  for (var n of ss) n(e);
}
var Ei = /* @__PURE__ */ new Map();
function Zc(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if (!t.has(s)) {
        t.add(s);
        var r = Xc(s);
        for (const c of [e, document]) {
          var l = Ei.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ei.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, rs, { passive: r }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(na(ql)), ss.add(n), () => {
    for (var i of t) for (const r of [e, document]) {
      var a = Ei.get(r), s = a.get(i);
      --s == 0 ? (r.removeEventListener(i, rs), a.delete(i), a.size === 0 && Ei.delete(r)) : a.set(i, s);
    }
    ss.delete(n);
  };
}
var ka = null, xa = !1;
function rs(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[Gi] === n)) {
    i || delete e[Gi];
    var a = n.ownerDocument, s = e.type, r = ((t = e.composedPath) === null || t === void 0 ? void 0 : t.call(e)) || [], l = r[0] || e.target;
    ka = e, xa || (xa = !0, setTimeout(() => {
      xa = !1, ka = null;
    }));
    var o = 0, c = ka === e && e[Yn];
    if (c) {
      var d = r.indexOf(c);
      if (d !== -1 && (n === document || n === window)) {
        e[Yn] = n;
        return;
      }
      var f = r.indexOf(n);
      if (f === -1) return;
      d <= f && (o = d);
    }
    if (l = r[o] || e.target, l !== n) {
      ia(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || a;
        }
      });
      var p = ie, m = te;
      ft(null), jt(null);
      try {
        for (var b, k = []; l !== null && l !== n; ) {
          try {
            var v, w = (v = l[Yn]) === null || v === void 0 ? void 0 : v[s];
            w != null && (!l.disabled || e.target === l) && w.call(l, e);
          } catch (x) {
            b ? k.push(x) : b = x;
          }
          if (e.cancelBubble) {
            i || (e[Gi] = n);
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
        l = null, e[Yn] = n, delete e.currentTarget, ft(p), jt(m);
      }
    }
  }
}
var Vn, Sa = ((Vn = globalThis) === null || Vn === void 0 || (Vn = Vn.window) === null || Vn === void 0 ? void 0 : Vn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ed(e) {
  var t;
  return (t = Sa == null ? void 0 : Sa.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function td(e) {
  var t = hl("template");
  return wc(t, ed(e.replaceAll("<!>", "<!---->"))), t.content;
}
function ei(e, t) {
  var n = te;
  n.nodes === null && (n.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  var n = (t & 1) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (ee)
      return ei(oe, null), oe;
    i === void 0 && (i = td(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ on(i)));
    var s = kc(i, !0);
    return n ? ei(/* @__PURE__ */ on(s), gl(s)) : ei(s, s), s;
  };
}
function ha() {
  if (ee)
    return ei(oe, null), oe;
  var e = qn(), t = fc(""), n = Gn();
  return St(e, t), St(e, n), ei(t, n), e;
}
function G(e, t) {
  if (ee) {
    var n = te;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = oe), ra();
    return;
  }
  e !== null && Hn(e, t);
}
var nd = aa | si, Hl = !1, Rt = /* @__PURE__ */ new WeakMap(), ls = /* @__PURE__ */ new WeakMap(), an = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap(), Ci = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap(), Be = /* @__PURE__ */ new WeakSet(), id = class {
  constructor(e, t, n, i) {
    var a, s;
    xs(this, Be), se(this, "parent", void 0), se(this, "is_pending", !1), se(this, "transform_error", void 0), ne(this, Rt, void 0), ne(this, ls, ee ? oe : null), ne(this, an, void 0), ne(this, Si, void 0), ne(this, We, void 0), ne(this, wt, null), ne(this, bt, null), ne(this, kt, null), ne(this, Zn, null), se(this, "local_pending_count", 0), ne(this, Ci, !1), ne(this, Ai, []), se(this, "effect_pending", null), se(this, "effect_pending_subscriber", null), le(Rt, this, e), le(an, this, t), le(Si, this, (r) => {
      var l = te;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = te.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), le(We, this, ua(() => {
      if (ee) {
        const r = ws(g(ls, this));
        ra();
        const l = de && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          B(Be, this, sd).call(this, o);
        } else l ? B(Be, this, rd).call(this) : B(Be, this, ad).call(this);
      } else B(Be, this, Jl).call(this);
      if (de && t.pending) return () => {
        Rn.delete(this);
      };
    }, nd)), ee && le(Rt, this, oe);
  }
  defer_effect(e) {
    g(Ai, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(wt, this));
  }
  reveal() {
    if (this.is_pending = !1, de && Rn.delete(this), g(bt, this) && ri(g(bt, this), () => {
      le(bt, this, null);
    }), g(Zn, this)) {
      var e = $e ? un(g(We, this).r) : null;
      try {
        Hn(g(Rt, this), g(Zn, this)), le(Zn, this, null);
      } finally {
        $e && vn(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g(Ai, this))
      Xe(t, Ht), e.push(t);
    g(Ai, this).length = 0;
  }
  update_effect_pending(e) {
    de && (this.local_pending_count += e, !(!this.effect_pending || g(Ci, this)) && (le(Ci, this, !0), Sn(() => {
      le(Ci, this, !1), this.effect_pending && Wi(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === xn || !Hl || !g(an, this).onerror && !g(an, this).failed) throw e;
    de && (q != null && q.is_fork) ? (g(wt, this) && q.skip_effect(g(wt, this)), g(bt, this) && q.skip_effect(g(bt, this)), g(kt, this) && q.skip_effect(g(kt, this)), q.oncommit(() => {
      B(Be, this, Kn).call(this) || B(Be, this, hr).call(this, e);
    })) : B(Be, this, hr).call(this, e);
  }
};
function ad() {
  var e = ee;
  try {
    le(wt, this, ot(() => g(Si, this).call(this, g(Rt, this))));
  } catch (t) {
    e && pt(!0), this.error(t);
  }
}
function sd(e) {
  const t = g(an, this).failed, { reset: n, invoke_onerror: i } = B(Be, this, jl).call(this, e);
  Sn(i), t && le(kt, this, ot(() => {
    t(g(Rt, this), () => e, () => n);
  }));
}
function jl(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!B(Be, this, Kn).call(this)) {
      if (t) {
        So();
        return;
      }
      t = !0, n && Bo(), g(kt, this) !== null && ri(g(kt, this), () => {
        le(kt, this, null);
      }), B(Be, this, js).call(this, () => {
        B(Be, this, Jl).call(this);
      });
    }
  };
  return {
    reset: i,
    invoke_onerror: () => {
      if (!B(Be, this, Kn).call(this))
        try {
          var s, r;
          n = !0, (s = (r = g(an, this)).onerror) === null || s === void 0 || s.call(r, e, i), n = !1;
        } catch (l) {
          Gt(l, g(We, this) && g(We, this).parent);
        }
    }
  };
}
function Kn() {
  return (g(We, this).f & (Jr | Fa)) !== 0;
}
function rd() {
  const e = g(an, this).pending;
  !de || !e || (this.is_pending = !0, le(bt, this, ot(() => e(g(Rt, this)))), Sn(() => {
    if (!B(Be, this, Kn).call(this)) {
      var t = $e ? un(g(We, this).r) : null, n = le(Zn, this, qn()), i = Gn();
      St(n, i);
      try {
        le(wt, this, B(Be, this, js).call(this, () => ot(() => g(Si, this).call(this, i))));
        var a = pn.ensure();
        !de || this.is_ready(a) ? this.reveal() : Rn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          Gt(r, g(We, this).parent);
        }
      } finally {
        $e && vn(t);
      }
    }
  }));
}
function Jl() {
  try {
    this.local_pending_count = 0, le(wt, this, ot(() => {
      g(Si, this).call(this, g(Rt, this));
    }));
    const n = de ? g(an, this).pending : void 0;
    var e = pn.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = le(Zn, this, qn());
      Os(g(wt, this), t), le(bt, this, ot(() => n(g(Rt, this)))), Rn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function js(e) {
  var t = te, n = ie, i = Ke;
  jt(g(We, this)), ft(g(We, this)), ni(g(We, this).ctx);
  var a = $e ? un(g(We, this).r) : null;
  try {
    return pn.ensure(), e();
  } finally {
    jt(t), ft(n), ni(i), $e && vn(a);
  }
}
function hr(e) {
  if (!Hl) return;
  de && this.is_pending && (this.is_pending = !1, Rn.delete(this)), g(wt, this) && (et(g(wt, this)), le(wt, this, null)), g(bt, this) && (et(g(bt, this)), le(bt, this, null)), g(kt, this) && (et(g(kt, this)), le(kt, this, null)), ee && (nt(g(ls, this)), U(), nt(qi()));
  let t = g(an, this).failed;
  const n = (i) => {
    if (B(Be, this, Kn).call(this)) return;
    const { reset: a, invoke_onerror: s } = B(Be, this, jl).call(this, i);
    s(), t && !B(Be, this, Kn).call(this) && le(kt, this, B(Be, this, js).call(this, () => {
      try {
        return ot(() => {
          var r = te;
          r.b = this, r.f |= 128, t(g(Rt, this), () => i, () => a);
        });
      } catch (r) {
        return Gt(r, g(We, this).parent), null;
      }
    }));
  };
  Sn(() => {
    if (!B(Be, this, Kn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        Gt(a, g(We, this) && g(We, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => Gt(a, g(We, this) && g(We, this).parent)) : n(i);
    }
  });
}
var gr = !0;
function pe(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ii]) !== null && n !== void 0 ? n : e[Ii] = jn(e)) && (e[Ii] = i, mc(e, `${i}`));
}
function Me(e, t) {
  return zl(e, t);
}
function ld(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = ee, s = oe;
  try {
    for (var r = /* @__PURE__ */ on(i); r && (zt(r) !== 8 || jn(r) !== "["); ) r = /* @__PURE__ */ Jt(r);
    if (!r) throw xn;
    pt(!0), nt(r);
    const l = zl(e, {
      ...t,
      anchor: r
    });
    return de && q !== null && q.commit_writes(), pt(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== xn && console.warn("Failed to hydrate: ", l), t.recover === !1 && Ao(), $s(i), pt(!1), Me(e, t);
  } finally {
    pt(a), nt(s);
  }
}
function zl(e, t) {
  if ($e && t.renderer) {
    var n = un(t.renderer);
    try {
      return br(e, t);
    } finally {
      vn(n);
    }
  }
  return br(e, t);
}
function br(e, { target: t, anchor: n, props: i = {}, events: a, context: s, intro: r = !0, transformError: l, renderer: o }) {
  var c = void 0, d = Ac(() => {
    var f = n != null ? n : St(t, Gn());
    new id(f, { pending: () => {
    } }, (m) => {
      cn({});
      var b = Ke;
      if (s && (b.c = s), a && (i.$$events = a), ee && ei(m, null), gr = r, c = e(m, i) || ks(), gr = !0, ee && (te.nodes.end = oe, oe === null || zt(oe) !== 8 || jn(oe) !== "]"))
        throw sa(), xn;
      dn();
    }, l);
    var p = o ? null : Zc(t);
    return () => {
      if (p == null || p(), f !== n) {
        var m = bl(f);
        m && bc(m, f);
      }
    };
  });
  return os.set(c, d), c;
}
var os = /* @__PURE__ */ new WeakMap();
function od(e, t) {
  const n = os.get(e);
  return n ? (os.delete(e), n(t)) : Promise.resolve();
}
var _n = /* @__PURE__ */ new WeakMap(), yn = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), Ta = /* @__PURE__ */ new WeakMap(), Ma = /* @__PURE__ */ new WeakMap(), $a = /* @__PURE__ */ new WeakMap(), Ea = /* @__PURE__ */ new WeakMap(), cd = class {
  constructor(e, t = !0) {
    se(this, "anchor", void 0), ne(this, _n, /* @__PURE__ */ new Map()), ne(this, yn, /* @__PURE__ */ new Map()), ne(this, Zt, /* @__PURE__ */ new Map()), ne(this, oi, /* @__PURE__ */ new Set()), ne(this, Ta, !0), ne(this, Ma, null), ne(this, $a, (n) => {
      if (g(_n, this).has(n)) {
        var i = $e ? un(g(Ma, this)) : null;
        try {
          var a = g(_n, this).get(n), s = g(yn, this).get(a);
          if (s)
            Ui(s), g(oi, this).delete(a);
          else {
            var r = g(Zt, this).get(a);
            r && (Ui(r.effect), g(yn, this).set(a, r.effect), g(Zt, this).delete(a), Ps(gl(r.fragment)), Hn(this.anchor, r.fragment), s = r.effect, s.f &= ~Nn);
          }
          g(Ea, this).call(this, n);
          for (const [l, o] of g(yn, this)) {
            if (l === a || g(oi, this).has(l)) continue;
            const c = () => {
              if (Array.from(g(_n, this).values()).includes(l)) {
                var d = qn();
                Os(o, d), St(d, Gn()), g(Zt, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else et(o);
              g(oi, this).delete(l), g(yn, this).delete(l);
            };
            g(Ta, this) || !s ? (g(oi, this).add(l), ri(o, c, !1)) : c();
          }
        } finally {
          $e && vn(i);
        }
      }
    }), ne(this, Ea, (n) => {
      for (const a of g(_n, this).keys()) (a === n || !a.linked) && g(_n, this).delete(a);
      const i = Array.from(g(_n, this).values());
      for (const [a, s] of g(Zt, this)) i.includes(a) || (et(s.effect), g(Zt, this).delete(a));
    }), this.anchor = e, le(Ta, this, t), le(Ma, this, E);
  }
  ensure(e, t) {
    var n = q, i = fl();
    if (t && !g(yn, this).has(e) && !g(Zt, this).has(e))
      if (i) {
        var a = qn(), s = Gn();
        St(a, s);
        var r = ot(() => t(s));
        r.f |= Nn, n.unskip_new_effect(r), g(Zt, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(yn, this).set(e, ot(() => t(this.anchor)));
    if (g(_n, this).set(n, e), i) {
      for (const [l, o] of g(yn, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(Zt, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g($a, this)), n.ondiscard(g(Ea, this));
    } else
      ee && (this.anchor = oe), g($a, this).call(this, n);
  }
};
function Ge(e, t, n = !1) {
  var i;
  ee && (i = oe, ra());
  var a = new cd(e), s = n ? aa : 0;
  function r(l, o) {
    if (ee) {
      var c = ws(i);
      if (l !== parseInt(c.substring(1))) {
        var d = qi();
        nt(d), a.anchor = d, pt(!1), a.ensure(l, o), pt(!0);
        return;
      }
    }
    a.ensure(l, o);
  }
  ua(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, r(c, o);
    }), l || r(-1, null);
  }, s);
}
var mr = [...` 	
\r\f \v\uFEFF`];
function dd(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var a of Object.keys(n)) if (n[a]) i = i ? i + " " + a : a;
    else if (i.length)
      for (var s = a.length, r = 0; (r = i.indexOf(a, r)) >= 0; ) {
        var l = r + s;
        (r === 0 || mr.includes(i[r - 1])) && (l === i.length || mr.includes(i[l])) ? i = (r === 0 ? "" : i.substring(0, r)) + i.substring(l + 1) : r = l;
      }
  }
  return i === "" ? null : i;
}
function Vl(e, t) {
  return t;
}
function ud(e, t, n) {
  for (var i = [], a = t.length, s, r = 0; r < a; r++) {
    let f = t[r];
    ri(f, () => {
      if (s) {
        if (s.pending.delete(f), s.done.add(f), s.pending.size === 0) {
          var p = e.outrogroups;
          cs(e, na(s.done)), p.delete(s), p.size === 0 && (e.outrogroups = null);
        }
      } else i.push(f);
    }, !1);
  }
  if (i.length === a) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = bl(o);
      $s(c), St(c, o), e.items.clear();
    }
    cs(e, t, !l);
  } else {
    var d;
    s = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const f of i) s.pending.delete(f);
    ((d = e.outrogroups) !== null && d !== void 0 ? d : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
  }
}
function Wl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function cs(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? Wl(e) : void 0, a = 0; a < t.length; a++) {
    var s = t[a];
    if (i != null && i.has(s)) {
      s.f |= Nn;
      const r = qn();
      Os(s, r), s !== e.effect.last && (gt(e, s.prev, s.next), gt(e, e.effect.last, s), gt(e, s, null));
    } else et(t[a], n);
  }
}
function vd(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var _r = /* @__PURE__ */ new WeakMap(), yr = {};
function wr() {
  var e = _r.get(E != null ? E : yr);
  if (e) return e;
  var t = Gn();
  if (E) {
    var n = qn();
    St(n, t);
  }
  return _r.set(E != null ? E : yr, t), t;
}
function sn(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = E;
  if (o) {
    var d = e;
    r = ee ? nt(/* @__PURE__ */ on(d)) : St(d, Gn());
  }
  ee && ra();
  var f = null, p = /* @__PURE__ */ Ss(() => {
    var $ = n();
    return gs($) ? $ : $ == null ? [] : na($);
  }), m = /* @__PURE__ */ new Map(), b = !0;
  function k($) {
    if ((x.effect.f & 16384) === 0) {
      var M = $e ? un(c) : null;
      try {
        x.pending.delete($);
        var S = h(p);
        x.fallback = f, pd(x, S, r, t, i), f !== null && (S.length === 0 ? (f.f & 33554432) === 0 ? Ui(f) : (f.f ^= Nn, vi(f, null, r)) : ri(f, () => {
          f = null;
        }));
      } finally {
        $e && vn(M);
      }
      w();
    }
  }
  function v($) {
    x.pending.delete($), (x.effect.f & 16384) === 0 && w();
  }
  function w() {
    for (var $, M = x.effect.last; M !== null; ) {
      var S = M.prev;
      if ((M.f & 32) !== 0 && M !== f) {
        var A;
        if ((M.f & 33554432) === 0) break;
        (A = $) !== null && A !== void 0 || ($ = Wl(x)), !$.has(M) && !vd(x, M) && et(M);
      }
      M = S;
    }
  }
  var x = {
    effect: ua(() => {
      var $ = h(p), M = $.length;
      let S = !1;
      ee && ws(r) === "[!" != (M === 0) && (r = qi(), nt(r), pt(!1), S = !0);
      for (var A = /* @__PURE__ */ new Set(), D = q, O = fl(), Q = 0; Q < M; Q += 1) {
        ee && zt(oe) === 8 && jn(oe) === "]" && (r = oe, S = !0, pt(!1));
        var ue = $[Q], ve = i(ue, Q);
        if (0)
          var _e;
        var Y = b ? null : l.get(ve);
        Y ? (Y.v && Wi(Y.v, ue), Y.i && Wi(Y.i, Q), O && D.unskip_effect(Y.e)) : (Y = fd(l, b ? r : wr(), ue, ve, Q, a, t, n), b || (Y.e.f |= Nn, O && D.unskip_new_effect(Y.e)), l.set(ve, Y)), A.add(ve);
      }
      if (M === 0 && s && !f && (b ? f = ot(() => s(r)) : (f = ot(() => s(wr())), f.f |= Nn, O && D.unskip_new_effect(f))), O && f !== null && (M === 0 ? D.unskip_effect(f) : D.skip_effect(f)), M > A.size && To("", "", ""), ee && M > 0 && nt(qi()), !b)
        if (m.set(D, A), O) {
          for (const [T, L] of l) A.has(T) || D.skip_effect(L.e);
          D.oncommit(k), D.ondiscard(v);
        } else k(D);
      S && pt(!0), h(p);
    }),
    flags: t,
    items: l,
    pending: m,
    outrogroups: null,
    fallback: f
  };
  b = !1, ee && (r = oe);
}
function ci(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function pd(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = ci(e.effect.first), c, d = null, f, p = [], m = [], b, k, v, w;
  if (s) {
    for (w = 0; w < r; w += 1)
      if (b = t[w], k = a(b, w), v = l.get(k).e, (v.f & 33554432) === 0) {
        var x, $;
        (x = v.nodes) === null || x === void 0 || (x = x.a) === null || x === void 0 || x.measure(), (($ = f) !== null && $ !== void 0 ? $ : f = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (w = 0; w < r; w += 1) {
    if (b = t[w], k = a(b, w), v = l.get(k).e, e.outrogroups !== null) for (const he of e.outrogroups)
      he.pending.delete(v), he.done.delete(v);
    if ((v.f & 8192) !== 0 && (Ui(v), s)) {
      var M, S;
      (M = v.nodes) === null || M === void 0 || (M = M.a) === null || M === void 0 || M.unfix(), ((S = f) !== null && S !== void 0 ? S : f = /* @__PURE__ */ new Set()).delete(v);
    }
    if ((v.f & 33554432) !== 0)
      if (v.f ^= Nn, v === o) vi(v, null, n);
      else {
        var A = d ? d.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), gt(e, d, v), gt(e, v, A), vi(v, A, n), d = v, p = [], m = [], o = ci(d.next);
        continue;
      }
    if (v !== o) {
      if (c !== void 0 && c.has(v)) {
        if (p.length < m.length) {
          var D = m[0], O;
          d = D.prev;
          var Q = p[0], ue = p[p.length - 1];
          for (O = 0; O < p.length; O += 1) vi(p[O], D, n);
          for (O = 0; O < m.length; O += 1) c.delete(m[O]);
          gt(e, Q.prev, ue.next), gt(e, d, Q), gt(e, ue, D), o = D, d = ue, w -= 1, p = [], m = [];
        } else
          c.delete(v), vi(v, o, n), gt(e, v.prev, v.next), gt(e, v, d === null ? e.effect.first : d.next), gt(e, d, v), d = v;
        continue;
      }
      for (p = [], m = []; o !== null && o !== v; ) {
        var ve;
        ((ve = c) !== null && ve !== void 0 ? ve : c = /* @__PURE__ */ new Set()).add(o), m.push(o), o = ci(o.next);
      }
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && p.push(v), d = v, o = ci(v.next);
  }
  if (e.outrogroups !== null) {
    for (const he of e.outrogroups) if (he.pending.size === 0) {
      var _e;
      cs(e, na(he.done)), (_e = e.outrogroups) === null || _e === void 0 || _e.delete(he);
    }
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || c !== void 0) {
    var Y = [];
    if (c !== void 0)
      for (v of c) (v.f & 8192) === 0 && Y.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && Y.push(o), o = ci(o.next);
    var T = Y.length;
    if (T > 0) {
      var L = (i & 4) !== 0 && r === 0 ? n : null;
      if (s) {
        var xe, it;
        for (w = 0; w < T; w += 1) {
          var ht, Ie = (ht = Y[w].nodes) === null || ht === void 0 ? void 0 : ht.a;
          Ie == null || Ie.measure(), Ie == null || Ie.capture_size();
        }
        for (w = 0; w < T; w += 1) (xe = Y[w].nodes) === null || xe === void 0 || (xe = xe.a) === null || xe === void 0 || xe.set_position();
        for (w = 0; w < T; w += 1) (it = Y[w].nodes) === null || it === void 0 || (it = it.a) === null || it === void 0 || it.set_transform();
      }
      ud(e, Y, L);
    }
  }
  s && Sn(() => {
    if (f !== void 0)
      for (v of f) {
        var he;
        (he = v.nodes) === null || he === void 0 || (he = he.a) === null || he === void 0 || he.apply();
      }
  });
}
function fd(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ Ms(n, !1, !1) : wi(n) : null, c = (r & 2) !== 0 ? wi(a) : null;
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
      var r = /* @__PURE__ */ Jt(i);
      if (Hn(s, i), i === a) return;
      i = r;
    }
}
function gt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function mt(e, t, n, i, a, s) {
  var r = e[Xa];
  if (ee || r !== n || r === void 0 || $e && E !== null) {
    var l = dd(n, i, s);
    (!ee || l !== da(e, "class")) && (l == null ? Ls(e, "class") : t ? e.className = l : Es(e, "class", l)), e[Xa] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && Sc(e, o, c);
  }
  return s;
}
function hd(e, t) {
  if (E) {
    Is(E, e, "selected", t);
    return;
  }
  t ? is(e, "selected") || Es(e, "selected", "") : Ls(e, "selected");
}
var gd = /* @__PURE__ */ Symbol("is custom element"), bd = /* @__PURE__ */ Symbol("is html"), md = yo ? "link" : "LINK";
function ea(e) {
  if (ee) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, is(e, "value")) {
          var i = e.value;
          qe(e, "value", null), e.value = i;
        }
        if (is(e, "checked")) {
          var a = e.checked;
          qe(e, "checked", null), e.checked = a;
        }
      }
    };
    e[fi] = n, Sn(n), Sl();
  }
}
function Ca(e, t) {
  var n = Js(e);
  n.value === (n.value = t != null ? t : void 0) || E == null && typeof t == "string" && e.value === t || _c(e, t);
}
function _d(e, t) {
  var n = Js(e);
  n.checked !== (n.checked = t != null ? t : void 0) && yc(e, t);
}
function qe(e, t, n, i) {
  var a = Js(e);
  if (ee && (a[t] = da(e, t), t === "src" || t === "srcset" || t === "href" && As(e) === md)) {
    i || kd(e, t, n != null ? n : "");
    return;
  }
  var s = a[t];
  s !== (a[t] = n) && (n == null ? Ls(e, t) : typeof n != "string" && wd(e).has(t) ? e[t] = n : ee && (typeof n == "number" || typeof n == "boolean") && s === String(n) || Es(e, t, n));
}
function Js(e) {
  var t;
  return (t = e[Ua]) !== null && t !== void 0 ? t : e[Ua] = {
    [gd]: As(e).includes("-"),
    [bd]: E == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var kr = /* @__PURE__ */ new Map(), yd = /* @__PURE__ */ new Set();
function wd(e) {
  if (E) return yd;
  var t = da(e, "is"), n = t || As(e), i = kr.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && kr.set(n, i);
  for (var a, s = e, r = Element.prototype; r !== s; ) {
    a = uo(s);
    for (var l in a) a[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    s = bs(s);
  }
  return i;
}
function kd(e, t, n) {
  var i;
}
function ds(e, t) {
  return e === t || E != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function xr(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function xd(e, t) {
  if (E != null) return !0;
  var n = xr(e.srcset), i = xr(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (ds(n[r][0], a) || ds(a, n[r][0])));
}
function Fl(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Bc(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = Aa(e) ? Pa(s) : s, n(s), q !== null && i.add(q), await Vc(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (ee && e.defaultValue !== e.value || $i(t) == null && e.value) && (n(Aa(e) ? Pa(e.value) : e.value), q !== null && i.add(q)), Bs(() => {
    var a = t();
    e === document.activeElement && i.has(fe) || Aa(e) && a === Pa(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a != null ? a : "");
  });
}
function Aa(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Pa(e) {
  return e === "" ? null : +e;
}
var Ul, Un = /* @__PURE__ */ new WeakMap(), ta = /* @__PURE__ */ new WeakMap(), Ia = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakSet(), Xl = class {
  constructor(e) {
    xs(this, Sr), ne(this, Un, /* @__PURE__ */ new WeakMap()), ne(this, ta, void 0), ne(this, Ia, void 0), le(Ia, this, e);
  }
  observe(e, t) {
    var n = g(Un, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(Un, this).set(e, n), B(Sr, this, Sd).call(this).observe(e, g(Ia, this)), () => {
      var i = g(Un, this).get(e);
      i.delete(t), i.size === 0 && (g(Un, this).delete(e), g(ta, this).unobserve(e));
    };
  }
};
Ul = Xl;
function Sd() {
  var e;
  return (e = g(ta, this)) !== null && e !== void 0 ? e : le(ta, this, new ResizeObserver((t) => {
    for (var n of t) {
      Ul.entries.set(n.target, n);
      for (var i of g(Un, this).get(n.target) || []) i(n);
    }
  }));
}
se(Xl, "entries", /* @__PURE__ */ new WeakMap());
function La(e, t) {
  return e === t || (e == null ? void 0 : e[pi]) === t;
}
function ti(e = ks(), t, n, i) {
  var a = Ke.r, s = te;
  return Pc(() => {
    var r, l;
    return Bs(() => {
      r = l, l = (i == null ? void 0 : i()) || [], $i(() => {
        La(n(...l), e) || (t(e, ...l), r && La(n(...r), e) && t(null, ...r));
      });
    }), () => {
      let o = s;
      for (; o !== a && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const c = () => {
        l && La(n(...l), e) && t(null, ...l);
      }, d = o.teardown;
      o.teardown = () => {
        c(), d == null || d();
      };
    };
  }), e;
}
function Ql(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), Ln;
  const i = $i(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Wn = [];
function Td(e, t = Ln) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function a(l) {
    if (Fr(e, l) && (e = l, n)) {
      const o = !Wn.length;
      for (const c of i)
        c[1](), Wn.push(c, e);
      if (o) {
        for (let c = 0; c < Wn.length; c += 2) Wn[c][0](Wn[c + 1]);
        Wn.length = 0;
      }
    }
  }
  function s(l) {
    a(l(e));
  }
  function r(l, o = Ln) {
    const c = [l, o];
    return i.add(c), i.size === 1 && (n = t(a, s) || Ln), l(e), () => {
      i.delete(c), i.size === 0 && n && (n(), n = null);
    };
  }
  return {
    set: a,
    update: s,
    subscribe: r
  };
}
function Md(e) {
  let t;
  return Ql(e, (n) => t = n)(), t;
}
var Pi = !1, us = /* @__PURE__ */ Symbol("unmounted");
function $d(e, t, n) {
  var i;
  const a = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ Ms(void 0),
    unsubscribe: Ln
  };
  if (a.store !== e && !(us in n))
    if (a.unsubscribe(), a.store = e != null ? e : null, e == null)
      a.source.v = void 0, a.unsubscribe = Ln;
    else {
      var s = !0;
      a.unsubscribe = Ql(e, (r) => {
        s ? a.source.v = r : R(a.source, r);
      }), s = !1;
    }
  return e && us in n ? Md(e) : h(a.source);
}
function Ed() {
  const e = {};
  function t() {
    Ns(() => {
      for (var n in e) e[n].unsubscribe();
      ia(e, us, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Cd(e) {
  var t = Pi;
  try {
    return Pi = !1, [e(), Pi];
  } finally {
    Pi = t;
  }
}
function Ad(e, t, n, i) {
  var a = !la || (n & 2) !== 0, s = (n & 8) !== 0, r = (n & 16) !== 0, l = i, o = !0, c = void 0, d = () => {
    if (r && a) {
      var A;
      return (A = c) !== null && A !== void 0 || (c = /* @__PURE__ */ bi(i)), h(c);
    }
    return o && (o = !1, l = r ? $i(i) : i), l;
  };
  let f;
  if (s) {
    var p, m, b = pi in e || Vr in e;
    f = (p = (m = kn(e, t)) === null || m === void 0 ? void 0 : m.set) !== null && p !== void 0 ? p : b && t in e ? (A) => e[t] = A : void 0;
  }
  var k, v = !1;
  s ? [k, v] = Cd(() => e[t]) : k = e[t], k === void 0 && i !== void 0 && (k = d(), f && (a && Po(t), f(k)));
  var w;
  if (a ? w = () => {
    var A = e[t];
    return A === void 0 ? d() : (o = !0, A);
  } : w = () => {
    var A = e[t];
    return A !== void 0 && (l = void 0), A === void 0 ? l : A;
  }, a && (n & 4) === 0) return w;
  if (f) {
    var x = e.$$legacy;
    return (function(A, D) {
      return arguments.length > 0 ? ((!a || !D || x || v) && f(D ? w() : A), A) : w();
    });
  }
  var $ = !1, M = ((n & 1) !== 0 ? bi : Ss)(() => ($ = !1, w()));
  s && h(M);
  var S = te;
  return (function(A, D) {
    if (arguments.length > 0) {
      const O = D ? h(M) : a && s ? _t(A) : A;
      return R(M, O), $ = !0, l !== void 0 && (l = O), A;
    }
    return Mt && $ || (S.f & 16384) !== 0 ? M.v : h(M);
  });
}
function Pd(e) {
  return new Id(e);
}
var Cn = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap(), Id = class {
  constructor(e) {
    var t, n;
    ne(this, Cn, void 0), ne(this, Bt, void 0);
    var i = /* @__PURE__ */ new Map(), a = (l, o) => {
      var c = /* @__PURE__ */ Ms(o, !1, !1);
      return i.set(l, c), c;
    };
    const s = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(l, o) {
        var c;
        return h((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o)));
      },
      has(l, o) {
        var c;
        return o === Vr ? !0 : (h((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o))), Reflect.has(l, o));
      },
      set(l, o, c) {
        var d;
        return R((d = i.get(o)) !== null && d !== void 0 ? d : a(o, c), c), Reflect.set(l, o, c);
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
    le(Bt, this, e.hydrate ? ld(e.component, r) : Me(e.component, r)), !de && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Ts(), le(Cn, this, s.$$events);
    for (const l of Object.keys(g(Bt, this)))
      l === "$set" || l === "$destroy" || l === "$on" || ia(this, l, {
        get() {
          return g(Bt, this)[l];
        },
        set(o) {
          g(Bt, this)[l] = o;
        },
        enumerable: !0
      });
    g(Bt, this).$set = (l) => {
      Object.assign(s, l);
    }, g(Bt, this).$destroy = () => {
      od(g(Bt, this));
    };
  }
  $set(e) {
    g(Bt, this).$set(e);
  }
  $on(e, t) {
    g(Cn, this)[e] = g(Cn, this)[e] || [];
    const n = (...i) => t.call(this, ...i);
    return g(Cn, this)[e].push(n), () => {
      g(Cn, this)[e] = g(Cn, this)[e].filter((i) => i !== n);
    };
  }
  $destroy() {
    g(Bt, this).$destroy();
  }
}, Ld;
typeof HTMLElement == "function" && (Ld = class extends HTMLElement {
  constructor(e, t, n) {
    super(), se(this, "$$ctor", void 0), se(this, "$$s", void 0), se(this, "$$c", void 0), se(this, "$$cn", !1), se(this, "$$d", {}), se(this, "$$r", !1), se(this, "$$p_d", {}), se(this, "$$l", {}), se(this, "$$l_u", /* @__PURE__ */ new Map()), se(this, "$$me", void 0), se(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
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
          const s = hl("slot");
          i !== "default" && (s.name = i), G(a, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = Nd(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const a = this.$$g_p(i.name);
        a in this.$$d || (this.$$d[a] = Na(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = Pd({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = Cc(() => {
        Bs(() => {
          this.$$r = !0;
          for (const a of Qs(this.$$c)) {
            var i;
            if (!(!((i = this.$$p_d[a]) === null || i === void 0) && i.reflect)) continue;
            this.$$d[a] = this.$$c[a];
            const s = Na(a, this.$$d[a], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Na(e, n, this.$$p_d, "toProp"), (i = this.$$c) === null || i === void 0 || i.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Qs(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Na(e, t, n, i) {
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
function Nd(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
pc();
if (typeof window != "undefined") {
  var Tr, Ba, Mr, Ka;
  ((Ba = (Tr = (Ka = (Mr = globalThis).__svelte) !== null && Ka !== void 0 ? Ka : Mr.__svelte = {}).v) !== null && Ba !== void 0 ? Ba : Tr.v = /* @__PURE__ */ new Set()).add("5");
}
var $r = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, Bd = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, Er = [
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
    run: () => Bd("#toggle-search")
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
    run: () => $r("#btn-migrate-sqlite")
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
    run: () => $r("#tts-open-btn")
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
function Kd(e) {
  const t = e.trim().toLowerCase();
  return t ? Er.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : Er;
}
var Od = /* @__PURE__ */ J('<span class="cp-hint svelte-43etrz"> </span>'), Rd = /* @__PURE__ */ J('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Gd = /* @__PURE__ */ J('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), qd = /* @__PURE__ */ J('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Dd(e, t) {
  cn(t, !0);
  let n = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re(""), a = /* @__PURE__ */ re(0), s = /* @__PURE__ */ re(void 0);
  const r = /* @__PURE__ */ Ot(() => Kd(h(i)));
  function l() {
    R(n, !0), R(i, ""), R(a, 0), queueMicrotask(() => {
      var b;
      return (b = h(s)) === null || b === void 0 ? void 0 : b.focus();
    });
  }
  function o() {
    R(n, !1);
  }
  function c(b) {
    const k = h(r)[b];
    if (k) {
      o();
      try {
        k.run();
      } catch (v) {
        console.warn("[CommandPalette] command failed:", v);
      }
    }
  }
  function d(b) {
    if ((b.ctrlKey || b.metaKey) && (b.key === "k" || b.key === "K")) {
      b.preventDefault(), h(n) ? o() : l();
      return;
    }
    h(n) && (b.key === "Escape" ? (b.preventDefault(), o()) : b.key === "ArrowDown" ? (b.preventDefault(), R(a, (h(a) + 1) % Math.max(h(r).length, 1))) : b.key === "ArrowUp" ? (b.preventDefault(), R(a, (h(a) - 1 + Math.max(h(r).length, 1)) % Math.max(h(r).length, 1))) : b.key === "Enter" && (b.preventDefault(), c(h(a))));
  }
  De(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var f = ha(), p = Qe(f), m = (b) => {
    var k = qd(), v = y(k), w = u(v, 2), x = y(w);
    ea(x), ti(x, (M) => R(s, M), () => h(s));
    var $ = u(x, 2);
    sn($, 23, () => h(r), (M) => M.id, (M, S, A) => {
      var D = Rd(), O = y(D);
      let Q;
      var ue = y(O), ve = me(ue, !0), _e = u(ue, 2), Y = (T) => {
        var L = Od(), xe = me(L, !0);
        ke(() => pe(xe, h(S).keywords)), G(T, L);
      };
      Ge(_e, (T) => {
        h(S).keywords && T(Y);
      }), _(O), _(D), ke(() => {
        Q = mt(O, 1, "cp-item svelte-43etrz", null, Q, { active: h(A) === h(a) }), qe(O, "aria-selected", h(A) === h(a)), pe(ve, h(S).title);
      }), Dl("mouseenter", O, () => R(a, h(A), !0)), H("click", O, () => c(h(A))), G(M, D);
    }, (M) => {
      var S = Gd();
      G(M, S);
    }), _($), U(2), _(w), _(k), H("click", v, o), H("input", x, () => R(a, 0)), Fl(x, () => h(i), (M) => R(i, M)), G(b, k);
  };
  Ge(p, (b) => {
    h(n) && b(m);
  }), G(e, f), dn();
}
fn(["click", "input"]);
var zs = Td([]), Hd = 0;
function Cr(e, t, n) {
  return new Promise((i) => {
    zs.update((a) => [...a, {
      id: ++Hd,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function jd(e) {
  zs.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var Jd = /* @__PURE__ */ J('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), zd = /* @__PURE__ */ J('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Vd = /* @__PURE__ */ J('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function Wd(e, t) {
  cn(t, !0);
  const n = () => $d(zs, "$confirmQueue", i), [i, a] = Ed();
  let s = /* @__PURE__ */ re(""), r = /* @__PURE__ */ re(void 0), l = /* @__PURE__ */ re(void 0), o = /* @__PURE__ */ re(void 0), c = null;
  const d = /* @__PURE__ */ Ot(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), f = /* @__PURE__ */ Ot(() => {
    var S;
    return ((S = h(d)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function p(S) {
    jd(S), R(s, "");
  }
  function m() {
    h(d) && p(h(f) ? h(s) : !0);
  }
  function b() {
    h(d) && p(h(f) ? null : !1);
  }
  De(() => {
    const S = h(d), A = h(l);
    if (A) {
      if (!S) {
        if (c = null, A.open) {
          const O = window.__jarvisCloseModalDialog;
          typeof O == "function" ? O(A) : A.close();
        }
        return;
      }
      if (!A.open) {
        const O = window.__jarvisOpenModalDialog;
        typeof O == "function" ? O(A) : typeof A.showModal == "function" ? A.showModal() : A.setAttribute("open", "");
      }
      if (c !== S.id)
        if (c = S.id, S.type === "prompt") {
          var D;
          R(s, (D = S.defaultValue) !== null && D !== void 0 ? D : "", !0), queueMicrotask(() => {
            var O, Q;
            (O = h(r)) === null || O === void 0 || O.focus(), (Q = h(r)) === null || Q === void 0 || Q.select();
          });
        } else queueMicrotask(() => {
          var O;
          return (O = h(o)) === null || O === void 0 ? void 0 : O.focus();
        });
    }
  }), De(() => {
    const S = h(l);
    if (!(!S || !h(d)))
      return S.__jarvisCloseHandler = b, () => {
        S.__jarvisCloseHandler === b && (S.__jarvisCloseHandler = null);
      };
  });
  function k(S) {
    S.preventDefault(), b();
  }
  function v(S) {
    S.target === h(l) && b();
  }
  function w(S) {
    S.key === "Enter" ? (S.preventDefault(), m()) : S.key === "Escape" && (S.preventDefault(), b());
  }
  var x = Vd(), $ = y(x), M = (S) => {
    var A = zd(), D = y(A), O = me(D, !0), Q = u(D, 2), ue = (T) => {
      var L = Jd();
      ea(L), ti(L, (xe) => R(r, xe), () => h(r)), Fl(L, () => h(s), (xe) => R(s, xe)), G(T, L);
    };
    Ge(Q, (T) => {
      h(f) && T(ue);
    });
    var ve = u(Q, 2), _e = y(ve), Y = u(_e, 2);
    ti(Y, (T) => R(o, T), () => h(o)), _(ve), _(A), ke(() => pe(O, h(d).message)), H("click", _e, b), H("click", Y, m), G(S, A);
  };
  Ge($, (S) => {
    h(d) && S(M);
  }), _(x), ti(x, (S) => R(l, S), () => h(l)), ke(() => {
    var S;
    return qe(x, "aria-label", ((S = h(d)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), Dl("cancel", x, k), H("click", x, v), H("keydown", x, w), G(e, x), dn(), a();
}
fn(["click", "keydown"]);
var Fd = /* @__PURE__ */ J("<!> <!> <!>", 1);
function Ud(e) {
  var t = Fd(), n = Qe(t);
  var i = u(n, 2);
  Dd(i, {});
  var a = u(i, 2);
  Wd(a, {}), G(e, t);
}
var Vs = "jarvis_agent_traces", Ws = [
  Vs,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Xd = 2592e6, Qd = /* @__PURE__ */ new Set([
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
]), Yd = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Xn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Yd)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
function Fs() {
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
function Zd(e) {
  return Qd.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function vs(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Xn(e);
  if (Array.isArray(e)) return e.map((n) => vs(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, a] of Object.entries(e))
      Zd(i) || (n[i] = vs(a, t + 1));
    return n;
  }
  return e;
}
function eu(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Xn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Xn(String(e.tool))), e.result != null && (t.result = Xn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = vs(e.args)), e.model != null && (t.model = Xn(String(e.model))), e.sessionId != null && (t.sessionId = Xn(String(e.sessionId))), t;
}
function tu(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Yl(e, t = Date.now()) {
  const n = t - Xd, i = e.filter(tu).map(eu).filter(Boolean).filter((a) => !Number.isFinite(a.ts) || a.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function nu() {
  const e = Fs();
  if (!e) return [];
  for (const t of Ws) try {
    const n = e.getItem(t);
    if (n == null) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch (s) {
      continue;
    }
    if (!Array.isArray(i)) return [];
    const a = Yl(i);
    try {
      e.setItem(Vs, JSON.stringify(a));
    } catch (s) {
    }
    return a;
  } catch (n) {
    return [];
  }
  return [];
}
function iu(e) {
  const t = Fs(), n = Yl(Array.isArray(e) ? e : []);
  if (t) try {
    const i = JSON.stringify(n);
    t.setItem(Vs, i);
    for (const a of Ws) try {
      t.setItem(a, i);
    } catch (s) {
    }
  } catch (i) {
  }
  return n;
}
function au() {
  const e = Fs();
  if (e) for (const t of Ws) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var ps = 280, fs = 560, Zl = 360, Ar = "jarvis_side_panel_width", Pr = "jarvis_side_panel_open", hs = /* @__PURE__ */ new Set();
function su(e, t, n, i) {
  try {
    const a = Number(localStorage.getItem(e));
    if (Number.isFinite(a) && a >= n && a <= i) return a;
  } catch (a) {
  }
  return t;
}
function ru(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function lu() {
  const e = _t({
    rightPanelOpen: ru(Pr, !1),
    rightPanelWidth: su(Ar, Zl, ps, fs),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: nu()
  }), t = () => {
    const i = { ...e };
    hs.forEach((a) => {
      try {
        a(i);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(Ar, String(e.rightPanelWidth)), localStorage.setItem(Pr, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(fs, Math.max(ps, Math.round(i))), n(), t();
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
        iu(e.agentTrace);
      } catch (a) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        au();
      } catch (i) {
      }
      t();
    }
  };
}
var be = lu();
function eo(e) {
  return hs.add(e), () => hs.delete(e);
}
function ou() {
  return { ...be.state };
}
var cu = {
  min: ps,
  max: fs,
  default: Zl
}, du = /* @__PURE__ */ J("<span>Dừng</span> 🛑", 1), uu = /* @__PURE__ */ J('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), vu = /* @__PURE__ */ J('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function pu(e, t) {
  cn(t, !0);
  let n = /* @__PURE__ */ re(null), i = /* @__PURE__ */ Ot(() => be.state.composerSending);
  function a() {
    const v = h(n);
    v && (v.style.height = "auto", v.style.height = Math.min(v.scrollHeight, 150) + "px");
  }
  function s() {
    var v, w;
    const x = h(n);
    if (x) {
      try {
        localStorage.setItem("jarvis_draft", x.value);
      } catch ($) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }
  function r(v) {
    const w = h(n);
    if (w && v.key === "Enter") {
      var x, $;
      const A = w.value.trim();
      if (A.startsWith("/") && (!((x = ($ = window).executeChatSlashCommand) === null || x === void 0) && x.call($, A))) {
        var M, S;
        v.preventDefault(), w.value = "", w.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch (D) {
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
  De(() => {
    var v, w;
    if (h(n)) {
      try {
        h(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (x) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }), De(() => {
    const v = (w) => {
      const x = w.detail;
      typeof x != "string" || !h(n) || (h(n).value = x, h(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), De(() => {
    const v = () => {
      var w, x;
      if (h(n)) {
        h(n).value = "", h(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch ($) {
        }
        (w = (x = window).updateTokenCount) === null || w === void 0 || w.call(x);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = vu(), d = y(c);
  ti(d, (v) => R(n, v), () => h(n));
  var f = u(d, 2);
  let p;
  var m = y(f), b = (v) => {
    var w = du();
    U(), G(v, w);
  }, k = (v) => {
    var w = uu();
    U(2), G(v, w);
  };
  Ge(m, (v) => {
    h(i) ? v(b) : v(k, -1);
  }), _(f), _(c), ke(() => p = mt(f, 1, "svelte-1wgvafh", null, p, { "send-danger": h(i) })), H("input", d, s), H("keydown", d, r), H("click", f, l), G(e, c), dn();
}
fn([
  "input",
  "keydown",
  "click"
]);
var fu = /* @__PURE__ */ J('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), hu = /* @__PURE__ */ J('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), gu = /* @__PURE__ */ J('<div class="citation-source-meta"> </div>'), bu = /* @__PURE__ */ J('<pre class="citation-source-passage"> </pre>'), mu = /* @__PURE__ */ J('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), _u = /* @__PURE__ */ J('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), yu = /* @__PURE__ */ J('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), wu = /* @__PURE__ */ J('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), ku = /* @__PURE__ */ J(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), xu = /* @__PURE__ */ J('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Ir = /* @__PURE__ */ J("<li><code> </code> </li>"), Su = /* @__PURE__ */ J('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Tu = /* @__PURE__ */ J('<div class="agent-result"> </div>'), Mu = /* @__PURE__ */ J('<button class="link-btn">xoá</button>'), $u = /* @__PURE__ */ J('<li class="muted">Chưa có bước nào.</li>'), Eu = /* @__PURE__ */ J(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Cu = /* @__PURE__ */ J('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function Au(e, t) {
  cn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(!1), r = /* @__PURE__ */ re(null), l = /* @__PURE__ */ re(_t([])), o = /* @__PURE__ */ re("(12*8+5)/2"), c = /* @__PURE__ */ re(0), d = /* @__PURE__ */ re(""), f = /* @__PURE__ */ re(!1), p = /* @__PURE__ */ re(""), m = /* @__PURE__ */ re(""), b = /* @__PURE__ */ re(""), k = /* @__PURE__ */ re(null);
  const v = /* @__PURE__ */ Ot(() => be.state.panelTab), w = /* @__PURE__ */ Ot(() => be.state.agentTrace), x = /* @__PURE__ */ Ot(() => $(h(m)));
  function $(I) {
    const j = String(I || "").trim();
    return j ? /^<!doctype\s+html/i.test(j) || /^<html[\s>]/i.test(j) ? j : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + j.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  De(() => {
    const I = () => {
      try {
        var j, z;
        R(f, !!(!((j = window.JarvisAgentChat) === null || j === void 0 || (z = j.isEnabled) === null || z === void 0) && z.call(j)));
      } catch (ye) {
        R(f, !1);
      }
    };
    return I(), window.addEventListener("jarvis:agent-mode", I), () => window.removeEventListener("jarvis:agent-mode", I);
  });
  function M(I) {
    var j, z, ye, Le;
    const Ee = I.currentTarget.checked;
    (j = window.JarvisAgentChat) === null || j === void 0 || (z = j.setEnabled) === null || z === void 0 || z.call(j, Ee), R(f, !!(!((ye = window.JarvisAgentChat) === null || ye === void 0 || (Le = ye.isEnabled) === null || Le === void 0) && Le.call(ye)));
  }
  De(() => {
    try {
      R(a, localStorage.getItem(n) || "", !0);
    } catch (I) {
    }
  });
  const S = /* @__PURE__ */ Ot(() => h(a).trim() ? h(a).trim().split(/\s+/).length : 0);
  function A(I) {
    R(a, I.currentTarget.value, !0);
    try {
      localStorage.setItem(n, h(a));
    } catch (j) {
    }
  }
  function D() {
    const I = h(a).trim();
    I && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: I }));
  }
  function O() {
    R(a, "");
    try {
      localStorage.removeItem(n);
    } catch (I) {
    }
  }
  De(() => {
    try {
      const I = localStorage.getItem(i) || "";
      I && (R(p, I, !0), R(m, I, !0));
    } catch (I) {
    }
  }), De(() => {
    const I = (j) => {
      const z = j.detail, ye = typeof z == "string" ? z : z && typeof z == "object" && (z.html || z.code) || "";
      if (!(typeof ye != "string" || !ye.trim())) {
        R(k, null), R(p, ye, !0), R(m, ye, !0), R(b, typeof z == "object" && z && z.title ? String(z.title) : "", !0);
        try {
          localStorage.setItem(i, ye);
        } catch (Le) {
        }
        be.setPanelTab("preview"), be.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", I), () => window.removeEventListener("jarvis:artifact-open", I);
  }), De(() => {
    const I = (j) => {
      const z = j.detail;
      !z || typeof z != "object" || (R(k, {
        index: Number(z.index) || 1,
        kind: z.kind === "web" ? "web" : "rag",
        title: String(z.title || "Nguồn"),
        url: String(z.url || ""),
        passage: String(z.passage || ""),
        source: String(z.source || "")
      }, !0), be.setPanelTab("preview"), be.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", I), () => window.removeEventListener("jarvis:citation-open", I);
  });
  function Q() {
    R(k, null);
  }
  function ue(I) {
    R(p, I.currentTarget.value, !0);
    try {
      h(p) ? localStorage.setItem(i, h(p)) : localStorage.removeItem(i);
    } catch (j) {
    }
  }
  function ve() {
    R(m, h(p).trim(), !0);
    try {
      h(m) ? localStorage.setItem(i, h(m)) : localStorage.removeItem(i);
    } catch (I) {
    }
  }
  function _e() {
    R(p, ""), R(m, ""), R(b, "");
    try {
      localStorage.removeItem(i);
    } catch (I) {
    }
  }
  function Y() {
    const I = window.JarvisAgent;
    if (!I) {
      R(l, [], !0), R(c, 0);
      return;
    }
    try {
      var j, z;
      R(l, ((j = I.listTools) === null || j === void 0 ? void 0 : j.call(I)) || [], !0), R(c, (((z = I.mcpServers) === null || z === void 0 ? void 0 : z.call(I)) || []).length, !0);
    } catch (ye) {
      R(l, [], !0), R(c, 0);
    }
  }
  De(() => {
    h(v) === "agent" && Y();
  });
  async function T() {
    const I = window.JarvisAgent;
    if (!I) {
      R(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    R(d, "…");
    const j = await I.runTool("calculate", { expression: h(o) });
    R(d, j.ok ? `= ${j.result.value}` : `Lỗi: ${j.error}`, !0), be.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: h(o) },
      result: h(d),
      ok: !!j.ok
    });
  }
  function L() {
    be.clearAgentTrace();
  }
  function xe(I) {
    I.preventDefault(), R(s, !0), I.currentTarget.setPointerCapture(I.pointerId);
  }
  function it(I) {
    if (!h(s) || !h(r)) return;
    const j = h(r).parentElement;
    j && be.setRightPanelWidth(j.getBoundingClientRect().right - I.clientX);
  }
  function ht(I) {
    var j, z;
    R(s, !1), (j = (z = I.currentTarget).releasePointerCapture) === null || j === void 0 || j.call(z, I.pointerId);
  }
  var Ie = Cu();
  mt(Ie, 1, "side-panel", null, {}, { open });
  var he = y(Ie);
  let $t;
  var Et = u(he, 2), hn = y(Et), Ct = y(hn);
  let Mn;
  var At = u(Ct, 2);
  let Pt;
  var It = u(At, 2);
  let Wt;
  _(hn);
  var gn = u(hn, 2);
  _(Et);
  var Ft = u(Et, 2), bn = (I) => {
    var j = fu(), z = Qe(j);
    dr(z);
    var ye = u(z, 2), Le = y(ye), Ee = me(Le), Ne = u(Le, 2), Oe = y(Ne), Je = u(Oe, 2);
    _(Ne), _(ye), ke(() => {
      var ze;
      Ca(z, h(a)), pe(Ee, `${(ze = h(S)) !== null && ze !== void 0 ? ze : ""} từ`);
    }), H("input", z, A), H("click", Oe, D), H("click", Je, O), G(I, j);
  }, Ut = (I) => {
    var j = ha(), z = Qe(j), ye = (Ee) => {
      var Ne = yu(), Oe = y(Ne), Je = y(Oe), ze = me(Je), ct = u(Je, 2), C = y(ct), P = (ce) => {
        var ge = hu();
        ke(() => qe(ge, "href", h(k).url)), G(ce, ge);
      };
      Ge(C, (ce) => {
        h(k).url && ce(P);
      });
      var F = u(C, 2);
      _(ct), _(Oe);
      var N = u(Oe, 2), K = y(N), W = me(K, !0), Se = u(K, 2), Ye = (ce) => {
        var ge = gu(), st = me(ge, !0);
        ke(() => pe(st, h(k).source)), G(ce, ge);
      };
      Ge(Se, (ce) => {
        h(k).source && ce(Ye);
      });
      var Te = u(Se, 2), Ve = (ce) => {
        var ge = bu(), st = me(ge, !0);
        ke(() => pe(st, h(k).passage)), G(ce, ge);
      }, at = (ce) => {
        var ge = mu();
        G(ce, ge);
      };
      Ge(Te, (ce) => {
        h(k).passage ? ce(Ve) : h(k).url || ce(at, 1);
      });
      var Lt = u(Te, 2), Nt = (ce) => {
        var ge = _u(), st = me(ge, !0);
        ke(() => {
          qe(ge, "href", h(k).url), pe(st, h(k).url);
        }), G(ce, ge);
      };
      Ge(Lt, (ce) => {
        h(k).url && ce(Nt);
      }), _(N), _(Ne), ke(() => {
        var ce;
        pe(ze, `🔗 Nguồn [${(ce = h(k).index) !== null && ce !== void 0 ? ce : ""}]`), pe(W, h(k).title);
      }), H("click", F, Q), G(Ee, Ne);
    }, Le = (Ee) => {
      var Ne = xu(), Oe = y(Ne), Je = u(y(Oe), 2), ze = y(Je), ct = u(ze, 2);
      _(Je), _(Oe);
      var C = u(Oe, 2);
      dr(C);
      var P = u(C, 2), F = (K) => {
        var W = wu(), Se = me(W);
        ke(() => {
          qe(Se, "title", h(b) || "Xem trước artifact"), qe(Se, "srcdoc", h(x));
        }), G(K, W);
      }, N = (K) => {
        var W = ku();
        G(K, W);
      };
      Ge(P, (K) => {
        h(m) ? K(F) : K(N, -1);
      }), _(Ne), ke(() => Ca(C, h(p))), H("click", ze, ve), H("click", ct, _e), H("input", C, ue), H("keydown", C, (K) => {
        (K.ctrlKey || K.metaKey) && K.key === "Enter" && (K.preventDefault(), ve());
      }), G(Ee, Ne);
    };
    Ge(z, (Ee) => {
      h(k) ? Ee(ye) : Ee(Le, -1);
    }), G(I, j);
  }, Xt = (I) => {
    var j = Eu(), z = y(j), ye = y(z), Le = y(ye);
    ea(Le), U(2), _(ye), U(2), _(z);
    var Ee = u(z, 2), Ne = y(Ee), Oe = me(Ne), Je = u(Ne, 2), ze = y(Je);
    sn(ze, 17, () => h(l), (Z) => Z.name, (Z, we) => {
      var Ce = Ir(), Qt = y(Ce), mn = me(Qt, !0), $n = u(Qt);
      _(Ce), ke(() => {
        var Yt;
        pe(mn, h(we).name), pe($n, ` — ${(Yt = h(we).description) !== null && Yt !== void 0 ? Yt : ""}`);
      }), G(Z, Ce);
    });
    var ct = u(ze, 2), C = (Z) => {
      var we = Su();
      G(Z, we);
    };
    Ge(ct, (Z) => {
      h(l).length === 0 && Z(C);
    }), _(Je), _(Ee);
    var P = u(Ee, 2), F = u(y(P), 2), N = y(F);
    ea(N);
    var K = u(N, 2);
    _(F);
    var W = u(F, 2), Se = (Z) => {
      var we = Tu(), Ce = me(we, !0);
      ke(() => pe(Ce, h(d))), G(Z, we);
    };
    Ge(W, (Z) => {
      h(d) && Z(Se);
    }), _(P);
    var Ye = u(P, 2), Te = y(Ye), Ve = y(Te), at = u(Ve), Lt = (Z) => {
      var we = Mu();
      H("click", we, L), G(Z, we);
    };
    Ge(at, (Z) => {
      h(w).length && Z(Lt);
    }), _(Te);
    var Nt = u(Te, 2), ce = y(Nt);
    sn(ce, 17, () => h(w), Vl, (Z, we) => {
      var Ce = Ir();
      let Qt;
      var mn = y(Ce), $n = me(mn, !0), Yt = u(mn);
      _(Ce), ke((Jn) => {
        Qt = mt(Ce, 1, "", null, Qt, { err: h(we).ok === !1 }), pe($n, h(we).tool || h(we).step), pe(Yt, ` → ${Jn != null ? Jn : ""}`);
      }, [() => String(h(we).result).slice(0, 120)]), G(Z, Ce);
    });
    var ge = u(ce, 2), st = (Z) => {
      var we = $u();
      G(Z, we);
    };
    Ge(ge, (Z) => {
      h(w).length === 0 && Z(st);
    }), _(Nt), _(Ye), _(j), ke(() => {
      var Z, we, Ce;
      _d(Le, h(f)), pe(Oe, `Tool đã đăng ký (${(Z = h(l).length) !== null && Z !== void 0 ? Z : ""}) · MCP server: ${(we = h(c)) !== null && we !== void 0 ? we : ""}`), Ca(N, h(o)), pe(Ve, `Trace (${(Ce = h(w).length) !== null && Ce !== void 0 ? Ce : ""}) `);
    }), H("change", Le, M), H("input", N, (Z) => R(o, Z.currentTarget.value, !0)), H("keydown", N, (Z) => Z.key === "Enter" && T()), H("click", K, T), G(I, j);
  };
  Ge(Ft, (I) => {
    h(v) === "notes" ? I(bn) : h(v) === "preview" ? I(Ut, 1) : I(Xt, -1);
  }), _(Ie), ti(Ie, (I) => R(r, I), () => h(r)), ke(() => {
    var I;
    $t = mt(he, 1, "panel-resize-handle", null, $t, { dragging: h(s) }), qe(he, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(I = cu.min) !== null && I !== void 0 ? I : ""}px)`), Mn = mt(Ct, 1, "panel-tab", null, Mn, { active: h(v) === "notes" }), qe(Ct, "aria-selected", h(v) === "notes"), Pt = mt(At, 1, "panel-tab", null, Pt, { active: h(v) === "agent" }), qe(At, "aria-selected", h(v) === "agent"), Wt = mt(It, 1, "panel-tab", null, Wt, { active: h(v) === "preview" }), qe(It, "aria-selected", h(v) === "preview");
  }), H("pointerdown", he, xe), H("pointermove", he, it), H("pointerup", he, ht), H("click", Ct, () => be.setPanelTab("notes")), H("click", At, () => be.setPanelTab("agent")), H("click", It, () => be.setPanelTab("preview")), H("click", gn, () => be.setRightPanelOpen(!1)), G(e, Ie), dn();
}
fn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown",
  "change"
]);
var Pu = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function Iu() {
  return _t({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var Ue = Iu();
function Lu(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return Oo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Lr(e, t) {
  e === "sessions" ? Ue.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? Ue.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? Ue.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? Ue.activeId = t != null ? t : null : e === "sessionFilter" && (Ue.sessionFilter = t == null ? "" : String(t));
}
function Nu() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of Pu) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => Ue[t],
        set: (n) => Lr(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: Ue,
      snapshot: Lu,
      get: (t) => Ue[t],
      set: (t, n) => Lr(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Bu = /* @__PURE__ */ J("<option>(Không có phiên khớp)</option>"), Ku = /* @__PURE__ */ J("<option> </option>"), Ou = /* @__PURE__ */ J("<span> </span>"), Ru = /* @__PURE__ */ J('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Gu = /* @__PURE__ */ J('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), qu = /* @__PURE__ */ J('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" tabindex="-1" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function Du(e, t) {
  cn(t, !0);
  let n = /* @__PURE__ */ re(null), i = /* @__PURE__ */ re(!1), a = /* @__PURE__ */ re(_t([])), s = /* @__PURE__ */ re("Đang tải…");
  function r(C) {
    const P = [], F = window;
    let N = null;
    try {
      var K;
      N = ((K = F.getModelMeta) === null || K === void 0 || (K = K.call(F, C)) === null || K === void 0 ? void 0 : K.model) || null;
    } catch (Te) {
      N = null;
    }
    const W = String(C || "").toLowerCase();
    ((Array.isArray(N == null ? void 0 : N.inputModalities) ? N.inputModalities : []).includes("image") || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(W)) && P.push({
      text: "Vision",
      cls: "b-vision"
    });
    const Se = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), Ye = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(W);
    return (Se || Ye) && P.push({
      text: "Reasoning",
      cls: "b-reason"
    }), /(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(W) && P.push({
      text: "Fast",
      cls: "b-fast"
    }), P.slice(0, 3);
  }
  function l() {
    try {
      let P = 0;
      for (let F = 1; F <= 10; F++) {
        var C;
        (((C = window.localStorage) === null || C === void 0 ? void 0 : C.getItem(`jarvis_api_${F}`)) || "").trim() && P++;
      }
      return P;
    } catch (P) {
      return 0;
    }
  }
  function o() {
    const C = h(n);
    if (!C) return;
    const P = C.options[C.selectedIndex];
    R(s, P ? P.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const C = h(n);
    if (!C) return;
    const P = [], F = (N, K) => ({
      value: N.value,
      label: N.textContent.trim(),
      provider: K,
      badges: r(N.value)
    });
    Array.from(C.children).forEach((N) => {
      if (N.tagName === "OPTGROUP") {
        const K = N, W = Array.from(K.querySelectorAll("option")).map((Se) => F(Se, Se.dataset.provider || ""));
        P.push({
          label: K.label.replace(/^[^\p{L}\p{N}]+/u, "").trim() || K.label,
          count: W.length,
          items: W
        });
      } else if (N.tagName === "OPTION") {
        const K = N;
        let W = P.find((Se) => Se.label === "Khác");
        W || (W = {
          label: "Khác",
          count: 0,
          items: []
        }, P.push(W)), W.items.push(F(K, K.dataset.provider || "")), W.count = W.items.length;
      }
    }), R(a, P, !0), o();
  }
  function d(C, P) {
    return C ? String(C.name || "").toLowerCase().includes(P) ? !0 : (C.his || []).some((F) => String(F.model || "").toLowerCase().includes(P) ? !0 : String(F.text || "").toLowerCase().includes(P)) : !1;
  }
  const f = /* @__PURE__ */ Ot(() => {
    const C = (Ue.sessionFilter || "").trim().toLowerCase(), P = Ue.sessions || [];
    let F = P;
    if (C) {
      const N = P.filter((W) => d(W, C)), K = P.find((W) => W.id === Ue.activeId);
      F = K && !N.includes(K) ? [K, ...N] : N;
    }
    return F.map((N) => {
      var K, W;
      const Se = N.pinned ? "📌 " : N.color ? "● " : "";
      return {
        id: String((K = N.id) !== null && K !== void 0 ? K : ""),
        label: `${Se}${(W = N.name) !== null && W !== void 0 ? W : ""}`
      };
    });
  }), p = /* @__PURE__ */ Ot(() => {
    const C = Ue.sessions.find((N) => N.id === Ue.activeId), P = window.apiKeys, F = (C == null ? void 0 : C.engine) === "interactions" && (C != null && C.assignedApiKey) ? ` • 🔒 Ghim Key ${(Array.isArray(P) ? P.indexOf(C.assignedApiKey) : -1) + 1}` : "";
    return `${Ue.chatHistory.length} tin nhắn${F}`;
  });
  De(() => {
    const C = Ue.activeId, P = document.getElementById("session-select");
    P && C && P.value !== C && (P.value = C);
  }), De(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function m(C, P) {
    const F = h(n);
    if (!F) return;
    const N = Array.from(F.options), K = N.find((W) => W.value === C && (!P || W.dataset.provider === P)) || N.find((W) => W.value === C);
    K && (F.selectedIndex = N.indexOf(K), F.dispatchEvent(new Event("change", { bubbles: !0 })), o(), k(), typeof window.renderKeyPoolMenu == "function" && window.renderKeyPoolMenu());
  }
  function b() {
    R(i, !0), c();
  }
  function k() {
    R(i, !1);
  }
  function v() {
    h(i) ? k() : b();
  }
  function w(C) {
    C.key === "Escape" && (C.preventDefault(), k());
  }
  De(() => {
    let C = null, P = 0, F = !1;
    const N = () => {
      if (F) return;
      const K = document.getElementById("model-select");
      if (!K) {
        P++ < 50 && setTimeout(N, 100);
        return;
      }
      R(n, K, !0), c(), C = new MutationObserver(() => c()), C.observe(K, {
        childList: !0,
        subtree: !0
      }), K.addEventListener("change", o);
    };
    return N(), () => {
      F = !0, C && C.disconnect();
      const K = document.getElementById("model-select");
      K && K.removeEventListener("change", o);
    };
  }), De(() => {
    if (!h(i)) return;
    const C = (P) => {
      const F = document.getElementById("model-picker");
      F && !F.contains(P.target) && k();
    };
    return document.addEventListener("click", C, !0), () => document.removeEventListener("click", C, !0);
  });
  var x = qu(), $ = u(y(x), 2), M = u(y($), 2), S = u(y(M), 2), A = y(S), D = (C) => {
    var P = Bu();
    P.value = P.__value = "", G(C, P);
  }, O = (C) => {
    var P = ha(), F = Qe(P);
    sn(F, 17, () => h(f), (N) => N.id, (N, K) => {
      var W = Ku(), Se = me(W, !0), Ye = {};
      ke(() => {
        if (hd(W, h(K).id === Ue.activeId), pe(Se, h(K).label), Ye !== (Ye = h(K).id)) {
          var Te;
          W.value = (Te = W.__value = Ye) !== null && Te !== void 0 ? Te : "";
        }
      }), G(N, W);
    }), G(C, P);
  };
  Ge(A, (C) => {
    h(f).length === 0 ? C(D) : C(O, -1);
  }), _(S);
  var Q = u(S, 4), ue = u(y(Q), 4), ve = y(ue), _e = y(ve);
  _e.value = _e.__value = "tavily";
  var Y = u(_e);
  Y.value = Y.__value = "serper", _(ve), _(ue), U(12), _(Q);
  var T = u(Q, 2), L = u(T, 2), xe = u(y(L), 4), it = y(xe), ht = me(it, !0);
  U(2), _(xe);
  var Ie = u(xe, 2);
  let he;
  var $t = y(Ie), Et = y($t), hn = me(Et), Ct = u(Et, 2), Mn = me(Ct);
  _($t);
  var At = u($t, 2);
  sn(At, 21, () => h(a), (C) => C.label, (C, P) => {
    var F = Gu(), N = Qe(F), K = y(N), W = u(K), Se = me(W);
    _(N);
    var Ye = u(N, 2);
    sn(Ye, 17, () => h(P).items, (Te) => Te.provider + "::" + Te.value, (Te, Ve) => {
      var at = Ru(), Lt = y(at), Nt = me(Lt, !0), ce = u(Lt, 2);
      sn(ce, 21, () => h(Ve).badges, (ge) => ge.text, (ge, st) => {
        var Z = Ou(), we = me(Z, !0);
        ke(() => {
          var Ce;
          mt(Z, 1, `mbadge ${(Ce = h(st).cls) !== null && Ce !== void 0 ? Ce : ""}`), pe(we, h(st).text);
        }), G(ge, Z);
      }), _(ce), _(at), ke(() => {
        var ge;
        qe(at, "aria-selected", h(Ve).value === ((ge = h(n)) === null || ge === void 0 ? void 0 : ge.value)), pe(Nt, h(Ve).label);
      }), H("click", at, () => m(h(Ve).value, h(Ve).provider)), G(Te, at);
    }), ke(() => {
      var Te, Ve;
      pe(K, `${(Te = h(P).label) !== null && Te !== void 0 ? Te : ""} `), pe(Se, `(${(Ve = h(P).items.length) !== null && Ve !== void 0 ? Ve : ""})`);
    }), G(C, F);
  }), _(At), _(Ie), _(L);
  var Pt = u(L, 2), It = u(y(Pt), 2), Wt = y(It);
  Wt.value = Wt.__value = "stream";
  var gn = u(Wt);
  gn.value = gn.__value = "interactions", _(It), _(Pt);
  var Ft = u(Pt, 2), bn = u(y(Ft), 2), Ut = y(bn);
  Ut.value = Ut.__value = "minimal";
  var Xt = u(Ut);
  Xt.value = Xt.__value = "low";
  var I = u(Xt);
  I.value = I.__value = "medium";
  var j = u(I);
  j.value = j.__value = "high", _(bn), _(Ft);
  var z = u(Ft, 2), ye = u(y(z), 2), Le = y(ye);
  Le.value = Le.__value = "auto", _(ye), U(2), _(z), U(6), _(M), _($);
  var Ee = u($, 2), Ne = y(Ee), Oe = me(Ne, !0), Je = u(Ne, 2), ze = y(Je), ct = u(ze, 2);
  U(2), _(Je), _(Ee), _(x), ke((C, P) => {
    qe(xe, "aria-expanded", h(i)), pe(ht, h(s)), he = mt(Ie, 1, "model-picker-popover", null, he, { open: h(i) }), pe(hn, `Google: ${C != null ? C : ""} key`), pe(Mn, `${P != null ? P : ""} model`), pe(Oe, h(p));
  }, [() => l(), () => h(a).reduce((C, P) => C + P.items.length, 0)]), H("click", T, () => {
    var C, P;
    return (C = (P = window).openKnowledgeModal) === null || C === void 0 ? void 0 : C.call(P);
  }), H("click", xe, v), H("keydown", Ie, w), H("click", ze, () => {
    var C, P;
    return (C = (P = window).openCloudSyncModal) === null || C === void 0 ? void 0 : C.call(P);
  }), H("click", ct, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), G(e, x), dn();
}
fn(["click", "keydown"]);
var Hu = /* @__PURE__ */ J('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function ju(e, t) {
  cn(t, !0);
  let n = /* @__PURE__ */ re("…");
  De(() => {
    const T = document.querySelector('meta[name="jarvis-app-version"]');
    T && R(n, T.getAttribute("content") || "…", !0);
  });
  var i = Hu(), a = Qe(i), s = y(a), r = u(y(s), 2), l = u(y(r), 4), o = me(l);
  _(r), _(s);
  var c = u(s, 2), d = y(c), f = u(d, 2), p = u(f, 2), m = u(p, 6), b = y(m), k = u(b, 2), v = y(k), w = u(v, 2), x = u(w, 2);
  U(6), _(k), _(m), _(c), _(a);
  var $ = u(a, 10), M = u(y($), 2), S = u(y(M), 10), A = u(S, 2), D = u(A, 2);
  _(M);
  var O = u(M, 2), Q = y(O), ue = u(Q, 2), ve = u(ue, 2), _e = u(ve, 2), Y = u(_e, 2);
  _(O), U(6), _($), ke(() => {
    var T;
    return pe(o, `v${(T = h(n)) !== null && T !== void 0 ? T : ""}`);
  }), H("click", d, () => {
    var T, L;
    return (T = (L = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", f, () => {
    var T, L;
    return (T = (L = window).startLiveVoiceCall) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", p, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", b, () => {
    var T, L;
    return (T = (L = window).toggleHeaderMore) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", v, () => {
    var T, L;
    return (T = (L = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", w, () => {
    var T, L;
    return (T = (L = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", x, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", S, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", A, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", D, () => {
    var T, L;
    return (T = (L = window).toggleComposerMore) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", Q, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", ue, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", ve, () => {
    var T, L;
    return (T = (L = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", _e, () => {
    var T, L;
    return (T = (L = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(L);
  }), H("click", Y, () => {
    var T, L;
    return (T = (L = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(L);
  }), G(e, i), dn();
}
fn(["click"]);
var Ju = /* @__PURE__ */ J('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), zu = /* @__PURE__ */ J('<div class="settings-nav-root" style="display: contents"></div>');
function to(e, t) {
  cn(t, !0);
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
  var a = zu();
  sn(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = Ju(), o = y(l), c = me(o, !0), d = u(o, 2), f = y(d), p = me(f, !0), m = u(f, 2), b = me(m, !0);
    _(d), U(2), _(l), ke(() => {
      qe(l, "data-category", h(r).id), qe(l, "aria-label", h(r).ariaLabel), pe(c, h(r).icon), pe(p, h(r).name), pe(b, h(r).subtitle);
    }), H("click", l, () => i(h(r).id)), G(s, l);
  }), _(a), G(e, a), dn();
}
fn(["click"]);
var Vu = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function Wu(e) {
  function t() {
    var m;
    const b = window;
    (m = b.openMcpServersModal) === null || m === void 0 || m.call(b);
  }
  var n = Vu(), i = u(Qe(n), 2), a = y(i), s = u(y(a), 2), r = y(s), l = u(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = u(o);
  c.value = c.__value = "serper", _(l), _(r), U(8), _(s), _(a);
  var d = u(a, 2), f = u(y(d), 2), p = y(f);
  U(4), _(f), _(d), _(i), H("click", p, t), G(e, n);
}
fn(["click"]);
var Fu = /* @__PURE__ */ J('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Uu(e) {
  var t = Fu();
  U(2), G(e, t);
}
var Xu = /* @__PURE__ */ J('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function Qu(e) {
  var t = Xu();
  U(2), G(e, t);
}
var Yu = /* @__PURE__ */ J('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function Zu(e) {
  var t = Yu();
  U(2), G(e, t);
}
var ev = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function tv(e) {
  var t = ev(), n = u(Qe(t), 2), i = u(y(n), 4), a = u(y(i), 2), s = u(y(a), 2), r = u(y(s), 4), l = u(y(r)), o = y(l);
  o.value = o.__value = "light";
  var c = u(o);
  c.value = c.__value = "minimal";
  var d = u(c);
  d.value = d.__value = "none", _(l), _(r);
  var f = u(r, 2), p = u(y(f)), m = y(p);
  m.value = m.__value = "gentle";
  var b = u(m);
  b.value = b.__value = "bright";
  var k = u(b);
  k.value = k.__value = "silent", _(p), _(f);
  var v = u(f, 2), w = u(y(v)), x = y(w);
  x.value = x.__value = "off";
  var $ = u(x);
  $.value = $.__value = "light";
  var M = u($);
  M.value = M.__value = "strong", _(w), _(v), U(2), _(s);
  var S = u(s, 2), A = u(y(S), 2), D = u(y(A)), O = y(D);
  O.value = O.__value = "full";
  var Q = u(O);
  Q.value = Q.__value = "subtle";
  var ue = u(Q);
  ue.value = ue.__value = "off", _(D), _(A), U(2), _(S), _(a), _(i), _(n), G(e, t);
}
var nv = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function iv(e) {
  var t = nv(), n = u(Qe(t), 2), i = y(n), a = u(y(i), 4), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = u(r);
  l.value = l.__value = "compact", _(s), U(2), _(a), U(2), _(i), U(8), _(n), G(e, t);
}
var av = /* @__PURE__ */ J(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔑 10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">💾 Lưu Cấu Hình</button> <button id="btn-check-keys" class="btn">🔍 Kiểm tra Keys</button> <button id="btn-check-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">⚙️ Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
                đồng bộ qua Gist/backup. Google và Experiential Labs là built-in, không được xoá.</div></div> <span id="dp-toggle-icon" class="dp-toggle-icon u-75e42141">▼</span></div> <div id="dp-collapsible-content" class="dp-collapsible-content u-9d4c7be6"><div id="dp-status-msg" class="dp-status" role="status" aria-live="polite"></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">🔧 Thêm / Sửa Provider</span></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-id">ID provider <span class="dp-hint">(ví dụ: openrouter)</span></label> <input type="text" id="dp-provider-id" class="modern-input" placeholder="openrouter"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-label">Nhãn hiển thị</label> <input type="text" id="dp-provider-label" class="modern-input" placeholder="OpenRouter"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-provider-baseurl">Base URL</label> <input type="text" id="dp-provider-baseurl" class="modern-input" placeholder="https://openrouter.ai/api/v1"/></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label" for="dp-provider-keycount">Số API Key (1-20)</label> <input type="number" id="dp-provider-keycount" class="modern-input" value="5" min="1" max="20"/></div> <div class="dp-form-half"><label class="dp-label" for="dp-provider-keyprefix">Key prefix</label> <input type="text" id="dp-provider-keyprefix" class="modern-input" placeholder="jarvis_provider_openrouter_api"/></div></div> <div class="dp-form-group"><span class="dp-label" id="dp-provider-keys-label">Danh sách Key</span> <div id="dp-provider-keys" class="dp-key-inputs" role="group" aria-labelledby="dp-provider-keys-label"></div> <div id="dp-provider-msg" class="dp-msg"></div></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-provider" class="btn dp-btn-primary">Lưu provider</button> <button id="dp-clear-provider" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block"><div class="dp-block-header"><span class="dp-block-title">🤖 Thêm / Sửa Model</span></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-id">ID model</label> <input type="text" id="dp-model-id" class="modern-input" placeholder="nvidia/nemotron-3.5-lightning"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-label">Nhãn model</label> <input type="text" id="dp-model-label" class="modern-input" placeholder="Nemotron Lightning"/></div> <div class="dp-form-group"><label class="dp-label" for="dp-model-provider">Provider</label> <select id="dp-model-provider" class="modern-select"></select></div> <div class="dp-form-group dp-row-inline"><div class="dp-form-half"><label class="dp-label" for="dp-model-maxin">Max input (context)</label> <input type="number" id="dp-model-maxin" class="modern-input" placeholder="ví dụ: 128000"/></div> <div class="dp-form-half"><label class="dp-label" for="dp-model-maxout">Max output</label> <input type="number" id="dp-model-maxout" class="modern-input" placeholder="ví dụ: 8192"/></div></div> <div id="dp-model-msg" class="dp-msg"></div> <div class="dp-actions dp-actions-stack"><button id="dp-save-model" class="btn dp-btn-primary">Lưu model</button> <button id="dp-clear-model" class="btn dp-btn-secondary">Nhập lại</button></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">📋 Danh sách provider</span></div> <div class="dp-list-scroll" id="dp-provider-list-wrapper"><div id="dp-provider-list" class="dp-list"></div></div></div> <div class="dp-block dp-list-block"><div class="dp-block-header"><span class="dp-block-title">📋 Danh sách model</span></div> <div class="dp-list-scroll" id="dp-model-list-wrapper"><div id="dp-model-list" class="dp-list"></div></div> <div class="dp-list-footer"><button id="dp-rebuild-select" class="btn dp-btn-outline">🔄 Cập nhật dropdown model trong chat</button></div></div> <div class="dp-block dp-shared-keys-block"><div class="dp-block-header"><span class="dp-block-title">🔑 API Keys — OpenRouter · Experiential Labs · NVIDIA · Cohere</span></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🛰️ OpenRouter API Key (xoay tua):</span> <select id="openrouter-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="openrouter-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-openrouter-keys" class="btn">🔍 Kiểm tra OpenRouter</button> <button id="btn-check-openrouter-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="openrouter-key-status-msg" class="u-6ca1df54"></span></div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">⚡ Experiential Labs Key (xoay tua):</span> <select id="explabs-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="explabs-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-explabs-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="explabs-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Dùng chung cho gpt-6-luna, gpt-6.2-astra:free, deepseek-v4.1-flash, qwen4-max:free và clef. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🟢 NVIDIA API Key (xoay tua):</span> <select id="nvidia-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="nvidia-keys-container"></div> <div class="u-3fe10881"><span class="field-label">🔀 NVIDIA Proxy URL (bắt buộc khi chạy trên trình duyệt):</span> <input type="text" id="nvidia-proxy-url" class="modern-input" placeholder="Để trống = dùng proxy mặc định" title="Để trống sẽ dùng proxy mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1; nhập URL khác để ghi đè"/></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-nvidia-duplicates" class="btn">👯 Kiểm tra Trùng</button> <button id="btn-test-nvidia" class="btn">🔌 Kiểm tra kết nối</button> <span id="nvidia-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Base URL: https://integrate.api.nvidia.com/v1 — dùng cho nvidia/nemotron-3.5-lightning-30b-a3b,
                  nvidia/nemotron-3.5-bolt-e4b, nvidia/nemotron-3.5-super-vl-120b-a12b,
                  nvidia/nemotron-3-ultra-550b-a55b và nvidia/nemotron-3-nano-omni-30b-a3b-reasoning. NVIDIA không trả
                  header CORS cho trình duyệt nên app đi qua proxy chuyển tiếp; để trống ô Proxy URL sẽ tự dùng proxy
                  mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1, nhập URL khác để ghi đè. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.</div></div> <div class="dp-form-group"><div class="settings-inline-row"><span class="field-label">🤝 Cohere API Key (xoay tua):</span> <select id="cohere-key-select-settings" class="modern-select"><option>🔄 Tự động xoay tua</option></select></div> <div class="api-keys-grid u-31a7911a" id="cohere-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-check-cohere-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="cohere-key-status-msg" class="u-6ca1df54"></span></div> <div class="u-390a1d8a">Base URL: https://api.cohere.ai/compatibility/v1 — dùng cho command-a-plus-05-2026 và
                  command-a-reasoning-08-2025. Model Cohere native API. Mỗi request tự chuyển sang key kế tiếp và ghi bộ
                  đếm riêng cho từng ô.</div></div></div></div></div> <fieldset class="settings-group collapsible-section"><legend>🔐 Mã hoá Key At-Rest (tuỳ chọn)</legend> <div style="display: flex" class="u-7ecd4568"><input type="password" id="keystore-passphrase-input" placeholder="Passphrase (để trống = không mã hoá)" class="modern-input u-9d7f4ef7"/> <button id="btn-set-passphrase" class="btn primary">🔐 Đặt Passphrase</button> <button id="btn-migrate-encrypted" class="btn">🔄 Migrate Plain→Encrypted</button> <button id="btn-clear-passphrase" class="btn danger">🗑️ Tắt Mã Hoá</button> <span id="keystore-status-msg" class="u-6ca1df54"></span></div> <p class="u-85baa836">Khi đặt passphrase, key sẽ được mã hoá AES-GCM (JVKS_) trong localStorage. Cần cùng passphrase trên mọi
            thiết bị để giải mã. Mất passphrase = mất key.</p></fieldset></div>`, 1);
function sv(e) {
  var t = av(), n = u(Qe(t), 2), i = u(y(n), 2), a = u(y(i), 2), s = u(y(a), 10), r = u(y(s), 2), l = y(r), o = u(y(l), 2), c = y(o);
  c.value = c.__value = "auto", _(o), _(l), U(4), _(r);
  var d = u(r, 2), f = y(d), p = u(y(f), 2), m = y(p);
  m.value = m.__value = "auto", _(p), _(f), U(6), _(d);
  var b = u(d, 2), k = y(b), v = u(y(k), 2), w = y(v);
  w.value = w.__value = "auto", _(v), _(k), U(8), _(b);
  var x = u(b, 2), $ = y(x), M = u(y($), 2), S = y(M);
  S.value = S.__value = "auto", _(M), _($), U(6), _(x), _(s), _(a), _(i), U(2), _(n), G(e, t);
}
var rv = /* @__PURE__ */ J('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function lv(e) {
  var t = rv(), n = u(Qe(t), 2), i = u(y(n), 2), a = y(i);
  to(a, {}), _(i), U(2), _(n), G(e, t);
}
var ov = /* @__PURE__ */ J('<button type="button"> </button>'), cv = /* @__PURE__ */ J('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function dv(e, t) {
  cn(t, !0);
  const n = [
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
  let i = /* @__PURE__ */ re("memory");
  function a(o) {
    var c, d;
    R(i, o, !0), (c = window.JarvisRAGKnowledgeModal) === null || c === void 0 || (d = c.switchRagTab) === null || d === void 0 || d.call(c, o);
  }
  function s(o) {
    var c;
    const d = (c = o.detail) === null || c === void 0 ? void 0 : c.tab;
    d && n.some((f) => f.id === d) && R(i, d, !0);
  }
  De(() => (window.addEventListener("jarvis-rag-tab-changed", s), () => window.removeEventListener("jarvis-rag-tab-changed", s)));
  var r = cv(), l = u(Qe(r), 2);
  sn(l, 21, () => n, Vl, (o, c) => {
    var d = ov();
    let f;
    var p = me(d, !0);
    ke(() => {
      f = mt(d, 1, "rag-tab-btn", null, f, { active: h(i) === h(c).id }), qe(d, "data-tab", h(c).id), qe(d, "id", `rag-tab-${h(c).id}`), pe(p, h(c).label);
    }), H("click", d, () => a(h(c).id)), G(o, d);
  }), _(l), U(2), G(e, r), dn();
}
fn(["click"]);
var uv = /* @__PURE__ */ J(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function vv(e) {
  var t = uv(), n = u(Qe(t), 4), i = y(n), a = y(i), s = u(y(a), 4), r = u(y(s), 2), l = y(r);
  l.value = l.__value = "gemini-3.8-flash-lite-tts";
  var o = u(l);
  o.value = o.__value = "gemini-3.8-flash-tts", _(r), _(s);
  var c = u(s, 2), d = u(y(c), 2), f = y(d);
  f.value = f.__value = "auto";
  var p = u(f);
  p.value = p.__value = "1";
  var m = u(p);
  m.value = m.__value = "2";
  var b = u(m);
  b.value = b.__value = "3";
  var k = u(b);
  k.value = k.__value = "4";
  var v = u(k);
  v.value = v.__value = "5";
  var w = u(v);
  w.value = w.__value = "6";
  var x = u(w);
  x.value = x.__value = "7";
  var $ = u(x);
  $.value = $.__value = "8";
  var M = u($);
  M.value = M.__value = "9";
  var S = u(M);
  S.value = S.__value = "10", _(d), U(2), _(c), _(a);
  var A = u(a, 2), D = u(y(A), 2), O = u(y(D), 2), Q = y(O);
  Q.value = Q.__value = "vi";
  var ue = u(Q);
  ue.value = ue.__value = "en-US";
  var ve = u(ue);
  ve.value = ve.__value = "en-GB";
  var _e = u(ve);
  _e.value = _e.__value = "en-AU";
  var Y = u(_e);
  Y.value = Y.__value = "ja-JP";
  var T = u(Y);
  T.value = T.__value = "ko-KR";
  var L = u(T);
  L.value = L.__value = "fr-FR";
  var xe = u(L);
  xe.value = xe.__value = "de-DE";
  var it = u(xe);
  it.value = it.__value = "zh-CN", _(O), _(D);
  var ht = u(D, 2), Ie = u(y(ht), 2), he = y(Ie);
  he.value = he.__value = "Nam chuẩn Sài Gòn";
  var $t = u(he);
  $t.value = $t.__value = "Bắc chuẩn Hà Nội";
  var Et = u($t);
  Et.value = Et.__value = "Trung Huế - Đà Nẵng";
  var hn = u(Et);
  hn.value = hn.__value = "Phát thanh toàn quốc", _(Ie), _(ht);
  var Ct = u(ht, 2), Mn = u(y(Ct), 2), At = y(Mn);
  At.value = At.__value = "Charon", _(Mn), _(Ct);
  var Pt = u(Ct, 2), It = y(Pt), Wt = u(y(It), 2), gn = y(Wt);
  gn.value = gn.__value = "Charon";
  var Ft = u(gn);
  Ft.value = Ft.__value = "Puck";
  var bn = u(Ft);
  bn.value = bn.__value = "Fenrir";
  var Ut = u(bn);
  Ut.value = Ut.__value = "Enceladus";
  var Xt = u(Ut);
  Xt.value = Xt.__value = "Aoede";
  var I = u(Xt);
  I.value = I.__value = "Kore";
  var j = u(I);
  j.value = j.__value = "Leda", _(Wt), _(It);
  var z = u(It, 2), ye = u(y(z), 2), Le = y(ye);
  Le.value = Le.__value = "Aoede";
  var Ee = u(Le);
  Ee.value = Ee.__value = "Kore";
  var Ne = u(Ee);
  Ne.value = Ne.__value = "Leda";
  var Oe = u(Ne);
  Oe.value = Oe.__value = "Zephyr";
  var Je = u(Oe);
  Je.value = Je.__value = "Charon";
  var ze = u(Je);
  ze.value = ze.__value = "Puck", _(ye), _(z), _(Pt);
  var ct = u(Pt, 2), C = u(y(ct), 2), P = y(C);
  P.value = P.__value = "Tự nhiên, gần gũi";
  var F = u(P);
  F.value = F.__value = "Truyền hình, thời sự chuyên nghiệp";
  var N = u(F);
  N.value = N.__value = "Kể chuyện, audiobook truyền cảm";
  var K = u(N);
  K.value = K.__value = "Podcast chill, tâm sự đêm muộn";
  var W = u(K);
  W.value = W.__value = "Hào hứng, quảng cáo cuốn hút";
  var Se = u(W);
  Se.value = Se.__value = "Thì thầm thư giãn, ASMR";
  var Ye = u(Se);
  Ye.value = Ye.__value = "Nghiêm túc, trang trọng, học thuật", _(C), _(ct);
  var Te = u(ct, 2), Ve = u(y(Te), 2), at = y(Ve);
  at.value = at.__value = "chậm rãi, khoan thai";
  var Lt = u(at);
  Lt.value = Lt.__value = "vừa phải, tự nhiên";
  var Nt = u(Lt);
  Nt.value = Nt.__value = "nhanh nhẹn, linh hoạt";
  var ce = u(Nt);
  ce.value = ce.__value = "nhanh, dứt khoát";
  var ge = u(ce);
  ge.value = ge.__value = "rất nhanh, tổng kết ngắn", _(Ve), _(Te), _(A), _(i);
  var st = u(i, 2), Z = u(y(st), 2), we = u(y(Z), 4), Ce = u(y(we), 2), Qt = y(Ce);
  Qt.value = Qt.__value = "0.75";
  var mn = u(Qt);
  mn.value = mn.__value = "1";
  var $n = u(mn);
  $n.value = $n.__value = "1.25";
  var Yt = u($n);
  Yt.value = Yt.__value = "1.5";
  var Jn = u(Yt);
  Jn.value = Jn.__value = "2", _(Ce), _(we), U(2), _(Z), _(st), U(2), _(n), G(e, t);
}
var pv = /* @__PURE__ */ J('<div class="max-form-box"><div class="max-form-header"><h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3> <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button></div> <div class="max-form-body"><div class="max-field"><label for="max-input-name">Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label> <input type="text" id="max-input-name" class="modern-input" placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."/> <div class="max-quick-chips" id="max-name-chips"><span class="max-chip" data-name="Panadol Extra">Panadol</span> <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span> <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span> <span class="max-chip" data-name="Canxi D3">Canxi</span> <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span> <span class="max-chip" data-name="Glucosamine">Khớp</span> <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-type-label">Dạng thuốc</span> <div class="max-type-grid" id="max-type-selector" role="group" aria-labelledby="max-type-label"><div class="max-type-opt active" data-type="pill" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nén</span></div> <div class="max-type-opt" data-type="capsule" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nang</span></div> <div class="max-type-opt" data-type="liquid" data-icon="🧴"><span class="type-icon">🧴</span> <span class="type-name">Siro / Nước</span></div> <div class="max-type-opt" data-type="injection" data-icon="💉"><span class="type-icon">💉</span> <span class="type-name">Tiêm</span></div> <div class="max-type-opt" data-type="drop" data-icon="💧"><span class="type-icon">💧</span> <span class="type-name">Nhỏ mắt</span></div> <div class="max-type-opt" data-type="powder" data-icon="🧂"><span class="type-icon">🧂</span> <span class="type-name">Gói bột</span></div></div></div> <div class="max-field"><label for="max-input-dosage">Liều lượng mỗi lần</label> <input type="text" id="max-input-dosage" class="modern-input" placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..." value="1 viên"/> <div class="max-quick-chips" id="max-dosage-chips"><span class="max-chip" data-dose="1 viên">1 viên</span> <span class="max-chip" data-dose="2 viên">2 viên</span> <span class="max-chip" data-dose="1/2 viên">1/2 viên</span> <span class="max-chip" data-dose="5ml">5ml</span> <span class="max-chip" data-dose="10ml">10ml</span> <span class="max-chip" data-dose="1 gói">1 gói</span></div></div> <div class="max-field"><span class="max-field-label svelte-1fkw1fn" id="max-time-label">Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</span> <div class="max-time-quick-grid" role="group" aria-labelledby="max-time-label"><button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button> <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button> <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button> <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button></div> <div class="max-selected-times-wrap"><span class="u-99d030e8">Các giờ đã chọn:</span> <div id="max-selected-times-list" class="max-selected-times-list"></div></div> <div style="display: flex" class="u-8c7572aa"><input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b"/> <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button></div></div> <div class="max-field"><label for="max-select-meal">Thời điểm uống</label> <select id="max-select-meal" class="modern-select"><option selected="">🍽️ Sau bữa ăn (30 phút)</option><option>⏰ Trước bữa ăn (30 phút)</option><option>🥗 Trong bữa ăn</option><option>⚡ Khi bụng đói</option><option>🌙 Trước khi đi ngủ</option><option>✨ Bất kỳ lúc nào</option></select></div> <div class="max-field"><label for="max-input-notes">Ghi chú thêm</label> <input type="text" id="max-input-notes" class="modern-input" placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."/></div></div> <div class="max-form-footer"><button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button> <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button></div></div>'), fv = /* @__PURE__ */ J('<div class="max-med-container"><div class="max-med-header"><div class="max-med-brand"><div class="max-mascot-avatar">🐶</div> <div><div class="max-med-title">Max Care • Nhắc Uống Thuốc</div> <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div></div></div> <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button></div> <div class="max-progress-card"><div class="max-progress-info"><span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span> <span class="max-progress-percent" id="max-progress-percent">0%</span></div> <div class="max-progress-bar-bg"><div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div></div></div> <div class="max-nav-tabs"><button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button> <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button> <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button></div> <div id="max-tab-view-today" class="max-tab-content active"><div id="max-today-list" class="max-timeline-wrap"></div></div> <div id="max-tab-view-cabinet" class="max-tab-content"><div class="max-cabinet-actions"><button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button> <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">🔔 Thử chuông Max (3s)</button></div> <div id="max-cabinet-list" class="max-cabinet-grid"></div></div> <div id="max-tab-view-history" class="max-tab-content"><div class="max-history-header"><div class="max-history-stat-box"><div class="max-stat-val" id="max-history-total-taken">0</div> <div class="max-stat-lbl">Lần đã uống</div></div> <div class="max-history-stat-box"><div class="max-stat-val" id="max-history-streak">0 ngày</div> <div class="max-stat-lbl">Chuỗi duy trì</div></div> <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button></div> <div id="max-history-list" class="max-history-timeline"></div></div></div>');
function Nr(e, t) {
  let n = Ad(t, "part", 3, "main");
  var i = ha(), a = Qe(i), s = (l) => {
    var o = pv(), c = u(y(o), 2), d = u(y(c), 8), f = u(y(d), 2), p = y(f);
    p.value = p.__value = "Sau bữa ăn (30 phút) 🍽️";
    var m = u(p);
    m.value = m.__value = "Trước bữa ăn (30 phút) ⏰";
    var b = u(m);
    b.value = b.__value = "Trong bữa ăn 🥗";
    var k = u(b);
    k.value = k.__value = "Khi bụng đói ⚡";
    var v = u(k);
    v.value = v.__value = "Trước khi đi ngủ 🌙";
    var w = u(v);
    w.value = w.__value = "Bất kỳ lúc nào ✨", _(f), _(d), U(2), _(c), U(2), _(o), G(l, o);
  }, r = (l) => {
    var o = fv();
    G(l, o);
  };
  Ge(a, (l) => {
    n() === "form" ? l(s) : l(r, -1);
  }), G(e, i);
}
var hv = /* @__PURE__ */ J(`<div class="modal-header"><h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="modal-scroll-body"><div class="u-9e75a73f">Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.</div> <div class="settings-group"><legend>🔑 Thông tin xác thực GitHub</legend> <label class="field-label" for="gist-pat-input">GitHub Personal Access Token (PAT):</label> <div style="display: flex" class="u-1c1a2431"><input type="password" id="gist-pat-input" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" class="modern-input u-40160d1b"/> <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button></div> <small style="display: block" class="u-a88c0e40">Token chỉ cần cấp quyền duy nhất: <code>gist</code>. <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync" target="_blank" rel="noopener" class="u-b6f5a40c">Bấm vào đây để tạo nhanh trên GitHub ↗</a></small> <label class="field-label u-77b5a338" for="gist-id-input">Gist ID (Để trống nếu lần đầu đẩy lên):</label> <div style="display: flex" class="u-1c1a2431"><input type="text" id="gist-id-input" placeholder="Tự sinh sau lần sao lưu đầu tiên..." class="modern-input u-40160d1b"/> <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button></div></div> <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a"><div><div class="u-ca49777d">Trạng thái đồng bộ:</div> <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong></div> <span id="gist-last-time" class="u-ca49777d">--:--</span></div> <div style="display: flex" class="u-a52d6ddc"><div><label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0">⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label> <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span></div> <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882"/></div> <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)</button> <div style="display: grid" class="u-12fb0b60"><button id="btn-gist-push" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại">☁️ Ghi đè Cloud (Backup)</button> <button id="btn-gist-pull" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud">📥 Ghi đè Máy (Restore)</button></div> <details class="u-7cc1852c"><summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary> <ol class="u-bd0163d7"><li><strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm <strong>Generate token</strong> rồi dán vào ô PAT.</li> <li><strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br/>• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br/>• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.</li> <li><strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!</li></ol></details></div>`, 1);
function gv(e) {
  var t = hv();
  U(2), G(e, t);
}
var bv = /* @__PURE__ */ J('<div id="translate-guest-half" class="translate-half translate-guest-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🗣️</span> <select id="translate-guest-lang-select" class="translate-lang-select"><option selected="">🇺🇸 English (US)</option></select></div> <button id="btn-toggle-flip-guest" class="translate-tool-btn" title="Xoay ngược / Thuận chiều hiển thị" aria-label="Xoay ngược hoặc thuận chiều hiển thị">🔄</button></div> <div class="translate-display"><div id="translate-guest-main-text" class="translate-text-main">Tap the button and start speaking...</div> <div id="translate-guest-trans-text" class="translate-text-sub"></div> <div id="translate-guest-status" class="translate-status-pill">🟢 Ready for conversation</div></div> <div class="translate-mic-zone"><button id="btn-translate-guest-mic" class="translate-mic-btn" title="Guest: Tap to Speak / Dành cho Khách" aria-label="Micro dành cho khách">🎙️</button> <div id="translate-guest-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div> <div class="translate-divider"><div style="display: flex" class="u-09fe1948"><select id="translate-model-select" class="translate-model-select" title="Chọn mô hình dịch"><option selected="">🚀 Gemini 4 Live (Khuyên dùng - Mới nhất)</option><option>⚡ Gemini 3.8 Live (Cực mượt)</option><option>🎧 Gemini Live 1</option><option>🧪 Gemini 3.5 Live (Bản thử nghiệm)</option></select> <span id="translate-active-model-tag" class="translate-model-tag">⚡ Chuẩn bị...</span></div> <button id="btn-close-live-translate" class="translate-close-btn">✕ Đóng</button></div> <div id="translate-user-half" class="translate-half translate-user-half"><div class="translate-bar"><div class="translate-lang-badge"><span class="u-607b5942">🇻🇳</span> <span class="u-f13ee910">Tiếng Việt</span></div></div> <div class="translate-display"><div id="translate-user-main-text" class="translate-text-main">Bấm nút micro để nói tiếng Việt...</div> <div id="translate-user-trans-text" class="translate-text-sub"></div> <div id="translate-user-status" class="translate-status-pill">🟢 Đang chờ bạn nói</div></div> <div class="translate-mic-zone"><button id="btn-translate-user-mic" class="translate-mic-btn" title="Bấm để nói tiếng Việt" aria-label="Micro nói tiếng Việt">🎙️</button> <div id="translate-user-meter" class="translate-audio-meter"><div class="meter-bar"></div></div></div></div>', 1);
function mv(e) {
  var t = bv(), n = Qe(t), i = y(n), a = y(i), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "en", _(s), _(a), U(2), _(i), U(4), _(n);
  var l = u(n, 2), o = y(l), c = y(o), d = y(c);
  d.value = d.__value = "models/gemini-4-live";
  var f = u(d);
  f.value = f.__value = "models/gemini-3.8-live";
  var p = u(f);
  p.value = p.__value = "models/gemini-live-1";
  var m = u(p);
  m.value = m.__value = "models/gemini-3.5-live-translate-preview", _(c), U(2), _(o), U(2), _(l), U(2), G(e, t);
}
var _v = /* @__PURE__ */ J('<div class="modal-header u-93ff08a3" style="display: flex"><div style="display: flex" class="u-39e4ebae"><span class="u-39ad7956">🌅</span> <div><h3 class="u-1e69f978">Bản Tin Ngày Mới · Jarvis AI</h3> <div id="briefing-date-label" class="u-42442642">Đang tải...</div></div></div> <button id="btn-close-briefing" class="close-btn icon-btn u-22dae221" title="Đóng" aria-label="Đóng">×</button></div> <div class="modal-scroll-body u-40d2ff18" style="display: flex"><div style="display: flex" class="u-81bdf818"><div style="display: flex" class="u-ca43976a"><button id="btn-speak-briefing" class="btn primary u-af9e794a"><span>🔊 Nghe bản tin (Jarvis TTS)</span></button> <button id="btn-refresh-briefing" class="btn u-5a768e8e" title="Cập nhật lại tin tức mới nhất hôm nay"><span>🔄 Làm mới</span></button></div> <div style="display: flex" class="u-1c1a2431"><button id="btn-copy-briefing" class="btn u-696eacb0" title="Sao chép toàn bộ bản tin"><span>📋 Copy</span></button> <button id="btn-discuss-briefing" class="btn u-b723f370" title="Đưa vào ô chat để trao đổi sâu hơn"><span>💬 Thảo luận tiếp</span></button></div></div> <div style="display: flex" class="u-2497737e"><div style="display: flex" class="u-5ef8c3f3"><span>📍</span> <span class="u-e8cecc4d">Vị trí dự báo:</span> <strong id="briefing-location-label" class="u-ed5e0dc2">Đang xác định...</strong></div> <div style="display: flex" class="u-5ef8c3f3"><button type="button" id="btn-change-location" class="btn u-c165d0e2" title="Nhập thành phố của bạn">✏️ Đổi thành phố</button> <button type="button" id="btn-gps-location" class="btn u-f97d794d" title="Tự động lấy toạ độ GPS chính xác">🎯 Định vị GPS</button></div></div> <div id="briefing-loading-state" style="display: none" class="u-3005680c"><div class="pulse-dot u-86cbeaf9"></div> <div class="u-b5122d09">Jarvis đang tổng hợp dữ liệu ngày mới...</div> <div id="briefing-loading-status" class="u-9dde02f0">Đang đối chiếu thời tiết &amp; tin tức công nghệ...</div></div> <div id="briefing-content-body" class="briefing-content markdown-body u-a775ff8d"></div></div>', 1);
function yv(e) {
  var t = _v();
  U(2), G(e, t);
}
var no = class {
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
function wv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function io(e) {
  const t = wv(String(e));
  let n = 0;
  const i = () => t[n], a = () => t[n++];
  function s() {
    const f = i();
    if (f === "(") {
      a();
      const m = c();
      if (a() !== ")") throw new Error("Thiếu đóng ngoặc");
      return m;
    }
    if (f === void 0 || !/^[0-9.]+$/.test(f)) throw new Error(`Token lạ: ${f}`);
    a();
    const p = Number(f);
    if (!Number.isFinite(p)) throw new Error("Số không hợp lệ");
    return p;
  }
  function r() {
    return i() === "-" ? (a(), -r()) : i() === "+" ? (a(), r()) : l();
  }
  function l() {
    const f = s();
    return i() === "^" ? (a(), Math.pow(f, r())) : f;
  }
  function o() {
    let f = r();
    for (; i() === "*" || i() === "/" || i() === "%"; ) {
      const p = a(), m = r();
      p === "*" ? f *= m : p === "/" ? f /= m : f %= m;
    }
    return f;
  }
  function c() {
    let f = o();
    for (; i() === "+" || i() === "-"; ) {
      const p = a(), m = o();
      f = p === "+" ? f + m : f - m;
    }
    return f;
  }
  const d = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return d;
}
function ao(e = {}) {
  const t = new no();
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
      value: io(n)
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
  ToolRegistry: no,
  createDefaultRegistry: ao,
  safeCalc: io
});
function Us(e = []) {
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
function so(e) {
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
async function ro(e = {}) {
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
  const o = typeof i.list == "function" ? i.list() : [], c = r || Us(o), d = [];
  let f = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), p = 0;
  for (let b = 1; b <= Math.max(1, a); b++) {
    const k = `${c}

${f}`;
    let v;
    try {
      v = await n(k);
    } catch (S) {
      return d.push({
        step: b,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${(S == null ? void 0 : S.message) || S}`
      }), s == null || s(d[d.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: d
      };
    }
    const w = so(v);
    if (!w) {
      if (p++, f += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, p >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: d,
        rawReply: v
      };
      continue;
    }
    if (w.action === "final" || w.action !== "tool" && w.answer) {
      var m;
      const S = (m = w.answer) !== null && m !== void 0 ? m : "";
      return d.push({
        step: b,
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
    const x = w.name;
    if (!x) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: d
    };
    const $ = await i.execute(x, w.arguments || {});
    p = $.ok ? 0 : p + 1;
    const M = {
      step: b,
      tool: x,
      args: w.arguments || {},
      ok: !!$.ok,
      result: $.ok ? $.result : $.error
    };
    if (d.push(M), s == null || s(M, { goal: t }), f += `
Kết quả công cụ [${x}]: ${JSON.stringify($).slice(0, 4e3)}`, p >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: d
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${a} bước mà chưa kết luận`,
    steps: d
  };
}
typeof window != "undefined" && (window.JarvisAgent = {
  buildSystemPrompt: Us,
  extractJsonAction: so,
  runAgent: ro,
  ...window.JarvisAgent || {}
});
var lo = "jarvis_mcp_servers";
function Xs() {
  try {
    const e = localStorage.getItem(lo), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function oo(e) {
  try {
    return localStorage.setItem(lo, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function kv(e = {}) {
  const { getClient: t } = e, n = Xs();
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
  loadMcpServers: Xs,
  saveMcpServers: oo,
  createMcpHandlers: kv
});
function Br(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Me(Ud, { target: t }) : null;
}
function Kr(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Me(pu, { target: t }) : null;
}
function Or(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Me(Du, { target: t }) : null;
}
function Rr(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Me(ju, { target: t }) : null;
}
function xv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Me(to, { target: t });
    return t.dataset.svelteSettingsNav = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsNav mount failed:", i), null;
  }
}
function Oa(e) {
  const t = e != null ? e : document.getElementById("settings-shell-root");
  if (!t || t.dataset.svelteSettingsShell === "1") return null;
  const n = t.innerHTML;
  try {
    const i = document.querySelector("#settings-modal > .modal-scroll-body"), a = i ? Array.from(i.children) : [];
    t.replaceChildren();
    const s = Me(lv, { target: t });
    t.dataset.svelteSettingsShell = "1";
    const r = t.querySelector("#settings-category-list-shell");
    r && (r.id = "settings-category-list", r.dataset.svelteSettingsNav = "1");
    const l = t.querySelector("#settings-search-input-shell");
    l && (l.id = "settings-search-input");
    const o = t.querySelector("#settings-search-empty-shell");
    o && (o.id = "settings-search-empty");
    const c = t.querySelector("#settings-shell-pages-slot");
    if (c) {
      const d = t.querySelector("#settings-shell-scroll-body");
      if (d) for (const f of a) d.append(f);
      i == null || i.remove(), c.remove();
    }
    return s;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SettingsShell mount failed:", i), null;
  }
}
function Ra(e) {
  const t = e != null ? e : document.getElementById("settings-category-cong-cu");
  if (!t || t.dataset.svelteSettingsTools === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Me(Wu, { target: t });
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
function Sv(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Me(Uu, { target: t });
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
function Ga(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Me(Qu, { target: t });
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
function qa(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Me(Zu, { target: t });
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
function Gr(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Me(tv, { target: t });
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
function Da(e) {
  const t = e != null ? e : document.getElementById("settings-category-giao-dien");
  if (!t || t.dataset.svelteSettingsAppearance === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Me(iv, { target: t });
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
function qr(e) {
  const t = e != null ? e : document.getElementById("settings-category-model-api-key");
  if (!t || t.dataset.svelteSettingsModelApiKey === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Me(sv, { target: t });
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
function Ha(e) {
  const t = e != null ? e : document.getElementById("knowledge-modal-svelte-root");
  if (!t || t.dataset.svelteRagKnowledgeModal === "1") return null;
  const n = t.closest("#knowledge-modal"), i = n == null ? void 0 : n.querySelector(":scope > .rag-modal-body");
  if (!n || !i) return null;
  const a = t.innerHTML;
  try {
    var s, r;
    const l = Array.from(i.children);
    t.replaceChildren(), (s = n.querySelector(":scope > .modal-header")) === null || s === void 0 || s.remove(), (r = n.querySelector(":scope > .rag-tabs-header")) === null || r === void 0 || r.remove(), i.remove();
    const o = Me(dv, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((d) => c.append(d)), t.dataset.svelteRagKnowledgeModal = "1", o;
  } catch (l) {
    return t.innerHTML = a, console.error("[SvelteIsland] RagKnowledgeModal mount failed:", l), null;
  }
}
function ja(e) {
  const t = e != null ? e : document.getElementById("tts-studio-svelte-root");
  if (!t || t.dataset.svelteTtsStudioModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Me(vv, { target: t });
    return t.dataset.svelteTtsStudioModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TtsStudioModal mount failed:", i), null;
  }
}
function Ja(e) {
  const t = e != null ? e : document.getElementById("medication-svelte-root");
  let n = null;
  if (t && t.dataset.svelteMedicationModal !== "1") {
    const a = t.innerHTML;
    try {
      t.replaceChildren(), n = Me(Nr, {
        target: t,
        props: { part: "main" }
      }), t.dataset.svelteMedicationModal = "1";
    } catch (s) {
      return t.innerHTML = a, console.error("[SvelteIsland] MedicationModal mount failed:", s), null;
    }
  }
  const i = document.getElementById("medication-form-svelte-root");
  if (i && i.dataset.svelteMedicationForm !== "1") {
    const a = i.innerHTML;
    try {
      i.replaceChildren(), Me(Nr, {
        target: i,
        props: { part: "form" }
      }), i.dataset.svelteMedicationForm = "1";
    } catch (s) {
      i.innerHTML = a, console.error("[SvelteIsland] MedicationModal form mount failed:", s);
    }
  }
  return n;
}
function za(e) {
  const t = e != null ? e : document.getElementById("sync-modal-svelte-root");
  if (!t || t.dataset.svelteSyncModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Me(gv, { target: t });
    return t.dataset.svelteSyncModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SyncModal mount failed:", i), null;
  }
}
function Va(e) {
  const t = e != null ? e : document.getElementById("translate-svelte-root");
  if (!t || t.dataset.svelteTranslateModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Me(mv, { target: t });
    return t.dataset.svelteTranslateModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] TranslateModal mount failed:", i), null;
  }
}
function Wa(e) {
  const t = e != null ? e : document.getElementById("briefing-modal-svelte-root");
  if (!t || t.dataset.svelteBriefingModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Me(yv, { target: t });
    return t.dataset.svelteBriefingModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] BriefingModal mount failed:", i), null;
  }
}
function Dr(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Me(Au, { target: t });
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
      } catch (d) {
      }
    }
    l();
  };
  return a(!1), eo(() => a(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const a = () => {
      const s = be.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => be.toggleRightPanel()), eo(a), a();
  };
  Nu(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => Cr("confirm", String(i != null ? i : "")).then((a) => a === !0), window.appPrompt = (i, a) => Cr("prompt", String(i != null ? i : ""), a).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => be.toggleRightPanel(),
    setRightPanelOpen: (i) => be.setRightPanelOpen(i),
    setRightPanelWidth: (i) => be.setRightPanelWidth(i),
    setPanelTab: (i) => be.setPanelTab(i),
    setComposerSending: (i) => be.setComposerSending(i),
    pushAgentTrace: (i) => be.pushAgentTrace(i),
    clearAgentTrace: () => be.clearAgentTrace(),
    getSnapshot: () => ou()
  }, window.mountJarvisIsland = Br, window.mountJarvisComposer = Kr, window.mountJarvisSidePanel = Dr, window.mountJarvisSidebar = Or, window.mountJarvisChatView = Rr, window.mountJarvisSettingsNav = xv, window.mountJarvisSettingsShell = Oa, window.mountJarvisSettingsTools = Ra, window.mountJarvisSettingsChatLive = Sv, window.mountJarvisSettingsMemoryData = Ga, window.mountJarvisSettingsSystem = qa, window.mountJarvisSettingsPersonaVoice = Gr, window.mountJarvisSettingsAppearance = Da, window.mountJarvisSettingsModelApiKey = qr, window.mountJarvisRagKnowledgeModal = Ha, window.mountJarvisTtsStudioModal = ja, window.mountJarvisMedicationModal = Ja, window.mountJarvisSyncModal = za, window.mountJarvisTranslateModal = Va, window.mountJarvisBriefingModal = Wa;
  const e = ao({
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
    runAgent: (i) => ro({
      registry: e,
      ...i
    }),
    systemPrompt: () => Us(e.list()),
    mcpServers: () => Xs(),
    setMcpServers: (i) => oo(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && Br();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Or();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Rr();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Kr();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Dr();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        Oa();
      }],
      ["SettingsToolsPage", () => {
        Ra();
      }],
      ["SettingsMemoryDataPage", () => {
        Ga();
      }],
      ["SettingsSystemPage", () => {
        qa();
      }],
      ["SettingsPersonaVoicePage", () => {
        Gr();
      }],
      ["SettingsAppearancePage", () => {
        Da();
      }],
      ["RagKnowledgeModal", () => {
        Ha();
      }],
      ["TtsStudioModal", () => {
        ja();
      }],
      ["MedicationModal", () => {
        Ja();
      }],
      ["SyncModal", () => {
        za();
      }],
      ["TranslateModal", () => {
        Va();
      }],
      ["BriefingModal", () => {
        Wa();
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
        Ha();
      } catch (r) {
        console.error("[SvelteIsland] RAG lazy mount failed:", r);
      }
      return;
    }
    if (s === "tts") {
      try {
        ja();
      } catch (r) {
        console.error("[SvelteIsland] TTS lazy mount failed:", r);
      }
      return;
    }
    if (s === "medication") {
      try {
        Ja();
      } catch (r) {
        console.error("[SvelteIsland] Medication lazy mount failed:", r);
      }
      return;
    }
    if (s === "sync") {
      try {
        za();
      } catch (r) {
        console.error("[SvelteIsland] Sync lazy mount failed:", r);
      }
      return;
    }
    if (s === "translate") {
      try {
        Va();
      } catch (r) {
        console.error("[SvelteIsland] Translate lazy mount failed:", r);
      }
      return;
    }
    if (s === "briefing") {
      try {
        Wa();
      } catch (r) {
        console.error("[SvelteIsland] Briefing lazy mount failed:", r);
      }
      return;
    }
    if (s === "settings")
      try {
        Oa(), Ra(), Ga(), qa(), Da(), qr();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Wa as mountJarvisBriefingModal,
  Rr as mountJarvisChatView,
  Kr as mountJarvisComposer,
  Br as mountJarvisIsland,
  Ja as mountJarvisMedicationModal,
  Ha as mountJarvisRagKnowledgeModal,
  Da as mountJarvisSettingsAppearance,
  Sv as mountJarvisSettingsChatLive,
  Ga as mountJarvisSettingsMemoryData,
  qr as mountJarvisSettingsModelApiKey,
  xv as mountJarvisSettingsNav,
  Gr as mountJarvisSettingsPersonaVoice,
  Oa as mountJarvisSettingsShell,
  qa as mountJarvisSettingsSystem,
  Ra as mountJarvisSettingsTools,
  Dr as mountJarvisSidePanel,
  Or as mountJarvisSidebar,
  za as mountJarvisSyncModal,
  Va as mountJarvisTranslateModal,
  ja as mountJarvisTtsStudioModal
};
