var hs = Array.isArray, lo = Array.prototype.indexOf, ai = Array.prototype.includes, na = Array.from, Qs = Object.keys, ia = Object.defineProperty, yn = Object.getOwnPropertyDescriptor, oo = Object.getOwnPropertyDescriptors, Dr = Object.prototype, co = Array.prototype, gs = Object.getPrototypeOf, Ys = Object.isExtensible, Ln = () => {
};
function uo(e) {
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
function vo(e, t) {
  if (gi(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t || "default");
    if (gi(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function po(e) {
  var t = vo(e, "string");
  return gi(t) == "symbol" ? t : t + "";
}
function se(e, t, n) {
  return (t = po(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
var ga, _v = 1 << 24, Dt = 1024, jt = 2048, Ye = 4096, bs = 8192, Hr = 16384, ms = 32768, Va = 1 << 25, aa = 65536, yv = 1 << 17, wv = 1 << 18, si = 1 << 19, fo = 1 << 20, Nn = 1 << 25, Zs = 1 << 21, _s = 1 << 22, On = 1 << 23, ho = 1 << 27, Dn = 1 << 26, pi = /* @__PURE__ */ Symbol("$state"), Jr = /* @__PURE__ */ Symbol("component"), zr = /* @__PURE__ */ Symbol("legacy props"), go = /* @__PURE__ */ Symbol("proxy path"), Wa = /* @__PURE__ */ Symbol("attributes"), Fa = /* @__PURE__ */ Symbol("class"), bo = /* @__PURE__ */ Symbol("style"), Ii = /* @__PURE__ */ Symbol("text"), fi = /* @__PURE__ */ Symbol("form reset");
var Ua = new class extends Error {
  constructor(...t) {
    super(...t), se(this, "name", "StaleReactionError"), se(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), mo = !!(!((ga = globalThis.document) === null || ga === void 0) && ga.contentType) && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var _o = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, wn = {}, Re = /* @__PURE__ */ Symbol("uninitialized");
function yo() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function wo(e, t, n) {
  console.warn("https://svelte.dev/e/hydration_attribute_changed");
}
function sa(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ko() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var ee = !1;
function pt(e) {
  ee = e;
}
var oe;
function nt(e) {
  if (e === null)
    throw sa(), wn;
  return oe = e;
}
function ra() {
  return nt(/* @__PURE__ */ Jt(oe));
}
function _(e) {
  if (ee) {
    if (/* @__PURE__ */ Jt(oe) !== null)
      throw sa(), wn;
    oe = e;
  }
}
function Y(e = 1) {
  if (ee) {
    for (var t = e, n = oe; t--; ) n = /* @__PURE__ */ Jt(n);
    oe = n;
  }
}
function Gi(e = !0) {
  for (var t = 0, n = oe; ; ) {
    if (zt(n) === 8) {
      var i, a = (i = Hn(n)) !== null && i !== void 0 ? i : "";
      if (a === "]") {
        if (t === 0) return n;
        t -= 1;
      } else (a === "[" || a === "[!" || a.startsWith("[?") || a[0] === "[" && !isNaN(Number(a.slice(1)))) && (t += 1);
    }
    var s = /* @__PURE__ */ Jt(n);
    e && As(n), n = s;
  }
}
function ys(e) {
  var t;
  if (!e || zt(e) !== 8)
    throw sa(), wn;
  return (t = Hn(e)) !== null && t !== void 0 ? t : "";
}
function Vr(e) {
  return e === this.v;
}
function Wr(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Fr(e) {
  return !Wr(e, this.v);
}
function Ur(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function xo(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function So(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function To() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Mo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function $o() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Eo() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Xr() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Co(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Ao() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Po() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Io() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Lo() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var ue = !1, la = !1;
var Me = !1;
var No = [];
function Bo(e, t = !1, n = !1) {
  return Li(e, /* @__PURE__ */ new Map(), "", No, null, n);
}
function Li(e, t, n, i, a = null, s = !1) {
  if (typeof e == "object" && e !== null) {
    var r = t.get(e);
    if (r !== void 0) return r;
    if (e instanceof Map) return new Map(e);
    if (e instanceof Set) return new Set(e);
    if (hs(e)) {
      var l = Array(e.length);
      t.set(e, l), a !== null && t.set(a, l);
      for (var o = 0; o < e.length; o += 1) {
        var c = e[o];
        o in e && (l[o] = Li(c, t, n, i, null, s));
      }
      return l;
    }
    if (gs(e) === Dr) {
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
  } catch (h) {
    return e;
  }
}
var Pn = [];
function Qr() {
  var e = Pn;
  Pn = [], uo(e);
}
function kn(e) {
  if (Pn.length === 0 && !hi) {
    var t = Pn;
    queueMicrotask(() => {
      t === Pn && Qr();
    });
  }
  Pn.push(e);
}
function Ko() {
  for (; Pn.length > 0; ) Qr();
}
var Oo = ~(jt | Ye | Dt);
function Xe(e, t) {
  e.f = e.f & Oo | t;
}
function Ti(e) {
  (e.f & 512) !== 0 || e.edges === null ? Xe(e, Dt) : Xe(e, Ye);
}
var Ke = null;
function ni(e) {
  Ke = e;
}
function Sn(e, t = !1, n) {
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
function Tn(e) {
  var t = Ke, n = t.e;
  if (n !== null) {
    t.e = null;
    for (var i of n) ml(i);
  }
  if (e !== void 0 && (t.x = e), t.i = !0, Ke = t.p, 0)
    var a;
  return ws(e);
}
function ws(e = {}) {
  return ia(e, Jr, { value: !0 }), e;
}
function Mi() {
  return !la || Ke !== null && Ke.l === null;
}
var E = null;
function Yr(e) {
  E = e;
}
var Di = 0, Ni = [];
function cn(e) {
  var t = E;
  return E = e, Di += 1, ee && e !== null && (pt(!1), Ni.push(Di)), t;
}
function un(e) {
  Ni[Ni.length - 1] === Di && (Ni.pop(), pt(!0)), Di -= 1, E = e;
}
function Zr(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function ks(e, t) {
  Zr(e, t), t.add(e);
}
function ne(e, t, n) {
  Zr(e, t), t.set(e, n);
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
function Ro(e, t, n, i) {
  var a = te, s = t.map(Mi() ? bi : xs);
  if (!ue) {
    i(s);
    return;
  }
  var r = e.filter((d) => !d.settled);
  if (r.length > 0) {
    var l = qo(), o = el();
    (r.length === 1 ? r[0].promise : Promise.all(r.map((d) => d.promise))).then(() => {
      if ((a.f & 16384) === 0) {
        l(r[0].run.get_batch());
        try {
          c();
        } catch (d) {
          qt(d, a);
        }
        Xa();
      }
    }).finally(o);
  } else c();
  function c() {
    if (!e.some((p) => p.failed)) {
      if (n.length === 0) {
        i(s);
        return;
      }
      var d = n.map((p) => /* @__PURE__ */ jo(p)), h = null;
      da(() => {
        for (var p of d) if (Ho(p)) {
          f(p);
          return;
        }
        h !== null ? G.revalidate_branch(h) : h = ot(() => {
          try {
            i([...s, ...d]);
          } catch (m) {
            qt(m, a);
          }
        });
      }, aa);
    }
  }
}
function qo() {
  var e = te, t = ie, n = Ke, i = G, a = Me ? E : null;
  if (0) var s;
  return function(l = i) {
    Ht(e), ft(t), ni(n), Me && Yr(a), l !== null && (e.f & 16384) === 0 && vt(l).activate();
  };
}
var Go = !1;
function Xa(e = !0) {
  Go = !1, Ht(null), ft(null), ni(null), Me && Yr(null), e && (G == null || G.deactivate());
}
var Do = null;
function el() {
  var e = te, t = e.b, n = vt(G);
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
  var t = 2 | jt;
  return te !== null && (te.f |= si), {
    ctx: Ke,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Vr,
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
function jo(e, t, n, i) {
  var a = wi(Re);
  a.f |= _s;
  var s = /* @__PURE__ */ new Set(), r = Do, l = r && G, o = r && [];
  function c(d = !1) {
    var h = o;
    if (h !== null) {
      o = d ? null : [], d && (l = null);
      for (const p of h) p();
    }
  }
  return Ac(() => {
    var d, h = te, p = jr();
    try {
      var m = e();
      if (m === Re) return;
      var b = Promise.resolve(m), k = je == null ? void 0 : je.signal;
      b.then(($) => {
        Xa(), k != null && k.aborted || p.resolve($);
      }, ($) => {
        Xa(), !(k != null && k.aborted || $ === Ua && r === null) && p.reject($ === Ua ? Kt : $);
      });
    } catch ($) {
      p.reject($);
    }
    var v = G, w = el();
    (d = v.async_deriveds.get(h)) === null || d === void 0 || d.reject(Kt), s.add(p), v.async_deriveds.set(h, p);
    const x = ($, M = void 0) => {
      if (o !== null && M !== Kt) {
        var S;
        if ((S = l) !== null && S !== void 0 || (l = v), vt(v) !== vt(l)) {
          o.push(() => {
            var D = (h.f & 16384) !== 0 || (v.linked ? v.async_deriveds.get(h) !== p : !vt(v).linked);
            x($, D ? Kt : M);
          });
          return;
        }
      }
      if (w(), s.delete(p), M) {
        if (o !== null && l !== null && (s.size > 0 || M === Kt) && vt(l) === vt(v) && vt(v).async_deriveds.get(h) === p) {
          l = null, c();
          return;
        } else if (M === Kt) return;
      }
      var A = a.equals($) && !M && (a.f & 8388608) === 0;
      vt(v).capture(a, M != null ? M : $, A, !!M), r !== null && (r.switch(v), r.continued.push(() => c(!0)), r = null), i == null || i(M), i = void 0;
    };
    p.promise.then(x, ($) => x(null, $ || "unknown"));
  }), Ls(() => {
    i == null || i(Kt), i = void 0;
    for (const d of s) d.reject(Kt);
    o !== null && queueMicrotask(() => c(!0));
  }), a;
}
function Ho(e) {
  var t;
  return ((t = z == null ? void 0 : z.get(e)) !== null && t !== void 0 ? t : e).v === Re;
}
// @__NO_SIDE_EFFECTS__
function Ot(e) {
  const t = /* @__PURE__ */ bi(e);
  return ue || Tl(t), t;
}
// @__NO_SIDE_EFFECTS__
function xs(e) {
  const t = /* @__PURE__ */ bi(e);
  return t.equals = Fr, t;
}
function Jo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1) Ze(t[n]);
  }
}
function oa(e) {
  var t = te, n = e.parent;
  if (!Mt && n !== null && e.v !== Re && (n.f & 24576) !== 0)
    return yo(), Ti(e), e.v;
  Ht(n);
  var i = yi;
  try {
    return Jo(e), Al(e);
  } finally {
    Ht(t);
  }
}
function mi(e) {
  var t = e;
  if (fa(t)) {
    var n = fe == null ? void 0 : fe.records, i = n == null ? void 0 : n.get(t);
    i !== void 0 && Qi(i.deps, i.dv) ? (n.delete(t), Ll(t, i)) : oa(t);
  }
}
function ji(e) {
  var t = Ce, n = t.get(e);
  if (n !== void 0 || De !== null && (e.f & 512) === 0 && (n = Kc(e), n !== void 0))
    return n;
  var i = xi, a = fe, s = z.get(e), r = s != null ? s : e, l = s === void 0 ? (e.f & Dn) !== 0 : s.assigned, o = a.get_record(e);
  if (l && !Rs((o != null ? o : e).deps, r.wv)) n = r;
  else if (o !== void 0 && Qi(o.deps, o.dv)) n = o;
  else if (s === void 0 && !l && e.dv !== null && Qi(e.deps, e.dv)) n = e;
  else {
    var c, d;
    oa(e), n = (c = (d = a.records) === null || d === void 0 ? void 0 : d.get(e)) !== null && c !== void 0 ? c : e;
  }
  return (e.f & 512) !== 0 ? t.set(e, n) : De !== null && Oc(e, n, i), n;
}
function zo(e) {
  if (e.effects !== null) {
    for (const n of e.effects) if (n.teardown || (n.f & 134217728) !== 0) {
      var t;
      (t = n.teardown) === null || t === void 0 || t.call(n), Gs(n), n.fn !== null && (n.teardown = Ln), Ds(n), Bs(n);
    }
  }
}
function tl(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && ii(t);
}
var nl, Fe = null, An = null, G = null, Bi = null, ae = null;
function Qa(e) {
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
function il(e) {
  for (var t = ae; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var z = null, Ce = null, fe = null, Ya = null, Ki = /* @__PURE__ */ new Set(), Rn = /* @__PURE__ */ new Set(), hi = !1, _i = null, Hi = null, al = 0;
var En = null, ba = 0, Vo = 1, Ji = null, Za = /* @__PURE__ */ new WeakMap(), ma = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), en = /* @__PURE__ */ new WeakMap(), Qn = /* @__PURE__ */ new WeakMap(), Fn = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ new WeakSet(), dn = class sl {
  constructor() {
    ks(this, U), se(this, "id", Vo++), se(this, "started", !1), se(this, "linked", !0), se(this, "prev", null), se(this, "next", null), se(this, "async_deriveds", /* @__PURE__ */ new Map()), se(this, "current", /* @__PURE__ */ new Map()), se(this, "previous", /* @__PURE__ */ new Map()), se(this, "records", null), se(this, "folded", []), ne(this, Za, /* @__PURE__ */ new Map()), ne(this, ma, /* @__PURE__ */ new Map()), ne(this, tt, /* @__PURE__ */ new Map()), ne(this, nn, []), ne(this, ui, null), ne(this, rn, /* @__PURE__ */ new Map()), ne(this, en, []), ne(this, Qn, /* @__PURE__ */ new Set()), ne(this, Fn, /* @__PURE__ */ new Set()), se(this, "is_fork", !1), se(this, "merged", null), se(this, "merge_requests", /* @__PURE__ */ new Set()), ne(this, _a, !1), ne(this, li, !1), An === null ? Fe = An = this : (An.next = this, this.prev = An), An = this;
  }
  is_skipped(t) {
    for (var n = t; n !== null; n = n.parent) if (B(U, this, di).call(this, n)) return !0;
    return !1;
  }
  is_blocked_by(t, n = null) {
    if (!ue) return !1;
    for (var i = t; i !== null && i !== n; i = i.parent)
      if (B(U, this, di).call(this, i) || (i.f & 16512) === 128 && i.b.is_pending) return !1;
    return i === n;
  }
  is_boundary_ready(t) {
    if (!ue) return !0;
    for (var n = t; n !== null; n = n.parent) if ((n.f & 24576) !== 0 || B(U, this, di).call(this, n)) return !1;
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
      (i & 24576) === 0 && !B(U, this, di).call(this, n) && ((i & 131168) === 0 && n.fn !== null && this.schedule(n, Ye), this.revalidate_branch(n));
    }
  }
  capture(t, n, i, a = !1, s = null) {
    var r = this.previous.get(t), l = tc(this, t);
    r === void 0 && (r = l == null ? void 0 : l.previous.get(t), r === void 0 && (t.v !== Re || (t.f & 4194306) === 0) && (r = {
      v: t.v,
      wv: t.wv,
      e: (t.f & On) !== 0,
      assigned: (t.f & Dn) !== 0
    }), r !== void 0 && this.previous.set(t, r)), Mt ? il(t) : r !== void 0 && (ae == null || ae.reverted_values.set(t, r), ae == null || ae.derived_cache.clear());
    var o = {
      v: n,
      wv: i ? t.wv : Os(),
      e: a,
      assigned: (t.f & 2) !== 0,
      async: (t.f & _s) !== 0
    };
    if (this.current.set(t, o), Oi) {
      var c;
      ((c = tn) !== null && c !== void 0 ? c : tn = /* @__PURE__ */ new Set()).add(t);
    }
    z == null || z.set(t, o), i && pa(), Ce == null || Ce.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !i && l === null && nc(t, o), i || (En = null, ba = 0, this.mark(t, jt, s), En = null, or && yi.size > 0 && sc === 0 && rc());
  }
  deactivate() {
    G = Bi = z = Ce = fe = null;
  }
  flush() {
    var t = ca(this.previous);
    try {
      if (B(U, this, tr).call(this), Ki.size > 0) for (const n of Ki)
        Ki.delete(n), n.linked && !g(li, n) && B(U, n, tr).call(n);
    } finally {
      al = 0, Ya = null, _i = null, Hi = null, ae = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    B(U, this, ol).call(this, g(ma, this));
    for (const n of this.async_deriveds.values()) n.reject(Kt);
    B(U, this, Vi).call(this), (t = g(ui, this)) === null || t === void 0 || t.resolve();
  }
  commit_writes() {
    ue && (le(_a, this, !0), B(U, this, Qo).call(this), this.linked && this.prev !== null && B(U, this, Yo).call(this));
  }
  increment(t) {
    var n;
    if (ue) {
      var i = (n = g(tt, this).get(t)) !== null && n !== void 0 ? n : 0;
      g(tt, this).set(t, i + 1);
    }
  }
  decrement(t) {
    ue && (g(nn, this).push(t), !g(li, this) && (le(li, this, !0), kn(() => {
      le(li, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    g(Za, this).set(t, dt != null && dt.size ? dt : null);
  }
  ondiscard(t) {
    g(ma, this).set(t, dt != null && dt.size ? dt : null);
  }
  settled() {
    var t;
    return ((t = g(ui, this)) !== null && t !== void 0 ? t : le(ui, this, jr())).promise;
  }
  static ensure() {
    if (G === null) {
      const t = G = new sl();
      Bi === null && !hi && kn(() => {
        t.started || t.flush();
      });
    }
    return G;
  }
  activate() {
    if (G = this, fe = this, Ji !== this.id && (Ji = null), !ue) {
      z = Ce = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      z = Ce = null;
      return;
    }
    z = new Map(this.current), Ce = /* @__PURE__ */ new Map();
    for (let t = Fe; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && B(U, t, ll).call(t, this)) this.folded.push(t);
        else for (const [n, i] of t.previous) !z.has(n) && ((n.f & 2) !== 0 || !n.equals(i.v)) && z.set(n, i);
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
          var d = (c & jt) === 0;
          if (or && (c & 131072) !== 0)
            this.is_fork || (d && Xe(o, n), yi.add(o));
          else if ((c & 2) !== 0) {
            d && Xe(o, n);
            var h = o;
            Ce == null || Ce.delete(h), this.mark(h, Ye, i);
          } else if (d) {
            var p = o;
            (c & 16) !== 0 && rt !== null && (Xe(p, n), rt.add(p)), i !== null ? (Xe(p, n), i.push(p)) : this.schedule(p, n);
          }
        }
      }
    }
  }
  schedule(t, n) {
    if (Ya = t, fe !== null && fe !== this && t !== ie) {
      B(U, this, zi).call(this, t, (t.f & 2097152) !== 0 ? n : Ye);
      return;
    }
    if (Bi !== this && ie === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        B(U, this, zi).call(this, t, Ye);
        return;
      }
      n = Ye;
    }
    B(U, this, cl).call(this, t, n);
  }
};
nl = dn;
function er() {
  if (!ue) return !1;
  if (this.is_fork) return !0;
  for (const e of g(tt, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function di(e) {
  return g(Qn, this).has(e) || (e.f & 33554432) !== 0 && !g(Fn, this).has(e);
}
function Wo() {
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
  for (var e = this; e !== null; ) e = B(U, e, Fo).call(e);
}
function Fo() {
  var e;
  if (G = Bi = this, g(nn, this).length > 0) {
    for (const v of g(nn, this)) {
      var t, n = (t = g(tt, this).get(v)) !== null && t !== void 0 ? t : 0;
      n <= 1 ? g(tt, this).delete(v) : g(tt, this).set(v, n - 1);
    }
    g(nn, this).length = 0;
  }
  if (ae == null || ae.derived_cache.clear(), ue && this.started && Ji !== this.id && B(U, this, rl).call(this, this.current.keys()), this.started = !0, Ji = this.id, g(rn, this).size > 0) {
    for (const [v, w] of g(rn, this)) B(U, this, cl).call(this, v, w);
    g(rn, this).clear();
  }
  this.activate();
  for (var i = _i = [], a = [], s = Hi = []; g(en, this).length > 0; ) {
    al++ > 1e3 && (B(U, this, Vi).call(this), Zo());
    for (const v of B(U, this, Wo).call(this)) try {
      B(U, this, Uo).call(this, v, i, a);
    } catch (w) {
      throw es(v, !0), B(U, this, er).call(this) || this.discard(), w;
    }
    if (g(en, this).length > 0) {
      for (const v of a) g(en, this).push(v);
      for (const v of i) g(en, this).push(v);
      a.length = 0, i.length = 0;
    }
  }
  if (G = null, s.length > 0) {
    var r = nl.ensure();
    for (const v of s) (v.f & 1024) === 0 && r.schedule(v, Ye);
  }
  if (_i = null, Hi = null, this.merge_requests.size > 0) {
    const v = Array.from(this.merge_requests, vt).filter((w) => w !== this && w.linked && !w.is_fork).sort((w, x) => w.id - x.id);
    if (this.merge_requests.clear(), v.length > 0) {
      B(U, this, zn).call(this, a), B(U, this, zn).call(this, i);
      for (var l = this, o = v.length; o--; ) {
        var c = v[o];
        c !== l && (B(U, c, nr).call(c, l), l = c);
      }
      return l;
    }
  }
  if (B(U, this, er).call(this)) {
    B(U, this, zn).call(this, a), B(U, this, zn).call(this, i);
    for (const v of g(Qn, this)) es(v);
    return s.length > 0 ? G : null;
  }
  const d = B(U, this, Xo).call(this);
  if (d)
    return B(U, this, zn).call(this, a), B(U, this, zn).call(this, i), B(U, d, nr).call(d, this), d;
  if (ue && Rn.size > 0)
    for (const v of Rn) v.is_ready(this) && (v.reveal(), v.queue_effects(i));
  B(U, this, ul).call(this, !0), B(U, this, ol).call(this, g(Za, this));
  var h = Oi, p = tn;
  try {
    Oi = !0;
    var m = ar(a);
    Me && ir !== null && ir(), ar(i, m);
  } finally {
    Oi = h, tn = p;
  }
  (e = g(ui, this)) === null || e === void 0 || e.resolve();
  var b = G;
  if (g(tt, this).size === 0 && (g(en, this).length === 0 || b !== null) && B(U, this, Vi).call(this), ue && this.commit_writes(), b !== null && ae !== null)
    for (const [v, w] of ae.reverted_values) {
      var k;
      ((k = b.previous.get(v)) === null || k === void 0 ? void 0 : k.wv) !== w.wv && ae.reverted_values.delete(v);
    }
  return b;
}
function rl(e) {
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
function Uo(e, t, n) {
  e.f ^= Dt;
  for (var i = e.first; i !== null; ) {
    var a = i.f, s = (a & 96) !== 0;
    if (!(s && (a & 1024) !== 0 || (a & 139264) !== 0 || B(U, this, di).call(this, i)) && i.fn !== null) {
      s ? i.f ^= Dt : (a & 4) !== 0 ? t.push(i) : ue && (a & 16777224) !== 0 ? n.push(i) : fa(i) && ii(i);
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
function Xo() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && B(U, this, ll).call(this, e)) return e;
  return null;
}
function ll(e) {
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
    for (const [o, c] of g(rn, e)) B(U, this, zi).call(this, o, c);
    g(rn, e).clear();
  }
  const l = () => e.discard();
  this.oncommit(l), this.ondiscard(l), e.merged = this, B(U, e, Vi).call(e);
}
function zi(e, t) {
  (t === 2048 || g(rn, this).get(e) !== 2048) && g(rn, this).set(e, t);
}
function zn(e) {
  for (var t = 0; t < e.length; t += 1) {
    var n = e[t], i = n.f & (jt | Ye);
    i !== 0 && (B(U, this, zi).call(this, n, n.dv === null ? Ye : i), Xe(n, Dt));
  }
}
function Qo() {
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
          i && e ? a.discard() : t.length > 0 && (B(U, a, rl).call(a, t), Ki.add(a));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function ol(e) {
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
function cl(e, t) {
  (e.f & 2048) === 0 && Xe(e, t), g(en, this).push(e);
}
function ul(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [s, r] of t) {
      if ((s.f & 16386) === 0) {
        var n = (s.f & 4194304) !== 0 && is(r) && !is(s);
        if (e && !n && (Ll(s, r), (s.f & 4194304) !== 0))
          for (let l = Fe; l !== null; l = l.next) {
            var i;
            if (l !== this && !(!((i = l.records) === null || i === void 0) && i.has(s))) {
              var a;
              (a = l.async_deriveds.get(s)) === null || a === void 0 || a.reject(Kt);
            }
          }
        Hc(s);
      }
      Yi(s, r);
    }
  }
}
function Yo() {
  if (ue) {
    var e = this.prev, t = Fe;
    e.next = this.next, this.next === null ? An = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = Fe = this, this.id = t.id - 1;
  }
}
function Vi() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? Fe = t : e.next = t, t === null ? An = e : t.prev = e, this.linked = !1, B(U, this, ul).call(this);
  }
}
var ir = null;
function Ss(e) {
  var t = hi, n = fe !== G ? fe : null;
  hi = !0;
  try {
    var i;
    for (e && (Ss(), i = e()); ; ) {
      if (Ko(), G === null) return i;
      G.flush();
    }
  } finally {
    hi = t, fe = n;
  }
}
function Zo() {
  if (0) {
    var e;
    for (const i of G.current.keys()) {
      var t;
      for (const [a, s] of (t = i.updated) !== null && t !== void 0 ? t : [])
        var n;
    }
  }
  try {
    $o();
  } catch (i) {
    qt(i, Ya);
  }
}
var Oi = !1, tn = null, rt = null, dt = null;
function ec(e) {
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
    if ((a.f & 24576) === 0 && !(G != null && G.is_skipped(a)) && !ec(a) && fa(a)) {
      rt = /* @__PURE__ */ new Set();
      var s = ki;
      if (ii(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && yl(a), (rt == null ? void 0 : rt.size) > 0) {
        var r = ae;
        t !== null && ca(t);
        var l = dt;
        dt = new Map(t);
        try {
          for (const d of rt) {
            if ((d.f & 24576) !== 0 || G != null && G.is_skipped(d)) continue;
            const h = [d];
            let p = d.parent;
            for (; p !== null; )
              rt.has(p) && (rt.delete(p), h.push(p)), p = p.parent;
            for (let m = h.length - 1; m >= 0; m--) {
              const b = h[m];
              (b.f & 24576) !== 0 || G != null && G.is_skipped(b) || ii(b);
            }
          }
        } finally {
          dt = l, rt == null || rt.clear(), ae = r;
        }
      }
      if (ki !== s && G !== null && tn !== null) for (const d of tn) {
        var o = G.current.get(d);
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
function tc(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); ) n = n.next;
  return n;
}
function nc(e, t) {
  pa(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | On : e.f & ~On, (e.f & 2) !== 0 && (e.f |= Dn, Ti(e));
}
function ic(e) {
  var t = z, n = Ce, i = fe;
  z = Ce = fe = null;
  try {
    e();
  } finally {
    z = t, Ce = n, fe = i;
  }
}
function es(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    Xe(e, Dt);
    for (var n = e.first; n !== null; )
      es(n, t), n = n.next;
  }
}
function sr(e, t) {
  return e.label = t, ac(e.v, t), e;
}
function ac(e, t) {
  var n;
  try {
    n = e == null ? void 0 : e[go];
  } catch (i) {
    return e;
  }
  return n == null || n.call(e, t), e;
}
var yi = /* @__PURE__ */ new Set();
var sc = 0;
function wi(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Vr,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function re(e, t) {
  const n = wi(e, t);
  return Tl(n), n;
}
// @__NO_SIDE_EFFECTS__
function Ts(e, t = !1, n = !0) {
  const i = wi(e);
  if (t || (i.equals = Fr), la && n && Ke !== null && Ke.l !== null) {
    var a, s;
    ((s = (a = Ke.l).s) !== null && s !== void 0 ? s : a.s = []).push(i);
  }
  return i;
}
function Ri(e) {
  ie !== null && (!yt || (ie.f & 131072) !== 0) && Mi() && (ie.f & 4325394) !== 0 && (xt === null || !xt.has(e)) && Io();
}
function R(e, t, n = !1) {
  return Ri(e), _n(e, t, n);
}
function _n(e, t, n = !1) {
  let i = n ? _t(t) : t;
  return Wi(e, i, Hi);
}
function Wi(e, t, n = null) {
  var i = e.equals(t) && (e.f & 8388608) === 0, a = z == null ? void 0 : z.get(e);
  if (!i || a !== void 0 && (a.e || !e.equals.call(a, t))) {
    var s = dn.ensure();
    if ((e.f & 67110914) === 2050 && oa(e), s.capture(e, t, i, !1, n), 0 && (tracing_mode_flag || te !== null))
      var r, l, o;
    Mi() && te !== null && (te.f & 1024) !== 0 && (te.f & 96) === 0 && (ut === null ? Nc([e]) : ut.push(e));
  } else Mt && il(e);
  return t;
}
function rc() {
  ic(lc);
}
function lc() {
  for (const e of yi) {
    (e.f & 1024) !== 0 && Xe(e, Ye);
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
  _n(e, e.v + 1);
}
var oc = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function ya(e) {
  var t;
  return ((t = z == null ? void 0 : z.get(e)) !== null && t !== void 0 ? t : e).v;
}
function lr(e) {
  var t, n = Mt && e.wv <= va ? ae == null ? void 0 : ae.reverted_values.get(e) : void 0;
  return ((t = n != null ? n : z == null ? void 0 : z.get(e)) !== null && t !== void 0 ? t : e).v;
}
function _t(e) {
  if (typeof e != "object" || e === null || pi in e || Jr in e) return e;
  const t = gs(e);
  if (t !== Dr && t !== co) return e;
  var n = /* @__PURE__ */ new Map(), i = hs(e), a = /* @__PURE__ */ re(0), s = null, r = Bn, l = (p) => {
    if (Bn === r) return p();
    var m = ie, b = Bn;
    ft(null), vr(r);
    var k = p();
    return ft(m), vr(b), k;
  };
  i && n.set("length", /* @__PURE__ */ re(e.length, s));
  var o = "";
  let c = !1;
  function d(p) {
    if (!c) {
      c = !0, o = p, sr(a, `${o} version`);
      for (const [m, b] of n) sr(b, cc(o, m));
      c = !1;
    }
  }
  var h = (p, m) => l(() => {
    var b = m != null && m.writable ? m.value : Re, k = /* @__PURE__ */ re(b, s);
    try {
      k.v = _t(b);
    } catch (v) {
    }
    return k;
  });
  return new Proxy(e, {
    defineProperty(p, m, b) {
      (!("value" in b) || b.configurable === !1 || b.enumerable === !1 || b.writable === !1) && Ao(), Ri(a);
      var k = n.get(m);
      return k === void 0 ? l(() => {
        var v = /* @__PURE__ */ re(b.value, s);
        return n.set(m, v), v;
      }) : _n(k, b.value, !0), !0;
    },
    deleteProperty(p, m) {
      Ri(a);
      var b = n.get(m);
      return b === void 0 && m in p && (b = h(m, yn(p, m)), n.set(m, b)), b !== void 0 && (_n(b, Re), rr(a)), !0;
    },
    get(p, m, b) {
      var k;
      if (m === pi) return e;
      var v = n.get(m), w = m in p;
      if (v === void 0 && (!w || !((k = yn(p, m)) === null || k === void 0) && k.writable) && (v = l(() => {
        var $ = _t(w ? p[m] : Re), M = /* @__PURE__ */ re($, s);
        return M;
      }), n.set(m, v)), v !== void 0) {
        var x = f(v);
        return x === Re ? void 0 : x;
      }
      return Reflect.get(p, m, b);
    },
    getOwnPropertyDescriptor(p, m) {
      var b;
      (b = this.has) === null || b === void 0 || b.call(this, p, m);
      var k = Reflect.getOwnPropertyDescriptor(p, m), v = n.get(m);
      if (v !== void 0) {
        var w = f(v);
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
      return k !== void 0 || (te !== null || ie !== null) && (!v || !((b = yn(p, m)) === null || b === void 0) && b.writable) ? (k === void 0 && (k = l(() => {
        var w = v ? _t(p[m]) : Re, x = /* @__PURE__ */ re(w, s);
        return x;
      }), n.set(m, k)), f(k) !== Re) : v;
    },
    set(p, m, b, k) {
      Ri(a);
      var v = n.get(m), w = m in p;
      if (i && m === "length") for (var x = b; x < ya(v); x += 1) {
        var $ = n.get(x + "");
        $ === void 0 && x in p && ($ = h(x + "", yn(p, x)), n.set(x + "", $)), $ !== void 0 && _n($, Re);
      }
      var M = yn(p, m);
      if (v === void 0)
        (!w || M != null && M.writable) && (v = h(m, M), _n(v, _t(b)), n.set(m, v));
      else {
        w = ya(v) !== Re;
        var S = l(() => _t(b));
        _n(v, S);
      }
      if (M != null && M.set && M.set.call(k, b), !w) {
        if (i && typeof m == "string") {
          var A = n.get("length"), D = Number(m);
          Number.isInteger(D) && D >= ya(A) && _n(A, D + 1);
        }
        rr(a);
      }
      return !0;
    },
    ownKeys(p) {
      f(a);
      var m = Reflect.ownKeys(p).filter((v) => {
        var w = n.get(v);
        return w === void 0 || lr(w) !== Re;
      });
      for (var [b, k] of n) lr(k) !== Re && !(b in p) && m.push(b);
      return m;
    },
    setPrototypeOf() {
      Po();
    }
  });
}
function cc(e, t) {
  var n;
  return typeof t == "symbol" ? `${e}[Symbol(${(n = t.description) !== null && n !== void 0 ? n : ""})]` : oc.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var ts, uc;
var dl = Xr, vl = Xr;
function dc() {
  if (ts === void 0) {
    ts = window, uc = document;
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    dl = yn(t, "firstChild").get, vl = yn(t, "nextSibling").get, Ys(e) && (e[Fa] = void 0, e[Wa] = null, e[bo] = void 0, e.__e = void 0), Ys(n) && (n[Ii] = void 0);
  }
}
function Fi() {
  return E ? E.createText("") : document.createTextNode("");
}
function qn() {
  return E ? E.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function on(e) {
  return E ? E.getFirstChild(e) : dl.call(e);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
  return E ? E.getNextSibling(e) : vl.call(e);
}
function y(e, t) {
  if (!ee) return /* @__PURE__ */ on(e);
  var n = /* @__PURE__ */ on(oe);
  if (n === null) n = St(oe, Fi());
  else if (t && zt(n) !== 3) {
    var i = Fi();
    return jn(n, i), nt(i), i;
  }
  return t && Es(n), nt(n), n;
}
function et(e, t = !1) {
  if (!ee) {
    var n = /* @__PURE__ */ on(e);
    return pc(n) && Hn(n) === "" ? /* @__PURE__ */ Jt(n) : n;
  }
  if (t) {
    if (zt(oe) !== 3) {
      var i = Fi();
      return oe && jn(oe, i), nt(i), i;
    }
    Es(oe);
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
      return i === null ? a && fc(a, s) : jn(i, s), nt(s), s;
    }
    Es(i);
  }
  return nt(i), i;
}
function Ms(e) {
  if (E) {
    for (var t = E.getFirstChild(e); t !== null; ) {
      var n = E.getNextSibling(t);
      E.remove(t), t = n;
    }
    return;
  }
  e.textContent = "";
}
function pl() {
  return !ue && dt === null ? !1 : (te.f & ms) !== 0;
}
function fl(e, t, n) {
  return E ? E.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Gn() {
  return E ? E.createFragment() : document.createDocumentFragment();
}
function vc(e = "") {
  return E ? E.createComment(e) : document.createComment(e);
}
function $s(e, t, n = "") {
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
function Es(e) {
  if (E || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && zt(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function pc(e) {
  return E ? !!e && zt(e) === 8 : e instanceof Comment;
}
function zt(e) {
  if (e != null) {
    if (E) {
      const t = E.getNodeType(e);
      return _o[t];
    }
    return e.nodeType;
  }
}
function Cs(e) {
  return E ? "" : e.nodeName;
}
function hl(e) {
  return E ? E.getLastChild(e) : e.lastChild;
}
function gl(e) {
  return E ? E.getParent(e) : e.parentNode;
}
function St(e, t) {
  return E ? (E.insert(e, t, null), t) : e.appendChild(t);
}
function jn(e, t) {
  if (E) {
    var n = E.getParent(e);
    E.insert(n, t, e);
    return;
  }
  e.before(t);
}
function fc(e, t) {
  if (E) {
    var n = E.getParent(e), i = E.getNextSibling(e);
    E.insert(n, t, i);
    return;
  }
  e.after(t);
}
function As(e) {
  if (E) {
    E.remove(e);
    return;
  }
  e.remove();
}
function hc(e, t) {
  return E ? (E.remove(t), t) : e.removeChild(t);
}
function gc(e, t) {
  if (E) {
    E.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Hn(e) {
  return E ? E.getText(e) : e.nodeValue;
}
function Ps(e, t, n, i) {
  i == null ? e.removeAttribute(t, n) : e.setAttribute(t, n, i);
}
function bc(e, t) {
  if (E) {
    Ps(E, e, "value", t);
    return;
  }
  e.value = t != null ? t : "";
}
function mc(e, t) {
  if (E) {
    Ps(E, e, "checked", t);
    return;
  }
  e.checked = t;
}
function ua(e, t) {
  return E ? E.getAttribute(e, t) : e.getAttribute(t);
}
function Is(e, t) {
  if (E) {
    E.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function ns(e, t) {
  return E ? E.hasAttribute(e, t) : e.hasAttribute(t);
}
function _c(e, t) {
  E && Ur("innerHTML"), e.innerHTML = t;
}
function yc(e, t) {
  return E && Ur("importNode"), document.importNode(e, t);
}
function bl(e, t, n, i) {
  if (E) {
    E.addEventListener(e, t, n, i);
    return;
  }
  e.addEventListener(t, n, i);
}
function wc(e, t, n, i) {
  if (E) {
    E.removeEventListener(e, t, n, i);
    return;
  }
  e.removeEventListener(t, n, i);
}
function kc(e, t, n) {
  e.classList.toggle(t, n);
}
function xc(e) {
  var t = te;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  qt(e, t);
}
function qt(e, t) {
  if (e === wn) throw e;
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
function Sc(e) {
  te === null && (ie === null && Mo(e), To()), Mt && So(e);
}
function Tc(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Vt(e, t) {
  var n = te;
  n !== null && (n.f & 8192) !== 0 && (e |= bs);
  var i = {
    ctx: Ke,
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
    r: E
  }, a = i;
  if ((e & 4) !== 0)
    _i !== null ? _i.push(i) : dn.ensure().schedule(i, jt);
  else if (t !== null) {
    try {
      ii(i);
    } catch (l) {
      throw Ze(i), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && (a.f & 524288) === 0 && (a = a.first, (e & 16) !== 0 && (e & 65536) !== 0 && a !== null && (a.f |= aa));
  }
  if (a !== null && (a.parent = n, n !== null && Tc(a, n), ie !== null && (ie.f & 2) !== 0 && (e & 64) === 0)) {
    var s, r = ie;
    ((s = r.effects) !== null && s !== void 0 ? s : r.effects = []).push(a);
  }
  return i;
}
function Mc() {
  return ie !== null && !yt;
}
function Ls(e) {
  const t = Vt(8, null);
  return Xe(t, Dt), t.teardown = e, t;
}
function Ve(e) {
  Sc("$effect");
  var t = te.f;
  if (!ie && (t & 32) !== 0 && Ke !== null && !Ke.i) {
    var n, i = Ke;
    ((n = i.e) !== null && n !== void 0 ? n : i.e = []).push(e);
  } else return ml(e);
}
function ml(e) {
  return Vt(4 | fo, e);
}
var or = !1;
function $c(e) {
  dn.ensure();
  const t = Vt(64 | si, e);
  return () => {
    Ze(t);
  };
}
function Ec(e) {
  dn.ensure();
  const t = Vt(64 | si, e);
  return (n = {}) => new Promise((i) => {
    n.outro ? ri(t, () => {
      Ze(t), i(void 0);
    }) : (Ze(t), i(void 0));
  });
}
function Cc(e) {
  return Vt(4, e);
}
function Ac(e) {
  return Vt(_s | si, e);
}
function Ns(e, t = 0) {
  return Vt(8 | t, e);
}
function ke(e, t = [], n = [], i = []) {
  Ro(i, t, n, (a) => {
    Vt(8, () => {
      e(...a.map(f));
    });
  });
}
function da(e, t = 0) {
  var n = Vt(16 | t, e);
  return n;
}
function ot(e) {
  return Vt(32 | si, e);
}
function _l(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Mt, i = va, a = ae, s = ie;
    dr(!0), ft(null);
    try {
      t.call(null);
    } catch (r) {
      qt(r, e.parent);
    } finally {
      dr(n, i), Qa(a), ft(s);
    }
  }
}
function Bs(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Gs(n);
    var i = n.next;
    (n.f & 64) !== 0 ? n.parent = null : Ze(n, t), n = i;
  }
}
function Pc(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & 32) === 0 && Ze(t), t = n;
  }
}
function Ze(e, t = !0) {
  var n = !1, i = Me ? cn(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Ic(e.nodes.start, e.nodes.end), n = !0), e.f |= Va, Bs(e, t && !n), Ds(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null) for (const r of a) r.stop();
    _l(e);
  } finally {
    Me && un(i);
  }
  e.f ^= Va, e.f |= Hr;
  var s = e.parent;
  s !== null && s.first !== null && yl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Ic(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Jt(e);
    As(e), e = n;
  }
}
function yl(e) {
  var t = e.parent, n = e.prev, i = e.next;
  n !== null && (n.next = i), i !== null && (i.prev = n), t !== null && (t.first === e && (t.first = i), t.last === e && (t.last = n));
}
function ri(e, t, n = !0) {
  var i = [];
  e.f |= 256, wl(e, i, !0);
  var a = () => {
    n && Ze(e), t && t();
  }, s = i.length;
  if (s > 0) {
    var r = ae, l = () => {
      if (!--s) {
        var c = ae;
        try {
          r && (r.derived_cache.clear(), Qa(r)), a();
        } finally {
          r && Qa(c);
        }
      }
    };
    for (var o of i) o.out(l);
  } else a();
}
function wl(e, t, n) {
  if ((e.f & 8192) === 0) {
    e.f ^= bs;
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i) (l.is_global || n) && t.push(l);
    for (var a = e.first; a !== null; ) {
      var s = a.next;
      if ((a.f & 64) === 0) {
        var r = (a.f & 65536) !== 0 || (a.f & 32) !== 0 && (e.f & 16) !== 0;
        wl(a, t, r ? n : !1);
      }
      a = s;
    }
  }
}
function Ui(e) {
  e.f &= -257, kl(e, !0);
}
function kl(e, t) {
  var n;
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= bs;
    var i = ue && (e.f & 128) !== 0 && ((n = e.b) === null || n === void 0 ? void 0 : n.is_pending);
    ((e.f & 1024) === 0 || i) && dn.ensure().schedule(e, Ye);
    for (var a = e.first; a !== null; ) {
      var s = a.next, r = (a.f & 65536) !== 0 || (a.f & 32) !== 0;
      kl(a, r ? t : !1), a = s;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l) (o.is_global || t) && o.in();
  }
}
function Ks(e, t) {
  if (e.nodes) {
    var n = Me ? cn(e.r) : null;
    try {
      for (var i = e.nodes.start, a = e.nodes.end; i !== null; ) {
        var s = i === a ? null : /* @__PURE__ */ Jt(i);
        St(t, i), i = s;
      }
    } finally {
      Me && un(n);
    }
  }
}
var wa = null;
function cr(e) {
  ee && /* @__PURE__ */ on(e) !== null && Ms(e);
}
var ur = !1;
function xl() {
  ur || (ur = !0, bl(document, "reset", (e) => {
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
  ft(null), Ht(null);
  try {
    return e();
  } finally {
    ft(t), Ht(n);
  }
}
function Lc(e, t, n, i = n) {
  e.addEventListener(t, () => Xi(n));
  const a = e[fi];
  a ? e[fi] = () => {
    a(), i(!0);
  } : e[fi] = () => i(!0), xl();
}
var Mt = !1, va = 0;
function dr(e, t = ki) {
  Mt = e, va = t;
}
var Sl = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, ie = null, yt = !1;
function ft(e) {
  ie = e;
}
var te = null;
function Ht(e) {
  te = e;
}
var xt = null;
function Tl(e) {
  if (ie !== null && (!ue && (ie.f & 2097152) !== 0 || (ie.f & 2) !== 0)) {
    var t;
    ((t = xt) !== null && t !== void 0 ? t : xt = /* @__PURE__ */ new Set()).add(e);
  }
}
var Ae = null, lt = 0, ln = null, ut = null;
function Nc(e) {
  ut = e;
}
var ki = 1, In = 0, Bn = In;
function vr(e) {
  Bn = e;
}
var Gt = 0, De = null, xi = 0;
function pa() {
  Gt !== 0 && (De == null || De.clear(), xi++);
}
function Bc() {
  Gt = 0, De = null;
}
function Kc(e) {
  if (De !== null) {
    var t = De.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Oc(e, t, n) {
  De !== null && n === xi && De.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Os(e = !1) {
  return e || pa(), ++ki;
}
function Ml(e) {
  var t;
  return z === null ? (mi(e), e.wv) : (e.f & 2) !== 0 ? ji(e).wv : ((t = z.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function Qi(e, t) {
  if (e !== null) {
    if (Gt !== 0 && z !== null) {
      var n;
      Gt += t.length, Gt > 1e5 && ((n = De) !== null && n !== void 0 || (De = /* @__PURE__ */ new Map()));
    }
    for (var i = 0; i < t.length; i++) if (Ml(e[i]) !== t[i]) return !1;
  }
  return !0;
}
function Rs(e, t, n = null) {
  if (e !== null) for (var i = 0; i < e.length; i++) {
    var a = e[i];
    if ((a.f & 2) === 0) {
      if (Ml(a) > t) return !0;
      continue;
    }
    var s = a;
    if (z === null ? mi(a) : s = ji(a), s.wv > t) {
      if (s === a ? (a.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (n === null) n = /* @__PURE__ */ new Set();
      else if (n.has(s)) continue;
      if (Rs(s.deps, t, n)) return !0;
      n.add(s);
    }
  }
  return !1;
}
function $l(e) {
  return (e.f & 4194320) !== 0 && (fe == null ? void 0 : fe.get_record(e)) || e;
}
function fa(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Rs(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var n = $l(e), i = n.deps, a = n.dv;
    if (a === null) return !0;
    if (z === null) {
      var s = Gt !== 0, r = xi;
      if (s && (Gt += a.length, Gt > 1e5)) {
        var l;
        if ((l = De) !== null && l !== void 0 || (De = /* @__PURE__ */ new Map()), (t & 512) === 0 && De.get(e) === null) return !1;
      }
      for (var o = 0, c = a.length; o < c; o++) {
        var d = i[o];
        if (mi(d), d.wv !== a[o]) return !0;
      }
      s && (t & 514) === 2 && r === xi && (De == null || De.set(e, null));
    } else if (!Qi(i, a)) return !0;
  }
  return (t & 512) !== 0 && Xe(e, Dt), !1;
}
function El(e, t, n) {
  var i = e.reactions;
  if (i !== null && !(!ue && xt !== null && xt.has(e)))
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if ((s.f & 2) !== 0) {
        var r, l = s;
        if ((r = n) !== null && r !== void 0 || (n = /* @__PURE__ */ new Set()), n.has(l)) continue;
        n.add(l), El(l, t, n);
      } else t === s && G.schedule(t, n === void 0 ? jt : Ye);
    }
}
var je = null, Tt = !1;
function xn(e) {
  Tt && e && Xi(() => e.abort(Ua));
}
function Yi(e, t, n = !1) {
  if (!(!Tt || !(t != null && t.ac))) {
    for (var i = Fe; i !== null; i = i.next) {
      var a;
      if (((a = i.records) === null || a === void 0 ? void 0 : a.get(e)) === t && !(n && (i === fe || qs(G, i)))) return;
    }
    xn(t.ac), t.ac = null;
  }
}
function Rc(e, t) {
  var n, i = G, a = (t & 2) !== 0;
  if (!(a && Mt)) {
    var s = i === null || !i.is_fork;
    Yi(e, fe == null || (n = fe.records) === null || n === void 0 ? void 0 : n.get(e), !0), (a ? z === null || s && is(e) : s) && xn(e.ac);
    for (var r = Fe; r !== null; r = r.next) {
      var l;
      qs(i, r) && Yi(e, (l = r.records) === null || l === void 0 ? void 0 : l.get(e), !0);
    }
  }
}
function Cl(e) {
  xn(e.ac), e.ac = je;
}
function is({ deps: e, dv: t }) {
  return t === null || t.some((n, i) => e[i].wv !== n);
}
function qs(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (z === null || t.previous.size === 0 || e.folded.includes(t));
}
function Gs(e) {
  if (!Tt || (e.f & 134217728) === 0) return !1;
  e.f ^= ho, xn(e.ac), e.ac = null;
  for (var t = Fe; t !== null; t = t.next) {
    var n, i = (n = t.records) === null || n === void 0 ? void 0 : n.get(e);
    i != null && i.ac && (xn(i.ac), i.ac = null);
  }
  return !0;
}
function qc(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : fe !== null && fe === G;
}
function Al(e) {
  const t = G;
  var n = Ae, i = lt, a = ln, s = ut, r = ie, l = xt, o = Ke, c = yt, d = Bn, h = e.f;
  Ae = null, lt = 0, ln = null, ut = null, ie = (h & 96) === 0 ? e : null, xt = null, ni(e.ctx), yt = !1, Bn = ++In;
  var p = je;
  je = null, Tt && (h & 134217728) !== 0 && Rc(e, h);
  try {
    e.f |= Zs;
    var m = e.fn, b = m();
    if (e.f |= ms, pr(e, h, b, !1), Mi() && ut !== null && !yt && (Ae !== null || lt > 0) && (e.f & 6146) === 0) for (var k = 0; k < ut.length; k++) El(ut[k], e);
    if (r !== null && r !== e) {
      if (In++, r.deps !== null) for (let x = 0; x < i; x += 1) r.deps[x].rv = In;
      if (n !== null) for (const x of n) x.rv = In;
      ut !== null && (s === null ? s = ut : s.push(...ut));
    }
    return b;
  } catch (x) {
    var v = x;
    try {
      v = xc(x);
    } finally {
      pr(e, h, v, v === x);
    }
    return v;
  } finally {
    var w = je == null ? void 0 : je.signal;
    Tt && t !== null && w !== void 0 && w.addEventListener("abort", () => {
      if (G !== null) {
        const x = vt(t);
        x !== G && x.linked && !x.is_fork && G.merge_requests.add(x);
      }
    }), e.f ^= Zs, Ae = n, lt = i, ln = a, ut = s, ie = r, xt = l, ni(o), yt = c, Bn = d, je = p;
  }
}
function pr(e, t, n, i) {
  var a = e.deps, s = lt + (Ae === null ? 0 : Ae.length), r = e.dv;
  if ((e.f & 16384) !== 0) {
    xn(je);
    return;
  }
  if (Tt && je !== null && (e.f & 134217728) === 0 && (xn(je), je = null), (t & 2) !== 0 && Mt) {
    for (var l = 0, o = 0; o < s; o++) {
      var c = o < lt ? a[o] : Ae[o - lt];
      l = Math.max(l, Rl(c));
    }
    Sl = {
      v: n,
      wv: l,
      e: i,
      assigned: (t & Dn) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && z === null && Fe !== null && Fe.next !== null && Il(e, t), Ae === null && z === null && r !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & 4194320) === 0) {
    for (var d = 0; d < s; d++) r[d] = a[d].wv;
    r.length !== s && (r.length = s), (t & 2) !== 0 && Pl(e, n, i), Tt && (e.ac || je) && Cl(e);
    return;
  }
  Gc(e, t, s, n, i);
}
function Pl(e, t, n) {
  var i = e.f & ~Dn;
  (n || (i & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Os(!0), i = n ? i | On : i & ~On), e.f = i, Ti(e);
}
function Gc(e, t, n, i, a) {
  var s = qc(t);
  if (z !== null && (t & 2) !== 0) {
    var r = z.get(e);
    r !== void 0 && r.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  if (Ae !== null || lt !== (l == null ? void 0 : l.length)) {
    var c;
    o = lt === 0 ? Ae : l.slice(0, lt).concat((c = Ae) !== null && c !== void 0 ? c : []);
  }
  for (var d = !s && z === null && e.dv !== null ? e.dv : [], h = 0; h < n; h++) {
    var p = o[h];
    d[h] = Dc(p), z !== null && (t & 2) !== 0 && (d[h] !== p.wv || (p.f & 1026) === 2) && (s = !0);
  }
  d.length !== n && (d.length = n), !s && z !== null && (t & 2) !== 0 && Il(e, t);
  var m = s || Nl(e), b = Mc() && (e.f & 512) !== 0, k = e.edges;
  if (s && k !== null) {
    if (Ae !== null) {
      e.edges = k = k.slice();
      for (p of Ae) if (!ai.call(k, p)) {
        var v, w;
        k.push(p), b && ((w = (v = p).reactions) !== null && w !== void 0 ? w : v.reactions = []).push(e);
      }
    }
  } else if (!m && k === l) {
    if (k !== null) for (h = lt; h < k.length; h++) Zi(e, k[h]);
    if (b && Ae !== null) {
      var x, $;
      for (p of Ae) (($ = (x = p).reactions) !== null && $ !== void 0 ? $ : x.reactions = []).push(e);
    }
    e.edges = o;
  } else {
    var M, S = new Set(o);
    if (m) for (var A = Fe; A !== null; A = A.next) {
      var D, O;
      for (p of (D = (O = A.records) === null || O === void 0 || (O = O.get(e)) === null || O === void 0 ? void 0 : O.deps) !== null && D !== void 0 ? D : []) S.add(p);
    }
    var X = m ? Array.from(S) : o;
    for (p of (M = k) !== null && M !== void 0 ? M : []) S.delete(p) || Zi(e, p);
    if (b) {
      var de, ve;
      for (p of S) ((ve = (de = p).reactions) !== null && ve !== void 0 ? ve : de.reactions = []).push(e);
    }
    e.edges = X;
  }
  if (s) {
    var _e, Q = fe;
    ((_e = Q.records) !== null && _e !== void 0 ? _e : Q.records = /* @__PURE__ */ new Map()).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: i,
      e: a,
      wv: jc(e, Q, i, a),
      ac: je
    } : {
      deps: o,
      dv: d,
      ac: je
    });
  } else if (e.deps = o, e.dv = d, Tt && (e.ac || je) && Cl(e), (t & 2) !== 0) {
    var T;
    Pl(e, i, a), fe == null || (T = fe.records) === null || T === void 0 || T.delete(e);
  }
}
function Il(e, t) {
  var n = e.dv;
  if (!(n === null || n.length === 0 || (t & 67108864) !== 0)) {
    for (var i, a = Tt ? e.ac : null, s = a !== null && G !== null && G.is_fork && !a.signal.aborted, r = Fe; r !== null; r = r.next) {
      var l;
      if (r !== fe && !(!((l = r.records) === null || l === void 0) && l.has(e)) && (a === null || s || qs(G, r))) {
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
function Dc(e) {
  var t;
  if (z === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var n, i = Ce.get(e);
    return i !== void 0 ? i.wv : (n = ln == null ? void 0 : ln.get(e)) !== null && n !== void 0 ? n : -1;
  }
  return ((t = z.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function jc(e, t, n, i) {
  if (!i) {
    var a = t.get_record(e);
    if (a !== void 0 && !a.e && e.equals.call(a, n)) return a.wv;
    if ((e.f & 8388608) === 0 && e.equals(n)) return e.wv;
  }
  return Os(!0);
}
function Ll(e, t) {
  var n;
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var i = e;
    i.v = t.v, i.wv = t.wv, i.f = (t.e ? i.f | On : i.f & ~On) & ~Dn, Ti(i);
  }
  Tt && xn(e.ac), e.ac = (n = t.ac) !== null && n !== void 0 ? n : null, t.ac = null;
}
function Nl(e) {
  for (var t = Fe; t !== null; t = t.next) {
    var n;
    if (!((n = t.records) === null || n === void 0) && n.has(e)) return !0;
  }
  return !1;
}
function Hc(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || Nl(e))) {
    for (var i of t) (n === null || !ai.call(n, i)) && Zi(e, i);
    e.edges = n;
  }
}
function Bl(e, t) {
  var n, i = (n = e.reactions) !== null && n !== void 0 ? n : e.reactions = [];
  ai.call(i, t) || i.push(t);
}
function Zi(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var i = lo.call(n, e);
    if (i !== -1) {
      var a = n.length - 1;
      a === 0 ? n = t.reactions = null : (n[i] = n[a], n.pop());
    }
  }
  if (n === null && (t.f & 2) !== 0 && (Ae === null || !ai.call(Ae, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, Ce == null || Ce.delete(s)), s.v !== Re && Ti(s), Tt && Gs(s)) {
      var r;
      pa(), Xe(s, jt), s.dv = null;
      for (var l = Fe; l !== null; l = l.next) (r = l.records) === null || r === void 0 || r.delete(s);
      Ce == null || Ce.delete(s);
    }
    zo(s), Ds(s);
  }
}
function Ds(e) {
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
    var i = Me ? cn(e.r) : null;
    if (0)
      var a, s, r;
    try {
      (t & 16777232) !== 0 ? Pc(e) : Bs(e), _l(e);
      var l = Al(e);
      if (e.teardown = typeof l == "function" ? l : null, e.wv = ki, 0)
        for (var o of e.edges) ;
    } finally {
      te = n, Me && un(i);
    }
  }
}
async function Jc() {
  if (ue) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), Ss();
}
function f(e) {
  var t = e.f, n = (t & 2) !== 0, i = !1;
  wa == null || wa.add(e);
  var a = null;
  if (ie !== null && !yt && !(te !== null && (te.f & 16384) !== 0) && (xt === null || !xt.has(e))) {
    i = n && (e.f & 512) === 0 && (ie.f & 512) !== 0;
    var s = ie.deps;
    if ((ie.f & 2097152) !== 0)
      e.rv < In && (e.rv = In, Ae === null && s !== null && s[lt] === e ? lt++ : Ae === null ? Ae = [e] : Ae.push(e));
    else {
      a = ie;
      var r = ie.edges;
      (r === null || !ai.call(r, e)) && (ie.edges = r === null ? [e] : [...r, e]), Bl(e, ie);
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
    var d = Ol(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var h;
  if (n) {
    var p = e, m = (p.f & ms) === 0;
    if (i && (p.f |= 512), (t & 512) === 0 && !m && Gt === 0) {
      Gt = 1;
      try {
        z === null ? mi(p) : h = ji(p);
      } finally {
        Bc();
      }
    } else z === null ? mi(p) : h = ji(p);
    if (h !== void 0 && (p.f & 512) === 0 && ie !== null && !yt && (ie.f & 2097152) !== 0) {
      var b, k = ((b = ln) !== null && b !== void 0 ? b : ln = /* @__PURE__ */ new Map()).get(p);
      ln.set(p, k === void 0 || k === h.wv ? h.wv : -1);
    }
    i && !m && (tl(p), Kl(p));
  } else z !== null && (h = z.get(e));
  if (a !== null && zc(a, e, h === void 0 ? e.wv : h.wv), h !== void 0 && h !== e) {
    if (h.e) throw h.v;
    return h.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function zc(e, t, n) {
  var i = $l(e), a = i.deps;
  i.dv !== null && (a === null || !ai.call(a, t)) && (i.deps = a === null ? [t] : [...a, t], i.dv.push(n));
}
function Kl(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Bl(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (tl(t), Kl(t));
}
function Ol(e) {
  var t, n, i, a = e.wv > va || ae == null ? void 0 : ae.reverted_values.get(e);
  if ((e.f & 2) === 0) return a;
  var s = e, r = (ae != null ? ae : ca()).derived_cache, l = r.get(s);
  if (l !== void 0) return l;
  var o = a != null ? a : z == null ? void 0 : z.get(s), c = o === void 0 ? (s.f & Dn) !== 0 : o.assigned, d = o === void 0 && !c ? s.dv : null, h = (t = s.deps) !== null && t !== void 0 ? t : [], p = c || d !== null, m = (n = d == null ? void 0 : d.length) !== null && n !== void 0 ? n : h.length;
  (i = o) !== null && i !== void 0 || (o = {
    v: s.v,
    wv: s.wv,
    e: (s.f & 8388608) !== 0,
    assigned: (s.f & 67108864) !== 0
  });
  for (var b = 0; p && b < m; b++) {
    var k = Rl(h[b]);
    p = d === null ? k <= o.wv : k === d[b];
  }
  return p ? l = o : (oa(s), l = Sl, o.wv < l.wv && !o.e && !l.e && s.equals.call(o, l.v) && (l.wv = o.wv)), r.set(s, l), l;
}
function Rl(e) {
  var t, n;
  return ((t = (n = Ol(e)) !== null && n !== void 0 ? n : z == null ? void 0 : z.get(e)) !== null && t !== void 0 ? t : e).wv;
}
function $i(e) {
  var t = yt;
  try {
    return yt = !0, e();
  } finally {
    yt = t;
  }
}
var Vc = [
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
], xv = [
  ...Vc,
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
], Wc = ["touchstart", "touchmove"];
function Fc(e) {
  return Wc.includes(e);
}
var Uc = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Sv = [
  ...Uc,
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
], Yn = /* @__PURE__ */ Symbol("events"), qi = /* @__PURE__ */ Symbol("propagation stopped at"), ql = /* @__PURE__ */ new Set(), as = /* @__PURE__ */ new Set();
function Xc(e, t, n, i = {}) {
  var a = E != null;
  function s(...r) {
    if (a) return Xi(() => n == null ? void 0 : n.apply(this, r));
    var l = r[0];
    if (i.capture || ss.call(t, l), i.capture || l[qi] !== t) return Xi(() => n == null ? void 0 : n.call(this, l));
  }
  return bl(t, e, s, i), s;
}
function js(e, t, n, i, a) {
  var s = {
    capture: i,
    passive: a
  }, r = Xc(e, t, n, s);
  E == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Ls(() => {
    wc(t, e, r, s);
  });
}
function j(e, t, n) {
  var i;
  ((i = t[Yn]) !== null && i !== void 0 ? i : t[Yn] = {})[e] = n;
}
function vn(e) {
  for (var t = 0; t < e.length; t++) ql.add(e[t]);
  for (var n of as) n(e);
}
var Ei = /* @__PURE__ */ new Map();
function Qc(e) {
  var t = /* @__PURE__ */ new Set(), n = (i) => {
    for (var a = 0; a < i.length; a++) {
      var s = i[a];
      if (!t.has(s)) {
        t.add(s);
        var r = Fc(s);
        for (const c of [e, document]) {
          var l = Ei.get(c);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Ei.set(c, l));
          var o = l.get(s);
          o === void 0 ? (c.addEventListener(s, ss, { passive: r }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return n(na(ql)), as.add(n), () => {
    for (var i of t) for (const r of [e, document]) {
      var a = Ei.get(r), s = a.get(i);
      --s == 0 ? (r.removeEventListener(i, ss), a.delete(i), a.size === 0 && Ei.delete(r)) : a.set(i, s);
    }
    as.delete(n);
  };
}
var ka = null, xa = !1;
function ss(e) {
  var t, n = this, i = e.cancelBubble;
  if (!(i && e[qi] === n)) {
    i || delete e[qi];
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
      var h = r.indexOf(n);
      if (h === -1) return;
      d <= h && (o = d);
    }
    if (l = r[o] || e.target, l !== n) {
      ia(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || a;
        }
      });
      var p = ie, m = te;
      ft(null), Ht(null);
      try {
        for (var b, k = []; l !== null && l !== n; ) {
          try {
            var v, w = (v = l[Yn]) === null || v === void 0 ? void 0 : v[s];
            w != null && (!l.disabled || e.target === l) && w.call(l, e);
          } catch (x) {
            b ? k.push(x) : b = x;
          }
          if (e.cancelBubble) {
            i || (e[qi] = n);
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
        l = null, e[Yn] = n, delete e.currentTarget, ft(p), Ht(m);
      }
    }
  }
}
var Vn, Sa = ((Vn = globalThis) === null || Vn === void 0 || (Vn = Vn.window) === null || Vn === void 0 ? void 0 : Vn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Yc(e) {
  var t;
  return (t = Sa == null ? void 0 : Sa.createHTML(e)) !== null && t !== void 0 ? t : e;
}
function Zc(e) {
  var t = fl("template");
  return _c(t, Yc(e.replaceAll("<!>", "<!---->"))), t.content;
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
function V(e, t) {
  var n = (t & 1) !== 0, i, a = !e.startsWith("<!>");
  return () => {
    if (ee)
      return ei(oe, null), oe;
    i === void 0 && (i = Zc(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ on(i)));
    var s = yc(i, !0);
    return n ? ei(/* @__PURE__ */ on(s), hl(s)) : ei(s, s), s;
  };
}
function ha() {
  if (ee)
    return ei(oe, null), oe;
  var e = Gn(), t = vc(""), n = qn();
  return St(e, t), St(e, n), ei(t, n), e;
}
function q(e, t) {
  if (ee) {
    var n = te;
    ((n.f & 32768) === 0 || n.nodes.end === null) && (n.nodes.end = oe), ra();
    return;
  }
  e !== null && jn(e, t);
}
var eu = aa | si, Gl = !1, Rt = /* @__PURE__ */ new WeakMap(), rs = /* @__PURE__ */ new WeakMap(), an = /* @__PURE__ */ new WeakMap(), Si = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakMap(), wt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap(), Ci = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap(), Be = /* @__PURE__ */ new WeakSet(), tu = class {
  constructor(e, t, n, i) {
    var a, s;
    ks(this, Be), se(this, "parent", void 0), se(this, "is_pending", !1), se(this, "transform_error", void 0), ne(this, Rt, void 0), ne(this, rs, ee ? oe : null), ne(this, an, void 0), ne(this, Si, void 0), ne(this, We, void 0), ne(this, wt, null), ne(this, bt, null), ne(this, kt, null), ne(this, Zn, null), se(this, "local_pending_count", 0), ne(this, Ci, !1), ne(this, Ai, []), se(this, "effect_pending", null), se(this, "effect_pending_subscriber", null), le(Rt, this, e), le(an, this, t), le(Si, this, (r) => {
      var l = te;
      l.b = this, l.f |= 128, n(r);
    }), this.parent = te.b, this.transform_error = (a = i != null ? i : (s = this.parent) === null || s === void 0 ? void 0 : s.transform_error) !== null && a !== void 0 ? a : ((r) => r), le(We, this, da(() => {
      if (ee) {
        const r = ys(g(rs, this));
        ra();
        const l = ue && r === "[!";
        if (r.startsWith("[?")) {
          const o = JSON.parse(r.slice(2));
          B(Be, this, iu).call(this, o);
        } else l ? B(Be, this, au).call(this) : B(Be, this, nu).call(this);
      } else B(Be, this, jl).call(this);
      if (ue && t.pending) return () => {
        Rn.delete(this);
      };
    }, eu)), ee && le(Rt, this, oe);
  }
  defer_effect(e) {
    g(Ai, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(g(wt, this));
  }
  reveal() {
    if (this.is_pending = !1, ue && Rn.delete(this), g(bt, this) && ri(g(bt, this), () => {
      le(bt, this, null);
    }), g(Zn, this)) {
      var e = Me ? cn(g(We, this).r) : null;
      try {
        jn(g(Rt, this), g(Zn, this)), le(Zn, this, null);
      } finally {
        Me && un(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of g(Ai, this))
      Xe(t, jt), e.push(t);
    g(Ai, this).length = 0;
  }
  update_effect_pending(e) {
    ue && (this.local_pending_count += e, !(!this.effect_pending || g(Ci, this)) && (le(Ci, this, !0), kn(() => {
      le(Ci, this, !1), this.effect_pending && Wi(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === wn || !Gl || !g(an, this).onerror && !g(an, this).failed) throw e;
    ue && (G != null && G.is_fork) ? (g(wt, this) && G.skip_effect(g(wt, this)), g(bt, this) && G.skip_effect(g(bt, this)), g(kt, this) && G.skip_effect(g(kt, this)), G.oncommit(() => {
      B(Be, this, Kn).call(this) || B(Be, this, fr).call(this, e);
    })) : B(Be, this, fr).call(this, e);
  }
};
function nu() {
  var e = ee;
  try {
    le(wt, this, ot(() => g(Si, this).call(this, g(Rt, this))));
  } catch (t) {
    e && pt(!0), this.error(t);
  }
}
function iu(e) {
  const t = g(an, this).failed, { reset: n, invoke_onerror: i } = B(Be, this, Dl).call(this, e);
  kn(i), t && le(kt, this, ot(() => {
    t(g(Rt, this), () => e, () => n);
  }));
}
function Dl(e) {
  var t = !1, n = !1;
  const i = () => {
    if (!B(Be, this, Kn).call(this)) {
      if (t) {
        ko();
        return;
      }
      t = !0, n && Lo(), g(kt, this) !== null && ri(g(kt, this), () => {
        le(kt, this, null);
      }), B(Be, this, Hs).call(this, () => {
        B(Be, this, jl).call(this);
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
          qt(l, g(We, this) && g(We, this).parent);
        }
    }
  };
}
function Kn() {
  return (g(We, this).f & (Hr | Va)) !== 0;
}
function au() {
  const e = g(an, this).pending;
  !ue || !e || (this.is_pending = !0, le(bt, this, ot(() => e(g(Rt, this)))), kn(() => {
    if (!B(Be, this, Kn).call(this)) {
      var t = Me ? cn(g(We, this).r) : null, n = le(Zn, this, Gn()), i = qn();
      St(n, i);
      try {
        le(wt, this, B(Be, this, Hs).call(this, () => ot(() => g(Si, this).call(this, i))));
        var a = dn.ensure();
        !ue || this.is_ready(a) ? this.reveal() : Rn.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (r) {
          qt(r, g(We, this).parent);
        }
      } finally {
        Me && un(t);
      }
    }
  }));
}
function jl() {
  try {
    this.local_pending_count = 0, le(wt, this, ot(() => {
      g(Si, this).call(this, g(Rt, this));
    }));
    const n = ue ? g(an, this).pending : void 0;
    var e = dn.ensure();
    if (n && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = le(Zn, this, Gn());
      Ks(g(wt, this), t), le(bt, this, ot(() => n(g(Rt, this)))), Rn.add(this);
    }
  } catch (n) {
    this.error(n);
  }
}
function Hs(e) {
  var t = te, n = ie, i = Ke;
  Ht(g(We, this)), ft(g(We, this)), ni(g(We, this).ctx);
  var a = Me ? cn(g(We, this).r) : null;
  try {
    return dn.ensure(), e();
  } finally {
    Ht(t), ft(n), ni(i), Me && un(a);
  }
}
function fr(e) {
  if (!Gl) return;
  ue && this.is_pending && (this.is_pending = !1, Rn.delete(this)), g(wt, this) && (Ze(g(wt, this)), le(wt, this, null)), g(bt, this) && (Ze(g(bt, this)), le(bt, this, null)), g(kt, this) && (Ze(g(kt, this)), le(kt, this, null)), ee && (nt(g(rs, this)), Y(), nt(Gi()));
  let t = g(an, this).failed;
  const n = (i) => {
    if (B(Be, this, Kn).call(this)) return;
    const { reset: a, invoke_onerror: s } = B(Be, this, Dl).call(this, i);
    s(), t && !B(Be, this, Kn).call(this) && le(kt, this, B(Be, this, Hs).call(this, () => {
      try {
        return ot(() => {
          var r = te;
          r.b = this, r.f |= 128, t(g(Rt, this), () => i, () => a);
        });
      } catch (r) {
        return qt(r, g(We, this).parent), null;
      }
    }));
  };
  kn(() => {
    if (!B(Be, this, Kn).call(this)) {
      var i;
      try {
        i = this.transform_error(e);
      } catch (a) {
        qt(a, g(We, this) && g(We, this).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(n, (a) => qt(a, g(We, this) && g(We, this).parent)) : n(i);
    }
  });
}
var hr = !0;
function pe(e, t) {
  var n, i = t == null ? "" : typeof t == "object" ? `${t}` : t;
  i !== ((n = e[Ii]) !== null && n !== void 0 ? n : e[Ii] = Hn(e)) && (e[Ii] = i, gc(e, `${i}`));
}
function Pe(e, t) {
  return Hl(e, t);
}
function su(e, t) {
  var n;
  t.intro = (n = t.intro) !== null && n !== void 0 ? n : !1;
  const i = t.target, a = ee, s = oe;
  try {
    for (var r = /* @__PURE__ */ on(i); r && (zt(r) !== 8 || Hn(r) !== "["); ) r = /* @__PURE__ */ Jt(r);
    if (!r) throw wn;
    pt(!0), nt(r);
    const l = Hl(e, {
      ...t,
      anchor: r
    });
    return ue && G !== null && G.commit_writes(), pt(!1), l;
  } catch (l) {
    if (l instanceof Error && l.message.split(`
`).some((o) => o.startsWith("https://svelte.dev/e/"))) throw l;
    return l !== wn && console.warn("Failed to hydrate: ", l), t.recover === !1 && Eo(), Ms(i), pt(!1), Pe(e, t);
  } finally {
    pt(a), nt(s);
  }
}
function Hl(e, t) {
  if (Me && t.renderer) {
    var n = cn(t.renderer);
    try {
      return gr(e, t);
    } finally {
      un(n);
    }
  }
  return gr(e, t);
}
function gr(e, { target: t, anchor: n, props: i = {}, events: a, context: s, intro: r = !0, transformError: l, renderer: o }) {
  var c = void 0, d = Ec(() => {
    var h = n != null ? n : St(t, qn());
    new tu(h, { pending: () => {
    } }, (m) => {
      Sn({});
      var b = Ke;
      if (s && (b.c = s), a && (i.$$events = a), ee && ei(m, null), hr = r, c = e(m, i) || ws(), hr = !0, ee && (te.nodes.end = oe, oe === null || zt(oe) !== 8 || Hn(oe) !== "]"))
        throw sa(), wn;
      Tn();
    }, l);
    var p = o ? null : Qc(t);
    return () => {
      if (p == null || p(), h !== n) {
        var m = gl(h);
        m && hc(m, h);
      }
    };
  });
  return ls.set(c, d), c;
}
var ls = /* @__PURE__ */ new WeakMap();
function ru(e, t) {
  const n = ls.get(e);
  return n ? (ls.delete(e), n(t)) : Promise.resolve();
}
var bn = /* @__PURE__ */ new WeakMap(), mn = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), Ta = /* @__PURE__ */ new WeakMap(), Ma = /* @__PURE__ */ new WeakMap(), $a = /* @__PURE__ */ new WeakMap(), Ea = /* @__PURE__ */ new WeakMap(), lu = class {
  constructor(e, t = !0) {
    se(this, "anchor", void 0), ne(this, bn, /* @__PURE__ */ new Map()), ne(this, mn, /* @__PURE__ */ new Map()), ne(this, Zt, /* @__PURE__ */ new Map()), ne(this, oi, /* @__PURE__ */ new Set()), ne(this, Ta, !0), ne(this, Ma, null), ne(this, $a, (n) => {
      if (g(bn, this).has(n)) {
        var i = Me ? cn(g(Ma, this)) : null;
        try {
          var a = g(bn, this).get(n), s = g(mn, this).get(a);
          if (s)
            Ui(s), g(oi, this).delete(a);
          else {
            var r = g(Zt, this).get(a);
            r && (Ui(r.effect), g(mn, this).set(a, r.effect), g(Zt, this).delete(a), As(hl(r.fragment)), jn(this.anchor, r.fragment), s = r.effect, s.f &= ~Nn);
          }
          g(Ea, this).call(this, n);
          for (const [l, o] of g(mn, this)) {
            if (l === a || g(oi, this).has(l)) continue;
            const c = () => {
              if (Array.from(g(bn, this).values()).includes(l)) {
                var d = Gn();
                Ks(o, d), St(d, qn()), g(Zt, this).set(l, {
                  effect: o,
                  fragment: d
                });
              } else Ze(o);
              g(oi, this).delete(l), g(mn, this).delete(l);
            };
            g(Ta, this) || !s ? (g(oi, this).add(l), ri(o, c, !1)) : c();
          }
        } finally {
          Me && un(i);
        }
      }
    }), ne(this, Ea, (n) => {
      for (const a of g(bn, this).keys()) (a === n || !a.linked) && g(bn, this).delete(a);
      const i = Array.from(g(bn, this).values());
      for (const [a, s] of g(Zt, this)) i.includes(a) || (Ze(s.effect), g(Zt, this).delete(a));
    }), this.anchor = e, le(Ta, this, t), le(Ma, this, E);
  }
  ensure(e, t) {
    var n = G, i = pl();
    if (t && !g(mn, this).has(e) && !g(Zt, this).has(e))
      if (i) {
        var a = Gn(), s = qn();
        St(a, s);
        var r = ot(() => t(s));
        r.f |= Nn, n.unskip_new_effect(r), g(Zt, this).set(e, {
          effect: r,
          fragment: a
        });
      } else g(mn, this).set(e, ot(() => t(this.anchor)));
    if (g(bn, this).set(n, e), i) {
      for (const [l, o] of g(mn, this)) l === e ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [l, o] of g(Zt, this)) l === e ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      n.oncommit(g($a, this)), n.ondiscard(g(Ea, this));
    } else
      ee && (this.anchor = oe), g($a, this).call(this, n);
  }
};
function qe(e, t, n = !1) {
  var i;
  ee && (i = oe, ra());
  var a = new lu(e), s = n ? aa : 0;
  function r(l, o) {
    if (ee) {
      var c = ys(i);
      if (l !== parseInt(c.substring(1))) {
        var d = Gi();
        nt(d), a.anchor = d, pt(!1), a.ensure(l, o), pt(!0);
        return;
      }
    }
    a.ensure(l, o);
  }
  da(() => {
    var l = !1;
    t((o, c = 0) => {
      l = !0, r(c, o);
    }), l || r(-1, null);
  }, s);
}
var br = [...` 	
\r\f \v\uFEFF`];
function ou(e, t, n) {
  var i = e == null ? "" : "" + e;
  if (t && (i = i ? i + " " + t : t), n) {
    for (var a of Object.keys(n)) if (n[a]) i = i ? i + " " + a : a;
    else if (i.length)
      for (var s = a.length, r = 0; (r = i.indexOf(a, r)) >= 0; ) {
        var l = r + s;
        (r === 0 || br.includes(i[r - 1])) && (l === i.length || br.includes(i[l])) ? i = (r === 0 ? "" : i.substring(0, r)) + i.substring(l + 1) : r = l;
      }
  }
  return i === "" ? null : i;
}
function Jl(e, t) {
  return t;
}
function cu(e, t, n) {
  for (var i = [], a = t.length, s, r = 0; r < a; r++) {
    let h = t[r];
    ri(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var p = e.outrogroups;
          os(e, na(s.done)), p.delete(s), p.size === 0 && (e.outrogroups = null);
        }
      } else i.push(h);
    }, !1);
  }
  if (i.length === a) {
    var l = n !== null && e.pending.size === 0;
    if (l) {
      var o = n, c = gl(o);
      Ms(c), St(c, o), e.items.clear();
    }
    os(e, t, !l);
  } else {
    var d;
    s = {
      pending: new Set(t),
      done: new Set(i)
    };
    for (const h of i) s.pending.delete(h);
    ((d = e.outrogroups) !== null && d !== void 0 ? d : e.outrogroups = /* @__PURE__ */ new Set()).add(s);
  }
}
function zl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values()) for (const i of n) t.add(e.items.get(i).e);
  return t;
}
function os(e, t, n = !0) {
  for (var i = e.pending.size > 0 ? zl(e) : void 0, a = 0; a < t.length; a++) {
    var s = t[a];
    if (i != null && i.has(s)) {
      s.f |= Nn;
      const r = Gn();
      Ks(s, r), s !== e.effect.last && (gt(e, s.prev, s.next), gt(e, e.effect.last, s), gt(e, s, null));
    } else Ze(t[a], n);
  }
}
function uu(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var mr = /* @__PURE__ */ new WeakMap(), _r = {};
function yr() {
  var e = mr.get(E != null ? E : _r);
  if (e) return e;
  var t = qn();
  if (E) {
    var n = Gn();
    St(n, t);
  }
  return mr.set(E != null ? E : _r, t), t;
}
function sn(e, t, n, i, a, s = null) {
  var r = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, c = E;
  if (o) {
    var d = e;
    r = ee ? nt(/* @__PURE__ */ on(d)) : St(d, qn());
  }
  ee && ra();
  var h = null, p = /* @__PURE__ */ xs(() => {
    var $ = n();
    return hs($) ? $ : $ == null ? [] : na($);
  }), m = /* @__PURE__ */ new Map(), b = !0;
  function k($) {
    if ((x.effect.f & 16384) === 0) {
      var M = Me ? cn(c) : null;
      try {
        x.pending.delete($);
        var S = f(p);
        x.fallback = h, du(x, S, r, t, i), h !== null && (S.length === 0 ? (h.f & 33554432) === 0 ? Ui(h) : (h.f ^= Nn, vi(h, null, r)) : ri(h, () => {
          h = null;
        }));
      } finally {
        Me && un(M);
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
      if ((M.f & 32) !== 0 && M !== h) {
        var A;
        if ((M.f & 33554432) === 0) break;
        (A = $) !== null && A !== void 0 || ($ = zl(x)), !$.has(M) && !uu(x, M) && Ze(M);
      }
      M = S;
    }
  }
  var x = {
    effect: da(() => {
      var $ = f(p), M = $.length;
      let S = !1;
      ee && ys(r) === "[!" != (M === 0) && (r = Gi(), nt(r), pt(!1), S = !0);
      for (var A = /* @__PURE__ */ new Set(), D = G, O = pl(), X = 0; X < M; X += 1) {
        ee && zt(oe) === 8 && Hn(oe) === "]" && (r = oe, S = !0, pt(!1));
        var de = $[X], ve = i(de, X);
        if (0)
          var _e;
        var Q = b ? null : l.get(ve);
        Q ? (Q.v && Wi(Q.v, de), Q.i && Wi(Q.i, X), O && D.unskip_effect(Q.e)) : (Q = vu(l, b ? r : yr(), de, ve, X, a, t, n), b || (Q.e.f |= Nn, O && D.unskip_new_effect(Q.e)), l.set(ve, Q)), A.add(ve);
      }
      if (M === 0 && s && !h && (b ? h = ot(() => s(r)) : (h = ot(() => s(yr())), h.f |= Nn, O && D.unskip_new_effect(h))), O && h !== null && (M === 0 ? D.unskip_effect(h) : D.skip_effect(h)), M > A.size && xo("", "", ""), ee && M > 0 && nt(Gi()), !b)
        if (m.set(D, A), O) {
          for (const [T, L] of l) A.has(T) || D.skip_effect(L.e);
          D.oncommit(k), D.ondiscard(v);
        } else k(D);
      S && pt(!0), f(p);
    }),
    flags: t,
    items: l,
    pending: m,
    outrogroups: null,
    fallback: h
  };
  b = !1, ee && (r = oe);
}
function ci(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function du(e, t, n, i, a) {
  var s = (i & 8) !== 0, r = t.length, l = e.items, o = ci(e.effect.first), c, d = null, h, p = [], m = [], b, k, v, w;
  if (s) {
    for (w = 0; w < r; w += 1)
      if (b = t[w], k = a(b, w), v = l.get(k).e, (v.f & 33554432) === 0) {
        var x, $;
        (x = v.nodes) === null || x === void 0 || (x = x.a) === null || x === void 0 || x.measure(), (($ = h) !== null && $ !== void 0 ? $ : h = /* @__PURE__ */ new Set()).add(v);
      }
  }
  for (w = 0; w < r; w += 1) {
    if (b = t[w], k = a(b, w), v = l.get(k).e, e.outrogroups !== null) for (const he of e.outrogroups)
      he.pending.delete(v), he.done.delete(v);
    if ((v.f & 8192) !== 0 && (Ui(v), s)) {
      var M, S;
      (M = v.nodes) === null || M === void 0 || (M = M.a) === null || M === void 0 || M.unfix(), ((S = h) !== null && S !== void 0 ? S : h = /* @__PURE__ */ new Set()).delete(v);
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
          var X = p[0], de = p[p.length - 1];
          for (O = 0; O < p.length; O += 1) vi(p[O], D, n);
          for (O = 0; O < m.length; O += 1) c.delete(m[O]);
          gt(e, X.prev, de.next), gt(e, d, X), gt(e, de, D), o = D, d = de, w -= 1, p = [], m = [];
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
      os(e, na(he.done)), (_e = e.outrogroups) === null || _e === void 0 || _e.delete(he);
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
      var L = (i & 4) !== 0 && r === 0 ? n : null;
      if (s) {
        var xe, it;
        for (w = 0; w < T; w += 1) {
          var ht, Ie = (ht = Q[w].nodes) === null || ht === void 0 ? void 0 : ht.a;
          Ie == null || Ie.measure(), Ie == null || Ie.capture_size();
        }
        for (w = 0; w < T; w += 1) (xe = Q[w].nodes) === null || xe === void 0 || (xe = xe.a) === null || xe === void 0 || xe.set_position();
        for (w = 0; w < T; w += 1) (it = Q[w].nodes) === null || it === void 0 || (it = it.a) === null || it === void 0 || it.set_transform();
      }
      cu(e, Q, L);
    }
  }
  s && kn(() => {
    if (h !== void 0)
      for (v of h) {
        var he;
        (he = v.nodes) === null || he === void 0 || (he = he.a) === null || he === void 0 || he.apply();
      }
  });
}
function vu(e, t, n, i, a, s, r, l) {
  var o = (r & 1) !== 0 ? (r & 16) === 0 ? /* @__PURE__ */ Ts(n, !1, !1) : wi(n) : null, c = (r & 2) !== 0 ? wi(a) : null;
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
      if (jn(s, i), i === a) return;
      i = r;
    }
}
function gt(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function mt(e, t, n, i, a, s) {
  var r = e[Fa];
  if (ee || r !== n || r === void 0 || Me && E !== null) {
    var l = ou(n, i, s);
    (!ee || l !== ua(e, "class")) && (l == null ? Is(e, "class") : t ? e.className = l : $s(e, "class", l)), e[Fa] = n;
  } else if (s && a !== s) for (var o in s) {
    var c = !!s[o];
    (a == null || c !== !!a[o]) && kc(e, o, c);
  }
  return s;
}
function pu(e, t) {
  if (E) {
    Ps(E, e, "selected", t);
    return;
  }
  t ? ns(e, "selected") || $s(e, "selected", "") : Is(e, "selected");
}
var fu = /* @__PURE__ */ Symbol("is custom element"), hu = /* @__PURE__ */ Symbol("is html"), gu = mo ? "link" : "LINK";
function ea(e) {
  if (ee) {
    var t = !1, n = () => {
      if (!t) {
        if (t = !0, ns(e, "value")) {
          var i = e.value;
          Ge(e, "value", null), e.value = i;
        }
        if (ns(e, "checked")) {
          var a = e.checked;
          Ge(e, "checked", null), e.checked = a;
        }
      }
    };
    e[fi] = n, kn(n), xl();
  }
}
function Ca(e, t) {
  var n = Js(e);
  n.value === (n.value = t != null ? t : void 0) || E == null && typeof t == "string" && e.value === t || bc(e, t);
}
function bu(e, t) {
  var n = Js(e);
  n.checked !== (n.checked = t != null ? t : void 0) && mc(e, t);
}
function Ge(e, t, n, i) {
  var a = Js(e);
  if (ee && (a[t] = ua(e, t), t === "src" || t === "srcset" || t === "href" && Cs(e) === gu)) {
    i || yu(e, t, n != null ? n : "");
    return;
  }
  var s = a[t];
  s !== (a[t] = n) && (n == null ? Is(e, t) : typeof n != "string" && _u(e).has(t) ? e[t] = n : ee && (typeof n == "number" || typeof n == "boolean") && s === String(n) || $s(e, t, n));
}
function Js(e) {
  var t;
  return (t = e[Wa]) !== null && t !== void 0 ? t : e[Wa] = {
    [fu]: Cs(e).includes("-"),
    [hu]: E == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  };
}
var wr = /* @__PURE__ */ new Map(), mu = /* @__PURE__ */ new Set();
function _u(e) {
  if (E) return mu;
  var t = ua(e, "is"), n = t || Cs(e), i = wr.get(n);
  if (i) return i;
  i = /* @__PURE__ */ new Set(), (!customElements || !(t || n.includes("-")) || customElements.get(t || n.toLowerCase())) && wr.set(n, i);
  for (var a, s = e, r = Element.prototype; r !== s; ) {
    a = oo(s);
    for (var l in a) a[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && i.add(l);
    s = gs(s);
  }
  return i;
}
function yu(e, t, n) {
  var i;
}
function cs(e, t) {
  return e === t || E != null ? !0 : new URL(e, document.baseURI).href === new URL(t, document.baseURI).href;
}
function kr(e) {
  return e.split(",").map((t) => t.trim().split(" ").filter(Boolean));
}
function wu(e, t) {
  if (E != null) return !0;
  var n = kr(e.srcset), i = kr(t);
  return i.length === n.length && i.every(([a, s], r) => s === n[r][1] && (cs(n[r][0], a) || cs(a, n[r][0])));
}
function Vl(e, t, n = t) {
  var i = /* @__PURE__ */ new WeakSet();
  Lc(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = Aa(e) ? Pa(s) : s, n(s), G !== null && i.add(G), await Jc(), s !== (s = t())) {
      var r, l = e.selectionStart, o = e.selectionEnd, c = e.value.length;
      if (e.value = (r = s) !== null && r !== void 0 ? r : "", o !== null) {
        var d = e.value.length;
        l === o && o === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(o, d));
      }
    }
  }), (ee && e.defaultValue !== e.value || $i(t) == null && e.value) && (n(Aa(e) ? Pa(e.value) : e.value), G !== null && i.add(G)), Ns(() => {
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
var Wl, Un = /* @__PURE__ */ new WeakMap(), ta = /* @__PURE__ */ new WeakMap(), Ia = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakSet(), Fl = class {
  constructor(e) {
    ks(this, xr), ne(this, Un, /* @__PURE__ */ new WeakMap()), ne(this, ta, void 0), ne(this, Ia, void 0), le(Ia, this, e);
  }
  observe(e, t) {
    var n = g(Un, this).get(e) || /* @__PURE__ */ new Set();
    return n.add(t), g(Un, this).set(e, n), B(xr, this, ku).call(this).observe(e, g(Ia, this)), () => {
      var i = g(Un, this).get(e);
      i.delete(t), i.size === 0 && (g(Un, this).delete(e), g(ta, this).unobserve(e));
    };
  }
};
Wl = Fl;
function ku() {
  var e;
  return (e = g(ta, this)) !== null && e !== void 0 ? e : le(ta, this, new ResizeObserver((t) => {
    for (var n of t) {
      Wl.entries.set(n.target, n);
      for (var i of g(Un, this).get(n.target) || []) i(n);
    }
  }));
}
se(Fl, "entries", /* @__PURE__ */ new WeakMap());
function La(e, t) {
  return e === t || (e == null ? void 0 : e[pi]) === t;
}
function ti(e = ws(), t, n, i) {
  var a = Ke.r, s = te;
  return Cc(() => {
    var r, l;
    return Ns(() => {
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
function Ul(e, t, n) {
  if (e == null)
    return t(void 0), n && n(void 0), Ln;
  const i = $i(() => e.subscribe(t, n));
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
var Wn = [];
function xu(e, t = Ln) {
  let n = null;
  const i = /* @__PURE__ */ new Set();
  function a(l) {
    if (Wr(e, l) && (e = l, n)) {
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
function Su(e) {
  let t;
  return Ul(e, (n) => t = n)(), t;
}
var Pi = !1, us = /* @__PURE__ */ Symbol("unmounted");
function Tu(e, t, n) {
  var i;
  const a = (i = n[t]) !== null && i !== void 0 ? i : n[t] = {
    store: null,
    source: /* @__PURE__ */ Ts(void 0),
    unsubscribe: Ln
  };
  if (a.store !== e && !(us in n))
    if (a.unsubscribe(), a.store = e != null ? e : null, e == null)
      a.source.v = void 0, a.unsubscribe = Ln;
    else {
      var s = !0;
      a.unsubscribe = Ul(e, (r) => {
        s ? a.source.v = r : R(a.source, r);
      }), s = !1;
    }
  return e && us in n ? Su(e) : f(a.source);
}
function Mu() {
  const e = {};
  function t() {
    Ls(() => {
      for (var n in e) e[n].unsubscribe();
      ia(e, us, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function $u(e) {
  var t = Pi;
  try {
    return Pi = !1, [e(), Pi];
  } finally {
    Pi = t;
  }
}
function Eu(e, t, n, i) {
  var a = !la || (n & 2) !== 0, s = (n & 8) !== 0, r = (n & 16) !== 0, l = i, o = !0, c = void 0, d = () => {
    if (r && a) {
      var A;
      return (A = c) !== null && A !== void 0 || (c = /* @__PURE__ */ bi(i)), f(c);
    }
    return o && (o = !1, l = r ? $i(i) : i), l;
  };
  let h;
  if (s) {
    var p, m, b = pi in e || zr in e;
    h = (p = (m = yn(e, t)) === null || m === void 0 ? void 0 : m.set) !== null && p !== void 0 ? p : b && t in e ? (A) => e[t] = A : void 0;
  }
  var k, v = !1;
  s ? [k, v] = $u(() => e[t]) : k = e[t], k === void 0 && i !== void 0 && (k = d(), h && (a && Co(t), h(k)));
  var w;
  if (a ? w = () => {
    var A = e[t];
    return A === void 0 ? d() : (o = !0, A);
  } : w = () => {
    var A = e[t];
    return A !== void 0 && (l = void 0), A === void 0 ? l : A;
  }, a && (n & 4) === 0) return w;
  if (h) {
    var x = e.$$legacy;
    return (function(A, D) {
      return arguments.length > 0 ? ((!a || !D || x || v) && h(D ? w() : A), A) : w();
    });
  }
  var $ = !1, M = ((n & 1) !== 0 ? bi : xs)(() => ($ = !1, w()));
  s && f(M);
  var S = te;
  return (function(A, D) {
    if (arguments.length > 0) {
      const O = D ? f(M) : a && s ? _t(A) : A;
      return R(M, O), $ = !0, l !== void 0 && (l = O), A;
    }
    return Mt && $ || (S.f & 16384) !== 0 ? M.v : f(M);
  });
}
function Cu(e) {
  return new Au(e);
}
var Cn = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap(), Au = class {
  constructor(e) {
    var t, n;
    ne(this, Cn, void 0), ne(this, Bt, void 0);
    var i = /* @__PURE__ */ new Map(), a = (l, o) => {
      var c = /* @__PURE__ */ Ts(o, !1, !1);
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
        return o === zr ? !0 : (f((c = i.get(o)) !== null && c !== void 0 ? c : a(o, Reflect.get(l, o))), Reflect.has(l, o));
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
    le(Bt, this, e.hydrate ? su(e.component, r) : Pe(e.component, r)), !ue && (!(!(e == null || (n = e.props) === null || n === void 0) && n.$$host) || e.sync === !1) && Ss(), le(Cn, this, s.$$events);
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
      ru(g(Bt, this));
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
}, Pu;
typeof HTMLElement == "function" && (Pu = class extends HTMLElement {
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
          const s = fl("slot");
          i !== "default" && (s.name = i), q(a, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, n = Iu(this);
      for (const i of this.$$s) i in n && (i === "default" && !this.$$d.children ? (this.$$d.children = e(i), t.default = !0) : t[i] = e(i));
      for (const i of this.attributes) {
        const a = this.$$g_p(i.name);
        a in this.$$d || (this.$$d[a] = Na(a, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d) !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = Cu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = $c(() => {
        Ns(() => {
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
function Iu(e) {
  const t = {};
  return e.childNodes.forEach((n) => {
    t[n.slot || "default"] = !0;
  }), t;
}
dc();
if (typeof window != "undefined") {
  var Sr, Ba, Tr, Ka;
  ((Ba = (Sr = (Ka = (Tr = globalThis).__svelte) !== null && Ka !== void 0 ? Ka : Tr.__svelte = {}).v) !== null && Ba !== void 0 ? Ba : Sr.v = /* @__PURE__ */ new Set()).add("5");
}
var Mr = (e) => {
  var t;
  return (t = document.querySelector(e)) === null || t === void 0 ? void 0 : t.click();
}, Lu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, $r = [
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
    run: () => Lu("#toggle-search")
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
    run: () => Mr("#btn-migrate-sqlite")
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
    run: () => Mr("#tts-open-btn")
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
function Nu(e) {
  const t = e.trim().toLowerCase();
  return t ? $r.filter((n) => {
    var i;
    return `${n.title} ${(i = n.keywords) !== null && i !== void 0 ? i : ""}`.toLowerCase().includes(t);
  }) : $r;
}
var Bu = /* @__PURE__ */ V('<span class="cp-hint svelte-43etrz"> </span>'), Ku = /* @__PURE__ */ V('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Ou = /* @__PURE__ */ V('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Ru = /* @__PURE__ */ V('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function qu(e, t) {
  Sn(t, !0);
  let n = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re(""), a = /* @__PURE__ */ re(0), s = /* @__PURE__ */ re(void 0);
  const r = /* @__PURE__ */ Ot(() => Nu(f(i)));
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
  function d(b) {
    if ((b.ctrlKey || b.metaKey) && (b.key === "k" || b.key === "K")) {
      b.preventDefault(), f(n) ? o() : l();
      return;
    }
    f(n) && (b.key === "Escape" ? (b.preventDefault(), o()) : b.key === "ArrowDown" ? (b.preventDefault(), R(a, (f(a) + 1) % Math.max(f(r).length, 1))) : b.key === "ArrowUp" ? (b.preventDefault(), R(a, (f(a) - 1 + Math.max(f(r).length, 1)) % Math.max(f(r).length, 1))) : b.key === "Enter" && (b.preventDefault(), c(f(a))));
  }
  Ve(() => (window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d)));
  var h = ha(), p = et(h), m = (b) => {
    var k = Ru(), v = y(k), w = u(v, 2), x = y(w);
    ea(x), ti(x, (M) => R(s, M), () => f(s));
    var $ = u(x, 2);
    sn($, 23, () => f(r), (M) => M.id, (M, S, A) => {
      var D = Ku(), O = y(D);
      let X;
      var de = y(O), ve = me(de, !0), _e = u(de, 2), Q = (T) => {
        var L = Bu(), xe = me(L, !0);
        ke(() => pe(xe, f(S).keywords)), q(T, L);
      };
      qe(_e, (T) => {
        f(S).keywords && T(Q);
      }), _(O), _(D), ke(() => {
        X = mt(O, 1, "cp-item svelte-43etrz", null, X, { active: f(A) === f(a) }), Ge(O, "aria-selected", f(A) === f(a)), pe(ve, f(S).title);
      }), js("mouseenter", O, () => R(a, f(A), !0)), j("click", O, () => c(f(A))), q(M, D);
    }, (M) => {
      var S = Ou();
      q(M, S);
    }), _($), Y(2), _(w), _(k), j("click", v, o), j("input", x, () => R(a, 0)), Vl(x, () => f(i), (M) => R(i, M)), q(b, k);
  };
  qe(p, (b) => {
    f(n) && b(m);
  }), q(e, h), Tn();
}
vn(["click", "input"]);
var zs = xu([]), Gu = 0;
function Er(e, t, n) {
  return new Promise((i) => {
    zs.update((a) => [...a, {
      id: ++Gu,
      type: e,
      message: t,
      defaultValue: n,
      resolve: i
    }]);
  });
}
function Du(e) {
  zs.update((t) => {
    const [, ...n] = t, i = t[0];
    return i && i.resolve(e), n;
  });
}
var ju = /* @__PURE__ */ V('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Hu = /* @__PURE__ */ V('<div class="cm-box svelte-t7iaem"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div>'), Ju = /* @__PURE__ */ V('<dialog class="cm-dialog svelte-t7iaem"><!></dialog>');
function zu(e, t) {
  Sn(t, !0);
  const n = () => Tu(zs, "$confirmQueue", i), [i, a] = Mu();
  let s = /* @__PURE__ */ re(""), r = /* @__PURE__ */ re(void 0), l = /* @__PURE__ */ re(void 0), o = /* @__PURE__ */ re(void 0), c = null;
  const d = /* @__PURE__ */ Ot(() => {
    var S;
    return (S = n()[0]) !== null && S !== void 0 ? S : null;
  }), h = /* @__PURE__ */ Ot(() => {
    var S;
    return ((S = f(d)) === null || S === void 0 ? void 0 : S.type) === "prompt";
  });
  function p(S) {
    Du(S), R(s, "");
  }
  function m() {
    f(d) && p(f(h) ? f(s) : !0);
  }
  function b() {
    f(d) && p(f(h) ? null : !1);
  }
  Ve(() => {
    const S = f(d), A = f(l);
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
            var O, X;
            (O = f(r)) === null || O === void 0 || O.focus(), (X = f(r)) === null || X === void 0 || X.select();
          });
        } else queueMicrotask(() => {
          var O;
          return (O = f(o)) === null || O === void 0 ? void 0 : O.focus();
        });
    }
  }), Ve(() => {
    const S = f(l);
    if (!(!S || !f(d)))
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
  var x = Ju(), $ = y(x), M = (S) => {
    var A = Hu(), D = y(A), O = me(D, !0), X = u(D, 2), de = (T) => {
      var L = ju();
      ea(L), ti(L, (xe) => R(r, xe), () => f(r)), Vl(L, () => f(s), (xe) => R(s, xe)), q(T, L);
    };
    qe(X, (T) => {
      f(h) && T(de);
    });
    var ve = u(X, 2), _e = y(ve), Q = u(_e, 2);
    ti(Q, (T) => R(o, T), () => f(o)), _(ve), _(A), ke(() => pe(O, f(d).message)), j("click", _e, b), j("click", Q, m), q(S, A);
  };
  qe($, (S) => {
    f(d) && S(M);
  }), _(x), ti(x, (S) => R(l, S), () => f(l)), ke(() => {
    var S;
    return Ge(x, "aria-label", ((S = f(d)) === null || S === void 0 ? void 0 : S.message) || "Xác nhận");
  }), js("cancel", x, k), j("click", x, v), j("keydown", x, w), q(e, x), Tn(), a();
}
vn(["click", "keydown"]);
var Vu = /* @__PURE__ */ V("<!> <!> <!>", 1);
function Wu(e) {
  var t = Vu(), n = et(t);
  var i = u(n, 2);
  qu(i, {});
  var a = u(i, 2);
  zu(a, {}), q(e, t);
}
var Vs = "jarvis_agent_traces", Ws = [
  Vs,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Fu = 2592e6, Uu = /* @__PURE__ */ new Set([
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
]), Xu = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Xn(e) {
  let t = String(e == null ? "" : e);
  for (const n of Xu)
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
function Qu(e) {
  return Uu.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function ds(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Xn(e);
  if (Array.isArray(e)) return e.map((n) => ds(n, t + 1));
  if (e && typeof e == "object") {
    const n = {};
    for (const [i, a] of Object.entries(e))
      Qu(i) || (n[i] = ds(a, t + 1));
    return n;
  }
  return e;
}
function Yu(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Xn(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Xn(String(e.tool))), e.result != null && (t.result = Xn(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = ds(e.args)), e.model != null && (t.model = Xn(String(e.model))), e.sessionId != null && (t.sessionId = Xn(String(e.sessionId))), t;
}
function Zu(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Xl(e, t = Date.now()) {
  const n = t - Fu, i = e.filter(Zu).map(Yu).filter(Boolean).filter((a) => !Number.isFinite(a.ts) || a.ts >= n);
  return i.length <= 100 ? i : i.slice(i.length - 100);
}
function ed() {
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
    const a = Xl(i);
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
function td(e) {
  const t = Fs(), n = Xl(Array.isArray(e) ? e : []);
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
function nd() {
  const e = Fs();
  if (e) for (const t of Ws) try {
    e.removeItem(t);
  } catch (n) {
  }
  return [];
}
var vs = 280, ps = 560, Ql = 360, Cr = "jarvis_side_panel_width", Ar = "jarvis_side_panel_open", fs = /* @__PURE__ */ new Set();
function id(e, t, n, i) {
  try {
    const a = Number(localStorage.getItem(e));
    if (Number.isFinite(a) && a >= n && a <= i) return a;
  } catch (a) {
  }
  return t;
}
function ad(e, t) {
  try {
    const n = localStorage.getItem(e);
    return n === null ? t : n === "true";
  } catch (n) {
    return t;
  }
}
function sd() {
  const e = _t({
    rightPanelOpen: ad(Ar, !1),
    rightPanelWidth: id(Cr, Ql, vs, ps),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: ed()
  }), t = () => {
    const i = { ...e };
    fs.forEach((a) => {
      try {
        a(i);
      } catch (s) {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: i }));
  }, n = () => {
    try {
      localStorage.setItem(Cr, String(e.rightPanelWidth)), localStorage.setItem(Ar, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(ps, Math.max(vs, Math.round(i))), n(), t();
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
        td(e.agentTrace);
      } catch (a) {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        nd();
      } catch (i) {
      }
      t();
    }
  };
}
var be = sd();
function Yl(e) {
  return fs.add(e), () => fs.delete(e);
}
function rd() {
  return { ...be.state };
}
var ld = {
  min: vs,
  max: ps,
  default: Ql
}, od = /* @__PURE__ */ V("<span>Dừng</span> 🛑", 1), cd = /* @__PURE__ */ V('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), ud = /* @__PURE__ */ V('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" aria-label="Ô nhập tin nhắn" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function dd(e, t) {
  Sn(t, !0);
  let n = /* @__PURE__ */ re(null), i = /* @__PURE__ */ Ot(() => be.state.composerSending);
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
      } catch ($) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }
  function r(v) {
    const w = f(n);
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
  Ve(() => {
    var v, w;
    if (f(n)) {
      try {
        f(n).value = localStorage.getItem("jarvis_draft") || "";
      } catch (x) {
      }
      a(), (v = (w = window).updateTokenCount) === null || v === void 0 || v.call(w);
    }
  }), Ve(() => {
    const v = (w) => {
      const x = w.detail;
      typeof x != "string" || !f(n) || (f(n).value = x, f(n).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), Ve(() => {
    const v = () => {
      var w, x;
      if (f(n)) {
        f(n).value = "", f(n).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch ($) {
        }
        (w = (x = window).updateTokenCount) === null || w === void 0 || w.call(x);
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var c = ud(), d = y(c);
  ti(d, (v) => R(n, v), () => f(n));
  var h = u(d, 2);
  let p;
  var m = y(h), b = (v) => {
    var w = od();
    Y(), q(v, w);
  }, k = (v) => {
    var w = cd();
    Y(2), q(v, w);
  };
  qe(m, (v) => {
    f(i) ? v(b) : v(k, -1);
  }), _(h), _(c), ke(() => p = mt(h, 1, "svelte-1wgvafh", null, p, { "send-danger": f(i) })), j("input", d, s), j("keydown", d, r), j("click", h, l), q(e, c), Tn();
}
vn([
  "input",
  "keydown",
  "click"
]);
var vd = /* @__PURE__ */ V('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)" aria-label="Ghi chú nhanh"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button></div></div>', 1), pd = /* @__PURE__ */ V('<a class="btn primary" target="_blank" rel="noopener noreferrer" title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a>'), fd = /* @__PURE__ */ V('<div class="citation-source-meta"> </div>'), hd = /* @__PURE__ */ V('<pre class="citation-source-passage"> </pre>'), gd = /* @__PURE__ */ V('<div class="citation-source-meta">Không có nội dung đoạn gốc.</div>'), bd = /* @__PURE__ */ V('<a class="citation-source-url" target="_blank" rel="noopener noreferrer"> </a>'), md = /* @__PURE__ */ V('<div class="citation-source-body"><div class="citation-source-toolbar"><span class="artifact-label"> </span> <div class="panel-actions"><!> <button class="btn" title="Quay lại Xem trước artifact">← Quay lại</button></div></div> <div class="citation-source-card"><div class="citation-source-title"> </div> <!> <!> <!></div></div>'), _d = /* @__PURE__ */ V('<div class="artifact-frame-wrap"><iframe class="artifact-frame" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></div>'), yd = /* @__PURE__ */ V(`<div class="artifact-hint">Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.</div>`), wd = /* @__PURE__ */ V('<div class="artifact-body"><div class="artifact-toolbar"><span class="artifact-label">HTML/CSS/SVG/biểu đồ</span> <div class="panel-actions"><button class="btn primary artifact-apply" title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)">▶ Xem trước</button> <button class="btn danger" title="Xoá nội dung xem trước" aria-label="Xoá nội dung xem trước">🗑️</button></div></div> <textarea class="artifact-editor" placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…" aria-label="Nội dung artifact HTML/CSS/SVG" spellcheck="false"></textarea> <!></div>'), Pr = /* @__PURE__ */ V("<li><code> </code> </li>"), kd = /* @__PURE__ */ V('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), xd = /* @__PURE__ */ V('<div class="agent-result"> </div>'), Sd = /* @__PURE__ */ V('<button class="link-btn">xoá</button>'), Td = /* @__PURE__ */ V('<li class="muted">Chưa có bước nào.</li>'), Md = /* @__PURE__ */ V(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), $d = /* @__PURE__ */ V('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button> <button role="tab">👁️ Xem trước</button></div> <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel">×</button></div> <!></div>');
function Ed(e, t) {
  Sn(t, !0);
  const n = "jarvis_side_notes", i = "jarvis_artifact_preview";
  let a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(!1), r = /* @__PURE__ */ re(null), l = /* @__PURE__ */ re(_t([])), o = /* @__PURE__ */ re("(12*8+5)/2"), c = /* @__PURE__ */ re(0), d = /* @__PURE__ */ re(""), h = /* @__PURE__ */ re(!1), p = /* @__PURE__ */ re(""), m = /* @__PURE__ */ re(""), b = /* @__PURE__ */ re(""), k = /* @__PURE__ */ re(null);
  const v = /* @__PURE__ */ Ot(() => be.state.panelTab), w = /* @__PURE__ */ Ot(() => be.state.agentTrace), x = /* @__PURE__ */ Ot(() => $(f(m)));
  function $(I) {
    const H = String(I || "").trim();
    return H ? /^<!doctype\s+html/i.test(H) || /^<html[\s>]/i.test(H) ? H : '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>' + H.replace(/^\s*<\?xml[^>]*\?>\s*/i, "") + "</body></html>" : "";
  }
  Ve(() => {
    const I = () => {
      try {
        var H, J;
        R(h, !!(!((H = window.JarvisAgentChat) === null || H === void 0 || (J = H.isEnabled) === null || J === void 0) && J.call(H)));
      } catch (ye) {
        R(h, !1);
      }
    };
    return I(), window.addEventListener("jarvis:agent-mode", I), () => window.removeEventListener("jarvis:agent-mode", I);
  });
  function M(I) {
    var H, J, ye, Le;
    const $e = I.currentTarget.checked;
    (H = window.JarvisAgentChat) === null || H === void 0 || (J = H.setEnabled) === null || J === void 0 || J.call(H, $e), R(h, !!(!((ye = window.JarvisAgentChat) === null || ye === void 0 || (Le = ye.isEnabled) === null || Le === void 0) && Le.call(ye)));
  }
  Ve(() => {
    try {
      R(a, localStorage.getItem(n) || "", !0);
    } catch (I) {
    }
  });
  const S = /* @__PURE__ */ Ot(() => f(a).trim() ? f(a).trim().split(/\s+/).length : 0);
  function A(I) {
    R(a, I.currentTarget.value, !0);
    try {
      localStorage.setItem(n, f(a));
    } catch (H) {
    }
  }
  function D() {
    const I = f(a).trim();
    I && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: I }));
  }
  function O() {
    R(a, "");
    try {
      localStorage.removeItem(n);
    } catch (I) {
    }
  }
  Ve(() => {
    try {
      const I = localStorage.getItem(i) || "";
      I && (R(p, I, !0), R(m, I, !0));
    } catch (I) {
    }
  }), Ve(() => {
    const I = (H) => {
      const J = H.detail, ye = typeof J == "string" ? J : J && typeof J == "object" && (J.html || J.code) || "";
      if (!(typeof ye != "string" || !ye.trim())) {
        R(k, null), R(p, ye, !0), R(m, ye, !0), R(b, typeof J == "object" && J && J.title ? String(J.title) : "", !0);
        try {
          localStorage.setItem(i, ye);
        } catch (Le) {
        }
        be.setPanelTab("preview"), be.setRightPanelOpen(!0);
      }
    };
    return window.addEventListener("jarvis:artifact-open", I), () => window.removeEventListener("jarvis:artifact-open", I);
  }), Ve(() => {
    const I = (H) => {
      const J = H.detail;
      !J || typeof J != "object" || (R(k, {
        index: Number(J.index) || 1,
        kind: J.kind === "web" ? "web" : "rag",
        title: String(J.title || "Nguồn"),
        url: String(J.url || ""),
        passage: String(J.passage || ""),
        source: String(J.source || "")
      }, !0), be.setPanelTab("preview"), be.setRightPanelOpen(!0));
    };
    return window.addEventListener("jarvis:citation-open", I), () => window.removeEventListener("jarvis:citation-open", I);
  });
  function X() {
    R(k, null);
  }
  function de(I) {
    R(p, I.currentTarget.value, !0);
    try {
      f(p) ? localStorage.setItem(i, f(p)) : localStorage.removeItem(i);
    } catch (H) {
    }
  }
  function ve() {
    R(m, f(p).trim(), !0);
    try {
      f(m) ? localStorage.setItem(i, f(m)) : localStorage.removeItem(i);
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
  function Q() {
    const I = window.JarvisAgent;
    if (!I) {
      R(l, [], !0), R(c, 0);
      return;
    }
    try {
      var H, J;
      R(l, ((H = I.listTools) === null || H === void 0 ? void 0 : H.call(I)) || [], !0), R(c, (((J = I.mcpServers) === null || J === void 0 ? void 0 : J.call(I)) || []).length, !0);
    } catch (ye) {
      R(l, [], !0), R(c, 0);
    }
  }
  Ve(() => {
    f(v) === "agent" && Q();
  });
  async function T() {
    const I = window.JarvisAgent;
    if (!I) {
      R(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    R(d, "…");
    const H = await I.runTool("calculate", { expression: f(o) });
    R(d, H.ok ? `= ${H.result.value}` : `Lỗi: ${H.error}`, !0), be.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: f(o) },
      result: f(d),
      ok: !!H.ok
    });
  }
  function L() {
    be.clearAgentTrace();
  }
  function xe(I) {
    I.preventDefault(), R(s, !0), I.currentTarget.setPointerCapture(I.pointerId);
  }
  function it(I) {
    if (!f(s) || !f(r)) return;
    const H = f(r).parentElement;
    H && be.setRightPanelWidth(H.getBoundingClientRect().right - I.clientX);
  }
  function ht(I) {
    var H, J;
    R(s, !1), (H = (J = I.currentTarget).releasePointerCapture) === null || H === void 0 || H.call(J, I.pointerId);
  }
  var Ie = $d();
  mt(Ie, 1, "side-panel", null, {}, { open });
  var he = y(Ie);
  let $t;
  var Et = u(he, 2), pn = y(Et), Ct = y(pn);
  let Mn;
  var At = u(Ct, 2);
  let Pt;
  var It = u(At, 2);
  let Wt;
  _(pn);
  var fn = u(pn, 2);
  _(Et);
  var Ft = u(Et, 2), hn = (I) => {
    var H = vd(), J = et(H);
    cr(J);
    var ye = u(J, 2), Le = y(ye), $e = me(Le), Ne = u(Le, 2), Oe = y(Ne), He = u(Oe, 2);
    _(Ne), _(ye), ke(() => {
      var Je;
      Ca(J, f(a)), pe($e, `${(Je = f(S)) !== null && Je !== void 0 ? Je : ""} từ`);
    }), j("input", J, A), j("click", Oe, D), j("click", He, O), q(I, H);
  }, Ut = (I) => {
    var H = ha(), J = et(H), ye = ($e) => {
      var Ne = md(), Oe = y(Ne), He = y(Oe), Je = me(He), ct = u(He, 2), C = y(ct), P = (ce) => {
        var ge = pd();
        ke(() => Ge(ge, "href", f(k).url)), q(ce, ge);
      };
      qe(C, (ce) => {
        f(k).url && ce(P);
      });
      var F = u(C, 2);
      _(ct), _(Oe);
      var N = u(Oe, 2), K = y(N), W = me(K, !0), Se = u(K, 2), Qe = (ce) => {
        var ge = fd(), st = me(ge, !0);
        ke(() => pe(st, f(k).source)), q(ce, ge);
      };
      qe(Se, (ce) => {
        f(k).source && ce(Qe);
      });
      var Te = u(Se, 2), ze = (ce) => {
        var ge = hd(), st = me(ge, !0);
        ke(() => pe(st, f(k).passage)), q(ce, ge);
      }, at = (ce) => {
        var ge = gd();
        q(ce, ge);
      };
      qe(Te, (ce) => {
        f(k).passage ? ce(ze) : f(k).url || ce(at, 1);
      });
      var Lt = u(Te, 2), Nt = (ce) => {
        var ge = bd(), st = me(ge, !0);
        ke(() => {
          Ge(ge, "href", f(k).url), pe(st, f(k).url);
        }), q(ce, ge);
      };
      qe(Lt, (ce) => {
        f(k).url && ce(Nt);
      }), _(N), _(Ne), ke(() => {
        var ce;
        pe(Je, `🔗 Nguồn [${(ce = f(k).index) !== null && ce !== void 0 ? ce : ""}]`), pe(W, f(k).title);
      }), j("click", F, X), q($e, Ne);
    }, Le = ($e) => {
      var Ne = wd(), Oe = y(Ne), He = u(y(Oe), 2), Je = y(He), ct = u(Je, 2);
      _(He), _(Oe);
      var C = u(Oe, 2);
      cr(C);
      var P = u(C, 2), F = (K) => {
        var W = _d(), Se = me(W);
        ke(() => {
          Ge(Se, "title", f(b) || "Xem trước artifact"), Ge(Se, "srcdoc", f(x));
        }), q(K, W);
      }, N = (K) => {
        var W = yd();
        q(K, W);
      };
      qe(P, (K) => {
        f(m) ? K(F) : K(N, -1);
      }), _(Ne), ke(() => Ca(C, f(p))), j("click", Je, ve), j("click", ct, _e), j("input", C, de), j("keydown", C, (K) => {
        (K.ctrlKey || K.metaKey) && K.key === "Enter" && (K.preventDefault(), ve());
      }), q($e, Ne);
    };
    qe(J, ($e) => {
      f(k) ? $e(ye) : $e(Le, -1);
    }), q(I, H);
  }, Xt = (I) => {
    var H = Md(), J = y(H), ye = y(J), Le = y(ye);
    ea(Le), Y(2), _(ye), Y(2), _(J);
    var $e = u(J, 2), Ne = y($e), Oe = me(Ne), He = u(Ne, 2), Je = y(He);
    sn(Je, 17, () => f(l), (Z) => Z.name, (Z, we) => {
      var Ee = Pr(), Qt = y(Ee), gn = me(Qt, !0), $n = u(Qt);
      _(Ee), ke(() => {
        var Yt;
        pe(gn, f(we).name), pe($n, ` — ${(Yt = f(we).description) !== null && Yt !== void 0 ? Yt : ""}`);
      }), q(Z, Ee);
    });
    var ct = u(Je, 2), C = (Z) => {
      var we = kd();
      q(Z, we);
    };
    qe(ct, (Z) => {
      f(l).length === 0 && Z(C);
    }), _(He), _($e);
    var P = u($e, 2), F = u(y(P), 2), N = y(F);
    ea(N);
    var K = u(N, 2);
    _(F);
    var W = u(F, 2), Se = (Z) => {
      var we = xd(), Ee = me(we, !0);
      ke(() => pe(Ee, f(d))), q(Z, we);
    };
    qe(W, (Z) => {
      f(d) && Z(Se);
    }), _(P);
    var Qe = u(P, 2), Te = y(Qe), ze = y(Te), at = u(ze), Lt = (Z) => {
      var we = Sd();
      j("click", we, L), q(Z, we);
    };
    qe(at, (Z) => {
      f(w).length && Z(Lt);
    }), _(Te);
    var Nt = u(Te, 2), ce = y(Nt);
    sn(ce, 17, () => f(w), Jl, (Z, we) => {
      var Ee = Pr();
      let Qt;
      var gn = y(Ee), $n = me(gn, !0), Yt = u(gn);
      _(Ee), ke((Jn) => {
        Qt = mt(Ee, 1, "", null, Qt, { err: f(we).ok === !1 }), pe($n, f(we).tool || f(we).step), pe(Yt, ` → ${Jn != null ? Jn : ""}`);
      }, [() => String(f(we).result).slice(0, 120)]), q(Z, Ee);
    });
    var ge = u(ce, 2), st = (Z) => {
      var we = Td();
      q(Z, we);
    };
    qe(ge, (Z) => {
      f(w).length === 0 && Z(st);
    }), _(Nt), _(Qe), _(H), ke(() => {
      var Z, we, Ee;
      bu(Le, f(h)), pe(Oe, `Tool đã đăng ký (${(Z = f(l).length) !== null && Z !== void 0 ? Z : ""}) · MCP server: ${(we = f(c)) !== null && we !== void 0 ? we : ""}`), Ca(N, f(o)), pe(ze, `Trace (${(Ee = f(w).length) !== null && Ee !== void 0 ? Ee : ""}) `);
    }), j("change", Le, M), j("input", N, (Z) => R(o, Z.currentTarget.value, !0)), j("keydown", N, (Z) => Z.key === "Enter" && T()), j("click", K, T), q(I, H);
  };
  qe(Ft, (I) => {
    f(v) === "notes" ? I(hn) : f(v) === "preview" ? I(Ut, 1) : I(Xt, -1);
  }), _(Ie), ti(Ie, (I) => R(r, I), () => f(r)), ke(() => {
    var I;
    $t = mt(he, 1, "panel-resize-handle", null, $t, { dragging: f(s) }), Ge(he, "title", `Kéo để đổi cỡ panel (hẹp nhất ${(I = ld.min) !== null && I !== void 0 ? I : ""}px)`), Mn = mt(Ct, 1, "panel-tab", null, Mn, { active: f(v) === "notes" }), Ge(Ct, "aria-selected", f(v) === "notes"), Pt = mt(At, 1, "panel-tab", null, Pt, { active: f(v) === "agent" }), Ge(At, "aria-selected", f(v) === "agent"), Wt = mt(It, 1, "panel-tab", null, Wt, { active: f(v) === "preview" }), Ge(It, "aria-selected", f(v) === "preview");
  }), j("pointerdown", he, xe), j("pointermove", he, it), j("pointerup", he, ht), j("click", Ct, () => be.setPanelTab("notes")), j("click", At, () => be.setPanelTab("agent")), j("click", It, () => be.setPanelTab("preview")), j("click", fn, () => be.setRightPanelOpen(!1)), q(e, Ie), Tn();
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
var Cd = [
  "sessions",
  "activeId",
  "chatHistory",
  "openTabs",
  "sessionFilter"
];
function Ad() {
  return _t({
    sessions: [],
    activeId: null,
    chatHistory: [],
    openTabs: [],
    sessionFilter: ""
  });
}
var Ue = Ad();
function Pd(e) {
  if (e === null || typeof e != "object") return e;
  try {
    return Bo(e);
  } catch (t) {
    try {
      return JSON.parse(JSON.stringify(e));
    } catch (n) {
      return e;
    }
  }
}
function Ir(e, t) {
  e === "sessions" ? Ue.sessions = Array.isArray(t) ? t : [] : e === "chatHistory" ? Ue.chatHistory = Array.isArray(t) ? t : [] : e === "openTabs" ? Ue.openTabs = Array.isArray(t) ? t : [] : e === "activeId" ? Ue.activeId = t != null ? t : null : e === "sessionFilter" && (Ue.sessionFilter = t == null ? "" : String(t));
}
function Id() {
  if (typeof window == "undefined") return;
  const e = window;
  if (!e.__jarvisSessionStoreInstalled) {
    for (const t of Cd) try {
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        get: () => Ue[t],
        set: (n) => Ir(t, n)
      });
    } catch (n) {
      console.warn("[session-store] Không gán được window." + t, n);
    }
    e.__jarvisSessionStore = {
      state: Ue,
      snapshot: Pd,
      get: (t) => Ue[t],
      set: (t, n) => Ir(t, n)
    }, e.__jarvisSessionStoreInstalled = !0;
  }
}
var Ld = /* @__PURE__ */ V("<option>(Không có phiên khớp)</option>"), Nd = /* @__PURE__ */ V("<option> </option>"), Bd = /* @__PURE__ */ V("<span> </span>"), Kd = /* @__PURE__ */ V('<button type="button" class="model-picker-item" role="option"><span class="mp-item-label"> </span> <span class="mp-badges"></span></button>'), Od = /* @__PURE__ */ V('<div class="mp-group-label"> <span class="mp-group-count"> </span></div> <!>', 1), Rd = /* @__PURE__ */ V('<aside class="sidebar" id="sidebar"><div class="sidebar-header"><div class="brand-box"><div class="brand-logo-badge"><svg class="icon" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg></div> <span class="brand-name">Jarvis AI</span></div> <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu"><svg class="icon" viewBox="0 0 24 24"><use href="#i-close"></use></svg></button></div> <div class="sidebar-scroll-content"><div class="sidebar-search-box"><div class="sidebar-search-input-wrap"><input type="text" id="sidebar-search-input" placeholder="Lọc phiên…" title="Enter để tìm sâu trong toàn bộ phiên" class="modern-input"/> <button id="sidebar-search-btn" class="btn sidebar-search-btn" type="button" title="Tìm sâu trong toàn bộ phiên" aria-label="Tìm sâu trong toàn bộ phiên"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></button></div> <span id="sidebar-search-count" class="sidebar-search-count"></span></div> <div class="sidebar-section sidebar-section-grow"><div class="section-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Phiên Hội Thoại</div> <select id="session-select" class="modern-select"><!></select> <div class="color-row"><span class="color-row-label">Màu nhãn:</span> <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên"><button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button> <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button> <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button> <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button> <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button> <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button></div></div> <div class="toggles-box"><label class="toggle-label"><input type="checkbox" id="toggle-global-context" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Ngữ cảnh Toàn cục</label> <label class="toggle-label toggle-label-primary"><input type="checkbox" id="toggle-search"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Tìm kiếm Web</label> <div id="search-engine-box" class="search-engine-box" style="display: none"><select id="search-engine-select" class="modern-select search-engine-select"><option selected="">Tavily AI Search (Tối ưu nhất)</option><option>Serper.dev Google</option></select></div> <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"><input type="checkbox" id="toggle-url-scrape"/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link"></use></svg> Tự bóc tách Link trong chat</label> <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"><input type="checkbox" id="toggle-fact-check" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check"></use></svg> Kiểm chứng thông tin</label> <label class="toggle-label toggle-label-success"><input type="checkbox" id="toggle-memory" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Bộ nhớ ngữ cảnh</label> <div id="context-count-row" class="context-count-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> <span>Số tin nhắn ngữ cảnh:</span> <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input"/> <span class="hint-xs">tin nhắn gần nhất</span></div> <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"><input type="checkbox" id="toggle-auto-summary" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna"></use></svg> Nén trí nhớ dài hạn</label> <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"><input type="checkbox" id="toggle-rag-embedding" checked=""/> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ Vector RAG</label></div> <button id="btn-open-knowledge-sidebar" class="btn knowledge-sidebar-btn" title="Quản lý Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <div class="field-block model-picker" id="model-picker"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot"></use></svg> Model chat chính:</span> <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1"></select> <button type="button" id="model-picker-trigger" class="model-picker-trigger" aria-haspopup="listbox" aria-controls="model-picker-popover"><span class="model-picker-label"> </span> <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down"></use></svg></button> <div id="model-picker-popover" role="dialog" aria-label="Chọn model chat"><div class="model-picker-status"><span> </span> <span class="model-picker-count"> </span></div> <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model"></div></div></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt"></use></svg> Động cơ AI (Engine):</span> <select id="engine-select" class="modern-select"><option selected="">Chuẩn — tự xoay key &amp; thử lại</option><option>Nâng cao — giữ phiên phía Google</option></select></div> <div class="field-block"><span class="field-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Mức suy luận:</span> <select id="thinking-level" class="modern-select"><option selected="">Min (Tối thiểu)</option><option>Low (Thấp)</option><option>Med (Chuẩn)</option><option>High (Sâu)</option></select></div> <div class="field-block"><span class="field-label" id="key-pool-label"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key"></use></svg> Google API Key:</span> <select id="key-pool-select" class="modern-select"><option>Tự động xoay tua</option></select> <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div></div> <div class="side-btn-grid side-btn-grid-actions"><button id="btn-new-session" class="btn primary span-2"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> Thêm phiên mới</button> <button id="btn-rename-session" class="btn"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil"></use></svg> Đổi tên</button> <button id="btn-delete-session" class="btn danger"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash"></use></svg> Xóa</button></div> <div class="side-btn-row side-btn-row-actions"><button id="btn-move-up" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up"></use></svg> Lên</button> <button id="btn-move-down" class="btn flex-1"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down"></use></svg> Xuống</button></div> <button id="btn-bulk-edit" class="btn warning btn-block"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench"></use></svg> Quản lý Lịch sử</button></div></div> <div class="sidebar-footer"><div id="session-msg-count" class="session-msg-count"> </div> <div class="sidebar-action-row"><button id="btn-open-cloud-sync" class="btn btn-circle-action btn-circle-sync" title="Đồng bộ Cloud (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg></button> <button id="btn-sidebar-max-medication" class="btn btn-circle-action btn-circle-medication" style="display: none" title="Nhắc nhở uống thuốc Max Care" aria-label="Nhắc uống thuốc Max"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill"></use></svg></button> <button id="btn-open-settings" class="btn btn-circle-action primary" title="Hệ thống &amp; Cấu hình" aria-label="Hệ thống &amp; Cấu hình"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings"></use></svg></button></div></div></aside>');
function qd(e, t) {
  Sn(t, !0);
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
    const Se = !!N && (Array.isArray(N.thinkingLevels) || !!N.reasoning || !!N.reasoningBudgets || Array.isArray(N.levels) && N.noReasoning !== !0 || !!N.nvThinking), Qe = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(W);
    return (Se || Qe) && P.push({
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
    const C = f(n);
    if (!C) return;
    const P = C.options[C.selectedIndex];
    R(s, P ? P.textContent.trim() : "Chọn model", !0);
  }
  function c() {
    const C = f(n);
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
  const h = /* @__PURE__ */ Ot(() => {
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
  Ve(() => {
    const C = Ue.activeId, P = document.getElementById("session-select");
    P && C && P.value !== C && (P.value = C);
  }), Ve(() => (window.__jarvisRefreshModelPicker = o, () => {
    delete window.__jarvisRefreshModelPicker;
  }));
  function m(C, P) {
    const F = f(n);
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
    f(i) ? k() : b();
  }
  function w(C) {
    C.key === "Escape" && (C.preventDefault(), k());
  }
  Ve(() => {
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
  }), Ve(() => {
    if (!f(i)) return;
    const C = (P) => {
      const F = document.getElementById("model-picker");
      F && !F.contains(P.target) && k();
    };
    return document.addEventListener("click", C, !0), () => document.removeEventListener("click", C, !0);
  });
  var x = Rd(), $ = u(y(x), 2), M = u(y($), 2), S = u(y(M), 2), A = y(S), D = (C) => {
    var P = Ld();
    P.value = P.__value = "", q(C, P);
  }, O = (C) => {
    var P = ha(), F = et(P);
    sn(F, 17, () => f(h), (N) => N.id, (N, K) => {
      var W = Nd(), Se = me(W, !0), Qe = {};
      ke(() => {
        if (pu(W, f(K).id === Ue.activeId), pe(Se, f(K).label), Qe !== (Qe = f(K).id)) {
          var Te;
          W.value = (Te = W.__value = Qe) !== null && Te !== void 0 ? Te : "";
        }
      }), q(N, W);
    }), q(C, P);
  };
  qe(A, (C) => {
    f(h).length === 0 ? C(D) : C(O, -1);
  }), _(S);
  var X = u(S, 4), de = u(y(X), 4), ve = y(de), _e = y(ve);
  _e.value = _e.__value = "tavily";
  var Q = u(_e);
  Q.value = Q.__value = "serper", _(ve), _(de), Y(12), _(X);
  var T = u(X, 2), L = u(T, 2), xe = u(y(L), 4), it = y(xe), ht = me(it, !0);
  Y(2), _(xe);
  var Ie = u(xe, 2);
  let he;
  var $t = y(Ie), Et = y($t), pn = me(Et), Ct = u(Et, 2), Mn = me(Ct);
  _($t);
  var At = u($t, 2);
  sn(At, 21, () => f(a), (C) => C.label, (C, P) => {
    var F = Od(), N = et(F), K = y(N), W = u(K), Se = me(W);
    _(N);
    var Qe = u(N, 2);
    sn(Qe, 17, () => f(P).items, (Te) => Te.provider + "::" + Te.value, (Te, ze) => {
      var at = Kd(), Lt = y(at), Nt = me(Lt, !0), ce = u(Lt, 2);
      sn(ce, 21, () => f(ze).badges, (ge) => ge.text, (ge, st) => {
        var Z = Bd(), we = me(Z, !0);
        ke(() => {
          var Ee;
          mt(Z, 1, `mbadge ${(Ee = f(st).cls) !== null && Ee !== void 0 ? Ee : ""}`), pe(we, f(st).text);
        }), q(ge, Z);
      }), _(ce), _(at), ke(() => {
        var ge;
        Ge(at, "aria-selected", f(ze).value === ((ge = f(n)) === null || ge === void 0 ? void 0 : ge.value)), pe(Nt, f(ze).label);
      }), j("click", at, () => m(f(ze).value, f(ze).provider)), q(Te, at);
    }), ke(() => {
      var Te, ze;
      pe(K, `${(Te = f(P).label) !== null && Te !== void 0 ? Te : ""} `), pe(Se, `(${(ze = f(P).items.length) !== null && ze !== void 0 ? ze : ""})`);
    }), q(C, F);
  }), _(At), _(Ie), _(L);
  var Pt = u(L, 2), It = u(y(Pt), 2), Wt = y(It);
  Wt.value = Wt.__value = "stream";
  var fn = u(Wt);
  fn.value = fn.__value = "interactions", _(It), _(Pt);
  var Ft = u(Pt, 2), hn = u(y(Ft), 2), Ut = y(hn);
  Ut.value = Ut.__value = "minimal";
  var Xt = u(Ut);
  Xt.value = Xt.__value = "low";
  var I = u(Xt);
  I.value = I.__value = "medium";
  var H = u(I);
  H.value = H.__value = "high", _(hn), _(Ft);
  var J = u(Ft, 2), ye = u(y(J), 2), Le = y(ye);
  Le.value = Le.__value = "auto", _(ye), Y(2), _(J), Y(6), _(M), _($);
  var $e = u($, 2), Ne = y($e), Oe = me(Ne, !0), He = u(Ne, 2), Je = y(He), ct = u(Je, 2);
  Y(2), _(He), _($e), _(x), ke((C, P) => {
    Ge(xe, "aria-expanded", f(i)), pe(ht, f(s)), he = mt(Ie, 1, "model-picker-popover", null, he, { open: f(i) }), pe(pn, `Google: ${C != null ? C : ""} key`), pe(Mn, `${P != null ? P : ""} model`), pe(Oe, f(p));
  }, [() => l(), () => f(a).reduce((C, P) => C + P.items.length, 0)]), j("click", T, () => {
    var C, P;
    return (C = (P = window).openKnowledgeModal) === null || C === void 0 ? void 0 : C.call(P);
  }), j("click", xe, v), j("keydown", Ie, w), j("click", Je, () => {
    var C, P;
    return (C = (P = window).openCloudSyncModal) === null || C === void 0 ? void 0 : C.call(P);
  }), j("click", ct, () => {
    window.openMedicationTab && window.openMedicationTab();
  }), q(e, x), Tn();
}
vn(["click", "keydown"]);
var Gd = /* @__PURE__ */ V('<header class="main-header"><div class="header-left"><button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar"><svg class="icon" viewBox="0 0 24 24"><use href="#i-menu"></use></svg></button> <div class="header-brand"><span class="header-brand-name">Jarvis AI</span> <span class="pulse-dot" title="Hệ thống trực tuyến"></span> <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng"> </span></div></div> <div class="header-right"><button id="btn-cloud-sync-header" class="btn header-pill mobile-hidden" title="Đồng bộ Cloud Đa thiết bị (Gist)" aria-label="Đồng bộ Cloud (Gist)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> <span id="header-sync-label">Đồng bộ</span> <span id="header-sync-time" class="header-sync-time"></span></button> <button id="btn-live-call-open" class="btn header-pill accent" title="Gọi Live AI" aria-label="Gọi Live AI"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone"></use></svg> <span class="mobile-hidden">Gọi Live AI</span></button> <button id="btn-open-memory-header" class="btn header-pill" title="Bộ Não Jarvis &amp; Bản Đồ Tri Thức (Second Brain)" aria-label="Trí nhớ &amp; Bản đồ tri thức"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> <span class="mobile-hidden">Trí nhớ</span></button> <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon"></use></svg> <span class="mobile-hidden">Tự động</span></button> <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap"></use></svg> <span class="mobile-hidden">Lệnh</span> <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd></button> <div class="header-more-wrap"><button id="btn-header-more" class="btn header-pill" title="Thêm nút khác" aria-label="Thêm thao tác" aria-expanded="false" aria-controls="header-more-panel"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more"></use></svg></button> <div id="header-more-panel" class="header-more-panel"><button id="btn-open-live-translate" class="btn header-pill" title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)" aria-label="Thông dịch Live 2 chiều"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> <span class="mobile-hidden">Dịch Live</span></button> <button id="btn-open-briefing" class="btn header-pill" title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)" aria-label="Bản tin ngày mới"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> <span class="mobile-hidden">Bản tin</span></button> <button id="btn-tts-studio-header" class="btn header-pill" title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)" aria-label="Studio TTS"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> <span class="mobile-hidden">Studio TTS</span></button> <button id="btn-key-quota-header" class="btn header-pill" title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key" aria-label="Hạn ngạch Key Google AI Studio"><span id="key-quota-dot" class="quota-dot"></span> <span id="key-quota-label" class="quota-label">Key 1: 0/20</span></button> <button id="btn-toggle-side-panel" class="btn header-pill" title="Mở/đóng panel Ghi chú nhanh (multi-pane)" aria-label="Mở/đóng panel Ghi chú nhanh"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note"></use></svg> <span class="mobile-hidden">Panel</span></button> <div class="header-search-bar header-more-search"><input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..."/> <button id="btn-global-search" class="icon-btn icon-btn-sm" aria-label="Tìm kiếm" title="Tìm kiếm"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search"></use></svg></button></div></div></div></div></header> <div id="tabs-container"></div> <div id="chat-container"></div> <div id="image-preview-container"><div class="preview-head"><strong class="preview-title"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Tài liệu đính kèm:</strong> <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button></div> <div id="image-preview-grid"></div> <div id="text-files-list" class="text-files-list"></div></div> <div class="token-counter-bar" style="display: none"><span><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock"></use></svg> Độ trễ: <strong id="latency-val">0</strong>ms</span> <span>~ <strong id="token-count">0</strong> tokens <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div></span></div> <div class="bottom-input-panel"><div id="rag-error-warning" class="rag-error-warning" style="display: none"><div class="rag-error-warning-row"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert"></use></svg> <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span> <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">Thử lại</button></div> <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div></div> <div class="input-tools-scroll"><label class="tool-chip tool-chip-attach" for="file-upload" title="Đính kèm ảnh, video, PDF, txt, code"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip"></use></svg> Đính kèm (<span id="file-count">0</span>)</label> <input type="file" id="file-upload" class="file-upload-input" accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*" multiple=""/> <button id="btn-toggle-web-chip" class="tool-chip tool-chip-web mobile-only-chip" title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo" aria-pressed="false"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Web: <strong id="web-search-state">TẮT</strong></button> <button id="btn-toggle-session-memory" class="tool-chip tool-chip-context" title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message"></use></svg> Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong></button> <button id="btn-toggle-rag-memory" class="tool-chip tool-chip-rag" title="Bật/Tắt Trí nhớ vĩnh cửu &amp; RAG (Gemini Embedding 2) cho phiên này"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain"></use></svg> Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong></button> <button id="btn-open-knowledge-chip" class="tool-chip chip-secondary" title="Mở Kho Tri Thức Cá Nhân &amp; RAG Studio"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-open-tts-studio" class="tool-chip chip-secondary tool-chip-tts" title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-composer-more" class="tool-chip composer-more-btn" title="Thêm công cụ" aria-label="Thêm công cụ soạn tin" aria-expanded="false" aria-controls="composer-more-sheet"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus"></use></svg> <span class="composer-more-label">Thêm</span></button></div> <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác"><button id="btn-more-knowledge" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book"></use></svg> Kho tri thức</button> <button id="btn-more-tts" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg> Studio TTS</button> <button id="btn-more-briefing" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise"></use></svg> Bản tin</button> <button id="btn-more-translate" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe"></use></svg> Dịch Live</button> <button id="btn-more-sync" class="tool-chip" role="menuitem"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud"></use></svg> Đồng bộ</button></div> <div id="hands-free-banner" class="hands-free-banner" style="display: none"><div class="hf-status-left"><span class="hf-pulse-dot"></span> <span id="hf-status-text">Đang lắng nghe...</span></div> <div class="hf-status-right"><span id="hf-transcript-preview" class="hf-transcript"></span> <button id="btn-send-hands-free" class="btn primary btn-xs-hf" type="button" style="display: none" title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng">Gửi ngay <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send"></use></svg></button> <button id="btn-stop-hands-free" class="btn btn-xs-hf btn-hf-stop" type="button" title="Tắt chế độ rảnh tay">Dừng</button></div></div> <div id="offline-queue-badge" class="offline-queue-badge" style="display: none" title="Tin nhắn đang chờ gửi khi có mạng"></div> <div class="input-container-box"><div id="composer-root"></div> <button id="btn-hands-free-voice" class="icon-btn hands-free-mic-btn" type="button" aria-label="Trò chuyện rảnh tay" title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"><svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic"></use></svg></button></div></div>', 1);
function Dd(e, t) {
  Sn(t, !0);
  let n = /* @__PURE__ */ re("…");
  Ve(() => {
    const T = document.querySelector('meta[name="jarvis-app-version"]');
    T && R(n, T.getAttribute("content") || "…", !0);
  });
  var i = Gd(), a = et(i), s = y(a), r = u(y(s), 2), l = u(y(r), 4), o = me(l);
  _(r), _(s);
  var c = u(s, 2), d = y(c), h = u(d, 2), p = u(h, 2), m = u(p, 6), b = y(m), k = u(b, 2), v = y(k), w = u(v, 2), x = u(w, 2);
  Y(6), _(k), _(m), _(c), _(a);
  var $ = u(a, 10), M = u(y($), 2), S = u(y(M), 10), A = u(S, 2), D = u(A, 2);
  _(M);
  var O = u(M, 2), X = y(O), de = u(X, 2), ve = u(de, 2), _e = u(ve, 2), Q = u(_e, 2);
  _(O), Y(6), _($), ke(() => {
    var T;
    return pe(o, `v${(T = f(n)) !== null && T !== void 0 ? T : ""}`);
  }), j("click", d, () => {
    var T, L;
    return (T = (L = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", h, () => {
    var T, L;
    return (T = (L = window).startLiveVoiceCall) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", p, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", b, () => {
    var T, L;
    return (T = (L = window).toggleHeaderMore) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", v, () => {
    var T, L;
    return (T = (L = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", w, () => {
    var T, L;
    return (T = (L = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", x, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", S, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", A, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", D, () => {
    var T, L;
    return (T = (L = window).toggleComposerMore) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", X, () => {
    var T, L;
    return (T = (L = window).openKnowledgeModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", de, () => {
    var T, L;
    return (T = (L = window).openTTSStudioModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", ve, () => {
    var T, L;
    return (T = (L = window).openDailyBriefing) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", _e, () => {
    var T, L;
    return (T = (L = window).openLiveTranslateModal) === null || T === void 0 ? void 0 : T.call(L);
  }), j("click", Q, () => {
    var T, L;
    return (T = (L = window).openCloudSyncModal) === null || T === void 0 ? void 0 : T.call(L);
  }), q(e, i), Tn();
}
vn(["click"]);
var jd = /* @__PURE__ */ V('<button type="button" class="settings-category-item"><span class="settings-category-icon"> </span> <span class="settings-category-content"><span class="settings-category-name"> </span> <span class="settings-category-subtitle"> </span></span> <span class="settings-category-chevron">›</span></button>'), Hd = /* @__PURE__ */ V('<div class="settings-nav-root" style="display: contents"></div>');
function Zl(e, t) {
  Sn(t, !0);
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
  var a = Hd();
  sn(a, 21, () => n, (s) => s.id, (s, r) => {
    var l = jd(), o = y(l), c = me(o, !0), d = u(o, 2), h = y(d), p = me(h, !0), m = u(h, 2), b = me(m, !0);
    _(d), Y(2), _(l), ke(() => {
      Ge(l, "data-category", f(r).id), Ge(l, "aria-label", f(r).ariaLabel), pe(c, f(r).icon), pe(p, f(r).name), pe(b, f(r).subtitle);
    }), j("click", l, () => i(f(r).id)), q(s, l);
  }), _(a), q(e, a), Tn();
}
vn(["click"]);
var Jd = /* @__PURE__ */ V(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Công cụ</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label> <select id="auto-search-engine-input" class="modern-select"><option selected="">⚡ Tavily AI Search (Tối ưu cho LLM)</option><option>🔎 Serper.dev Google (Chuẩn Google)</option></select></div> <div><label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label> <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input"/></div> <div><label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label> <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input"/></div> <div class="u-812f45fb"><label style="display: flex" class="u-0e901d4b"><input type="checkbox" id="hide-deepseek-thinking-checkbox"/> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)</label> <div class="u-dc708f9d">Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.</div></div> <div class="u-b3d3cd3d"><label style="display: flex" class="u-4802071e"><input type="checkbox" id="hide-thinking-checkbox"/> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)</label> <div class="u-dc708f9d">Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.</div></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🔌 MCP Servers (Model Context Protocol)</legend> <div style="margin-bottom: 12px"><button id="btn-open-mcp-servers" class="btn primary" style="width: 100%" aria-label="Mở quản lý MCP Servers">🔌 Quản lý MCP Servers</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup. <br/>Tìm kiếm: "mcp", "server", "tool", "context protocol"</p> <div id="mcp-server-count-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server</div></div></fieldset></div>`, 1);
function zd(e) {
  function t() {
    var m;
    const b = window;
    (m = b.openMcpServersModal) === null || m === void 0 || m.call(b);
  }
  var n = Jd(), i = u(et(n), 2), a = y(i), s = u(y(a), 2), r = y(s), l = u(y(r), 2), o = y(l);
  o.value = o.__value = "tavily";
  var c = u(o);
  c.value = c.__value = "serper", _(l), _(r), Y(8), _(s), _(a);
  var d = u(a, 2), h = u(y(d), 2), p = y(h);
  Y(4), _(h), _(d), _(i), j("click", p, t), q(e, n);
}
vn(["click"]);
var Vd = /* @__PURE__ */ V('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Chat &amp; Live</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>📞 Cấu hình Cuộc gọi Live AI</legend> <div class="u-d0e1026d">💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.</div> <div class="slider-row"><label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label> <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7"/></div> <div style="display: flex" class="u-e90bb98e"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-search" checked=""/> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="live-toggle-context" checked=""/> 🧠 Kế thừa 10 tin nhắn gần nhất</label></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label> <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea></div> <div><label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label> <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea></div></div></fieldset> <fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label> <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16"/> <div class="u-5430f8c7">Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.</div></div> <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button> <div><div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div> <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div> <div style="display: flex" class="u-da39f193"><button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button> <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button></div></div> <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div></div></fieldset></div>', 1);
function Wd(e) {
  var t = Vd();
  Y(2), q(e, t);
}
var Fd = /* @__PURE__ */ V('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Bộ nhớ &amp; Dữ liệu</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-368d59b9"><legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend> <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div> <div class="u-524e4004"><div style="display: flex" class="u-995a7e52"><span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span> <span id="storage-quota-txt">Khả dụng: ...</span></div> <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div></div> <div style="display: flex" class="u-9b6e5a1c"><div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div> <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button></div> <div style="display: flex" class="u-b5852128"><button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button> <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🗄️ SQLite / OPFS (thử nghiệm)</legend> <div style="display: flex" class="u-7ecd4568"><button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button> <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button> <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span></div> <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p> <label style="display: flex" class="u-4c9d9324"><input type="checkbox" id="toggle-use-sqlite"/> <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span></label> <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p></fieldset> <fieldset class="settings-group collapsible-section"><legend>💾 Dữ liệu &amp; Xuất tệp</legend> <div style="display: flex" class="u-684c1cbe"><button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button> <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button> <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button> <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button> <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button> <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button> <input type="file" id="import-all-input" accept=".json" style="display: none"/></div></fieldset></div>', 1);
function Ud(e) {
  var t = Fd();
  Y(2), q(e, t);
}
var Xd = /* @__PURE__ */ V('<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Hệ thống</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section u-ed0fa2d7"><legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label> <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45"/> <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div></div> <div><label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked=""/> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label> <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label> <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8"/> <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div></div> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked=""/> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label> <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở"/> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label> <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày"/> <div style="display: flex" class="u-67306efe"><button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button> <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section" id="observability-settings"><legend>📊 Observability Dashboard (cục bộ)</legend> <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div></fieldset> <fieldset class="settings-group collapsible-section u-160ac168"><legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend> <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div> <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div> <div style="display: grid" class="u-21f2dbc4"><div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div> <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div> <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div></div></fieldset></div>', 1);
function Qd(e) {
  var t = Xd();
  Y(2), q(e, t);
}
var Yd = /* @__PURE__ */ V(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Nhân vật &amp; Giọng</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend> <div style="display: flex" class="u-19bf5e30"><div><label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label> <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea></div> <div><label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label> <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea></div> <div style="display: flex" class="u-c0340b43"><label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked=""/> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked=""/> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked=""/> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label> <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked=""/> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label></div> <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div> <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend> <div style="margin-bottom: 12px"><button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button> <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc. <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong> Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ. <br/>Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"</p> <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"><strong>Đang hoạt động:</strong> <span id="active-persona-name"></span> <span id="active-persona-avatar" style="margin-left: 8px"></span></div></div></fieldset> <fieldset class="settings-group collapsible-section"><legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend> <div class="voice-motion-panel"><div class="vm-subsection"><h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4> <div class="vm-grid"><div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div> <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0"/></div></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4> <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked=""/> 🔊 Âm thanh gửi tin nhắn</label></div> <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option>Nhẹ</option><option>Tối giản</option><option>Tắt</option></select></div> <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option>Nhẹ nhàng</option><option>Tươi sáng</option><option>Im lặng</option></select></div> <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option>Tắt</option><option>Nhẹ</option><option>Mạnh</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p></div> <div class="vm-subsection"><h4 class="vm-subtitle">✨ Mức độ chuyển động</h4> <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option>Đầy đủ</option><option>Tinh tế</option><option>Tắt</option></select></div> <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br/>Tìm: "chuyen dong", "animation"</p></div></div></fieldset></div>`, 1);
function Zd(e) {
  var t = Yd(), n = u(et(t), 2), i = u(y(n), 4), a = u(y(i), 2), s = u(y(a), 2), r = u(y(s), 4), l = u(y(r)), o = y(l);
  o.value = o.__value = "light";
  var c = u(o);
  c.value = c.__value = "minimal";
  var d = u(c);
  d.value = d.__value = "none", _(l), _(r);
  var h = u(r, 2), p = u(y(h)), m = y(p);
  m.value = m.__value = "gentle";
  var b = u(m);
  b.value = b.__value = "bright";
  var k = u(b);
  k.value = k.__value = "silent", _(p), _(h);
  var v = u(h, 2), w = u(y(v)), x = y(w);
  x.value = x.__value = "off";
  var $ = u(x);
  $.value = $.__value = "light";
  var M = u($);
  M.value = M.__value = "strong", _(w), _(v), Y(2), _(s);
  var S = u(s, 2), A = u(y(S), 2), D = u(y(A)), O = y(D);
  O.value = O.__value = "full";
  var X = u(O);
  X.value = X.__value = "subtle";
  var de = u(X);
  de.value = de.__value = "off", _(D), _(A), Y(2), _(S), _(a), _(i), _(n), q(e, t);
}
var ev = /* @__PURE__ */ V(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Giao diện</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔤 Hiển thị tin nhắn</legend> <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span> <button id="btn-font-dec" class="btn" aria-label="Giảm cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">−</button> <input type="range" id="chat-font-size-slider" min="14" max="20" step="1" value="16" style="flex: 1 1 auto; min-width: 0"/> <button id="btn-font-inc" class="btn" aria-label="Tăng cỡ chữ" style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px">+</button> <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span></div> <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px"><span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span> <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0"><option>Thoải mái (mặc định)</option><option>Gọn</option></select> <button id="btn-font-reset" class="btn" style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em">Đặt lại</button></div> <div style="margin-top: 14px"><span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span> <div style="display: flex; gap: 8px; flex-wrap: wrap" id="bubble-style-group" role="group" aria-label="Kiểu bong bóng"><button type="button" class="btn bubble-style-option" data-bubble-style-option="default" aria-pressed="true" style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"><span style="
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
function tv(e) {
  var t = ev(), n = u(et(t), 2), i = y(n), a = u(y(i), 4), s = u(y(a), 2), r = y(s);
  r.value = r.__value = "comfortable";
  var l = u(r);
  l.value = l.__value = "compact", _(s), Y(2), _(a), Y(2), _(i), Y(8), _(n), q(e, t);
}
var nv = /* @__PURE__ */ V(`<div class="settings-category-page-header"><button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục"><span class="settings-back-arrow">‹</span> <span>Model &amp; API Key</span></button></div> <div class="settings-category-page-content"><fieldset class="settings-group collapsible-section"><legend>🔑 10 Google API Keys</legend> <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div> <div style="display: flex" class="u-67306efe"><button id="btn-save-keys" class="btn primary">💾 Lưu Cấu Hình</button> <button id="btn-check-keys" class="btn">🔍 Kiểm tra Keys</button> <button id="btn-check-duplicates" class="btn">👯 Kiểm tra Trùng</button> <span id="key-status-msg" class="u-6ca1df54"></span></div></fieldset> <div class="settings-group dp-section u-d1249007"><div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section"><div><div class="dp-section-title">⚙️ Quản lý Provider &amp; Model động (không cần sửa code)</div> <div class="dp-section-desc">Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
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
function iv(e) {
  var t = nv(), n = u(et(t), 2), i = u(y(n), 2), a = u(y(i), 2), s = u(y(a), 10), r = u(y(s), 2), l = y(r), o = u(y(l), 2), c = y(o);
  c.value = c.__value = "auto", _(o), _(l), Y(4), _(r);
  var d = u(r, 2), h = y(d), p = u(y(h), 2), m = y(p);
  m.value = m.__value = "auto", _(p), _(h), Y(6), _(d);
  var b = u(d, 2), k = y(b), v = u(y(k), 2), w = y(v);
  w.value = w.__value = "auto", _(v), _(k), Y(8), _(b);
  var x = u(b, 2), $ = y(x), M = u(y($), 2), S = y(M);
  S.value = S.__value = "auto", _(M), _($), Y(6), _(x), _(s), _(a), _(i), Y(2), _(n), q(e, t);
}
var av = /* @__PURE__ */ V('<div class="modal-header"><h3><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> Cài đặt Hệ thống</h3> <button class="close-btn icon-btn" aria-label="Đóng" title="Đóng">×</button></div> <div id="settings-shell-scroll-body" class="modal-scroll-body"><div class="settings-search-wrap"><input type="search" id="settings-search-input-shell" class="modern-input" placeholder="Tìm cài đặt (ví dụ: cỡ chữ, API key)…" aria-label="Tìm kiếm cài đặt" autocomplete="off"/> <div id="settings-search-empty-shell" class="settings-search-empty" role="status" aria-live="polite" style="display: none">Không tìm thấy</div></div> <div id="settings-category-list-shell" class="settings-category-list"><!></div> <div id="settings-shell-pages-slot"></div></div>', 1);
function sv(e) {
  var t = av(), n = u(et(t), 2), i = u(y(n), 2), a = y(i);
  Zl(a, {}), _(i), Y(2), _(n), q(e, t);
}
var rv = /* @__PURE__ */ V('<button type="button"> </button>'), lv = /* @__PURE__ */ V('<div class="modal-header"><div style="display: flex" class="u-5f9774bd"><h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3> <span class="badge u-cca7f48b">gemini-embedding-2</span></div> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="rag-tabs-header"></div> <div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>', 1);
function ov(e) {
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
    c && t.some((d) => d.id === c) && R(n, c, !0);
  }
  var s = lv();
  js("jarvis-rag-tab-changed", ts, a);
  var r = u(et(s), 2);
  sn(r, 21, () => t, Jl, (l, o) => {
    var c = rv();
    let d;
    var h = me(c, !0);
    ke(() => {
      d = mt(c, 1, "rag-tab-btn", null, d, { active: f(n) === f(o).id }), Ge(c, "data-tab", f(o).id), Ge(c, "id", `rag-tab-${f(o).id}`), pe(h, f(o).label);
    }), j("click", c, () => i(f(o).id)), q(l, c);
  }), _(r), Y(2), q(e, s);
}
vn(["click"]);
var cv = /* @__PURE__ */ V(`<div class="tts-header-bar"><div class="tts-header-title"><div class="tts-header-icon">🎙️</div> <div><div style="display: flex" class="u-32004eee"><span>Gemini TTS Studio Pro</span> <div class="tts-header-badges"><span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span> <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span></div></div> <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div></div></div> <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button></div> <div class="tts-mobile-nav" id="tts-mobile-tabs"><button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">✍️ Soạn thảo</button> <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">⚙️ Cấu hình &amp; Giọng</button> <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)</button></div> <div class="tts-layout-body"><div id="tts-col-settings" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>🎭 Chế độ phòng thu</span></div> <div class="tts-mode-pill-group"><button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button> <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-model-select">Mô hình AI:</label> <select id="tts-model-select" class="tts-select"><option selected="">gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)</option><option>gemini-3.8-flash-tts (Chuẩn Studio)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label> <select id="tts-key-strategy-select" class="tts-select"><option selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option><option>Key 1</option><option>Key 2</option><option>Key 3</option><option>Key 4</option><option>Key 5</option><option>Key 6</option><option>Key 7</option><option>Key 8</option><option>Key 9</option><option>Key 10</option></select> <span id="tts-key-count-info" class="u-3e8cd11f"></span></div></div> <div class="tts-card"><div class="tts-card-title"><span>🎙️ Giọng đọc &amp; Phong cách</span></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label> <select id="tts-lang-select" class="tts-select"><option selected="">🇻🇳 Tiếng Việt</option><option>🇺🇸 English (US)</option><option>🇬🇧 English (UK)</option><option>🇦🇺 English (Australia)</option><option>🇯🇵 Japanese</option><option>🇰🇷 Korean</option><option>🇫🇷 French</option><option>🇩🇪 German</option><option>🇨🇳 Chinese</option></select></div> <div class="tts-field-group" id="tts-dialect-group"><label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label> <select id="tts-dialect-select" class="tts-select"><option selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option><option>Giọng Miền Bắc (Hà Nội chuẩn)</option><option>Giọng Miền Trung (Huế / Đà Nẵng)</option><option>Giọng Phát thanh toàn quốc chuẩn</option></select></div> <div id="tts-single-voice-panel" class="tts-field-group"><label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label> <select id="tts-voice-select" class="tts-select"><option selected="">Charon - Nam trầm ấm, phát thanh viên</option></select></div> <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30"><div class="tts-field-group"><label class="tts-field-label" for="tts-voice-a">Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label> <select id="tts-voice-a" class="tts-select"><option selected="">Charon (Nam trầm ấm, Host podcast)</option><option>Puck (Nam tươi vui)</option><option>Fenrir (Nam sôi nổi)</option><option>Enceladus (Nam học thuật)</option><option>Aoede (Nữ truyền cảm)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-voice-b">Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label> <select id="tts-voice-b" class="tts-select"><option selected="">Aoede (Nữ truyền cảm, Khách mời)</option><option>Kore (Nữ dịu dàng)</option><option>Leda (Nữ tươi sáng)</option><option>Zephyr (Nữ nhẹ nhàng)</option><option>Charon (Nam trầm ấm)</option><option>Puck (Nam dí dỏm)</option></select></div></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label> <select id="tts-style-select" class="tts-select"><option selected="">Tự nhiên, trò chuyện gần gũi</option><option>Bản tin truyền hình / Thời sự</option><option>Kể chuyện / Sách nói cảm xúc</option><option>Podcast tâm sự / Thư giãn</option><option>Hào hứng / Giới thiệu sản phẩm</option><option>Thì thầm thư giãn (Whisper)</option><option>Nghiêm túc / Thuyết trình học thuật</option></select></div> <div class="tts-field-group"><label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label> <select id="tts-speed-select" class="tts-select"><option>0.85x - Chậm rãi, khoan thai</option><option selected="">1.0x - Vừa phải, tự nhiên chuẩn</option><option>1.15x - Nhanh nhẹn, linh hoạt</option><option>1.3x - Nhanh, dứt khoát</option><option>1.5x - Rất nhanh</option></select></div></div></div> <div id="tts-col-editor" style="display: flex" class="u-d3ce733c"><div class="tts-card"><div class="tts-card-title"><span>✍️ Kịch bản âm thanh</span> <div class="tts-chip-group"><button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button> <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button> <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button> <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button> <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button></div></div> <div><div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div> <div class="tts-expr-toolbar"><button type="button" class="tts-expr-btn" data-tag="&lt;whisper>">🤫 &lt;whisper&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle>">😄 &lt;chuckle&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sigh>">😮‍💨 &lt;sigh&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;gasp>">😲 &lt;gasp&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;shout>">🗣️ &lt;shout&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/>">⏸️ &lt;pause&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis>">✨ &lt;emphasis&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful>">😊 &lt;cheerful&gt;</button> <button type="button" class="tts-expr-btn" data-tag="&lt;sad>">😔 &lt;sad&gt;</button></div></div> <textarea id="tts-editor-input" class="tts-editor-textarea" placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"></textarea> <div class="tts-stats-bar"><div style="display: flex" class="u-c132a7ca"><span>Ký tự: <strong id="tts-stat-chars">0</strong></span> <span>Từ: <strong id="tts-stat-words">0</strong></span> <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span></div> <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span></div> <div id="tts-progress-box" class="tts-progress-box"><div style="display: flex" class="u-934612bd"><span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span> <span id="tts-progress-percent">0%</span></div> <div class="tts-progress-track"><div id="tts-progress-fill" class="tts-progress-fill"></div></div></div> <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">⚡ Tạo Âm Thanh Gemini</button></div> <div id="tts-player-deck" class="tts-player-deck"><div class="tts-card-title"><div style="display: flex" class="u-5f9774bd"><span>🎵 Bàn phát &amp; Xuất âm thanh</span> <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span></div></div> <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas> <div class="tts-audio-controls"><audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio> <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát"><option>0.75x</option><option selected="">1.0x</option><option>1.25x</option><option>1.5x</option><option>2.0x</option></select></div> <div class="tts-dl-group"><button id="btn-download-mp3" class="tts-btn-mp3" title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng">📥 Tải .MP3 (Nhẹ &amp; Tối ưu) <span id="tts-mp3-size-tag" class="u-9be878f4"></span></button> <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span></button></div></div></div> <div id="tts-col-history" class="tts-card"><div class="tts-card-title"><span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span> <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button></div> <div id="tts-history-container" class="tts-history-list"><i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i></div></div></div>`, 1);
function uv(e) {
  var t = cv(), n = u(et(t), 4), i = y(n), a = y(i), s = u(y(a), 4), r = u(y(s), 2), l = y(r);
  l.value = l.__value = "gemini-3.8-flash-lite-tts";
  var o = u(l);
  o.value = o.__value = "gemini-3.8-flash-tts", _(r), _(s);
  var c = u(s, 2), d = u(y(c), 2), h = y(d);
  h.value = h.__value = "auto";
  var p = u(h);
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
  S.value = S.__value = "10", _(d), Y(2), _(c), _(a);
  var A = u(a, 2), D = u(y(A), 2), O = u(y(D), 2), X = y(O);
  X.value = X.__value = "vi";
  var de = u(X);
  de.value = de.__value = "en-US";
  var ve = u(de);
  ve.value = ve.__value = "en-GB";
  var _e = u(ve);
  _e.value = _e.__value = "en-AU";
  var Q = u(_e);
  Q.value = Q.__value = "ja-JP";
  var T = u(Q);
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
  var pn = u(Et);
  pn.value = pn.__value = "Phát thanh toàn quốc", _(Ie), _(ht);
  var Ct = u(ht, 2), Mn = u(y(Ct), 2), At = y(Mn);
  At.value = At.__value = "Charon", _(Mn), _(Ct);
  var Pt = u(Ct, 2), It = y(Pt), Wt = u(y(It), 2), fn = y(Wt);
  fn.value = fn.__value = "Charon";
  var Ft = u(fn);
  Ft.value = Ft.__value = "Puck";
  var hn = u(Ft);
  hn.value = hn.__value = "Fenrir";
  var Ut = u(hn);
  Ut.value = Ut.__value = "Enceladus";
  var Xt = u(Ut);
  Xt.value = Xt.__value = "Aoede";
  var I = u(Xt);
  I.value = I.__value = "Kore";
  var H = u(I);
  H.value = H.__value = "Leda", _(Wt), _(It);
  var J = u(It, 2), ye = u(y(J), 2), Le = y(ye);
  Le.value = Le.__value = "Aoede";
  var $e = u(Le);
  $e.value = $e.__value = "Kore";
  var Ne = u($e);
  Ne.value = Ne.__value = "Leda";
  var Oe = u(Ne);
  Oe.value = Oe.__value = "Zephyr";
  var He = u(Oe);
  He.value = He.__value = "Charon";
  var Je = u(He);
  Je.value = Je.__value = "Puck", _(ye), _(J), _(Pt);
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
  var Qe = u(Se);
  Qe.value = Qe.__value = "Nghiêm túc, trang trọng, học thuật", _(C), _(ct);
  var Te = u(ct, 2), ze = u(y(Te), 2), at = y(ze);
  at.value = at.__value = "chậm rãi, khoan thai";
  var Lt = u(at);
  Lt.value = Lt.__value = "vừa phải, tự nhiên";
  var Nt = u(Lt);
  Nt.value = Nt.__value = "nhanh nhẹn, linh hoạt";
  var ce = u(Nt);
  ce.value = ce.__value = "nhanh, dứt khoát";
  var ge = u(ce);
  ge.value = ge.__value = "rất nhanh, tổng kết ngắn", _(ze), _(Te), _(A), _(i);
  var st = u(i, 2), Z = u(y(st), 2), we = u(y(Z), 4), Ee = u(y(we), 2), Qt = y(Ee);
  Qt.value = Qt.__value = "0.75";
  var gn = u(Qt);
  gn.value = gn.__value = "1";
  var $n = u(gn);
  $n.value = $n.__value = "1.25";
  var Yt = u($n);
  Yt.value = Yt.__value = "1.5";
  var Jn = u(Yt);
  Jn.value = Jn.__value = "2", _(Ee), _(we), Y(2), _(Z), _(st), Y(2), _(n), q(e, t);
}
var dv = /* @__PURE__ */ V('<div class="max-form-box"><div class="max-form-header"><h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3> <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button></div> <div class="max-form-body"><div class="max-field"><label>Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label> <input type="text" id="max-input-name" class="modern-input" placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."/> <div class="max-quick-chips" id="max-name-chips"><span class="max-chip" data-name="Panadol Extra">Panadol</span> <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span> <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span> <span class="max-chip" data-name="Canxi D3">Canxi</span> <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span> <span class="max-chip" data-name="Glucosamine">Khớp</span> <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span></div></div> <div class="max-field"><label>Dạng thuốc</label> <div class="max-type-grid" id="max-type-selector"><div class="max-type-opt active" data-type="pill" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nén</span></div> <div class="max-type-opt" data-type="capsule" data-icon="💊"><span class="type-icon">💊</span> <span class="type-name">Viên nang</span></div> <div class="max-type-opt" data-type="liquid" data-icon="🧴"><span class="type-icon">🧴</span> <span class="type-name">Siro / Nước</span></div> <div class="max-type-opt" data-type="injection" data-icon="💉"><span class="type-icon">💉</span> <span class="type-name">Tiêm</span></div> <div class="max-type-opt" data-type="drop" data-icon="💧"><span class="type-icon">💧</span> <span class="type-name">Nhỏ mắt</span></div> <div class="max-type-opt" data-type="powder" data-icon="🧂"><span class="type-icon">🧂</span> <span class="type-name">Gói bột</span></div></div></div> <div class="max-field"><label>Liều lượng mỗi lần</label> <input type="text" id="max-input-dosage" class="modern-input" placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..." value="1 viên"/> <div class="max-quick-chips" id="max-dosage-chips"><span class="max-chip" data-dose="1 viên">1 viên</span> <span class="max-chip" data-dose="2 viên">2 viên</span> <span class="max-chip" data-dose="1/2 viên">1/2 viên</span> <span class="max-chip" data-dose="5ml">5ml</span> <span class="max-chip" data-dose="10ml">10ml</span> <span class="max-chip" data-dose="1 gói">1 gói</span></div></div> <div class="max-field"><label>Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</label> <div class="max-time-quick-grid"><button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button> <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button> <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button> <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button></div> <div class="max-selected-times-wrap"><span class="u-99d030e8">Các giờ đã chọn:</span> <div id="max-selected-times-list" class="max-selected-times-list"></div></div> <div style="display: flex" class="u-8c7572aa"><input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b"/> <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button></div></div> <div class="max-field"><label>Thời điểm uống</label> <select id="max-select-meal" class="modern-select"><option selected="">🍽️ Sau bữa ăn (30 phút)</option><option>⏰ Trước bữa ăn (30 phút)</option><option>🥗 Trong bữa ăn</option><option>⚡ Khi bụng đói</option><option>🌙 Trước khi đi ngủ</option><option>✨ Bất kỳ lúc nào</option></select></div> <div class="max-field"><label>Ghi chú thêm</label> <input type="text" id="max-input-notes" class="modern-input" placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."/></div></div> <div class="max-form-footer"><button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button> <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button></div></div>'), vv = /* @__PURE__ */ V('<div class="max-med-container"><div class="max-med-header"><div class="max-med-brand"><div class="max-mascot-avatar">🐶</div> <div><div class="max-med-title">Max Care • Nhắc Uống Thuốc</div> <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div></div></div> <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button></div> <div class="max-progress-card"><div class="max-progress-info"><span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span> <span class="max-progress-percent" id="max-progress-percent">0%</span></div> <div class="max-progress-bar-bg"><div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div></div></div> <div class="max-nav-tabs"><button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button> <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button> <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button></div> <div id="max-tab-view-today" class="max-tab-content active"><div id="max-today-list" class="max-timeline-wrap"></div></div> <div id="max-tab-view-cabinet" class="max-tab-content"><div class="max-cabinet-actions"><button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button> <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">🔔 Thử chuông Max (3s)</button></div> <div id="max-cabinet-list" class="max-cabinet-grid"></div></div> <div id="max-tab-view-history" class="max-tab-content"><div class="max-history-header"><div class="max-history-stat-box"><div class="max-stat-val" id="max-history-total-taken">0</div> <div class="max-stat-lbl">Lần đã uống</div></div> <div class="max-history-stat-box"><div class="max-stat-val" id="max-history-streak">0 ngày</div> <div class="max-stat-lbl">Chuỗi duy trì</div></div> <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button></div> <div id="max-history-list" class="max-history-timeline"></div></div></div>');
function Lr(e, t) {
  let n = Eu(t, "part", 3, "main");
  var i = ha(), a = et(i), s = (l) => {
    var o = dv(), c = u(y(o), 2), d = u(y(c), 8), h = u(y(d), 2), p = y(h);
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
    w.value = w.__value = "Bất kỳ lúc nào ✨", _(h), _(d), Y(2), _(c), Y(2), _(o), q(l, o);
  }, r = (l) => {
    var o = vv();
    q(l, o);
  };
  qe(a, (l) => {
    n() === "form" ? l(s) : l(r, -1);
  }), q(e, i);
}
var pv = /* @__PURE__ */ V(`<div class="modal-header"><h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3> <button class="close-btn icon-btn" aria-label="Đóng">×</button></div> <div class="modal-scroll-body"><div class="u-9e75a73f">Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.</div> <div class="settings-group"><legend>🔑 Thông tin xác thực GitHub</legend> <label class="field-label">GitHub Personal Access Token (PAT):</label> <div style="display: flex" class="u-1c1a2431"><input type="password" id="gist-pat-input" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" class="modern-input u-40160d1b"/> <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button></div> <small style="display: block" class="u-a88c0e40">Token chỉ cần cấp quyền duy nhất: <code>gist</code>. <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync" target="_blank" rel="noopener" class="u-b6f5a40c">Bấm vào đây để tạo nhanh trên GitHub ↗</a></small> <label class="field-label u-77b5a338">Gist ID (Để trống nếu lần đầu đẩy lên):</label> <div style="display: flex" class="u-1c1a2431"><input type="text" id="gist-id-input" placeholder="Tự sinh sau lần sao lưu đầu tiên..." class="modern-input u-40160d1b"/> <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button></div></div> <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a"><div><div class="u-ca49777d">Trạng thái đồng bộ:</div> <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong></div> <span id="gist-last-time" class="u-ca49777d">--:--</span></div> <div style="display: flex" class="u-a52d6ddc"><div><label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0">⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label> <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span></div> <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882"/></div> <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)</button> <div style="display: grid" class="u-12fb0b60"><button id="btn-gist-push" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại">☁️ Ghi đè Cloud (Backup)</button> <button id="btn-gist-pull" class="btn u-f7c1a0fb" style="display: flex" title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud">📥 Ghi đè Máy (Restore)</button></div> <details class="u-7cc1852c"><summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary> <ol class="u-bd0163d7"><li><strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm <strong>Generate token</strong> rồi dán vào ô PAT.</li> <li><strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br/>• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br/>• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.</li> <li><strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!</li></ol></details></div>`, 1);
function fv(e) {
  var t = pv();
  Y(2), q(e, t);
}
var eo = class {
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
function hv(e) {
  const t = [], n = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let i;
  for (; i = n.exec(e); ) t.push(i[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function to(e) {
  const t = hv(String(e));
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
  const d = c();
  if (n < t.length) throw new Error("Biểu thức còn dư");
  return d;
}
function no(e = {}) {
  const t = new eo();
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
      value: to(n)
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
  ToolRegistry: eo,
  createDefaultRegistry: no,
  safeCalc: to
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
function io(e) {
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
async function ao(e = {}) {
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
    const w = io(v);
    if (!w) {
      if (p++, h += `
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
    if (d.push(M), s == null || s(M, { goal: t }), h += `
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
  extractJsonAction: io,
  runAgent: ao,
  ...window.JarvisAgent || {}
});
var so = "jarvis_mcp_servers";
function Xs() {
  try {
    const e = localStorage.getItem(so), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((n) => n && n.url) : [];
  } catch (e) {
    return [];
  }
}
function ro(e) {
  try {
    return localStorage.setItem(so, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch (t) {
    return !1;
  }
}
function gv(e = {}) {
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
  saveMcpServers: ro,
  createMcpHandlers: gv
});
function Nr(e) {
  const t = e != null ? e : document.getElementById("svelte-root");
  return t ? Pe(Wu, { target: t }) : null;
}
function Br(e) {
  const t = e != null ? e : document.getElementById("composer-root");
  return t ? Pe(dd, { target: t }) : null;
}
function Kr(e) {
  const t = e != null ? e : document.getElementById("sidebar-root");
  return t ? Pe(qd, { target: t }) : null;
}
function Or(e) {
  const t = e != null ? e : document.getElementById("chat-view-root");
  return t ? Pe(Dd, { target: t }) : null;
}
function bv(e) {
  const t = e != null ? e : document.getElementById("settings-category-list");
  if (!t || t.dataset.svelteSettingsNav === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Pe(Zl, { target: t });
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
    const s = Pe(sv, { target: t });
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
      if (d) for (const h of a) d.append(h);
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
    const s = Pe(zd, { target: t });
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
function mv(e) {
  const t = e != null ? e : document.getElementById("settings-category-chat-live");
  if (!t || t.dataset.svelteSettingsChatLive === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Pe(Wd, { target: t });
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
function qa(e) {
  const t = e != null ? e : document.getElementById("settings-category-bo-nho-du-lieu");
  if (!t || t.dataset.svelteSettingsMemoryData === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Pe(Ud, { target: t });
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
function Ga(e) {
  const t = e != null ? e : document.getElementById("settings-category-he-thong");
  if (!t || t.dataset.svelteSettingsSystem === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const s = Pe(Qd, { target: t });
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
function Rr(e) {
  const t = e != null ? e : document.getElementById("settings-category-nhan-vat-giong");
  if (!t || t.dataset.svelteSettingsPersonaVoice === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const l = Pe(Zd, { target: t });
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
    const s = Pe(tv, { target: t });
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
    const s = Pe(iv, { target: t });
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
function ja(e) {
  const t = e != null ? e : document.getElementById("knowledge-modal-svelte-root");
  if (!t || t.dataset.svelteRagKnowledgeModal === "1") return null;
  const n = t.closest("#knowledge-modal"), i = n == null ? void 0 : n.querySelector(":scope > .rag-modal-body");
  if (!n || !i) return null;
  const a = t.innerHTML;
  try {
    var s, r;
    const l = Array.from(i.children);
    t.replaceChildren(), (s = n.querySelector(":scope > .modal-header")) === null || s === void 0 || s.remove(), (r = n.querySelector(":scope > .rag-tabs-header")) === null || r === void 0 || r.remove(), i.remove();
    const o = Pe(ov, { target: t }), c = t.querySelector("#rag-modal-pane-slot");
    return c && l.forEach((d) => c.append(d)), t.dataset.svelteRagKnowledgeModal = "1", o;
  } catch (l) {
    return t.innerHTML = a, console.error("[SvelteIsland] RagKnowledgeModal mount failed:", l), null;
  }
}
function Ha(e) {
  const t = e != null ? e : document.getElementById("tts-studio-svelte-root");
  if (!t || t.dataset.svelteTtsStudioModal === "1") return null;
  const n = t.innerHTML;
  try {
    t.replaceChildren();
    const i = Pe(uv, { target: t });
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
      t.replaceChildren(), n = Pe(Lr, {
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
      i.replaceChildren(), Pe(Lr, {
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
    const i = Pe(fv, { target: t });
    return t.dataset.svelteSyncModal = "1", i;
  } catch (i) {
    return t.innerHTML = n, console.error("[SvelteIsland] SyncModal mount failed:", i), null;
  }
}
function Gr(e) {
  const t = e != null ? e : document.getElementById("side-panel-root");
  if (!t) return null;
  const n = Pe(Ed, { target: t });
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
  return a(!1), Yl(() => a(!0)), n;
}
if (typeof window != "undefined") {
  let n = function() {
    const i = document.getElementById("btn-toggle-side-panel");
    if (!i) return;
    const a = () => {
      const s = be.state.rightPanelOpen;
      i.setAttribute("aria-pressed", s ? "true" : "false"), i.classList.toggle("active", s);
    };
    i.addEventListener("click", () => be.toggleRightPanel()), Yl(a), a();
  };
  Id(), window.__jarvisIslandReady = !1, window.appConfirm = (i) => Er("confirm", String(i != null ? i : "")).then((a) => a === !0), window.appPrompt = (i, a) => Er("prompt", String(i != null ? i : ""), a).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => be.toggleRightPanel(),
    setRightPanelOpen: (i) => be.setRightPanelOpen(i),
    setRightPanelWidth: (i) => be.setRightPanelWidth(i),
    setPanelTab: (i) => be.setPanelTab(i),
    setComposerSending: (i) => be.setComposerSending(i),
    pushAgentTrace: (i) => be.pushAgentTrace(i),
    clearAgentTrace: () => be.clearAgentTrace(),
    getSnapshot: () => rd()
  }, window.mountJarvisIsland = Nr, window.mountJarvisComposer = Br, window.mountJarvisSidePanel = Gr, window.mountJarvisSidebar = Kr, window.mountJarvisChatView = Or, window.mountJarvisSettingsNav = bv, window.mountJarvisSettingsShell = Oa, window.mountJarvisSettingsTools = Ra, window.mountJarvisSettingsChatLive = mv, window.mountJarvisSettingsMemoryData = qa, window.mountJarvisSettingsSystem = Ga, window.mountJarvisSettingsPersonaVoice = Rr, window.mountJarvisSettingsAppearance = Da, window.mountJarvisSettingsModelApiKey = qr, window.mountJarvisRagKnowledgeModal = ja, window.mountJarvisTtsStudioModal = Ha, window.mountJarvisMedicationModal = Ja, window.mountJarvisSyncModal = za;
  const e = no({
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
    runAgent: (i) => ao({
      registry: e,
      ...i
    }),
    systemPrompt: () => Us(e.list()),
    mcpServers: () => Xs(),
    setMcpServers: (i) => ro(i)
  };
  const t = () => {
    const i = [
      ["Island", () => {
        document.getElementById("svelte-root") && Nr();
      }],
      ["Sidebar", () => {
        document.getElementById("sidebar-root") && Kr();
      }],
      ["ChatView", () => {
        document.getElementById("chat-view-root") && Or();
      }],
      ["Composer", () => {
        document.getElementById("composer-root") && Br();
      }],
      ["SidePanel", () => {
        document.getElementById("side-panel-root") && Gr();
      }],
      ["PanelToggle", () => n()],
      ["SettingsShell", () => {
        Oa();
      }],
      ["SettingsToolsPage", () => {
        Ra();
      }],
      ["SettingsMemoryDataPage", () => {
        qa();
      }],
      ["SettingsSystemPage", () => {
        Ga();
      }],
      ["SettingsPersonaVoicePage", () => {
        Rr();
      }],
      ["SettingsAppearancePage", () => {
        Da();
      }],
      ["RagKnowledgeModal", () => {
        ja();
      }],
      ["TtsStudioModal", () => {
        Ha();
      }],
      ["MedicationModal", () => {
        Ja();
      }],
      ["SyncModal", () => {
        za();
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
        ja();
      } catch (r) {
        console.error("[SvelteIsland] RAG lazy mount failed:", r);
      }
      return;
    }
    if (s === "tts") {
      try {
        Ha();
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
    if (s === "settings")
      try {
        Oa(), Ra(), qa(), Ga(), Da(), qr();
      } catch (r) {
        console.error("[SvelteIsland] Settings lazy mount failed:", r);
      }
  }), document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Or as mountJarvisChatView,
  Br as mountJarvisComposer,
  Nr as mountJarvisIsland,
  Ja as mountJarvisMedicationModal,
  ja as mountJarvisRagKnowledgeModal,
  Da as mountJarvisSettingsAppearance,
  mv as mountJarvisSettingsChatLive,
  qa as mountJarvisSettingsMemoryData,
  qr as mountJarvisSettingsModelApiKey,
  bv as mountJarvisSettingsNav,
  Rr as mountJarvisSettingsPersonaVoice,
  Oa as mountJarvisSettingsShell,
  Ga as mountJarvisSettingsSystem,
  Ra as mountJarvisSettingsTools,
  Gr as mountJarvisSidePanel,
  Kr as mountJarvisSidebar,
  za as mountJarvisSyncModal,
  Ha as mountJarvisTtsStudioModal
};
