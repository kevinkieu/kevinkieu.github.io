var Ei = Array.isArray, js = Array.prototype.indexOf, At = Array.prototype.includes, Mr = Array.from, Kn = Object.keys, yn = Object.defineProperty, tt = Object.getOwnPropertyDescriptor, Ds = Object.getOwnPropertyDescriptors, Fs = Object.prototype, Bs = Array.prototype, xi = Object.getPrototypeOf, Vn = Object.isExtensible, Hs = () => {
};
function Us(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Mi() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
function Bt(e) {
  "@babel/helpers - typeof";
  return Bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Bt(e);
}
function Ys(e, t) {
  if (Bt(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (Bt(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ks(e) {
  var t = Ys(e, "string");
  return Bt(t) == "symbol" ? t : t + "";
}
function N(e, t, r) {
  return (t = Ks(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var $o = 1 << 24, Me = 1024, Te = 2048, J = 4096, mn = 8192, Ti = 16384, bn = 32768, en = 1 << 25, Tr = 65536, So = 1 << 17, Eo = 1 << 18, Ot = 1 << 19, Vs = 1 << 20, lt = 1 << 25, Gn = 1 << 21, kn = 1 << 22, vt = 1 << 23, Gs = 1 << 27, pt = 1 << 26, nr = /* @__PURE__ */ Symbol("$state"), Ai = /* @__PURE__ */ Symbol("component"), Js = /* @__PURE__ */ Symbol("legacy props"), Qs = /* @__PURE__ */ Symbol("proxy path"), tn = /* @__PURE__ */ Symbol("attributes"), rn = /* @__PURE__ */ Symbol("class"), Xs = /* @__PURE__ */ Symbol("style"), ir = /* @__PURE__ */ Symbol("text"), jt = /* @__PURE__ */ Symbol("form reset");
var nn = new class extends Error {
  constructor(...t) {
    super(...t), N(this, "name", "StaleReactionError"), N(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Zs = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var ea = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, Ge = {}, H = /* @__PURE__ */ Symbol("uninitialized");
function ta() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ar(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function ra() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var O = !1;
function ue(e) {
  O = e;
}
var P;
function te(e) {
  if (e === null)
    throw Ar(), Ge;
  return P = e;
}
function Or() {
  return te(/* @__PURE__ */ Oe(P));
}
function rt(e) {
  if (O) {
    if (/* @__PURE__ */ Oe(P) !== null)
      throw Ar(), Ge;
    P = e;
  }
}
function Oi(e = 1) {
  if (O) {
    for (var t = e, r = P; t--; ) r = /* @__PURE__ */ Oe(r);
    P = r;
  }
}
function cr(e = !0) {
  for (var t = 0, r = P; ; ) {
    if (Re(r) === 8) {
      var n = gt(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Oe(r);
    e && Cn(r), r = i;
  }
}
function $n(e) {
  if (!e || Re(e) !== 8)
    throw Ar(), Ge;
  return gt(e) ?? "";
}
function Ri(e) {
  return e === this.v;
}
function na(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ni(e) {
  return !na(e, this.v);
}
function Ci(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function ia(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function sa(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function aa() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function la(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function oa() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function fa() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Pi() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function ua() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ca() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function va() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function da() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var L = !1, Sn = !1;
var I = !1, st = [];
function Li() {
  var e = st;
  st = [], Us(e);
}
function Je(e) {
  if (st.length === 0 && !Dt) {
    var t = st;
    queueMicrotask(() => {
      t === st && Li();
    });
  }
  st.push(e);
}
function ha() {
  for (; st.length > 0; ) Li();
}
var _a = ~(Te | J | Me);
function G(e, t) {
  e.f = e.f & _a | t;
}
function Qt(e) {
  (e.f & 512) !== 0 || e.edges === null ? G(e, Me) : G(e, J);
}
var B = null;
function Mt(e) {
  B = e;
}
function En(e, t = !1, r) {
  B = {
    p: B,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: R,
    l: Sn && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function xn(e) {
  var t = B, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) us(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, B = t.p, Mn(e);
}
function Mn(e = {}) {
  return yn(e, Ai, { value: !0 }), e;
}
function Xt() {
  return !Sn || B !== null && B.l === null;
}
var w = null;
function qi(e) {
  w = e;
}
var vr = 0, sr = [];
function De(e) {
  var t = w;
  return w = e, vr += 1, O && e !== null && (ue(!1), sr.push(vr)), t;
}
function Fe(e) {
  sr[sr.length - 1] === vr && (sr.pop(), ue(!0)), vr -= 1, w = e;
}
function Wi(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function Tn(e, t) {
  Wi(e, t), t.add(e);
}
function T(e, t, r) {
  Wi(e, t), t.set(e, r);
}
function m(e, t, r) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
  throw new TypeError("Private element is not present on this object");
}
function C(e, t, r) {
  return e.set(m(e, t), r), r;
}
function o(e, t) {
  return e.get(m(e, t));
}
function pa(e, t, r, n) {
  var i = R, s = t.map(Xt() ? An : zi);
  if (!L) {
    n(s);
    return;
  }
  var a = e.filter((_) => !_.settled);
  if (a.length > 0) {
    var l = wa(), f = Ii();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((_) => _.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          h();
        } catch (_) {
          Ee(_, i);
        }
        sn();
      }
    }).finally(f);
  } else h();
  function h() {
    if (!e.some((d) => d.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var _ = r.map((d) => /* @__PURE__ */ ma(d)), c = null;
      Cr(() => {
        for (var d of _) if (ba(d)) {
          x(d);
          return;
        }
        c !== null ? $.revalidate_branch(c) : c = se(() => {
          try {
            n([...s, ..._]);
          } catch (u) {
            Ee(u, i);
          }
        });
      }, Tr);
    }
  }
}
function wa() {
  var e = R, t = A, r = B, n = $, i = I ? w : null;
  if (0) var s;
  return function(l = n) {
    Ae(e), ce(t), Mt(r), I && qi(i), l !== null && (e.f & 16384) === 0 && fe(l).activate();
  };
}
var ga = !1;
function sn(e = !0) {
  ga = !1, Ae(null), ce(null), Mt(null), I && qi(null), e && $?.deactivate();
}
var ya = null;
function Ii() {
  var e = R, t = e.b, r = fe($);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), fe(r).decrement(e);
  };
}
function fe(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function An(e) {
  var t = 2 | Te;
  return R !== null && (R.f |= Ot), {
    ctx: B,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ri,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: H,
    wv: 0,
    parent: R,
    ac: null
  };
}
var $e = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ma(e, t, r, n) {
  var i = Kt(H);
  i.f |= kn;
  var s = /* @__PURE__ */ new Set(), a = ya, l = a && $, f = a && [];
  function h(_ = !1) {
    var c = f;
    if (c !== null) {
      f = _ ? null : [], _ && (l = null);
      for (const d of c) d();
    }
  }
  return ll(() => {
    var _ = R, c = Mi();
    try {
      var d = e();
      if (d === H) return;
      var u = Promise.resolve(d), v = Z?.signal;
      u.then((g) => {
        sn(), v?.aborted || c.resolve(g);
      }, (g) => {
        sn(), !(v?.aborted || g === nn && a === null) && c.reject(g === nn ? $e : g);
      });
    } catch (g) {
      c.reject(g);
    }
    var y = $, p = Ii();
    y.async_deriveds.get(_)?.reject($e), s.add(c), y.async_deriveds.set(_, c);
    const b = (g, S = void 0) => {
      if (f !== null && S !== $e && (l ?? (l = y), fe(y) !== fe(l))) {
        f.push(() => {
          var W = (_.f & 16384) !== 0 || (y.linked ? y.async_deriveds.get(_) !== c : !fe(y).linked);
          b(g, W ? $e : S);
        });
        return;
      }
      if (p(), s.delete(c), S) {
        if (f !== null && l !== null && (s.size > 0 || S === $e) && fe(l) === fe(y) && fe(y).async_deriveds.get(_) === c) {
          l = null, h();
          return;
        } else if (S === $e) return;
      }
      var k = i.equals(g) && !S && (i.f & 8388608) === 0;
      fe(y).capture(i, S ?? g, k, !!S), a !== null && (a.switch(y), a.continued.push(() => h(!0)), a = null), n?.(S), n = void 0;
    };
    c.promise.then(b, (g) => b(null, g || "unknown"));
  }), os(() => {
    n?.($e), n = void 0;
    for (const _ of s) _.reject($e);
    f !== null && queueMicrotask(() => h(!0));
  }), i;
}
function ba(e) {
  return (M?.get(e) ?? e).v === H;
}
// @__NO_SIDE_EFFECTS__
function ka(e) {
  const t = /* @__PURE__ */ An(e);
  return L || ws(t), t;
}
// @__NO_SIDE_EFFECTS__
function zi(e) {
  const t = /* @__PURE__ */ An(e);
  return t.equals = Ni, t;
}
function $a(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) Q(t[r]);
  }
}
function Rr(e) {
  var t = R, r = e.parent;
  if (!Ce && r !== null && e.v !== H && (r.f & 24576) !== 0)
    return ta(), Qt(e), e.v;
  Ae(r);
  var n = Yt;
  try {
    return $a(e), ks(e);
  } finally {
    Ae(t);
  }
}
function Ht(e) {
  var t = e;
  if (qr(t)) {
    var r = D?.records, n = r?.get(t);
    n !== void 0 && kr(n.deps, n.dv) ? (r.delete(t), Es(t, n)) : Rr(t);
  }
}
function dr(e) {
  var t = ne, r = t.get(e);
  if (r !== void 0 || ee !== null && (e.f & 512) === 0 && (r = hl(e), r !== void 0))
    return r;
  var n = Gt, i = D, s = M.get(e), a = s ?? e, l = s === void 0 ? (e.f & pt) !== 0 : s.assigned, f = i.get_record(e);
  return l && !zn((f ?? e).deps, a.wv) ? r = a : f !== void 0 && kr(f.deps, f.dv) ? r = f : s === void 0 && !l && e.dv !== null && kr(e.deps, e.dv) ? r = e : (Rr(e), r = i.records?.get(e) ?? e), (e.f & 512) !== 0 ? t.set(e, r) : ee !== null && _l(e, r, n), r;
}
function Sa(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Dn(t), t.fn !== null && (t.teardown = Hs), Fn(t), qn(t));
}
function ji(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Tt(t);
}
var Di, K = null, nt = null, $ = null, ar = null, j = null;
function an(e) {
  j = e;
}
function Nr(e) {
  var t = j = {
    reverted_values: new Map(j?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: j
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Fi(e) {
  for (var t = j; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var M = null, ne = null, D = null, ln = null, lr = /* @__PURE__ */ new Set(), dt = /* @__PURE__ */ new Set(), Dt = !1, Ut = null, hr = null, Bi = 0;
var Ze = null, Wr = 0, Ea = 1, _r = null, on = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakMap(), Ie = /* @__PURE__ */ new WeakMap(), Wt = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), mt = /* @__PURE__ */ new WeakMap(), zr = /* @__PURE__ */ new WeakMap(), Pt = /* @__PURE__ */ new WeakMap(), E = /* @__PURE__ */ new WeakSet(), Be = class Hi {
  constructor() {
    Tn(this, E), N(this, "id", Ea++), N(this, "started", !1), N(this, "linked", !0), N(this, "prev", null), N(this, "next", null), N(this, "async_deriveds", /* @__PURE__ */ new Map()), N(this, "current", /* @__PURE__ */ new Map()), N(this, "previous", /* @__PURE__ */ new Map()), N(this, "records", null), N(this, "folded", []), T(this, on, /* @__PURE__ */ new Map()), T(this, Ir, /* @__PURE__ */ new Map()), T(this, X, /* @__PURE__ */ new Map()), T(this, Ie, []), T(this, Wt, null), T(this, je, /* @__PURE__ */ new Map()), T(this, We, []), T(this, kt, /* @__PURE__ */ new Set()), T(this, mt, /* @__PURE__ */ new Set()), N(this, "is_fork", !1), N(this, "merged", null), N(this, "merge_requests", /* @__PURE__ */ new Set()), T(this, zr, !1), T(this, Pt, !1), nt === null ? K = nt = this : (nt.next = this, this.prev = nt), nt = this;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (m(E, this, It).call(this, r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    if (!L) return !1;
    for (var n = t; n !== null && n !== r; n = n.parent)
      if (m(E, this, It).call(this, n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
    return n === r;
  }
  is_boundary_ready(t) {
    if (!L) return !0;
    for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || m(E, this, It).call(this, r)) return !1;
    for (var n = K; n !== null; n = n.next)
      if (!(n !== this && !o(zr, n))) {
        for (const i of o(X, n).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    o(kt, this).add(t), o(mt, this).delete(t);
  }
  unskip_effect(t) {
    (o(kt, this).delete(t) || !o(mt, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((r) => o(kt, r).has(t)))) && this.revalidate_branch(t), o(mt, this).add(t);
  }
  unskip_new_effect(t) {
    o(mt, this).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !m(E, this, It).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, J), this.revalidate_branch(r));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), l = Pa(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== H || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & vt) !== 0,
      assigned: (t.f & pt) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Ce ? Fi(t) : a !== void 0 && (j?.reverted_values.set(t, a), j?.derived_cache.clear());
    var f = {
      v: r,
      wv: n ? t.wv : In(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & kn) !== 0
    };
    this.current.set(t, f), or && (ot ?? (ot = /* @__PURE__ */ new Set())).add(t), M?.set(t, f), n && Lr(), ne?.delete(t), !this.is_fork && l !== null && l.previous.set(t, f), !this.is_fork && !n && l === null && La(t, f), n || (Ze = null, Wr = 0, this.mark(t, Te, s), Ze = null, ai && Yt.size > 0 && Ia === 0 && za());
  }
  deactivate() {
    $ = ar = M = ne = D = null;
  }
  flush() {
    var t = Nr(this.previous);
    try {
      if (m(E, this, Qn).call(this), lr.size > 0) for (const r of lr)
        lr.delete(r), r.linked && !o(Pt, r) && m(E, r, Qn).call(r);
    } finally {
      Bi = 0, ln = null, Ut = null, hr = null, j = t.parent, this.deactivate();
    }
  }
  discard() {
    m(E, this, Ki).call(this, o(Ir, this));
    for (const t of this.async_deriveds.values()) t.reject($e);
    m(E, this, wr).call(this), o(Wt, this)?.resolve();
  }
  commit_writes() {
    L && (C(zr, this, !0), m(E, this, Oa).call(this), this.linked && this.prev !== null && m(E, this, Ra).call(this));
  }
  increment(t) {
    if (L) {
      var r = o(X, this).get(t) ?? 0;
      o(X, this).set(t, r + 1);
    }
  }
  decrement(t) {
    L && (o(Ie, this).push(t), !o(Pt, this) && (C(Pt, this, !0), Je(() => {
      C(Pt, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    o(on, this).set(t, Ve?.size ? Ve : null);
  }
  ondiscard(t) {
    o(Ir, this).set(t, Ve?.size ? Ve : null);
  }
  settled() {
    return (o(Wt, this) ?? C(Wt, this, Mi())).promise;
  }
  static ensure() {
    if ($ === null) {
      const t = $ = new Hi();
      ar === null && !Dt && Je(() => {
        t.started || t.flush();
      });
    }
    return $;
  }
  activate() {
    if ($ = this, D = this, _r !== this.id && (_r = null), !L) {
      M = ne = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      M = ne = null;
      return;
    }
    M = new Map(this.current), ne = /* @__PURE__ */ new Map();
    for (let t = K; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && m(E, t, Yi).call(t, this)) this.folded.push(t);
        else for (const [r, n] of t.previous) !M.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && M.set(r, n);
  }
  get_record(t) {
    for (var r = this.records?.get(t), n = this.folded.length; r === void 0 && n--; ) r = this.folded[n].records?.get(t);
    return r;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = Xt(), a = i.length;
      if (Wr += a, Wr > 1e5 && Ze === null && (Ze = /* @__PURE__ */ new Set()), Ze !== null) {
        if (Ze.has(t)) return;
        Ze.add(t);
      }
      for (var l = 0; l < a; l++) {
        var f = i[l], h = f.f;
        if (!(!s && f === R)) {
          var _ = (h & Te) === 0;
          if (ai && (h & 131072) !== 0)
            this.is_fork || (_ && G(f, r), Yt.add(f));
          else if ((h & 2) !== 0) {
            _ && G(f, r);
            var c = f;
            ne?.delete(c), this.mark(c, J, n);
          } else if (_) {
            var d = f;
            (h & 16) !== 0 && qe !== null && (G(d, r), qe.add(d)), n !== null ? (G(d, r), n.push(d)) : this.schedule(d, r);
          }
        }
      }
    }
  }
  schedule(t, r) {
    if (ln = t, D !== null && D !== this && t !== A) {
      m(E, this, pr).call(this, t, (t.f & 2097152) !== 0 ? r : J);
      return;
    }
    if (ar !== this && A === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        m(E, this, pr).call(this, t, J);
        return;
      }
      r = J;
    }
    m(E, this, Vi).call(this, t, r);
  }
};
Di = Be;
function Jn() {
  if (!L) return !1;
  if (this.is_fork) return !0;
  for (const e of o(X, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function It(e) {
  return o(kt, this).has(e) || (e.f & 33554432) !== 0 && !o(mt, this).has(e);
}
function xa() {
  var e = [];
  for (const i of o(We, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, r = !1; t.parent !== null; ) {
        t = t.parent;
        var n = t.f;
        if ((n & 96) !== 0) {
          if ((n & 1024) === 0) {
            r = !0;
            break;
          }
          t.f ^= Me;
        }
      }
      r || e.push(t);
    }
  return C(We, this, []), e;
}
function Qn() {
  for (var e = this; e !== null; ) e = m(E, e, Ma).call(e);
}
function Ma() {
  if ($ = ar = this, o(Ie, this).length > 0) {
    for (const u of o(Ie, this)) {
      var e = o(X, this).get(u) ?? 0;
      e <= 1 ? o(X, this).delete(u) : o(X, this).set(u, e - 1);
    }
    o(Ie, this).length = 0;
  }
  if (j?.derived_cache.clear(), L && this.started && _r !== this.id && m(E, this, Ui).call(this, this.current.keys()), this.started = !0, _r = this.id, o(je, this).size > 0) {
    for (const [u, v] of o(je, this)) m(E, this, Vi).call(this, u, v);
    o(je, this).clear();
  }
  this.activate();
  for (var t = Ut = [], r = [], n = hr = []; o(We, this).length > 0; ) {
    Bi++ > 1e3 && (m(E, this, wr).call(this), Na());
    for (const u of m(E, this, xa).call(this)) try {
      m(E, this, Ta).call(this, u, t, r);
    } catch (v) {
      throw fn(u, !0), m(E, this, Jn).call(this) || this.discard(), v;
    }
    if (o(We, this).length > 0) {
      for (const u of r) o(We, this).push(u);
      for (const u of t) o(We, this).push(u);
      r.length = 0, t.length = 0;
    }
  }
  if ($ = null, n.length > 0) {
    var i = Di.ensure();
    for (const u of n) (u.f & 1024) === 0 && i.schedule(u, J);
  }
  if (Ut = null, hr = null, this.merge_requests.size > 0) {
    const u = Array.from(this.merge_requests, fe).filter((v) => v !== this && v.linked && !v.is_fork).sort((v, y) => v.id - y.id);
    if (this.merge_requests.clear(), u.length > 0) {
      m(E, this, yt).call(this, r), m(E, this, yt).call(this, t);
      for (var s = this, a = u.length; a--; ) {
        var l = u[a];
        l !== s && (m(E, l, Xn).call(l, s), s = l);
      }
      return s;
    }
  }
  if (m(E, this, Jn).call(this)) {
    m(E, this, yt).call(this, r), m(E, this, yt).call(this, t);
    for (const u of o(kt, this)) fn(u);
    return n.length > 0 ? $ : null;
  }
  const f = m(E, this, Aa).call(this);
  if (f)
    return m(E, this, yt).call(this, r), m(E, this, yt).call(this, t), m(E, f, Xn).call(f, this), f;
  if (L && dt.size > 0)
    for (const u of dt) u.is_ready(this) && (u.reveal(), u.queue_effects(t));
  m(E, this, Gi).call(this, !0), m(E, this, Ki).call(this, o(on, this));
  var h = or, _ = ot;
  try {
    or = !0;
    var c = ei(r);
    I && Zn !== null && Zn(), ei(t, c);
  } finally {
    or = h, ot = _;
  }
  o(Wt, this)?.resolve();
  var d = $;
  if (o(X, this).size === 0 && (o(We, this).length === 0 || d !== null) && m(E, this, wr).call(this), L && this.commit_writes(), d !== null && j !== null)
    for (const [u, v] of j.reverted_values) d.previous.get(u)?.wv !== v.wv && j.reverted_values.delete(u);
  return d;
}
function Ui(e) {
  if (L) {
    var t = new Set(e), r = /* @__PURE__ */ new Set();
    for (const a of t) {
      var n = a.reactions;
      if (n !== null)
        for (const l of n) {
          var i = l.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && G(l, J), t.add(l);
            continue;
          }
          var s = l;
          r.has(s) || (r.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, J));
        }
    }
  }
}
function Ta(e, t, r) {
  e.f ^= Me;
  for (var n = e.first; n !== null; ) {
    var i = n.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || m(E, this, It).call(this, n)) && n.fn !== null) {
      s ? n.f ^= Me : (i & 4) !== 0 ? t.push(n) : L && (i & 16777224) !== 0 ? r.push(n) : qr(n) && Tt(n);
      var a = n.first;
      if (a !== null) {
        n = a;
        continue;
      }
    }
    for (; n !== null; ) {
      var l = n.next;
      if (l !== null) {
        n = l;
        break;
      }
      n = n.parent;
    }
  }
}
function Aa() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && m(E, this, Yi).call(this, e)) return e;
  return null;
}
function Yi(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Xn(e) {
  for (const n of e.merge_requests) this.merge_requests.add(n);
  e.merge_requests.clear();
  for (const [n, i] of e.current) {
    if (!this.previous.has(n)) {
      const s = e.previous.get(n);
      s && this.previous.set(n, s);
    }
    this.current.set(n, i);
  }
  for (const [n, i] of e.async_deriveds) {
    const s = this.async_deriveds.get(n);
    s && s !== i && i.promise.then(s.resolve, s.reject), this.async_deriveds.set(n, i);
  }
  for (const [n, i] of e.records ?? []) if ((n.f & 16) === 0) {
    var t = this.records?.get(n);
    (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(n, i), e.records?.delete(n), $r(n, t);
  }
  if (e.async_deriveds.clear(), o(X, e).size > 0) {
    for (const [n, i] of o(X, e)) o(X, this).set(n, (o(X, this).get(n) ?? 0) + i);
    o(X, e).clear();
  }
  if (o(Ie, e).length > 0) {
    for (const n of o(Ie, e)) o(Ie, this).push(n);
    o(Ie, e).length = 0;
  }
  if (o(je, e).size > 0) {
    for (const [n, i] of o(je, e)) m(E, this, pr).call(this, n, i);
    o(je, e).clear();
  }
  const r = () => e.discard();
  this.oncommit(r), this.ondiscard(r), e.merged = this, m(E, e, wr).call(e);
}
function pr(e, t) {
  (t === 2048 || o(je, this).get(e) !== 2048) && o(je, this).set(e, t);
}
function yt(e) {
  for (var t = 0; t < e.length; t += 1) {
    var r = e[t], n = r.f & (Te | J);
    n !== 0 && (m(E, this, pr).call(this, r, r.dv === null ? J : n), G(r, Me));
  }
}
function Oa() {
  if (L) {
    for (let i = K; i !== null; i = i.next)
      if (i !== this) {
        var e = i.id < this.id, t = [];
        for (const [s, a] of this.current) {
          var r = i.current.get(s);
          if (r !== void 0)
            if (e && a.v !== r.v && !r.async) i.current.set(s, a);
            else continue;
          t.push(s);
        }
        if (!(!i.started || i.current.size === 0)) {
          var n = !0;
          for (const s of i.current.keys()) if (!this.current.has(s)) {
            n = !1;
            break;
          }
          n && e ? i.discard() : t.length > 0 && (m(E, i, Ui).call(i, t), lr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Ki(e) {
  Bn(() => {
    for (const [r, n] of e) {
      if (n === null) {
        r(this);
        continue;
      }
      var t = Nr();
      for (const [i, s] of n) t.reverted_values.has(i) && t.reverted_values.set(i, s);
      try {
        r(this);
      } finally {
        j = t.parent;
      }
    }
  }), e.clear();
}
function Vi(e, t) {
  (e.f & 2048) === 0 && G(e, t), o(We, this).push(e);
}
function Gi(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [n, i] of t) {
      if ((n.f & 16386) === 0) {
        var r = (n.f & 4194304) !== 0 && vn(i) && !vn(n);
        if (e && !r && (Es(n, i), (n.f & 4194304) !== 0))
          for (let s = K; s !== null; s = s.next) s !== this && !s.records?.has(n) && s.async_deriveds.get(n)?.reject($e);
        bl(n);
      }
      $r(n, i);
    }
  }
}
function Ra() {
  if (L) {
    var e = this.prev, t = K;
    e.next = this.next, this.next === null ? nt = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = K = this, this.id = t.id - 1;
  }
}
function wr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? K = t : e.next = t, t === null ? nt = e : t.prev = e, this.linked = !1, m(E, this, Gi).call(this);
  }
}
var Zn = null;
function On(e) {
  var t = Dt, r = D !== $ ? D : null;
  Dt = !0;
  try {
    var n;
    for (e && (On(), n = e()); ; ) {
      if (ha(), $ === null) return n;
      $.flush();
    }
  } finally {
    Dt = t, D = r;
  }
}
function Na() {
  if (0) {
    var e;
    for (const r of $.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    oa();
  } catch (r) {
    Ee(r, ln);
  }
}
var or = !1, ot = null, qe = null, Ve = null;
function Ca(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function ei(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !$?.is_skipped(i) && !Ca(i) && qr(i)) {
      qe = /* @__PURE__ */ new Set();
      var s = Vt;
      if (Tt(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && vs(i), qe?.size > 0) {
        var a = j;
        t !== null && Nr(t);
        var l = Ve;
        Ve = new Map(t);
        try {
          for (const h of qe) {
            if ((h.f & 24576) !== 0 || $?.is_skipped(h)) continue;
            const _ = [h];
            let c = h.parent;
            for (; c !== null; )
              qe.has(c) && (qe.delete(c), _.push(c)), c = c.parent;
            for (let d = _.length - 1; d >= 0; d--) {
              const u = _[d];
              (u.f & 24576) !== 0 || $?.is_skipped(u) || Tt(u);
            }
          }
        } finally {
          Ve = l, qe?.clear(), j = a;
        }
      }
      if (Vt !== s && $ !== null && ot !== null) for (const h of ot) {
        var f = $.current.get(h);
        f !== void 0 && f.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(h, f);
      }
    }
    ot?.clear();
  }
  return qe = null, t;
}
function Pa(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function La(e, t) {
  Lr(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | vt : e.f & ~vt, (e.f & 2) !== 0 && (e.f |= pt, Qt(e));
}
function qa(e) {
  var t = M, r = ne, n = D;
  M = ne = D = null;
  try {
    e();
  } finally {
    M = t, ne = r, D = n;
  }
}
function fn(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    G(e, Me);
    for (var r = e.first; r !== null; )
      fn(r, t), r = r.next;
  }
}
function ti(e, t) {
  return e.label = t, Wa(e.v, t), e;
}
function Wa(e, t) {
  var r;
  try {
    r = e?.[Qs];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var Yt = /* @__PURE__ */ new Set();
var Ia = 0;
function Kt(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ri,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function he(e, t) {
  const r = Kt(e, t);
  return ws(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t = !1, r = !0) {
  const n = Kt(e);
  if (t || (n.equals = Ni), Sn && r && B !== null && B.l !== null) {
    var i;
    ((i = B.l).s ?? (i.s = [])).push(n);
  }
  return n;
}
function fr(e) {
  A !== null && (!pe || (A.f & 131072) !== 0) && Xt() && (A.f & 4325394) !== 0 && (ye === null || !ye.has(e)) && va();
}
function le(e, t, r = !1) {
  return fr(e), Ye(e, t, r);
}
function Ye(e, t, r = !1) {
  let n = r ? it(t) : t;
  return gr(e, n, hr);
}
function gr(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = M?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = Be.ensure();
    (e.f & 67110914) === 2050 && Rr(e), s.capture(e, t, n, !1, r), Xt() && R !== null && (R.f & 1024) !== 0 && (R.f & 96) === 0 && (oe === null ? vl([e]) : oe.push(e));
  } else Ce && Fi(e);
  return t;
}
function za() {
  qa(ja);
}
function ja() {
  for (const e of Yt) {
    (e.f & 1024) !== 0 && G(e, J);
    let t;
    try {
      t = qr(e);
    } catch {
      t = !0;
    }
    t && Tt(e);
  }
  Yt.clear();
}
function ri(e) {
  Ye(e, e.v + 1);
}
var Da = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function jr(e) {
  return (M?.get(e) ?? e).v;
}
function ni(e) {
  return ((Ce && e.wv <= Pr ? j?.reverted_values.get(e) : void 0) ?? M?.get(e) ?? e).v;
}
function it(e) {
  if (typeof e != "object" || e === null || nr in e || Ai in e) return e;
  const t = xi(e);
  if (t !== Fs && t !== Bs) return e;
  var r = /* @__PURE__ */ new Map(), n = Ei(e), i = /* @__PURE__ */ he(0), s = null, a = ut, l = (d) => {
    if (ut === a) return d();
    var u = A, v = ut;
    ce(null), fi(a);
    var y = d();
    return ce(u), fi(v), y;
  };
  n && r.set("length", /* @__PURE__ */ he(e.length, s));
  var f = "";
  let h = !1;
  function _(d) {
    if (!h) {
      h = !0, f = d, ti(i, `${f} version`);
      for (const [u, v] of r) ti(v, Fa(f, u));
      h = !1;
    }
  }
  var c = (d, u) => l(() => {
    var v = u?.writable ? u.value : H, y = /* @__PURE__ */ he(v, s);
    try {
      y.v = it(v);
    } catch {
    }
    return y;
  });
  return new Proxy(e, {
    defineProperty(d, u, v) {
      (!("value" in v) || v.configurable === !1 || v.enumerable === !1 || v.writable === !1) && ua(), fr(i);
      var y = r.get(u);
      return y === void 0 ? l(() => {
        var p = /* @__PURE__ */ he(v.value, s);
        return r.set(u, p), p;
      }) : Ye(y, v.value, !0), !0;
    },
    deleteProperty(d, u) {
      fr(i);
      var v = r.get(u);
      return v === void 0 && u in d && (v = c(u, tt(d, u)), r.set(u, v)), v !== void 0 && (Ye(v, H), ri(i)), !0;
    },
    get(d, u, v) {
      if (u === nr) return e;
      var y = r.get(u), p = u in d;
      if (y === void 0 && (!p || tt(d, u)?.writable) && (y = l(() => {
        var g = it(p ? d[u] : H), S = /* @__PURE__ */ he(g, s);
        return S;
      }), r.set(u, y)), y !== void 0) {
        var b = x(y);
        return b === H ? void 0 : b;
      }
      return Reflect.get(d, u, v);
    },
    getOwnPropertyDescriptor(d, u) {
      this.has?.(d, u);
      var v = Reflect.getOwnPropertyDescriptor(d, u), y = r.get(u);
      if (y !== void 0) {
        var p = x(y);
        if (p === H) return;
        if (v && "value" in v) v.value = p;
        else return {
          enumerable: !0,
          configurable: !0,
          value: p,
          writable: !0
        };
      }
      return v;
    },
    has(d, u) {
      if (u === nr) return !0;
      var v = r.get(u), y = v === void 0 && Reflect.has(d, u);
      return v !== void 0 || (R !== null || A !== null) && (!y || tt(d, u)?.writable) ? (v === void 0 && (v = l(() => {
        var p = y ? it(d[u]) : H, b = /* @__PURE__ */ he(p, s);
        return b;
      }), r.set(u, v)), x(v) !== H) : y;
    },
    set(d, u, v, y) {
      fr(i);
      var p = r.get(u), b = u in d;
      if (n && u === "length") for (var g = v; g < jr(p); g += 1) {
        var S = r.get(g + "");
        S === void 0 && g in d && (S = c(g + "", tt(d, g)), r.set(g + "", S)), S !== void 0 && Ye(S, H);
      }
      var k = tt(d, u);
      if (p === void 0)
        (!b || k?.writable) && (p = c(u, k), Ye(p, it(v)), r.set(u, p));
      else {
        b = jr(p) !== H;
        var W = l(() => it(v));
        Ye(p, W);
      }
      if (k?.set && k.set.call(y, v), !b) {
        if (n && typeof u == "string") {
          var V = r.get("length"), q = Number(u);
          Number.isInteger(q) && q >= jr(V) && Ye(V, q + 1);
        }
        ri(i);
      }
      return !0;
    },
    ownKeys(d) {
      x(i);
      var u = Reflect.ownKeys(d).filter((p) => {
        var b = r.get(p);
        return b === void 0 || ni(b) !== H;
      });
      for (var [v, y] of r) ni(y) !== H && !(v in d) && u.push(v);
      return u;
    },
    setPrototypeOf() {
      ca();
    }
  });
}
function Fa(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : Da.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var ii, Ba;
var Qi = Pi, Xi = Pi;
function Ha() {
  if (ii === void 0) {
    ii = window, Ba = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Qi = tt(t, "firstChild").get, Xi = tt(t, "nextSibling").get, Vn(e) && (e[rn] = void 0, e[tn] = null, e[Xs] = void 0, e.__e = void 0), Vn(r) && (r[ir] = void 0);
  }
}
function yr() {
  return w ? w.createText("") : document.createTextNode("");
}
function ht() {
  return w ? w.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Qe(e) {
  return w ? w.getFirstChild(e) : Qi.call(e);
}
// @__NO_SIDE_EFFECTS__
function Oe(e) {
  return w ? w.getNextSibling(e) : Xi.call(e);
}
function $t(e, t) {
  if (!O) return /* @__PURE__ */ Qe(e);
  var r = /* @__PURE__ */ Qe(P);
  if (r === null) r = me(P, yr());
  else if (t && Re(r) !== 3) {
    var n = yr();
    return wt(r, n), te(n), n;
  }
  return t && Rn(r), te(r), r;
}
function Zi(e, t = !1) {
  if (!O) {
    var r = /* @__PURE__ */ Qe(e);
    return Ya(r) && gt(r) === "" ? /* @__PURE__ */ Oe(r) : r;
  }
  if (t) {
    if (Re(P) !== 3) {
      var n = yr();
      return P && wt(P, n), te(n), n;
    }
    Rn(P);
  }
  return P;
}
function un(e, t = !1) {
  if (!O) return /* @__PURE__ */ Qe(e);
  var r = $t(e, t);
  return rt(e), r;
}
function Ft(e, t = 1, r = !1) {
  let n = O ? P : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Oe(n);
  if (!O) return n;
  if (r) {
    if (Re(n) !== 3) {
      var s = yr();
      return n === null ? i && Ka(i, s) : wt(n, s), te(s), s;
    }
    Rn(n);
  }
  return te(n), n;
}
function es(e) {
  if (w) {
    for (var t = w.getFirstChild(e); t !== null; ) {
      var r = w.getNextSibling(t);
      w.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function ts() {
  return !L && Ve === null ? !1 : (R.f & bn) !== 0;
}
function rs(e, t, r) {
  return w ? w.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function _t() {
  return w ? w.createFragment() : document.createDocumentFragment();
}
function Ua(e = "") {
  return w ? w.createComment(e) : document.createComment(e);
}
function ns(e, t, r = "") {
  if (w) {
    w.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Rn(e) {
  if (w || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Re(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Ya(e) {
  return w ? !!e && Re(e) === 8 : e instanceof Comment;
}
function Re(e) {
  if (e != null) {
    if (w) {
      const t = w.getNodeType(e);
      return ea[t];
    }
    return e.nodeType;
  }
}
function Nn(e) {
  return w ? "" : e.nodeName;
}
function is(e) {
  return w ? w.getLastChild(e) : e.lastChild;
}
function ss(e) {
  return w ? w.getParent(e) : e.parentNode;
}
function me(e, t) {
  return w ? (w.insert(e, t, null), t) : e.appendChild(t);
}
function wt(e, t) {
  if (w) {
    var r = w.getParent(e);
    w.insert(r, t, e);
    return;
  }
  e.before(t);
}
function Ka(e, t) {
  if (w) {
    var r = w.getParent(e), n = w.getNextSibling(e);
    w.insert(r, t, n);
    return;
  }
  e.after(t);
}
function Cn(e) {
  if (w) {
    w.remove(e);
    return;
  }
  e.remove();
}
function Va(e, t) {
  return w ? (w.remove(t), t) : e.removeChild(t);
}
function Ga(e, t) {
  if (w) {
    w.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function gt(e) {
  return w ? w.getText(e) : e.nodeValue;
}
function Pn(e, t) {
  return w ? w.getAttribute(e, t) : e.getAttribute(t);
}
function as(e, t) {
  if (w) {
    w.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function si(e, t) {
  return w ? w.hasAttribute(e, t) : e.hasAttribute(t);
}
function Ja(e, t) {
  w && Ci("innerHTML"), e.innerHTML = t;
}
function Qa(e, t) {
  return w && Ci("importNode"), document.importNode(e, t);
}
function ls(e, t, r, n) {
  if (w) {
    w.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function Xa(e, t, r, n) {
  if (w) {
    w.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function Za(e, t, r) {
  e.classList.toggle(t, r);
}
function el(e) {
  var t = R;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Ee(e, t);
}
function Ee(e, t) {
  if (e === Ge) throw e;
  if (!(t !== null && (t.f & 16384) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & 128) !== 0 && (t.f & 33570816) === 0) {
        if ((t.f & 32768) === 0) throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function tl(e) {
  R === null && (A === null && la(e), aa()), Ce && sa(e);
}
function rl(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ne(e, t) {
  var r = R;
  r !== null && (r.f & 8192) !== 0 && (e |= mn);
  var n = {
    ctx: B,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Te | 512,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: w
  }, i = n;
  if ((e & 4) !== 0)
    Ut !== null ? Ut.push(n) : Be.ensure().schedule(n, Te);
  else if (t !== null) {
    try {
      Tt(n);
    } catch (a) {
      throw Q(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= Tr));
  }
  if (i !== null && (i.parent = r, r !== null && rl(i, r), A !== null && (A.f & 2) !== 0 && (e & 64) === 0)) {
    var s = A;
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function nl() {
  return A !== null && !pe;
}
function os(e) {
  const t = Ne(8, null);
  return G(t, Me), t.teardown = e, t;
}
function fs(e) {
  tl("$effect");
  var t = R.f;
  if (!A && (t & 32) !== 0 && B !== null && !B.i) {
    var r = B;
    (r.e ?? (r.e = [])).push(e);
  } else return us(e);
}
function us(e) {
  return Ne(4 | Vs, e);
}
var ai = !1;
function il(e) {
  Be.ensure();
  const t = Ne(64 | Ot, e);
  return () => {
    Q(t);
  };
}
function sl(e) {
  Be.ensure();
  const t = Ne(64 | Ot, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? Rt(t, () => {
      Q(t), n(void 0);
    }) : (Q(t), n(void 0));
  });
}
function al(e) {
  return Ne(4, e);
}
function ll(e) {
  return Ne(kn | Ot, e);
}
function Ln(e, t = 0) {
  return Ne(8 | t, e);
}
function cn(e, t = [], r = [], n = []) {
  pa(n, t, r, (i) => {
    Ne(8, () => {
      e(...i.map(x));
    });
  });
}
function Cr(e, t = 0) {
  var r = Ne(16 | t, e);
  return r;
}
function se(e) {
  return Ne(32 | Ot, e);
}
function cs(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ce, n = Pr, i = j, s = A;
    oi(!0), ce(null);
    try {
      t.call(null);
    } catch (a) {
      Ee(a, e.parent);
    } finally {
      oi(r, n), an(i), ce(s);
    }
  }
}
function qn(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    Dn(r);
    var n = r.next;
    (r.f & 64) !== 0 ? r.parent = null : Q(r, t), r = n;
  }
}
function ol(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 32) === 0 && Q(t), t = r;
  }
}
function Q(e, t = !0) {
  var r = !1, n = I ? De(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (fl(e.nodes.start, e.nodes.end), r = !0), e.f |= en, qn(e, t && !r), Fn(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    cs(e);
  } finally {
    I && Fe(n);
  }
  e.f ^= en, e.f |= Ti;
  var s = e.parent;
  s !== null && s.first !== null && vs(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function fl(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Oe(e);
    Cn(e), e = r;
  }
}
function vs(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function Rt(e, t, r = !0) {
  var n = [];
  e.f |= 256, ds(e, n, !0);
  var i = () => {
    r && Q(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = j, l = () => {
      if (!--s) {
        var h = j;
        try {
          a && (a.derived_cache.clear(), an(a)), i();
        } finally {
          a && an(h);
        }
      }
    };
    for (var f of n) f.out(l);
  } else i();
}
function ds(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= mn;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        ds(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function mr(e) {
  e.f &= -257, hs(e, !0);
}
function hs(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= mn;
    var r = L && (e.f & 128) !== 0 && e.b?.is_pending;
    ((e.f & 1024) === 0 || r) && Be.ensure().schedule(e, J);
    for (var n = e.first; n !== null; ) {
      var i = n.next, s = (n.f & 65536) !== 0 || (n.f & 32) !== 0;
      hs(n, s ? t : !1), n = i;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const l of a) (l.is_global || t) && l.in();
  }
}
function Wn(e, t) {
  if (e.nodes) {
    var r = I ? De(e.r) : null;
    try {
      for (var n = e.nodes.start, i = e.nodes.end; n !== null; ) {
        var s = n === i ? null : /* @__PURE__ */ Oe(n);
        me(t, n), n = s;
      }
    } finally {
      I && Fe(r);
    }
  }
}
var ul = null, li = !1;
function _s() {
  li || (li = !0, ls(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const t of e.target.elements) t[jt]?.();
    });
  }, { capture: !0 }));
}
function br(e) {
  var t = A, r = R;
  ce(null), Ae(null);
  try {
    return e();
  } finally {
    ce(t), Ae(r);
  }
}
function cl(e, t, r, n = r) {
  e.addEventListener(t, () => br(r));
  const i = e[jt];
  i ? e[jt] = () => {
    i(), n(!0);
  } : e[jt] = () => n(!0), _s();
}
var Ce = !1, Pr = 0;
function oi(e, t = Vt) {
  Ce = e, Pr = t;
}
var ps = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, A = null, pe = !1;
function ce(e) {
  A = e;
}
var R = null;
function Ae(e) {
  R = e;
}
var ye = null;
function ws(e) {
  A !== null && (!L && (A.f & 2097152) !== 0 || (A.f & 2) !== 0) && (ye ?? (ye = /* @__PURE__ */ new Set())).add(e);
}
var z = null, ie = 0, ft = null, oe = null;
function vl(e) {
  oe = e;
}
var Vt = 1, at = 0, ut = at;
function fi(e) {
  ut = e;
}
var xe = 0, ee = null, Gt = 0;
function Lr() {
  xe !== 0 && (ee?.clear(), Gt++);
}
function dl() {
  xe = 0, ee = null;
}
function hl(e) {
  if (ee !== null) {
    var t = ee.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function _l(e, t, r) {
  ee !== null && r === Gt && ee.set(e, {
    entry: t,
    wv: t.wv
  });
}
function In(e = !1) {
  return e || Lr(), ++Vt;
}
function gs(e) {
  return M === null ? (Ht(e), e.wv) : (e.f & 2) !== 0 ? dr(e).wv : (M.get(e) ?? e).wv;
}
function kr(e, t) {
  if (e !== null) {
    xe !== 0 && M !== null && (xe += t.length, xe > 1e5 && (ee ?? (ee = /* @__PURE__ */ new Map())));
    for (var r = 0; r < t.length; r++) if (gs(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function zn(e, t, r = null) {
  if (e !== null) for (var n = 0; n < e.length; n++) {
    var i = e[n];
    if ((i.f & 2) === 0) {
      if (gs(i) > t) return !0;
      continue;
    }
    var s = i;
    if (M === null ? Ht(i) : s = dr(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (r === null) r = /* @__PURE__ */ new Set();
      else if (r.has(s)) continue;
      if (zn(s.deps, t, r)) return !0;
      r.add(s);
    }
  }
  return !1;
}
function ys(e) {
  return (e.f & 4194320) !== 0 && D?.get_record(e) || e;
}
function qr(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (zn(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var r = ys(e), n = r.deps, i = r.dv;
    if (i === null) return !0;
    if (M === null) {
      var s = xe !== 0, a = Gt;
      if (s && (xe += i.length, xe > 1e5 && (ee ?? (ee = /* @__PURE__ */ new Map()), (t & 512) === 0 && ee.get(e) === null)))
        return !1;
      for (var l = 0, f = i.length; l < f; l++) {
        var h = n[l];
        if (Ht(h), h.wv !== i[l]) return !0;
      }
      s && (t & 514) === 2 && a === Gt && ee?.set(e, null);
    } else if (!kr(n, i)) return !0;
  }
  return (t & 512) !== 0 && G(e, Me), !1;
}
function ms(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(!L && ye !== null && ye.has(e)))
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(a)) continue;
        r.add(a), ms(a, t, r);
      } else t === s && $.schedule(t, r === void 0 ? Te : J);
    }
}
var Z = null, be = !1;
function Xe(e) {
  be && e && br(() => e.abort(nn));
}
function $r(e, t, r = !1) {
  if (!(!be || !t?.ac)) {
    for (var n = K; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === D || jn($, n)))) return;
    Xe(t.ac), t.ac = null;
  }
}
function pl(e, t) {
  var r = $, n = (t & 2) !== 0;
  if (!(n && Ce)) {
    var i = r === null || !r.is_fork;
    $r(e, D?.records?.get(e), !0), (n ? M === null || i && vn(e) : i) && Xe(e.ac);
    for (var s = K; s !== null; s = s.next) jn(r, s) && $r(e, s.records?.get(e), !0);
  }
}
function bs(e) {
  Xe(e.ac), e.ac = Z;
}
function vn({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function jn(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (M === null || t.previous.size === 0 || e.folded.includes(t));
}
function Dn(e) {
  if (!be || (e.f & 134217728) === 0) return !1;
  e.f ^= Gs, Xe(e.ac), e.ac = null;
  for (var t = K; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (Xe(r.ac), r.ac = null);
  }
  return !0;
}
function wl(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : D !== null && D === $;
}
function ks(e) {
  const t = $;
  var r = z, n = ie, i = ft, s = oe, a = A, l = ye, f = B, h = pe, _ = ut, c = e.f;
  z = null, ie = 0, ft = null, oe = null, A = (c & 96) === 0 ? e : null, ye = null, Mt(e.ctx), pe = !1, ut = ++at;
  var d = Z;
  Z = null, be && (c & 134217728) !== 0 && pl(e, c);
  try {
    e.f |= Gn;
    var u = e.fn, v = u();
    if (e.f |= bn, ui(e, c, v, !1), Xt() && oe !== null && !pe && (z !== null || ie > 0) && (e.f & 6146) === 0) for (var y = 0; y < oe.length; y++) ms(oe[y], e);
    if (a !== null && a !== e) {
      if (at++, a.deps !== null) for (let g = 0; g < n; g += 1) a.deps[g].rv = at;
      if (r !== null) for (const g of r) g.rv = at;
      oe !== null && (s === null ? s = oe : s.push(...oe));
    }
    return v;
  } catch (g) {
    var p = g;
    try {
      p = el(g);
    } finally {
      ui(e, c, p, p === g);
    }
    return p;
  } finally {
    var b = Z?.signal;
    be && t !== null && b !== void 0 && b.addEventListener("abort", () => {
      if ($ !== null) {
        const g = fe(t);
        g !== $ && g.linked && !g.is_fork && $.merge_requests.add(g);
      }
    }), e.f ^= Gn, z = r, ie = n, ft = i, oe = s, A = a, ye = l, Mt(f), pe = h, ut = _, Z = d;
  }
}
function ui(e, t, r, n) {
  var i = e.deps, s = ie + (z === null ? 0 : z.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    Xe(Z);
    return;
  }
  if (be && Z !== null && (e.f & 134217728) === 0 && (Xe(Z), Z = null), (t & 2) !== 0 && Ce) {
    for (var l = 0, f = 0; f < s; f++) {
      var h = f < ie ? i[f] : z[f - ie];
      l = Math.max(l, Os(h));
    }
    ps = {
      v: r,
      wv: l,
      e: n,
      assigned: (t & pt) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && M === null && K !== null && K.next !== null && Ss(e, t), z === null && M === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var _ = 0; _ < s; _++) a[_] = i[_].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && $s(e, r, n), be && (e.ac || Z) && bs(e);
    return;
  }
  gl(e, t, s, r, n);
}
function $s(e, t, r) {
  var n = e.f & ~pt;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = In(!0), n = r ? n | vt : n & ~vt), e.f = n, Qt(e);
}
function gl(e, t, r, n, i) {
  var s = wl(t);
  if (M !== null && (t & 2) !== 0) {
    var a = M.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, f = l;
  (z !== null || ie !== l?.length) && (f = ie === 0 ? z : l.slice(0, ie).concat(z ?? []));
  for (var h = !s && M === null && e.dv !== null ? e.dv : [], _ = 0; _ < r; _++) {
    var c = f[_];
    h[_] = yl(c), M !== null && (t & 2) !== 0 && (h[_] !== c.wv || (c.f & 1026) === 2) && (s = !0);
  }
  h.length !== r && (h.length = r), !s && M !== null && (t & 2) !== 0 && Ss(e, t);
  var d = s || xs(e), u = nl() && (e.f & 512) !== 0, v = e.edges;
  if (s && v !== null) {
    if (z !== null) {
      e.edges = v = v.slice();
      for (c of z) if (!At.call(v, c)) {
        var y;
        v.push(c), u && ((y = c).reactions ?? (y.reactions = [])).push(e);
      }
    }
  } else if (!d && v === l) {
    if (v !== null) for (_ = ie; _ < v.length; _++) Sr(e, v[_]);
    if (u && z !== null) {
      var p;
      for (c of z) ((p = c).reactions ?? (p.reactions = [])).push(e);
    }
    e.edges = f;
  } else {
    var b = new Set(f);
    if (d) for (var g = K; g !== null; g = g.next) for (c of g.records?.get(e)?.deps ?? []) b.add(c);
    var S = d ? Array.from(b) : f;
    for (c of v ?? []) b.delete(c) || Sr(e, c);
    if (u) {
      var k;
      for (c of b) ((k = c).reactions ?? (k.reactions = [])).push(e);
    }
    e.edges = S;
  }
  if (s) {
    var W = D;
    (W.records ?? (W.records = /* @__PURE__ */ new Map())).set(e, (t & 2) !== 0 ? {
      deps: f,
      dv: h,
      v: n,
      e: i,
      wv: ml(e, W, n, i),
      ac: Z
    } : {
      deps: f,
      dv: h,
      ac: Z
    });
  } else
    e.deps = f, e.dv = h, be && (e.ac || Z) && bs(e), (t & 2) !== 0 && ($s(e, n, i), D?.records?.delete(e));
}
function Ss(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = be ? e.ac : null, s = i !== null && $ !== null && $.is_fork && !i.signal.aborted, a = K; a !== null; a = a.next) if (a !== D && !a.records?.has(e) && (i === null || s || jn($, a))) {
      var l;
      n ?? (n = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & 8388608) !== 0
      }), ((l = a).records ?? (l.records = /* @__PURE__ */ new Map())).set(e, n);
    }
    s && n !== void 0 && (n.ac = i, e.ac = null);
  }
}
function yl(e) {
  if (M === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = ne.get(e);
    return t !== void 0 ? t.wv : ft?.get(e) ?? -1;
  }
  return (M.get(e) ?? e).wv;
}
function ml(e, t, r, n) {
  if (!n) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
  return In(!0);
}
function Es(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | vt : r.f & ~vt) & ~pt, Qt(r);
  }
  be && Xe(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function xs(e) {
  for (var t = K; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function bl(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || xs(e))) {
    for (var n of t) (r === null || !At.call(r, n)) && Sr(e, n);
    e.edges = r;
  }
}
function Ms(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  At.call(r, t) || r.push(t);
}
function Sr(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = js.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (z === null || !At.call(z, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, ne?.delete(s)), s.v !== H && Qt(s), be && Dn(s)) {
      Lr(), G(s, Te), s.dv = null;
      for (var a = K; a !== null; a = a.next) a.records?.delete(s);
      ne?.delete(s);
    }
    Sa(s), Fn(s);
  }
}
function Fn(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) Sr(e, t[r]);
}
function Tt(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    G(e, Me);
    var r = R;
    R = e;
    var n = I ? De(e.r) : null;
    if (0)
      var i, s;
    try {
      (t & 16777232) !== 0 ? ol(e) : qn(e), cs(e);
      var a = ks(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = Vt, 0)
        for (var l of e.edges) ;
    } finally {
      R = r, I && Fe(n);
    }
  }
}
async function kl() {
  if (L) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), On();
}
function x(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  ul?.add(e);
  var i = null;
  if (A !== null && !pe && !(R !== null && (R.f & 16384) !== 0) && (ye === null || !ye.has(e))) {
    n = r && (e.f & 512) === 0 && (A.f & 512) !== 0;
    var s = A.deps;
    if ((A.f & 2097152) !== 0)
      e.rv < at && (e.rv = at, z === null && s !== null && s[ie] === e ? ie++ : z === null ? z = [e] : z.push(e));
    else {
      i = A;
      var a = A.edges;
      (a === null || !At.call(a, e)) && (A.edges = a === null ? [e] : [...a, e]), Ms(e, A);
    }
  }
  if (0) {
    if (!pe && D === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !pe && tracing_expressions !== null && A !== null && tracing_expressions.reaction === A && !e.trace) {
      if (l)
        var f, h;
    }
  }
  if (Ce) {
    var _ = As(e);
    if (_ !== void 0) {
      if (_.e) throw _.v;
      return _.v;
    }
  }
  var c;
  if (r) {
    var d = e, u = (d.f & bn) === 0;
    if (n && (d.f |= 512), (t & 512) === 0 && !u && xe === 0) {
      xe = 1;
      try {
        M === null ? Ht(d) : c = dr(d);
      } finally {
        dl();
      }
    } else M === null ? Ht(d) : c = dr(d);
    if (c !== void 0 && (d.f & 512) === 0 && A !== null && !pe && (A.f & 2097152) !== 0) {
      var v = (ft ?? (ft = /* @__PURE__ */ new Map())).get(d);
      ft.set(d, v === void 0 || v === c.wv ? c.wv : -1);
    }
    n && !u && (ji(d), Ts(d));
  } else M !== null && (c = M.get(e));
  if (i !== null && $l(i, e, c === void 0 ? e.wv : c.wv), c !== void 0 && c !== e) {
    if (c.e) throw c.v;
    return c.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function $l(e, t, r) {
  var n = ys(e), i = n.deps;
  n.dv !== null && (i === null || !At.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Ts(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Ms(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (ji(t), Ts(t));
}
function As(e) {
  var t = e.wv > Pr ? void 0 : j?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (j ?? Nr()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? M?.get(r), a = s === void 0 ? (r.f & pt) !== 0 : s.assigned, l = s === void 0 && !a ? r.dv : null, f = r.deps ?? [], h = a || l !== null, _ = l?.length ?? f.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var c = 0; h && c < _; c++) {
    var d = Os(f[c]);
    h = l === null ? d <= s.wv : d === l[c];
  }
  return h ? i = s : (Rr(r), i = ps, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Os(e) {
  return (As(e) ?? M?.get(e) ?? e).wv;
}
function Bn(e) {
  var t = pe;
  try {
    return pe = !0, e();
  } finally {
    pe = t;
  }
}
var Sl = [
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
], Mo = [
  ...Sl,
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
], El = ["touchstart", "touchmove"];
function xl(e) {
  return El.includes(e);
}
var Ml = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], To = [
  ...Ml,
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
], St = /* @__PURE__ */ Symbol("events"), ur = /* @__PURE__ */ Symbol("propagation stopped at"), Rs = /* @__PURE__ */ new Set(), dn = /* @__PURE__ */ new Set();
function Tl(e, t, r, n = {}) {
  var i = w != null;
  function s(...a) {
    if (i) return br(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || hn.call(t, l), n.capture || l[ur] !== t) return br(() => r?.call(this, l));
  }
  return ls(t, e, s, n), s;
}
function Al(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Tl(e, t, r, s);
  w == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && os(() => {
    Xa(t, e, a, s);
  });
}
function Dr(e, t, r) {
  (t[St] ?? (t[St] = {}))[e] = r;
}
function Ol(e) {
  for (var t = 0; t < e.length; t++) Rs.add(e[t]);
  for (var r of dn) r(e);
}
var er = /* @__PURE__ */ new Map();
function Rl(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = xl(s);
        for (const h of [e, document]) {
          var l = er.get(h);
          l === void 0 && (l = /* @__PURE__ */ new Map(), er.set(h, l));
          var f = l.get(s);
          f === void 0 ? (h.addEventListener(s, hn, { passive: a }), l.set(s, 1)) : l.set(s, f + 1);
        }
      }
    }
  };
  return r(Mr(Rs)), dn.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = er.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, hn), i.delete(n), i.size === 0 && er.delete(a)) : i.set(n, s);
    }
    dn.delete(r);
  };
}
var Fr = null, Br = !1;
function hn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[ur] === t)) {
    r || delete e[ur];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Fr = e, Br || (Br = !0, setTimeout(() => {
      Br = !1, Fr = null;
    }));
    var l = 0, f = Fr === e && e[St];
    if (f) {
      var h = s.indexOf(f);
      if (h !== -1 && (t === document || t === window)) {
        e[St] = t;
        return;
      }
      var _ = s.indexOf(t);
      if (_ === -1) return;
      h <= _ && (l = h);
    }
    if (a = s[l] || e.target, a !== t) {
      yn(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var c = A, d = R;
      ce(null), Ae(null);
      try {
        for (var u, v = []; a !== null && a !== t; ) {
          try {
            var y = a[St]?.[i];
            y != null && (!a.disabled || e.target === a) && y.call(a, e);
          } catch (p) {
            u ? v.push(p) : u = p;
          }
          if (e.cancelBubble) {
            r || (e[ur] = t);
            break;
          }
          l++, a = l < s.length ? s[l] : null;
        }
        if (u) {
          for (let p of v) queueMicrotask(() => {
            throw p;
          });
          throw u;
        }
      } finally {
        a = null, e[St] = t, delete e.currentTarget, ce(c), Ae(d);
      }
    }
  }
}
var Nl = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Cl(e) {
  return Nl?.createHTML(e) ?? e;
}
function Pl(e) {
  var t = rs("template");
  return Ja(t, Cl(e.replaceAll("<!>", "<!---->"))), t.content;
}
function xt(e, t) {
  var r = R;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function Nt(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (O)
      return xt(P, null), P;
    n === void 0 && (n = Pl(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ Qe(n)));
    var s = Qa(n, !0);
    return r ? xt(/* @__PURE__ */ Qe(s), is(s)) : xt(s, s), s;
  };
}
function Ll() {
  if (O)
    return xt(P, null), P;
  var e = _t(), t = Ua(""), r = ht();
  return me(e, t), me(e, r), xt(t, r), e;
}
function Ke(e, t) {
  if (O) {
    var r = R;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = P), Or();
    return;
  }
  e !== null && wt(e, t);
}
var ql = Tr | Ot, Ns = !1, Se = /* @__PURE__ */ new WeakMap(), _n = /* @__PURE__ */ new WeakMap(), ze = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap(), we = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), ge = /* @__PURE__ */ new WeakMap(), Et = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new WeakSet(), Wl = class {
  constructor(e, t, r, n) {
    Tn(this, F), N(this, "parent", void 0), N(this, "is_pending", !1), N(this, "transform_error", void 0), T(this, Se, void 0), T(this, _n, O ? P : null), T(this, ze, void 0), T(this, Jt, void 0), T(this, Y, void 0), T(this, we, null), T(this, _e, null), T(this, ge, null), T(this, Et, null), N(this, "local_pending_count", 0), T(this, tr, !1), T(this, rr, []), N(this, "effect_pending", null), N(this, "effect_pending_subscriber", null), C(Se, this, e), C(ze, this, t), C(Jt, this, (i) => {
      var s = R;
      s.b = this, s.f |= 128, r(i);
    }), this.parent = R.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), C(Y, this, Cr(() => {
      if (O) {
        const i = $n(o(_n, this));
        Or();
        const s = L && i === "[!";
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          m(F, this, zl).call(this, a);
        } else s ? m(F, this, jl).call(this) : m(F, this, Il).call(this);
      } else m(F, this, Ps).call(this);
      if (L && t.pending) return () => {
        dt.delete(this);
      };
    }, ql)), O && C(Se, this, P);
  }
  defer_effect(e) {
    o(rr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(o(we, this));
  }
  reveal() {
    if (this.is_pending = !1, L && dt.delete(this), o(_e, this) && Rt(o(_e, this), () => {
      C(_e, this, null);
    }), o(Et, this)) {
      var e = I ? De(o(Y, this).r) : null;
      try {
        wt(o(Se, this), o(Et, this)), C(Et, this, null);
      } finally {
        I && Fe(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of o(rr, this))
      G(t, Te), e.push(t);
    o(rr, this).length = 0;
  }
  update_effect_pending(e) {
    L && (this.local_pending_count += e, !(!this.effect_pending || o(tr, this)) && (C(tr, this, !0), Je(() => {
      C(tr, this, !1), this.effect_pending && gr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === Ge || !Ns || !o(ze, this).onerror && !o(ze, this).failed) throw e;
    L && $?.is_fork ? (o(we, this) && $.skip_effect(o(we, this)), o(_e, this) && $.skip_effect(o(_e, this)), o(ge, this) && $.skip_effect(o(ge, this)), $.oncommit(() => {
      m(F, this, ct).call(this) || m(F, this, ci).call(this, e);
    })) : m(F, this, ci).call(this, e);
  }
};
function Il() {
  var e = O;
  try {
    C(we, this, se(() => o(Jt, this).call(this, o(Se, this))));
  } catch (t) {
    e && ue(!0), this.error(t);
  }
}
function zl(e) {
  const t = o(ze, this).failed, { reset: r, invoke_onerror: n } = m(F, this, Cs).call(this, e);
  Je(n), t && C(ge, this, se(() => {
    t(o(Se, this), () => e, () => r);
  }));
}
function Cs(e) {
  var t = !1, r = !1;
  const n = () => {
    if (!m(F, this, ct).call(this)) {
      if (t) {
        ra();
        return;
      }
      t = !0, r && da(), o(ge, this) !== null && Rt(o(ge, this), () => {
        C(ge, this, null);
      }), m(F, this, Hn).call(this, () => {
        m(F, this, Ps).call(this);
      });
    }
  };
  return {
    reset: n,
    invoke_onerror: () => {
      if (!m(F, this, ct).call(this))
        try {
          r = !0, o(ze, this).onerror?.(e, n), r = !1;
        } catch (s) {
          Ee(s, o(Y, this) && o(Y, this).parent);
        }
    }
  };
}
function ct() {
  return (o(Y, this).f & (Ti | en)) !== 0;
}
function jl() {
  const e = o(ze, this).pending;
  !L || !e || (this.is_pending = !0, C(_e, this, se(() => e(o(Se, this)))), Je(() => {
    if (!m(F, this, ct).call(this)) {
      var t = I ? De(o(Y, this).r) : null, r = C(Et, this, _t()), n = ht();
      me(r, n);
      try {
        C(we, this, m(F, this, Hn).call(this, () => se(() => o(Jt, this).call(this, n))));
        var i = Be.ensure();
        !L || this.is_ready(i) ? this.reveal() : dt.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          Ee(a, o(Y, this).parent);
        }
      } finally {
        I && Fe(t);
      }
    }
  }));
}
function Ps() {
  try {
    this.local_pending_count = 0, C(we, this, se(() => {
      o(Jt, this).call(this, o(Se, this));
    }));
    const r = L ? o(ze, this).pending : void 0;
    var e = Be.ensure();
    if (r && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = C(Et, this, _t());
      Wn(o(we, this), t), C(_e, this, se(() => r(o(Se, this)))), dt.add(this);
    }
  } catch (r) {
    this.error(r);
  }
}
function Hn(e) {
  var t = R, r = A, n = B;
  Ae(o(Y, this)), ce(o(Y, this)), Mt(o(Y, this).ctx);
  var i = I ? De(o(Y, this).r) : null;
  try {
    return Be.ensure(), e();
  } finally {
    Ae(t), ce(r), Mt(n), I && Fe(i);
  }
}
function ci(e) {
  if (!Ns) return;
  L && this.is_pending && (this.is_pending = !1, dt.delete(this)), o(we, this) && (Q(o(we, this)), C(we, this, null)), o(_e, this) && (Q(o(_e, this)), C(_e, this, null)), o(ge, this) && (Q(o(ge, this)), C(ge, this, null)), O && (te(o(_n, this)), Oi(), te(cr()));
  let t = o(ze, this).failed;
  const r = (n) => {
    if (m(F, this, ct).call(this)) return;
    const { reset: i, invoke_onerror: s } = m(F, this, Cs).call(this, n);
    s(), t && !m(F, this, ct).call(this) && C(ge, this, m(F, this, Hn).call(this, () => {
      try {
        return se(() => {
          var a = R;
          a.b = this, a.f |= 128, t(o(Se, this), () => n, () => i);
        });
      } catch (a) {
        return Ee(a, o(Y, this).parent), null;
      }
    }));
  };
  Je(() => {
    if (!m(F, this, ct).call(this)) {
      var n;
      try {
        n = this.transform_error(e);
      } catch (i) {
        Ee(i, o(Y, this) && o(Y, this).parent);
        return;
      }
      n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Ee(i, o(Y, this) && o(Y, this).parent)) : r(n);
    }
  });
}
var vi = !0;
function pn(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[ir] ?? (e[ir] = gt(e))) && (e[ir] = r, Ga(e, `${r}`));
}
function Un(e, t) {
  return Ls(e, t);
}
function Dl(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = O, i = P;
  try {
    for (var s = /* @__PURE__ */ Qe(r); s && (Re(s) !== 8 || gt(s) !== "["); ) s = /* @__PURE__ */ Oe(s);
    if (!s) throw Ge;
    ue(!0), te(s);
    const a = Ls(e, {
      ...t,
      anchor: s
    });
    return L && $ !== null && $.commit_writes(), ue(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== Ge && console.warn("Failed to hydrate: ", a), t.recover === !1 && fa(), es(r), ue(!1), Un(e, t);
  } finally {
    ue(n), te(i);
  }
}
function Ls(e, t) {
  if (I && t.renderer) {
    var r = De(t.renderer);
    try {
      return di(e, t);
    } finally {
      Fe(r);
    }
  }
  return di(e, t);
}
function di(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: l, renderer: f }) {
  var h = void 0, _ = sl(() => {
    var c = r ?? me(t, ht());
    new Wl(c, { pending: () => {
    } }, (u) => {
      En({});
      var v = B;
      if (s && (v.c = s), i && (n.$$events = i), O && xt(u, null), vi = a, h = e(u, n) || Mn(), vi = !0, O && (R.nodes.end = P, P === null || Re(P) !== 8 || gt(P) !== "]"))
        throw Ar(), Ge;
      xn();
    }, l);
    var d = f ? null : Rl(t);
    return () => {
      if (d?.(), c !== r) {
        var u = ss(c);
        u && Va(u, c);
      }
    };
  });
  return wn.set(h, _), h;
}
var wn = /* @__PURE__ */ new WeakMap();
function Fl(e, t) {
  const r = wn.get(e);
  return r ? (wn.delete(e), r(t)) : Promise.resolve();
}
var He = /* @__PURE__ */ new WeakMap(), Ue = /* @__PURE__ */ new WeakMap(), Le = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new WeakMap(), Hr = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), Yr = /* @__PURE__ */ new WeakMap(), Kr = /* @__PURE__ */ new WeakMap(), Bl = class {
  constructor(e, t = !0) {
    N(this, "anchor", void 0), T(this, He, /* @__PURE__ */ new Map()), T(this, Ue, /* @__PURE__ */ new Map()), T(this, Le, /* @__PURE__ */ new Map()), T(this, Lt, /* @__PURE__ */ new Set()), T(this, Hr, !0), T(this, Ur, null), T(this, Yr, (r) => {
      if (o(He, this).has(r)) {
        var n = I ? De(o(Ur, this)) : null;
        try {
          var i = o(He, this).get(r), s = o(Ue, this).get(i);
          if (s)
            mr(s), o(Lt, this).delete(i);
          else {
            var a = o(Le, this).get(i);
            a && (mr(a.effect), o(Ue, this).set(i, a.effect), o(Le, this).delete(i), Cn(is(a.fragment)), wt(this.anchor, a.fragment), s = a.effect, s.f &= ~lt);
          }
          o(Kr, this).call(this, r);
          for (const [l, f] of o(Ue, this)) {
            if (l === i || o(Lt, this).has(l)) continue;
            const h = () => {
              if (Array.from(o(He, this).values()).includes(l)) {
                var _ = _t();
                Wn(f, _), me(_, ht()), o(Le, this).set(l, {
                  effect: f,
                  fragment: _
                });
              } else Q(f);
              o(Lt, this).delete(l), o(Ue, this).delete(l);
            };
            o(Hr, this) || !s ? (o(Lt, this).add(l), Rt(f, h, !1)) : h();
          }
        } finally {
          I && Fe(n);
        }
      }
    }), T(this, Kr, (r) => {
      for (const i of o(He, this).keys()) (i === r || !i.linked) && o(He, this).delete(i);
      const n = Array.from(o(He, this).values());
      for (const [i, s] of o(Le, this)) n.includes(i) || (Q(s.effect), o(Le, this).delete(i));
    }), this.anchor = e, C(Hr, this, t), C(Ur, this, w);
  }
  ensure(e, t) {
    var r = $, n = ts();
    if (t && !o(Ue, this).has(e) && !o(Le, this).has(e))
      if (n) {
        var i = _t(), s = ht();
        me(i, s);
        var a = se(() => t(s));
        a.f |= lt, r.unskip_new_effect(a), o(Le, this).set(e, {
          effect: a,
          fragment: i
        });
      } else o(Ue, this).set(e, se(() => t(this.anchor)));
    if (o(He, this).set(r, e), n) {
      for (const [l, f] of o(Ue, this)) l === e ? r.unskip_effect(f) : r.skip_effect(f);
      for (const [l, f] of o(Le, this)) l === e ? r.unskip_effect(f.effect) : r.skip_effect(f.effect);
      r.oncommit(o(Yr, this)), r.ondiscard(o(Kr, this));
    } else
      O && (this.anchor = P), o(Yr, this).call(this, r);
  }
};
function hi(e, t, r = !1) {
  var n;
  O && (n = P, Or());
  var i = new Bl(e), s = r ? Tr : 0;
  function a(l, f) {
    if (O) {
      var h = $n(n);
      if (l !== parseInt(h.substring(1))) {
        var _ = cr();
        te(_), i.anchor = _, ue(!1), i.ensure(l, f), ue(!0);
        return;
      }
    }
    i.ensure(l, f);
  }
  Cr(() => {
    var l = !1;
    t((f, h = 0) => {
      l = !0, a(h, f);
    }), l || a(-1, null);
  }, s);
}
var _i = [...` 	
\r\f \v\uFEFF`];
function Hl(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r) {
    for (var i of Object.keys(r)) if (r[i]) n = n ? n + " " + i : i;
    else if (n.length)
      for (var s = i.length, a = 0; (a = n.indexOf(i, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || _i.includes(n[a - 1])) && (l === n.length || _i.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
      }
  }
  return n === "" ? null : n;
}
function Ul(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let _ = t[a];
    Rt(_, () => {
      if (s) {
        if (s.pending.delete(_), s.done.add(_), s.pending.size === 0) {
          var c = e.outrogroups;
          gn(e, Mr(s.done)), c.delete(s), c.size === 0 && (e.outrogroups = null);
        }
      } else n.push(_);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var f = r, h = ss(f);
      es(h), me(h, f), e.items.clear();
    }
    gn(e, t, !l);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const _ of n) s.pending.delete(_);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function qs(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function gn(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? qs(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= lt;
      const a = _t();
      Wn(s, a), s !== e.effect.last && (de(e, s.prev, s.next), de(e, e.effect.last, s), de(e, s, null));
    } else Q(t[i], r);
  }
}
function Yl(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var pi = /* @__PURE__ */ new WeakMap(), wi = {};
function gi() {
  var e = pi.get(w ?? wi);
  if (e) return e;
  var t = ht();
  if (w) {
    var r = _t();
    me(r, t);
  }
  return pi.set(w ?? wi, t), t;
}
function Kl(e, t, r, n, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), f = (t & 4) !== 0, h = w;
  if (f) {
    var _ = e;
    a = O ? te(/* @__PURE__ */ Qe(_)) : me(_, ht());
  }
  O && Or();
  var c = null, d = /* @__PURE__ */ zi(() => {
    var S = r();
    return Ei(S) ? S : S == null ? [] : Mr(S);
  }), u = /* @__PURE__ */ new Map(), v = !0;
  function y(S) {
    if ((g.effect.f & 16384) === 0) {
      var k = I ? De(h) : null;
      try {
        g.pending.delete(S);
        var W = x(d);
        g.fallback = c, Vl(g, W, a, t, n), c !== null && (W.length === 0 ? (c.f & 33554432) === 0 ? mr(c) : (c.f ^= lt, zt(c, null, a)) : Rt(c, () => {
          c = null;
        }));
      } finally {
        I && Fe(k);
      }
      b();
    }
  }
  function p(S) {
    g.pending.delete(S), (g.effect.f & 16384) === 0 && b();
  }
  function b() {
    for (var S, k = g.effect.last; k !== null; ) {
      var W = k.prev;
      if ((k.f & 32) !== 0 && k !== c) {
        if ((k.f & 33554432) === 0) break;
        S ?? (S = qs(g)), !S.has(k) && !Yl(g, k) && Q(k);
      }
      k = W;
    }
  }
  var g = {
    effect: Cr(() => {
      var S = x(d), k = S.length;
      let W = !1;
      O && $n(a) === "[!" != (k === 0) && (a = cr(), te(a), ue(!1), W = !0);
      for (var V = /* @__PURE__ */ new Set(), q = $, U = ts(), ve = 0; ve < k; ve += 1) {
        O && Re(P) === 8 && gt(P) === "]" && (a = P, W = !0, ue(!1));
        var Pe = S[ve], re = n(Pe, ve);
        if (0)
          var Yn;
        var ae = v ? null : l.get(re);
        ae ? (ae.v && gr(ae.v, Pe), ae.i && gr(ae.i, ve), U && q.unskip_effect(ae.e)) : (ae = Gl(l, v ? a : gi(), Pe, re, ve, i, t, r), v || (ae.e.f |= lt, U && q.unskip_new_effect(ae.e)), l.set(re, ae)), V.add(re);
      }
      if (k === 0 && s && !c && (v ? c = se(() => s(a)) : (c = se(() => s(gi())), c.f |= lt, U && q.unskip_new_effect(c))), U && c !== null && (k === 0 ? q.unskip_effect(c) : q.skip_effect(c)), k > V.size && ia("", "", ""), O && k > 0 && te(cr()), !v)
        if (u.set(q, V), U) {
          for (const [Ct, Zt] of l) V.has(Ct) || q.skip_effect(Zt.e);
          q.oncommit(y), q.ondiscard(p);
        } else y(q);
      W && ue(!0), x(d);
    }),
    flags: t,
    items: l,
    pending: u,
    outrogroups: null,
    fallback: c
  };
  v = !1, O && (a = P);
}
function qt(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function Vl(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, l = e.items, f = qt(e.effect.first), h, _ = null, c, d = [], u = [], v, y, p, b;
  if (s) for (b = 0; b < a; b += 1)
    v = t[b], y = i(v, b), p = l.get(y).e, (p.f & 33554432) === 0 && (p.nodes?.a?.measure(), (c ?? (c = /* @__PURE__ */ new Set())).add(p));
  for (b = 0; b < a; b += 1) {
    if (v = t[b], y = i(v, b), p = l.get(y).e, e.outrogroups !== null) for (const re of e.outrogroups)
      re.pending.delete(p), re.done.delete(p);
    if ((p.f & 8192) !== 0 && (mr(p), s && (p.nodes?.a?.unfix(), (c ?? (c = /* @__PURE__ */ new Set())).delete(p))), (p.f & 33554432) !== 0)
      if (p.f ^= lt, p === f) zt(p, null, r);
      else {
        var g = _ ? _.next : f;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), de(e, _, p), de(e, p, g), zt(p, g, r), _ = p, d = [], u = [], f = qt(_.next);
        continue;
      }
    if (p !== f) {
      if (h !== void 0 && h.has(p)) {
        if (d.length < u.length) {
          var S = u[0], k;
          _ = S.prev;
          var W = d[0], V = d[d.length - 1];
          for (k = 0; k < d.length; k += 1) zt(d[k], S, r);
          for (k = 0; k < u.length; k += 1) h.delete(u[k]);
          de(e, W.prev, V.next), de(e, _, W), de(e, V, S), f = S, _ = V, b -= 1, d = [], u = [];
        } else
          h.delete(p), zt(p, f, r), de(e, p.prev, p.next), de(e, p, _ === null ? e.effect.first : _.next), de(e, _, p), _ = p;
        continue;
      }
      for (d = [], u = []; f !== null && f !== p; )
        (h ?? (h = /* @__PURE__ */ new Set())).add(f), u.push(f), f = qt(f.next);
      if (f === null) continue;
    }
    (p.f & 33554432) === 0 && d.push(p), _ = p, f = qt(p.next);
  }
  if (e.outrogroups !== null) {
    for (const re of e.outrogroups) re.pending.size === 0 && (gn(e, Mr(re.done)), e.outrogroups?.delete(re));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (f !== null || h !== void 0) {
    var q = [];
    if (h !== void 0)
      for (p of h) (p.f & 8192) === 0 && q.push(p);
    for (; f !== null; )
      (f.f & 8192) === 0 && f !== e.fallback && q.push(f), f = qt(f.next);
    var U = q.length;
    if (U > 0) {
      var ve = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (b = 0; b < U; b += 1) {
          var Pe = q[b].nodes?.a;
          Pe?.measure(), Pe?.capture_size();
        }
        for (b = 0; b < U; b += 1) q[b].nodes?.a?.set_position();
        for (b = 0; b < U; b += 1) q[b].nodes?.a?.set_transform();
      }
      Ul(e, q, ve);
    }
  }
  s && Je(() => {
    if (c !== void 0)
      for (p of c) p.nodes?.a?.apply();
  });
}
function Gl(e, t, r, n, i, s, a, l) {
  var f = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ Ji(r, !1, !1) : Kt(r) : null, h = (a & 2) !== 0 ? Kt(i) : null;
  return {
    v: f,
    i: h,
    e: se(() => (s(t, f ?? r, h ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function zt(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Oe(n);
      if (wt(s, n), n === i) return;
      n = a;
    }
}
function de(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Jl(e, t, r, n, i, s) {
  var a = e[rn];
  if (O || a !== r || a === void 0 || I && w !== null) {
    var l = Hl(r, n, s);
    (!O || l !== Pn(e, "class")) && (l == null ? as(e, "class") : t ? e.className = l : ns(e, "class", l)), e[rn] = r;
  } else if (s && i !== s) for (var f in s) {
    var h = !!s[f];
    (i == null || h !== !!i[f]) && Za(e, f, h);
  }
  return s;
}
var Ql = /* @__PURE__ */ Symbol("is custom element"), Xl = /* @__PURE__ */ Symbol("is html"), Zl = Zs ? "link" : "LINK";
function eo(e) {
  if (O) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, si(e, "value")) {
          var n = e.value;
          Er(e, "value", null), e.value = n;
        }
        if (si(e, "checked")) {
          var i = e.checked;
          Er(e, "checked", null), e.checked = i;
        }
      }
    };
    e[jt] = r, Je(r), _s();
  }
}
function Er(e, t, r, n) {
  var i = to(e);
  if (O && (i[t] = Pn(e, t), t === "src" || t === "srcset" || t === "href" && Nn(e) === Zl)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? as(e, t) : typeof r != "string" && no(e).has(t) ? e[t] = r : O && (typeof r == "number" || typeof r == "boolean") && s === String(r) || ns(e, t, r));
}
function to(e) {
  return e[tn] ?? (e[tn] = {
    [Ql]: Nn(e).includes("-"),
    [Xl]: w == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  });
}
var yi = /* @__PURE__ */ new Map(), ro = /* @__PURE__ */ new Set();
function no(e) {
  if (w) return ro;
  var t = Pn(e, "is"), r = t || Nn(e), n = yi.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && yi.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = Ds(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    s = xi(s);
  }
  return n;
}
function io(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  cl(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Vr(e) ? Gr(s) : s, r(s), $ !== null && n.add($), await kl(), s !== (s = t())) {
      var a = e.selectionStart, l = e.selectionEnd, f = e.value.length;
      if (e.value = s ?? "", l !== null) {
        var h = e.value.length;
        a === l && l === f && h > f ? (e.selectionStart = h, e.selectionEnd = h) : (e.selectionStart = a, e.selectionEnd = Math.min(l, h));
      }
    }
  }), (O && e.defaultValue !== e.value || Bn(t) == null && e.value) && (r(Vr(e) ? Gr(e.value) : e.value), $ !== null && n.add($)), Ln(() => {
    var i = t();
    e === document.activeElement && n.has(D) || Vr(e) && i === Gr(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Vr(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Gr(e) {
  return e === "" ? null : +e;
}
var Ws, bt = /* @__PURE__ */ new WeakMap(), xr = /* @__PURE__ */ new WeakMap(), Jr = /* @__PURE__ */ new WeakMap(), mi = /* @__PURE__ */ new WeakSet(), Is = class {
  constructor(e) {
    Tn(this, mi), T(this, bt, /* @__PURE__ */ new WeakMap()), T(this, xr, void 0), T(this, Jr, void 0), C(Jr, this, e);
  }
  observe(e, t) {
    var r = o(bt, this).get(e) || /* @__PURE__ */ new Set();
    return r.add(t), o(bt, this).set(e, r), m(mi, this, so).call(this).observe(e, o(Jr, this)), () => {
      var n = o(bt, this).get(e);
      n.delete(t), n.size === 0 && (o(bt, this).delete(e), o(xr, this).unobserve(e));
    };
  }
};
Ws = Is;
function so() {
  return o(xr, this) ?? C(xr, this, new ResizeObserver((e) => {
    for (var t of e) {
      Ws.entries.set(t.target, t);
      for (var r of o(bt, this).get(t.target) || []) r(t);
    }
  }));
}
N(Is, "entries", /* @__PURE__ */ new WeakMap());
function Qr(e, t) {
  return e === t || e?.[nr] === t;
}
function ao(e = Mn(), t, r, n) {
  var i = B.r, s = R;
  return al(() => {
    var a, l;
    return Ln(() => {
      a = l, l = n?.() || [], Bn(() => {
        Qr(r(...l), e) || (t(e, ...l), a && Qr(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let f = s;
      for (; f !== i && f.parent !== null && f.parent.f & 33554432; ) f = f.parent;
      const h = () => {
        l && Qr(r(...l), e) && t(null, ...l);
      }, _ = f.teardown;
      f.teardown = () => {
        h(), _?.();
      };
    };
  }), e;
}
function lo(e) {
  return new oo(e);
}
var et = /* @__PURE__ */ new WeakMap(), ke = /* @__PURE__ */ new WeakMap(), oo = class {
  constructor(e) {
    T(this, et, void 0), T(this, ke, void 0);
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var l = /* @__PURE__ */ Ji(a, !1, !1);
      return t.set(s, l), l;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, a) {
        return x(t.get(a) ?? r(a, Reflect.get(s, a)));
      },
      has(s, a) {
        return a === Js ? !0 : (x(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, l) {
        return le(t.get(a) ?? r(a, l), l), Reflect.set(s, a, l);
      }
    }), i = {
      target: e.target,
      anchor: e.anchor,
      props: n,
      context: e.context,
      intro: e.intro ?? !1,
      recover: e.recover,
      transformError: e.transformError
    };
    C(ke, this, e.hydrate ? Dl(e.component, i) : Un(e.component, i)), !L && (!e?.props?.$$host || e.sync === !1) && On(), C(et, this, n.$$events);
    for (const s of Object.keys(o(ke, this)))
      s === "$set" || s === "$destroy" || s === "$on" || yn(this, s, {
        get() {
          return o(ke, this)[s];
        },
        set(a) {
          o(ke, this)[s] = a;
        },
        enumerable: !0
      });
    o(ke, this).$set = (s) => {
      Object.assign(n, s);
    }, o(ke, this).$destroy = () => {
      Fl(o(ke, this));
    };
  }
  $set(e) {
    o(ke, this).$set(e);
  }
  $on(e, t) {
    o(et, this)[e] = o(et, this)[e] || [];
    const r = (...n) => t.call(this, ...n);
    return o(et, this)[e].push(r), () => {
      o(et, this)[e] = o(et, this)[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    o(ke, this).$destroy();
  }
}, fo;
typeof HTMLElement == "function" && (fo = class extends HTMLElement {
  constructor(e, t, r) {
    super(), N(this, "$$ctor", void 0), N(this, "$$s", void 0), N(this, "$$c", void 0), N(this, "$$cn", !1), N(this, "$$d", {}), N(this, "$$r", !1), N(this, "$$p_d", {}), N(this, "$$l", {}), N(this, "$$l_u", /* @__PURE__ */ new Map()), N(this, "$$me", void 0), N(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, r && (this.$$shadowRoot = this.attachShadow(r));
  }
  addEventListener(e, t, r) {
    if (this.$$l[e] = this.$$l[e] || [], this.$$l[e].push(t), this.$$c) {
      const n = this.$$c.$on(e, t);
      this.$$l_u.set(t, n);
    }
    super.addEventListener(e, t, r);
  }
  removeEventListener(e, t, r) {
    if (super.removeEventListener(e, t, r), this.$$c) {
      const n = this.$$l_u.get(t);
      n && (n(), this.$$l_u.delete(t));
    }
  }
  async connectedCallback() {
    if (this.$$cn = !0, !this.$$c) {
      let e = function(n) {
        return (i) => {
          const s = rs("slot");
          n !== "default" && (s.name = n), Ke(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = uo(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Xr(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = lo({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = il(() => {
        Ln(() => {
          this.$$r = !0;
          for (const n of Kn(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Xr(n, this.$$d[n], this.$$p_d, "toAttribute");
            i == null ? this.removeAttribute(this.$$p_d[n].attribute || n) : this.setAttribute(this.$$p_d[n].attribute || n, i);
          }
          this.$$r = !1;
        });
      });
      for (const n in this.$$l) for (const i of this.$$l[n]) {
        const s = this.$$c.$on(n, i);
        this.$$l_u.set(i, s);
      }
      this.$$l = {};
    }
  }
  attributeChangedCallback(e, t, r) {
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Xr(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Kn(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Xr(e, t, r, n) {
  const i = r[e]?.type;
  if (t = i === "Boolean" && typeof t != "boolean" ? t != null : t, !n || !r[e]) return t;
  if (n === "toAttribute") switch (i) {
    case "Object":
    case "Array":
      return t == null ? null : JSON.stringify(t);
    case "Boolean":
      return t ? "" : null;
    case "Number":
      return t ?? null;
    default:
      return t;
  }
  else switch (i) {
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
function uo(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
Ha();
if (typeof window < "u") {
  var bi, ki;
  ((bi = (ki = globalThis).__svelte ?? (ki.__svelte = {})).v ?? (bi.v = /* @__PURE__ */ new Set())).add("5");
}
var co = /* @__PURE__ */ Nt('<div class="jarvis-svelte-island svelte-1w4d19e" title="Jarvis Svelte island"><span class="dot svelte-1w4d19e"></span> <span class="label svelte-1w4d19e">Svelte ✓</span> <span class="sub svelte-1w4d19e"> </span></div>');
function vo(e, t) {
  En(t, !0);
  let r = /* @__PURE__ */ he(it(typeof window < "u" && window.useSqliteSessions?.()));
  fs(() => {
    const l = setInterval(() => {
      le(r, typeof window < "u" && window.useSqliteSessions?.(), !0);
    }, 2e3);
    return () => clearInterval(l);
  });
  var n = co(), i = $t(n), s = Ft(i, 4), a = un(s, !0);
  rt(n), cn(() => {
    Er(i, "data-on", x(r)), pn(a, x(r) ? "SQLite ON" : "SQLite off");
  }), Ke(e, n), xn();
}
var $i = (e) => document.querySelector(e)?.click(), ho = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, Si = [
  {
    id: "new-chat",
    title: "Phiên chat mới",
    hint: "Ctrl+N",
    keywords: "new session newchat phiên mới",
    run: () => window.newSess?.()
  },
  {
    id: "search",
    title: "Tìm kiếm toàn cục",
    keywords: "search tìm kiếm find",
    run: () => window.openSearchModalWithQuery?.("")
  },
  {
    id: "settings",
    title: "Mở Cài đặt",
    keywords: "settings cài đặt options",
    run: () => window.openSettingsModal?.()
  },
  {
    id: "sync",
    title: "Đồng bộ Gist (Smart Sync)",
    keywords: "sync đồng bộ gist cloud",
    run: () => window.JarvisSync?.performSmartSync?.({ silent: !1 })
  },
  {
    id: "toggle-search",
    title: "Bật/Tắt Tìm kiếm Web",
    keywords: "web search toggle tìm kiếm",
    run: () => ho("#toggle-search")
  },
  {
    id: "toggle-sqlite",
    title: "Bật/Tắt SQLite cho phiên",
    keywords: "sqlite sql db phiên",
    run: () => {
      const e = !!window.useSqliteSessions?.();
      window.setUseSqliteSessions?.(!e);
    }
  },
  {
    id: "migrate-sqlite",
    title: "Migrate IndexedDB → SQLite",
    keywords: "migrate migration chuyển sqlite",
    run: () => $i("#btn-migrate-sqlite")
  },
  {
    id: "rag",
    title: "Mở Kho Tri thức (RAG)",
    keywords: "rag knowledge tri thức kho",
    run: () => {
      (document.querySelector('[data-action="open-rag"]') || document.getElementById("rag-open-btn"))?.click();
    }
  },
  {
    id: "tts",
    title: "Mở TTS Studio",
    keywords: "tts giọng đọc",
    run: () => $i("#tts-open-btn")
  }
];
function _o(e) {
  const t = e.trim().toLowerCase();
  return t ? Si.filter((r) => `${r.title} ${r.keywords ?? ""}`.toLowerCase().includes(t)) : Si;
}
var po = /* @__PURE__ */ Nt('<span class="cp-hint svelte-43etrz"> </span>'), wo = /* @__PURE__ */ Nt('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), go = /* @__PURE__ */ Nt('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), yo = /* @__PURE__ */ Nt('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function mo(e, t) {
  En(t, !0);
  let r = /* @__PURE__ */ he(!1), n = /* @__PURE__ */ he(""), i = /* @__PURE__ */ he(0), s = /* @__PURE__ */ he(void 0);
  const a = /* @__PURE__ */ ka(() => _o(x(n)));
  function l() {
    le(r, !0), le(n, ""), le(i, 0), queueMicrotask(() => x(s)?.focus());
  }
  function f() {
    le(r, !1);
  }
  function h(v) {
    const y = x(a)[v];
    if (y) {
      f();
      try {
        y.run();
      } catch (p) {
        console.warn("[CommandPalette] command failed:", p);
      }
    }
  }
  function _(v) {
    if ((v.ctrlKey || v.metaKey) && (v.key === "k" || v.key === "K")) {
      v.preventDefault(), x(r) ? f() : l();
      return;
    }
    x(r) && (v.key === "Escape" ? (v.preventDefault(), f()) : v.key === "ArrowDown" ? (v.preventDefault(), le(i, (x(i) + 1) % Math.max(x(a).length, 1))) : v.key === "ArrowUp" ? (v.preventDefault(), le(i, (x(i) - 1 + Math.max(x(a).length, 1)) % Math.max(x(a).length, 1))) : v.key === "Enter" && (v.preventDefault(), h(x(i))));
  }
  fs(() => (window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _)));
  var c = Ll(), d = Zi(c), u = (v) => {
    var y = yo(), p = $t(y), b = Ft(p, 2), g = $t(b);
    eo(g), ao(g, (k) => le(s, k), () => x(s));
    var S = Ft(g, 2);
    Kl(S, 23, () => x(a), (k) => k.id, (k, W, V) => {
      var q = wo(), U = $t(q);
      let ve;
      var Pe = $t(U), re = un(Pe, !0), Yn = Ft(Pe, 2), ae = (Ct) => {
        var Zt = po(), zs = un(Zt, !0);
        cn(() => pn(zs, x(W).keywords)), Ke(Ct, Zt);
      };
      hi(Yn, (Ct) => {
        x(W).keywords && Ct(ae);
      }), rt(U), rt(q), cn(() => {
        ve = Jl(U, 1, "cp-item svelte-43etrz", null, ve, { active: x(V) === x(i) }), Er(U, "aria-selected", x(V) === x(i)), pn(re, x(W).title);
      }), Al("mouseenter", U, () => le(i, x(V), !0)), Dr("click", U, () => h(x(V))), Ke(k, q);
    }, (k) => {
      var W = go();
      Ke(k, W);
    }), rt(S), Oi(2), rt(b), rt(y), Dr("click", p, f), Dr("input", g, () => le(i, 0)), io(g, () => x(n), (k) => le(n, k)), Ke(v, y);
  };
  hi(d, (v) => {
    x(r) && v(u);
  }), Ke(e, c), xn();
}
Ol(["click", "input"]);
var bo = /* @__PURE__ */ Nt("<!> <!>", 1);
function ko(e) {
  var t = bo(), r = Zi(t);
  vo(r, {});
  var n = Ft(r, 2);
  mo(n, {}), Ke(e, t);
}
function Zr(e) {
  const t = e ?? document.getElementById("svelte-root");
  return t ? Un(ko, { target: t }) : null;
}
typeof window < "u" && (window.mountJarvisIsland = Zr, document.getElementById("svelte-root") ? Zr() : document.addEventListener("DOMContentLoaded", () => Zr()));
export {
  Zr as mountJarvisIsland
};
