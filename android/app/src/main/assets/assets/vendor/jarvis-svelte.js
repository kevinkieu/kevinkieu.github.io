var Cs = Array.isArray, _l = Array.prototype.indexOf, tr = Array.prototype.includes, on = Array.from, Ki = Object.keys, un = Object.defineProperty, kt = Object.getOwnPropertyDescriptor, pl = Object.getOwnPropertyDescriptors, gl = Object.prototype, wl = Array.prototype, Os = Object.getPrototypeOf, Ui = Object.isExtensible, Tt = () => {
};
function ml(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ns() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
function gr(e) {
  "@babel/helpers - typeof";
  return gr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, gr(e);
}
function yl(e, t) {
  if (gr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (gr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function bl(e) {
  var t = yl(e, "string");
  return gr(t) == "symbol" ? t : t + "";
}
function R(e, t, r) {
  return (t = bl(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var Mf = 1 << 24, Fe = 1024, He = 2048, ve = 4096, ui = 8192, Rs = 16384, fi = 32768, Bn = 1 << 25, fn = 65536, Af = 1 << 17, Pf = 1 << 18, rr = 1 << 19, kl = 1 << 20, Mt = 1 << 25, Gi = 1 << 21, ci = 1 << 22, It = 1 << 23, $l = 1 << 27, Wt = 1 << 26, qr = /* @__PURE__ */ Symbol("$state"), Is = /* @__PURE__ */ Symbol("component"), Sl = /* @__PURE__ */ Symbol("legacy props"), El = /* @__PURE__ */ Symbol("proxy path"), Jn = /* @__PURE__ */ Symbol("attributes"), Fn = /* @__PURE__ */ Symbol("class"), xl = /* @__PURE__ */ Symbol("style"), jr = /* @__PURE__ */ Symbol("text"), _r = /* @__PURE__ */ Symbol("form reset");
var Hn = new class extends Error {
  constructor(...t) {
    super(...t), R(this, "name", "StaleReactionError"), R(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Tl = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var Ml = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, gt = {}, se = /* @__PURE__ */ Symbol("uninitialized");
function Al() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function cn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Pl() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var A = !1;
function Se(e) {
  A = e;
}
var L;
function we(e) {
  if (e === null)
    throw cn(), gt;
  return L = e;
}
function vn() {
  return we(/* @__PURE__ */ Ue(L));
}
function D(e) {
  if (A) {
    if (/* @__PURE__ */ Ue(L) !== null)
      throw cn(), gt;
    L = e;
  }
}
function Zt(e = 1) {
  if (A) {
    for (var t = e, r = L; t--; ) r = /* @__PURE__ */ Ue(r);
    L = r;
  }
}
function Hr(e = !0) {
  for (var t = 0, r = L; ; ) {
    if (Ge(r) === 8) {
      var n = Dt(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Ue(r);
    e && ki(r), r = i;
  }
}
function vi(e) {
  if (!e || Ge(e) !== 8)
    throw cn(), gt;
  return Dt(e) ?? "";
}
function Ls(e) {
  return e === this.v;
}
function qs(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function js(e) {
  return !qs(e, this.v);
}
function Ws(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function Cl(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ol(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Nl() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Rl(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Il() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ll() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function zs() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function ql() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function jl() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Wl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function zl() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var q = !1, di = !1;
var G = !1, Et = [];
function Ds() {
  var e = Et;
  Et = [], ml(e);
}
function wt(e) {
  if (Et.length === 0 && !pr) {
    var t = Et;
    queueMicrotask(() => {
      t === Et && Ds();
    });
  }
  Et.push(e);
}
function Dl() {
  for (; Et.length > 0; ) Ds();
}
var Bl = ~(He | ve | Fe);
function ce(e, t) {
  e.f = e.f & Bl | t;
}
function Er(e) {
  (e.f & 512) !== 0 || e.edges === null ? ce(e, Fe) : ce(e, ve);
}
var ie = null;
function Qt(e) {
  ie = e;
}
function xr(e, t = !1, r) {
  ie = {
    p: ie,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: N,
    l: di && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function Tr(e) {
  var t = ie, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) va(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ie = t.p, hi(e);
}
function hi(e = {}) {
  return un(e, Is, { value: !0 }), e;
}
function Mr() {
  return !di || ie !== null && ie.l === null;
}
var m = null;
function Bs(e) {
  m = e;
}
var Kr = 0, Wr = [];
function it(e) {
  var t = m;
  return m = e, Kr += 1, A && e !== null && (Se(!1), Wr.push(Kr)), t;
}
function st(e) {
  Wr[Wr.length - 1] === Kr && (Wr.pop(), Se(!0)), Kr -= 1, m = e;
}
function Js(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function _i(e, t) {
  Js(e, t), t.add(e);
}
function C(e, t, r) {
  Js(e, t), t.set(e, r);
}
function k(e, t, r) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
  throw new TypeError("Private element is not present on this object");
}
function I(e, t, r) {
  return e.set(k(e, t), r), r;
}
function u(e, t) {
  return e.get(k(e, t));
}
function Jl(e, t, r, n) {
  var i = N, s = t.map(Mr() ? pi : Hs);
  if (!q) {
    n(s);
    return;
  }
  var a = e.filter((h) => !h.settled);
  if (a.length > 0) {
    var l = Fl(), o = Fs();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((h) => h.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          d();
        } catch (h) {
          Be(h, i);
        }
        Kn();
      }
    }).finally(o);
  } else d();
  function d() {
    if (!e.some((_) => _.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var h = r.map((_) => /* @__PURE__ */ Ul(_)), f = null;
      pn(() => {
        for (var _ of h) if (Gl(_)) {
          g(_);
          return;
        }
        f !== null ? E.revalidate_branch(f) : f = be(() => {
          try {
            n([...s, ...h]);
          } catch (c) {
            Be(c, i);
          }
        });
      }, fn);
    }
  }
}
function Fl() {
  var e = N, t = O, r = ie, n = E, i = G ? m : null;
  if (0) var s;
  return function(l = n) {
    Ke(e), Ee(t), Qt(r), G && Bs(i), l !== null && (e.f & 16384) === 0 && $e(l).activate();
  };
}
var Hl = !1;
function Kn(e = !0) {
  Hl = !1, Ke(null), Ee(null), Qt(null), G && Bs(null), e && E?.deactivate();
}
var Kl = null;
function Fs() {
  var e = N, t = e.b, r = $e(E);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), $e(r).decrement(e);
  };
}
function $e(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function pi(e) {
  var t = 2 | He;
  return N !== null && (N.f |= rr), {
    ctx: ie,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ls,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: se,
    wv: 0,
    parent: N,
    ac: null
  };
}
var je = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ul(e, t, r, n) {
  var i = br(se);
  i.f |= ci;
  var s = /* @__PURE__ */ new Set(), a = Kl, l = a && E, o = a && [];
  function d(h = !1) {
    var f = o;
    if (f !== null) {
      o = h ? null : [], h && (l = null);
      for (const _ of f) _();
    }
  }
  return Lo(() => {
    var h = N, f = Ns();
    try {
      var _ = e();
      if (_ === se) return;
      var c = Promise.resolve(_), p = pe?.signal;
      c.then((w) => {
        Kn(), p?.aborted || f.resolve(w);
      }, (w) => {
        Kn(), !(p?.aborted || w === Hn && a === null) && f.reject(w === Hn ? je : w);
      });
    } catch (w) {
      f.reject(w);
    }
    var b = E, v = Fs();
    b.async_deriveds.get(h)?.reject(je), s.add(f), b.async_deriveds.set(h, f);
    const y = (w, S = void 0) => {
      if (o !== null && S !== je && (l ?? (l = b), $e(b) !== $e(l))) {
        o.push(() => {
          var z = (h.f & 16384) !== 0 || (b.linked ? b.async_deriveds.get(h) !== f : !$e(b).linked);
          y(w, z ? je : S);
        });
        return;
      }
      if (v(), s.delete(f), S) {
        if (o !== null && l !== null && (s.size > 0 || S === je) && $e(l) === $e(b) && $e(b).async_deriveds.get(h) === f) {
          l = null, d();
          return;
        } else if (S === je) return;
      }
      var $ = i.equals(w) && !S && (i.f & 8388608) === 0;
      $e(b).capture(i, S ?? w, $, !!S), a !== null && (a.switch(b), a.continued.push(() => d(!0)), a = null), n?.(S), n = void 0;
    };
    f.promise.then(y, (w) => y(null, w || "unknown"));
  }), Si(() => {
    n?.(je), n = void 0;
    for (const h of s) h.reject(je);
    o !== null && queueMicrotask(() => d(!0));
  }), i;
}
function Gl(e) {
  return (T?.get(e) ?? e).v === se;
}
// @__NO_SIDE_EFFECTS__
function At(e) {
  const t = /* @__PURE__ */ pi(e);
  return q || ma(t), t;
}
// @__NO_SIDE_EFFECTS__
function Hs(e) {
  const t = /* @__PURE__ */ pi(e);
  return t.equals = js, t;
}
function Vl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) de(t[r]);
  }
}
function dn(e) {
  var t = N, r = e.parent;
  if (!Ye && r !== null && e.v !== se && (r.f & 24576) !== 0)
    return Al(), Er(e), e.v;
  Ke(r);
  var n = yr;
  try {
    return Vl(e), Sa(e);
  } finally {
    Ke(t);
  }
}
function wr(e) {
  var t = e;
  if (mn(t)) {
    var r = re?.records, n = r?.get(t);
    n !== void 0 && rn(n.deps, n.dv) ? (r.delete(t), Ta(t, n)) : dn(t);
  }
}
function Ur(e) {
  var t = me, r = t.get(e);
  if (r !== void 0 || ge !== null && (e.f & 512) === 0 && (r = Fo(e), r !== void 0))
    return r;
  var n = $r, i = re, s = T.get(e), a = s ?? e, l = s === void 0 ? (e.f & Wt) !== 0 : s.assigned, o = i.get_record(e);
  return l && !Ai((o ?? e).deps, a.wv) ? r = a : o !== void 0 && rn(o.deps, o.dv) ? r = o : s === void 0 && !l && e.dv !== null && rn(e.deps, e.dv) ? r = e : (dn(e), r = i.records?.get(e) ?? e), (e.f & 512) !== 0 ? t.set(e, r) : ge !== null && Ho(e, r, n), r;
}
function Yl(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Ci(t), t.fn !== null && (t.teardown = Tt), Oi(t), xi(t));
}
function Ks(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && er(t);
}
var Us, ue = null, $t = null, E = null, zr = null, te = null;
function Un(e) {
  te = e;
}
function hn(e) {
  var t = te = {
    reverted_values: new Map(te?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: te
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Gs(e) {
  for (var t = te; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var T = null, me = null, re = null, Gn = null, Dr = /* @__PURE__ */ new Set(), Lt = /* @__PURE__ */ new Set(), pr = !1, mr = null, Gr = null, Vs = 0;
var yt = null, Tn = 0, Xl = 1, Vr = null, Vn = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap(), An = /* @__PURE__ */ new WeakMap(), ur = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakSet(), at = class Ys {
  constructor() {
    _i(this, x), R(this, "id", Xl++), R(this, "started", !1), R(this, "linked", !0), R(this, "prev", null), R(this, "next", null), R(this, "async_deriveds", /* @__PURE__ */ new Map()), R(this, "current", /* @__PURE__ */ new Map()), R(this, "previous", /* @__PURE__ */ new Map()), R(this, "records", null), R(this, "folded", []), C(this, Vn, /* @__PURE__ */ new Map()), C(this, Mn, /* @__PURE__ */ new Map()), C(this, _e, /* @__PURE__ */ new Map()), C(this, et, []), C(this, vr, null), C(this, rt, /* @__PURE__ */ new Map()), C(this, Qe, []), C(this, Gt, /* @__PURE__ */ new Set()), C(this, Ht, /* @__PURE__ */ new Set()), R(this, "is_fork", !1), R(this, "merged", null), R(this, "merge_requests", /* @__PURE__ */ new Set()), C(this, An, !1), C(this, ur, !1), $t === null ? ue = $t = this : ($t.next = this, this.prev = $t), $t = this;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (k(x, this, dr).call(this, r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    if (!q) return !1;
    for (var n = t; n !== null && n !== r; n = n.parent)
      if (k(x, this, dr).call(this, n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
    return n === r;
  }
  is_boundary_ready(t) {
    if (!q) return !0;
    for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || k(x, this, dr).call(this, r)) return !1;
    for (var n = ue; n !== null; n = n.next)
      if (!(n !== this && !u(An, n))) {
        for (const i of u(_e, n).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    u(Gt, this).add(t), u(Ht, this).delete(t);
  }
  unskip_effect(t) {
    (u(Gt, this).delete(t) || !u(Ht, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((r) => u(Gt, r).has(t)))) && this.revalidate_branch(t), u(Ht, this).add(t);
  }
  unskip_new_effect(t) {
    u(Ht, this).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !k(x, this, dr).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, ve), this.revalidate_branch(r));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), l = ao(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== se || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & It) !== 0,
      assigned: (t.f & Wt) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Ye ? Gs(t) : a !== void 0 && (te?.reverted_values.set(t, a), te?.derived_cache.clear());
    var o = {
      v: r,
      wv: n ? t.wv : Mi(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ci) !== 0
    };
    this.current.set(t, o), Br && (Pt ?? (Pt = /* @__PURE__ */ new Set())).add(t), T?.set(t, o), n && wn(), me?.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !n && l === null && lo(t, o), n || (yt = null, Tn = 0, this.mark(t, He, s), yt = null, ss && yr.size > 0 && fo === 0 && co());
  }
  deactivate() {
    E = zr = T = me = re = null;
  }
  flush() {
    var t = hn(this.previous);
    try {
      if (k(x, this, Yi).call(this), Dr.size > 0) for (const r of Dr)
        Dr.delete(r), r.linked && !u(ur, r) && k(x, r, Yi).call(r);
    } finally {
      Vs = 0, Gn = null, mr = null, Gr = null, te = t.parent, this.deactivate();
    }
  }
  discard() {
    k(x, this, Qs).call(this, u(Mn, this));
    for (const t of this.async_deriveds.values()) t.reject(je);
    k(x, this, Xr).call(this), u(vr, this)?.resolve();
  }
  commit_writes() {
    q && (I(An, this, !0), k(x, this, ro).call(this), this.linked && this.prev !== null && k(x, this, no).call(this));
  }
  increment(t) {
    if (q) {
      var r = u(_e, this).get(t) ?? 0;
      u(_e, this).set(t, r + 1);
    }
  }
  decrement(t) {
    q && (u(et, this).push(t), !u(ur, this) && (I(ur, this, !0), wt(() => {
      I(ur, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    u(Vn, this).set(t, _t?.size ? _t : null);
  }
  ondiscard(t) {
    u(Mn, this).set(t, _t?.size ? _t : null);
  }
  settled() {
    return (u(vr, this) ?? I(vr, this, Ns())).promise;
  }
  static ensure() {
    if (E === null) {
      const t = E = new Ys();
      zr === null && !pr && wt(() => {
        t.started || t.flush();
      });
    }
    return E;
  }
  activate() {
    if (E = this, re = this, Vr !== this.id && (Vr = null), !q) {
      T = me = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      T = me = null;
      return;
    }
    T = new Map(this.current), me = /* @__PURE__ */ new Map();
    for (let t = ue; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && k(x, t, Zs).call(t, this)) this.folded.push(t);
        else for (const [r, n] of t.previous) !T.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && T.set(r, n);
  }
  get_record(t) {
    for (var r = this.records?.get(t), n = this.folded.length; r === void 0 && n--; ) r = this.folded[n].records?.get(t);
    return r;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = Mr(), a = i.length;
      if (Tn += a, Tn > 1e5 && yt === null && (yt = /* @__PURE__ */ new Set()), yt !== null) {
        if (yt.has(t)) return;
        yt.add(t);
      }
      for (var l = 0; l < a; l++) {
        var o = i[l], d = o.f;
        if (!(!s && o === N)) {
          var h = (d & He) === 0;
          if (ss && (d & 131072) !== 0)
            this.is_fork || (h && ce(o, r), yr.add(o));
          else if ((d & 2) !== 0) {
            h && ce(o, r);
            var f = o;
            me?.delete(f), this.mark(f, ve, n);
          } else if (h) {
            var _ = o;
            (d & 16) !== 0 && Ze !== null && (ce(_, r), Ze.add(_)), n !== null ? (ce(_, r), n.push(_)) : this.schedule(_, r);
          }
        }
      }
    }
  }
  schedule(t, r) {
    if (Gn = t, re !== null && re !== this && t !== O) {
      k(x, this, Yr).call(this, t, (t.f & 2097152) !== 0 ? r : ve);
      return;
    }
    if (zr !== this && O === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        k(x, this, Yr).call(this, t, ve);
        return;
      }
      r = ve;
    }
    k(x, this, ea).call(this, t, r);
  }
};
Us = at;
function Vi() {
  if (!q) return !1;
  if (this.is_fork) return !0;
  for (const e of u(_e, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function dr(e) {
  return u(Gt, this).has(e) || (e.f & 33554432) !== 0 && !u(Ht, this).has(e);
}
function Zl() {
  var e = [];
  for (const i of u(Qe, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, r = !1; t.parent !== null; ) {
        t = t.parent;
        var n = t.f;
        if ((n & 96) !== 0) {
          if ((n & 1024) === 0) {
            r = !0;
            break;
          }
          t.f ^= Fe;
        }
      }
      r || e.push(t);
    }
  return I(Qe, this, []), e;
}
function Yi() {
  for (var e = this; e !== null; ) e = k(x, e, Ql).call(e);
}
function Ql() {
  if (E = zr = this, u(et, this).length > 0) {
    for (const c of u(et, this)) {
      var e = u(_e, this).get(c) ?? 0;
      e <= 1 ? u(_e, this).delete(c) : u(_e, this).set(c, e - 1);
    }
    u(et, this).length = 0;
  }
  if (te?.derived_cache.clear(), q && this.started && Vr !== this.id && k(x, this, Xs).call(this, this.current.keys()), this.started = !0, Vr = this.id, u(rt, this).size > 0) {
    for (const [c, p] of u(rt, this)) k(x, this, ea).call(this, c, p);
    u(rt, this).clear();
  }
  this.activate();
  for (var t = mr = [], r = [], n = Gr = []; u(Qe, this).length > 0; ) {
    Vs++ > 1e3 && (k(x, this, Xr).call(this), io());
    for (const c of k(x, this, Zl).call(this)) try {
      k(x, this, eo).call(this, c, t, r);
    } catch (p) {
      throw Yn(c, !0), k(x, this, Vi).call(this) || this.discard(), p;
    }
    if (u(Qe, this).length > 0) {
      for (const c of r) u(Qe, this).push(c);
      for (const c of t) u(Qe, this).push(c);
      r.length = 0, t.length = 0;
    }
  }
  if (E = null, n.length > 0) {
    var i = Us.ensure();
    for (const c of n) (c.f & 1024) === 0 && i.schedule(c, ve);
  }
  if (mr = null, Gr = null, this.merge_requests.size > 0) {
    const c = Array.from(this.merge_requests, $e).filter((p) => p !== this && p.linked && !p.is_fork).sort((p, b) => p.id - b.id);
    if (this.merge_requests.clear(), c.length > 0) {
      k(x, this, Jt).call(this, r), k(x, this, Jt).call(this, t);
      for (var s = this, a = c.length; a--; ) {
        var l = c[a];
        l !== s && (k(x, l, Xi).call(l, s), s = l);
      }
      return s;
    }
  }
  if (k(x, this, Vi).call(this)) {
    k(x, this, Jt).call(this, r), k(x, this, Jt).call(this, t);
    for (const c of u(Gt, this)) Yn(c);
    return n.length > 0 ? E : null;
  }
  const o = k(x, this, to).call(this);
  if (o)
    return k(x, this, Jt).call(this, r), k(x, this, Jt).call(this, t), k(x, o, Xi).call(o, this), o;
  if (q && Lt.size > 0)
    for (const c of Lt) c.is_ready(this) && (c.reveal(), c.queue_effects(t));
  k(x, this, ta).call(this, !0), k(x, this, Qs).call(this, u(Vn, this));
  var d = Br, h = Pt;
  try {
    Br = !0;
    var f = Qi(r);
    G && Zi !== null && Zi(), Qi(t, f);
  } finally {
    Br = d, Pt = h;
  }
  u(vr, this)?.resolve();
  var _ = E;
  if (u(_e, this).size === 0 && (u(Qe, this).length === 0 || _ !== null) && k(x, this, Xr).call(this), q && this.commit_writes(), _ !== null && te !== null)
    for (const [c, p] of te.reverted_values) _.previous.get(c)?.wv !== p.wv && te.reverted_values.delete(c);
  return _;
}
function Xs(e) {
  if (q) {
    var t = new Set(e), r = /* @__PURE__ */ new Set();
    for (const a of t) {
      var n = a.reactions;
      if (n !== null)
        for (const l of n) {
          var i = l.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && ce(l, ve), t.add(l);
            continue;
          }
          var s = l;
          r.has(s) || (r.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ve));
        }
    }
  }
}
function eo(e, t, r) {
  e.f ^= Fe;
  for (var n = e.first; n !== null; ) {
    var i = n.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || k(x, this, dr).call(this, n)) && n.fn !== null) {
      s ? n.f ^= Fe : (i & 4) !== 0 ? t.push(n) : q && (i & 16777224) !== 0 ? r.push(n) : mn(n) && er(n);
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
function to() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && k(x, this, Zs).call(this, e)) return e;
  return null;
}
function Zs(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Xi(e) {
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
    (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(n, i), e.records?.delete(n), nn(n, t);
  }
  if (e.async_deriveds.clear(), u(_e, e).size > 0) {
    for (const [n, i] of u(_e, e)) u(_e, this).set(n, (u(_e, this).get(n) ?? 0) + i);
    u(_e, e).clear();
  }
  if (u(et, e).length > 0) {
    for (const n of u(et, e)) u(et, this).push(n);
    u(et, e).length = 0;
  }
  if (u(rt, e).size > 0) {
    for (const [n, i] of u(rt, e)) k(x, this, Yr).call(this, n, i);
    u(rt, e).clear();
  }
  const r = () => e.discard();
  this.oncommit(r), this.ondiscard(r), e.merged = this, k(x, e, Xr).call(e);
}
function Yr(e, t) {
  (t === 2048 || u(rt, this).get(e) !== 2048) && u(rt, this).set(e, t);
}
function Jt(e) {
  for (var t = 0; t < e.length; t += 1) {
    var r = e[t], n = r.f & (He | ve);
    n !== 0 && (k(x, this, Yr).call(this, r, r.dv === null ? ve : n), ce(r, Fe));
  }
}
function ro() {
  if (q) {
    for (let i = ue; i !== null; i = i.next)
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
          n && e ? i.discard() : t.length > 0 && (k(x, i, Xs).call(i, t), Dr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Qs(e) {
  yn(() => {
    for (const [r, n] of e) {
      if (n === null) {
        r(this);
        continue;
      }
      var t = hn();
      for (const [i, s] of n) t.reverted_values.has(i) && t.reverted_values.set(i, s);
      try {
        r(this);
      } finally {
        te = t.parent;
      }
    }
  }), e.clear();
}
function ea(e, t) {
  (e.f & 2048) === 0 && ce(e, t), u(Qe, this).push(e);
}
function ta(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [n, i] of t) {
      if ((n.f & 16386) === 0) {
        var r = (n.f & 4194304) !== 0 && Xn(i) && !Xn(n);
        if (e && !r && (Ta(n, i), (n.f & 4194304) !== 0))
          for (let s = ue; s !== null; s = s.next) s !== this && !s.records?.has(n) && s.async_deriveds.get(n)?.reject(je);
        Xo(n);
      }
      nn(n, i);
    }
  }
}
function no() {
  if (q) {
    var e = this.prev, t = ue;
    e.next = this.next, this.next === null ? $t = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = ue = this, this.id = t.id - 1;
  }
}
function Xr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? ue = t : e.next = t, t === null ? $t = e : t.prev = e, this.linked = !1, k(x, this, ta).call(this);
  }
}
var Zi = null;
function gi(e) {
  var t = pr, r = re !== E ? re : null;
  pr = !0;
  try {
    var n;
    for (e && (gi(), n = e()); ; ) {
      if (Dl(), E === null) return n;
      E.flush();
    }
  } finally {
    pr = t, re = r;
  }
}
function io() {
  if (0) {
    var e;
    for (const r of E.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    Il();
  } catch (r) {
    Be(r, Gn);
  }
}
var Br = !1, Pt = null, Ze = null, _t = null;
function so(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Qi(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !E?.is_skipped(i) && !so(i) && mn(i)) {
      Ze = /* @__PURE__ */ new Set();
      var s = kr;
      if (er(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ha(i), Ze?.size > 0) {
        var a = te;
        t !== null && hn(t);
        var l = _t;
        _t = new Map(t);
        try {
          for (const d of Ze) {
            if ((d.f & 24576) !== 0 || E?.is_skipped(d)) continue;
            const h = [d];
            let f = d.parent;
            for (; f !== null; )
              Ze.has(f) && (Ze.delete(f), h.push(f)), f = f.parent;
            for (let _ = h.length - 1; _ >= 0; _--) {
              const c = h[_];
              (c.f & 24576) !== 0 || E?.is_skipped(c) || er(c);
            }
          }
        } finally {
          _t = l, Ze?.clear(), te = a;
        }
      }
      if (kr !== s && E !== null && Pt !== null) for (const d of Pt) {
        var o = E.current.get(d);
        o !== void 0 && o.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(d, o);
      }
    }
    Pt?.clear();
  }
  return Ze = null, t;
}
function ao(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function lo(e, t) {
  wn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | It : e.f & ~It, (e.f & 2) !== 0 && (e.f |= Wt, Er(e));
}
function oo(e) {
  var t = T, r = me, n = re;
  T = me = re = null;
  try {
    e();
  } finally {
    T = t, me = r, re = n;
  }
}
function Yn(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    ce(e, Fe);
    for (var r = e.first; r !== null; )
      Yn(r, t), r = r.next;
  }
}
function es(e, t) {
  return e.label = t, uo(e.v, t), e;
}
function uo(e, t) {
  var r;
  try {
    r = e?.[El];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var yr = /* @__PURE__ */ new Set();
var fo = 0;
function br(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ls,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Q(e, t) {
  const r = br(e, t);
  return ma(r), r;
}
// @__NO_SIDE_EFFECTS__
function wi(e, t = !1, r = !0) {
  const n = br(e);
  if (t || (n.equals = js), di && r && ie !== null && ie.l !== null) {
    var i;
    ((i = ie.l).s ?? (i.s = [])).push(n);
  }
  return n;
}
function Jr(e) {
  O !== null && (!Pe || (O.f & 131072) !== 0) && Mr() && (O.f & 4325394) !== 0 && (Ne === null || !Ne.has(e)) && Wl();
}
function M(e, t, r = !1) {
  return Jr(e), vt(e, t, r);
}
function vt(e, t, r = !1) {
  let n = r ? dt(t) : t;
  return Zr(e, n, Gr);
}
function Zr(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = T?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = at.ensure();
    (e.f & 67110914) === 2050 && dn(e), s.capture(e, t, n, !1, r), Mr() && N !== null && (N.f & 1024) !== 0 && (N.f & 96) === 0 && (ke === null ? Bo([e]) : ke.push(e));
  } else Ye && Gs(e);
  return t;
}
function co() {
  oo(vo);
}
function vo() {
  for (const e of yr) {
    (e.f & 1024) !== 0 && ce(e, ve);
    let t;
    try {
      t = mn(e);
    } catch {
      t = !0;
    }
    t && er(e);
  }
  yr.clear();
}
function ts(e) {
  vt(e, e.v + 1);
}
var ho = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Pn(e) {
  return (T?.get(e) ?? e).v;
}
function rs(e) {
  return ((Ye && e.wv <= gn ? te?.reverted_values.get(e) : void 0) ?? T?.get(e) ?? e).v;
}
function dt(e) {
  if (typeof e != "object" || e === null || qr in e || Is in e) return e;
  const t = Os(e);
  if (t !== gl && t !== wl) return e;
  var r = /* @__PURE__ */ new Map(), n = Cs(e), i = /* @__PURE__ */ Q(0), s = null, a = Ot, l = (_) => {
    if (Ot === a) return _();
    var c = O, p = Ot;
    Ee(null), os(a);
    var b = _();
    return Ee(c), os(p), b;
  };
  n && r.set("length", /* @__PURE__ */ Q(e.length, s));
  var o = "";
  let d = !1;
  function h(_) {
    if (!d) {
      d = !0, o = _, es(i, `${o} version`);
      for (const [c, p] of r) es(p, _o(o, c));
      d = !1;
    }
  }
  var f = (_, c) => l(() => {
    var p = c?.writable ? c.value : se, b = /* @__PURE__ */ Q(p, s);
    try {
      b.v = dt(p);
    } catch {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(_, c, p) {
      (!("value" in p) || p.configurable === !1 || p.enumerable === !1 || p.writable === !1) && ql(), Jr(i);
      var b = r.get(c);
      return b === void 0 ? l(() => {
        var v = /* @__PURE__ */ Q(p.value, s);
        return r.set(c, v), v;
      }) : vt(b, p.value, !0), !0;
    },
    deleteProperty(_, c) {
      Jr(i);
      var p = r.get(c);
      return p === void 0 && c in _ && (p = f(c, kt(_, c)), r.set(c, p)), p !== void 0 && (vt(p, se), ts(i)), !0;
    },
    get(_, c, p) {
      if (c === qr) return e;
      var b = r.get(c), v = c in _;
      if (b === void 0 && (!v || kt(_, c)?.writable) && (b = l(() => {
        var w = dt(v ? _[c] : se), S = /* @__PURE__ */ Q(w, s);
        return S;
      }), r.set(c, b)), b !== void 0) {
        var y = g(b);
        return y === se ? void 0 : y;
      }
      return Reflect.get(_, c, p);
    },
    getOwnPropertyDescriptor(_, c) {
      this.has?.(_, c);
      var p = Reflect.getOwnPropertyDescriptor(_, c), b = r.get(c);
      if (b !== void 0) {
        var v = g(b);
        if (v === se) return;
        if (p && "value" in p) p.value = v;
        else return {
          enumerable: !0,
          configurable: !0,
          value: v,
          writable: !0
        };
      }
      return p;
    },
    has(_, c) {
      if (c === qr) return !0;
      var p = r.get(c), b = p === void 0 && Reflect.has(_, c);
      return p !== void 0 || (N !== null || O !== null) && (!b || kt(_, c)?.writable) ? (p === void 0 && (p = l(() => {
        var v = b ? dt(_[c]) : se, y = /* @__PURE__ */ Q(v, s);
        return y;
      }), r.set(c, p)), g(p) !== se) : b;
    },
    set(_, c, p, b) {
      Jr(i);
      var v = r.get(c), y = c in _;
      if (n && c === "length") for (var w = p; w < Pn(v); w += 1) {
        var S = r.get(w + "");
        S === void 0 && w in _ && (S = f(w + "", kt(_, w)), r.set(w + "", S)), S !== void 0 && vt(S, se);
      }
      var $ = kt(_, c);
      if (v === void 0)
        (!y || $?.writable) && (v = f(c, $), vt(v, dt(p)), r.set(c, v));
      else {
        y = Pn(v) !== se;
        var z = l(() => dt(p));
        vt(v, z);
      }
      if ($?.set && $.set.call(b, p), !y) {
        if (n && typeof c == "string") {
          var V = r.get("length"), j = Number(c);
          Number.isInteger(j) && j >= Pn(V) && vt(V, j + 1);
        }
        ts(i);
      }
      return !0;
    },
    ownKeys(_) {
      g(i);
      var c = Reflect.ownKeys(_).filter((v) => {
        var y = r.get(v);
        return y === void 0 || rs(y) !== se;
      });
      for (var [p, b] of r) rs(b) !== se && !(p in _) && c.push(p);
      return c;
    },
    setPrototypeOf() {
      jl();
    }
  });
}
function _o(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : ho.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var ns, po;
var ra = zs, na = zs;
function go() {
  if (ns === void 0) {
    ns = window, po = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ra = kt(t, "firstChild").get, na = kt(t, "nextSibling").get, Ui(e) && (e[Fn] = void 0, e[Jn] = null, e[xl] = void 0, e.__e = void 0), Ui(r) && (r[jr] = void 0);
  }
}
function Qr() {
  return m ? m.createText("") : document.createTextNode("");
}
function qt() {
  return m ? m.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function nt(e) {
  return m ? m.getFirstChild(e) : ra.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ue(e) {
  return m ? m.getNextSibling(e) : na.call(e);
}
function B(e, t) {
  if (!A) return /* @__PURE__ */ nt(e);
  var r = /* @__PURE__ */ nt(L);
  if (r === null) r = Re(L, Qr());
  else if (t && Ge(r) !== 3) {
    var n = Qr();
    return zt(r, n), we(n), n;
  }
  return t && yi(r), we(r), r;
}
function _n(e, t = !1) {
  if (!A) {
    var r = /* @__PURE__ */ nt(e);
    return mo(r) && Dt(r) === "" ? /* @__PURE__ */ Ue(r) : r;
  }
  if (t) {
    if (Ge(L) !== 3) {
      var n = Qr();
      return L && zt(L, n), we(n), n;
    }
    yi(L);
  }
  return L;
}
function ht(e, t = !1) {
  if (!A) return /* @__PURE__ */ nt(e);
  var r = B(e, t);
  return D(e), r;
}
function W(e, t = 1, r = !1) {
  let n = A ? L : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Ue(n);
  if (!A) return n;
  if (r) {
    if (Ge(n) !== 3) {
      var s = Qr();
      return n === null ? i && yo(i, s) : zt(n, s), we(s), s;
    }
    yi(n);
  }
  return we(n), n;
}
function mi(e) {
  if (m) {
    for (var t = m.getFirstChild(e); t !== null; ) {
      var r = m.getNextSibling(t);
      m.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function ia() {
  return !q && _t === null ? !1 : (N.f & fi) !== 0;
}
function sa(e, t, r) {
  return m ? m.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function jt() {
  return m ? m.createFragment() : document.createDocumentFragment();
}
function wo(e = "") {
  return m ? m.createComment(e) : document.createComment(e);
}
function aa(e, t, r = "") {
  if (m) {
    m.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function yi(e) {
  if (m || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ge(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function mo(e) {
  return m ? !!e && Ge(e) === 8 : e instanceof Comment;
}
function Ge(e) {
  if (e != null) {
    if (m) {
      const t = m.getNodeType(e);
      return Ml[t];
    }
    return e.nodeType;
  }
}
function bi(e) {
  return m ? "" : e.nodeName;
}
function la(e) {
  return m ? m.getLastChild(e) : e.lastChild;
}
function oa(e) {
  return m ? m.getParent(e) : e.parentNode;
}
function Re(e, t) {
  return m ? (m.insert(e, t, null), t) : e.appendChild(t);
}
function zt(e, t) {
  if (m) {
    var r = m.getParent(e);
    m.insert(r, t, e);
    return;
  }
  e.before(t);
}
function yo(e, t) {
  if (m) {
    var r = m.getParent(e), n = m.getNextSibling(e);
    m.insert(r, t, n);
    return;
  }
  e.after(t);
}
function ki(e) {
  if (m) {
    m.remove(e);
    return;
  }
  e.remove();
}
function bo(e, t) {
  return m ? (m.remove(t), t) : e.removeChild(t);
}
function ko(e, t) {
  if (m) {
    m.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Dt(e) {
  return m ? m.getText(e) : e.nodeValue;
}
function ua(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function $o(e, t) {
  if (m) {
    ua(m, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function So(e, t) {
  if (m) {
    ua(m, e, "checked", t);
    return;
  }
  e.checked = t;
}
function $i(e, t) {
  return m ? m.getAttribute(e, t) : e.getAttribute(t);
}
function fa(e, t) {
  if (m) {
    m.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function is(e, t) {
  return m ? m.hasAttribute(e, t) : e.hasAttribute(t);
}
function Eo(e, t) {
  m && Ws("innerHTML"), e.innerHTML = t;
}
function xo(e, t) {
  return m && Ws("importNode"), document.importNode(e, t);
}
function ca(e, t, r, n) {
  if (m) {
    m.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function To(e, t, r, n) {
  if (m) {
    m.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function Mo(e, t, r) {
  e.classList.toggle(t, r);
}
function Ao(e) {
  var t = N;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Be(e, t);
}
function Be(e, t) {
  if (e === gt) throw e;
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
function Po(e) {
  N === null && (O === null && Rl(e), Nl()), Ye && Ol(e);
}
function Co(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ve(e, t) {
  var r = N;
  r !== null && (r.f & 8192) !== 0 && (e |= ui);
  var n = {
    ctx: ie,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | He | 512,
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
    r: m
  }, i = n;
  if ((e & 4) !== 0)
    mr !== null ? mr.push(n) : at.ensure().schedule(n, He);
  else if (t !== null) {
    try {
      er(n);
    } catch (a) {
      throw de(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= fn));
  }
  if (i !== null && (i.parent = r, r !== null && Co(i, r), O !== null && (O.f & 2) !== 0 && (e & 64) === 0)) {
    var s = O;
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function Oo() {
  return O !== null && !Pe;
}
function Si(e) {
  const t = Ve(8, null);
  return ce(t, Fe), t.teardown = e, t;
}
function pt(e) {
  Po("$effect");
  var t = N.f;
  if (!O && (t & 32) !== 0 && ie !== null && !ie.i) {
    var r = ie;
    (r.e ?? (r.e = [])).push(e);
  } else return va(e);
}
function va(e) {
  return Ve(4 | kl, e);
}
var ss = !1;
function No(e) {
  at.ensure();
  const t = Ve(64 | rr, e);
  return () => {
    de(t);
  };
}
function Ro(e) {
  at.ensure();
  const t = Ve(64 | rr, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? nr(t, () => {
      de(t), n(void 0);
    }) : (de(t), n(void 0));
  });
}
function Io(e) {
  return Ve(4, e);
}
function Lo(e) {
  return Ve(ci | rr, e);
}
function Ei(e, t = 0) {
  return Ve(8 | t, e);
}
function We(e, t = [], r = [], n = []) {
  Jl(n, t, r, (i) => {
    Ve(8, () => {
      e(...i.map(g));
    });
  });
}
function pn(e, t = 0) {
  var r = Ve(16 | t, e);
  return r;
}
function be(e) {
  return Ve(32 | rr, e);
}
function da(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ye, n = gn, i = te, s = O;
    ls(!0), Ee(null);
    try {
      t.call(null);
    } catch (a) {
      Be(a, e.parent);
    } finally {
      ls(r, n), Un(i), Ee(s);
    }
  }
}
function xi(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    Ci(r);
    var n = r.next;
    (r.f & 64) !== 0 ? r.parent = null : de(r, t), r = n;
  }
}
function qo(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 32) === 0 && de(t), t = r;
  }
}
function de(e, t = !0) {
  var r = !1, n = G ? it(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (jo(e.nodes.start, e.nodes.end), r = !0), e.f |= Bn, xi(e, t && !r), Oi(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    da(e);
  } finally {
    G && st(n);
  }
  e.f ^= Bn, e.f |= Rs;
  var s = e.parent;
  s !== null && s.first !== null && ha(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function jo(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ue(e);
    ki(e), e = r;
  }
}
function ha(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function nr(e, t, r = !0) {
  var n = [];
  e.f |= 256, _a(e, n, !0);
  var i = () => {
    r && de(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = te, l = () => {
      if (!--s) {
        var d = te;
        try {
          a && (a.derived_cache.clear(), Un(a)), i();
        } finally {
          a && Un(d);
        }
      }
    };
    for (var o of n) o.out(l);
  } else i();
}
function _a(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= ui;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        _a(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function en(e) {
  e.f &= -257, pa(e, !0);
}
function pa(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ui;
    var r = q && (e.f & 128) !== 0 && e.b?.is_pending;
    ((e.f & 1024) === 0 || r) && at.ensure().schedule(e, ve);
    for (var n = e.first; n !== null; ) {
      var i = n.next, s = (n.f & 65536) !== 0 || (n.f & 32) !== 0;
      pa(n, s ? t : !1), n = i;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const l of a) (l.is_global || t) && l.in();
  }
}
function Ti(e, t) {
  if (e.nodes) {
    var r = G ? it(e.r) : null;
    try {
      for (var n = e.nodes.start, i = e.nodes.end; n !== null; ) {
        var s = n === i ? null : /* @__PURE__ */ Ue(n);
        Re(t, n), n = s;
      }
    } finally {
      G && st(r);
    }
  }
}
var Wo = null;
function zo(e) {
  A && /* @__PURE__ */ nt(e) !== null && mi(e);
}
var as = !1;
function ga() {
  as || (as = !0, ca(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const t of e.target.elements) t[_r]?.();
    });
  }, { capture: !0 }));
}
function tn(e) {
  var t = O, r = N;
  Ee(null), Ke(null);
  try {
    return e();
  } finally {
    Ee(t), Ke(r);
  }
}
function Do(e, t, r, n = r) {
  e.addEventListener(t, () => tn(r));
  const i = e[_r];
  i ? e[_r] = () => {
    i(), n(!0);
  } : e[_r] = () => n(!0), ga();
}
var Ye = !1, gn = 0;
function ls(e, t = kr) {
  Ye = e, gn = t;
}
var wa = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, O = null, Pe = !1;
function Ee(e) {
  O = e;
}
var N = null;
function Ke(e) {
  N = e;
}
var Ne = null;
function ma(e) {
  O !== null && (!q && (O.f & 2097152) !== 0 || (O.f & 2) !== 0) && (Ne ?? (Ne = /* @__PURE__ */ new Set())).add(e);
}
var ee = null, ye = 0, Ct = null, ke = null;
function Bo(e) {
  ke = e;
}
var kr = 1, xt = 0, Ot = xt;
function os(e) {
  Ot = e;
}
var Je = 0, ge = null, $r = 0;
function wn() {
  Je !== 0 && (ge?.clear(), $r++);
}
function Jo() {
  Je = 0, ge = null;
}
function Fo(e) {
  if (ge !== null) {
    var t = ge.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Ho(e, t, r) {
  ge !== null && r === $r && ge.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Mi(e = !1) {
  return e || wn(), ++kr;
}
function ya(e) {
  return T === null ? (wr(e), e.wv) : (e.f & 2) !== 0 ? Ur(e).wv : (T.get(e) ?? e).wv;
}
function rn(e, t) {
  if (e !== null) {
    Je !== 0 && T !== null && (Je += t.length, Je > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map())));
    for (var r = 0; r < t.length; r++) if (ya(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Ai(e, t, r = null) {
  if (e !== null) for (var n = 0; n < e.length; n++) {
    var i = e[n];
    if ((i.f & 2) === 0) {
      if (ya(i) > t) return !0;
      continue;
    }
    var s = i;
    if (T === null ? wr(i) : s = Ur(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (r === null) r = /* @__PURE__ */ new Set();
      else if (r.has(s)) continue;
      if (Ai(s.deps, t, r)) return !0;
      r.add(s);
    }
  }
  return !1;
}
function ba(e) {
  return (e.f & 4194320) !== 0 && re?.get_record(e) || e;
}
function mn(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ai(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var r = ba(e), n = r.deps, i = r.dv;
    if (i === null) return !0;
    if (T === null) {
      var s = Je !== 0, a = $r;
      if (s && (Je += i.length, Je > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map()), (t & 512) === 0 && ge.get(e) === null)))
        return !1;
      for (var l = 0, o = i.length; l < o; l++) {
        var d = n[l];
        if (wr(d), d.wv !== i[l]) return !0;
      }
      s && (t & 514) === 2 && a === $r && ge?.set(e, null);
    } else if (!rn(n, i)) return !0;
  }
  return (t & 512) !== 0 && ce(e, Fe), !1;
}
function ka(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(!q && Ne !== null && Ne.has(e)))
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(a)) continue;
        r.add(a), ka(a, t, r);
      } else t === s && E.schedule(t, r === void 0 ? He : ve);
    }
}
var pe = null, Ie = !1;
function mt(e) {
  Ie && e && tn(() => e.abort(Hn));
}
function nn(e, t, r = !1) {
  if (!(!Ie || !t?.ac)) {
    for (var n = ue; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === re || Pi(E, n)))) return;
    mt(t.ac), t.ac = null;
  }
}
function Ko(e, t) {
  var r = E, n = (t & 2) !== 0;
  if (!(n && Ye)) {
    var i = r === null || !r.is_fork;
    nn(e, re?.records?.get(e), !0), (n ? T === null || i && Xn(e) : i) && mt(e.ac);
    for (var s = ue; s !== null; s = s.next) Pi(r, s) && nn(e, s.records?.get(e), !0);
  }
}
function $a(e) {
  mt(e.ac), e.ac = pe;
}
function Xn({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Pi(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (T === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ci(e) {
  if (!Ie || (e.f & 134217728) === 0) return !1;
  e.f ^= $l, mt(e.ac), e.ac = null;
  for (var t = ue; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (mt(r.ac), r.ac = null);
  }
  return !0;
}
function Uo(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : re !== null && re === E;
}
function Sa(e) {
  const t = E;
  var r = ee, n = ye, i = Ct, s = ke, a = O, l = Ne, o = ie, d = Pe, h = Ot, f = e.f;
  ee = null, ye = 0, Ct = null, ke = null, O = (f & 96) === 0 ? e : null, Ne = null, Qt(e.ctx), Pe = !1, Ot = ++xt;
  var _ = pe;
  pe = null, Ie && (f & 134217728) !== 0 && Ko(e, f);
  try {
    e.f |= Gi;
    var c = e.fn, p = c();
    if (e.f |= fi, us(e, f, p, !1), Mr() && ke !== null && !Pe && (ee !== null || ye > 0) && (e.f & 6146) === 0) for (var b = 0; b < ke.length; b++) ka(ke[b], e);
    if (a !== null && a !== e) {
      if (xt++, a.deps !== null) for (let w = 0; w < n; w += 1) a.deps[w].rv = xt;
      if (r !== null) for (const w of r) w.rv = xt;
      ke !== null && (s === null ? s = ke : s.push(...ke));
    }
    return p;
  } catch (w) {
    var v = w;
    try {
      v = Ao(w);
    } finally {
      us(e, f, v, v === w);
    }
    return v;
  } finally {
    var y = pe?.signal;
    Ie && t !== null && y !== void 0 && y.addEventListener("abort", () => {
      if (E !== null) {
        const w = $e(t);
        w !== E && w.linked && !w.is_fork && E.merge_requests.add(w);
      }
    }), e.f ^= Gi, ee = r, ye = n, Ct = i, ke = s, O = a, Ne = l, Qt(o), Pe = d, Ot = h, pe = _;
  }
}
function us(e, t, r, n) {
  var i = e.deps, s = ye + (ee === null ? 0 : ee.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    mt(pe);
    return;
  }
  if (Ie && pe !== null && (e.f & 134217728) === 0 && (mt(pe), pe = null), (t & 2) !== 0 && Ye) {
    for (var l = 0, o = 0; o < s; o++) {
      var d = o < ye ? i[o] : ee[o - ye];
      l = Math.max(l, Oa(d));
    }
    wa = {
      v: r,
      wv: l,
      e: n,
      assigned: (t & Wt) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && T === null && ue !== null && ue.next !== null && xa(e, t), ee === null && T === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var h = 0; h < s; h++) a[h] = i[h].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && Ea(e, r, n), Ie && (e.ac || pe) && $a(e);
    return;
  }
  Go(e, t, s, r, n);
}
function Ea(e, t, r) {
  var n = e.f & ~Wt;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Mi(!0), n = r ? n | It : n & ~It), e.f = n, Er(e);
}
function Go(e, t, r, n, i) {
  var s = Uo(t);
  if (T !== null && (t & 2) !== 0) {
    var a = T.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  (ee !== null || ye !== l?.length) && (o = ye === 0 ? ee : l.slice(0, ye).concat(ee ?? []));
  for (var d = !s && T === null && e.dv !== null ? e.dv : [], h = 0; h < r; h++) {
    var f = o[h];
    d[h] = Vo(f), T !== null && (t & 2) !== 0 && (d[h] !== f.wv || (f.f & 1026) === 2) && (s = !0);
  }
  d.length !== r && (d.length = r), !s && T !== null && (t & 2) !== 0 && xa(e, t);
  var _ = s || Ma(e), c = Oo() && (e.f & 512) !== 0, p = e.edges;
  if (s && p !== null) {
    if (ee !== null) {
      e.edges = p = p.slice();
      for (f of ee) if (!tr.call(p, f)) {
        var b;
        p.push(f), c && ((b = f).reactions ?? (b.reactions = [])).push(e);
      }
    }
  } else if (!_ && p === l) {
    if (p !== null) for (h = ye; h < p.length; h++) sn(e, p[h]);
    if (c && ee !== null) {
      var v;
      for (f of ee) ((v = f).reactions ?? (v.reactions = [])).push(e);
    }
    e.edges = o;
  } else {
    var y = new Set(o);
    if (_) for (var w = ue; w !== null; w = w.next) for (f of w.records?.get(e)?.deps ?? []) y.add(f);
    var S = _ ? Array.from(y) : o;
    for (f of p ?? []) y.delete(f) || sn(e, f);
    if (c) {
      var $;
      for (f of y) (($ = f).reactions ?? ($.reactions = [])).push(e);
    }
    e.edges = S;
  }
  if (s) {
    var z = re;
    (z.records ?? (z.records = /* @__PURE__ */ new Map())).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: n,
      e: i,
      wv: Yo(e, z, n, i),
      ac: pe
    } : {
      deps: o,
      dv: d,
      ac: pe
    });
  } else
    e.deps = o, e.dv = d, Ie && (e.ac || pe) && $a(e), (t & 2) !== 0 && (Ea(e, n, i), re?.records?.delete(e));
}
function xa(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Ie ? e.ac : null, s = i !== null && E !== null && E.is_fork && !i.signal.aborted, a = ue; a !== null; a = a.next) if (a !== re && !a.records?.has(e) && (i === null || s || Pi(E, a))) {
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
function Vo(e) {
  if (T === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = me.get(e);
    return t !== void 0 ? t.wv : Ct?.get(e) ?? -1;
  }
  return (T.get(e) ?? e).wv;
}
function Yo(e, t, r, n) {
  if (!n) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
  return Mi(!0);
}
function Ta(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | It : r.f & ~It) & ~Wt, Er(r);
  }
  Ie && mt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Ma(e) {
  for (var t = ue; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Xo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Ma(e))) {
    for (var n of t) (r === null || !tr.call(r, n)) && sn(e, n);
    e.edges = r;
  }
}
function Aa(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  tr.call(r, t) || r.push(t);
}
function sn(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = _l.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (ee === null || !tr.call(ee, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, me?.delete(s)), s.v !== se && Er(s), Ie && Ci(s)) {
      wn(), ce(s, He), s.dv = null;
      for (var a = ue; a !== null; a = a.next) a.records?.delete(s);
      me?.delete(s);
    }
    Yl(s), Oi(s);
  }
}
function Oi(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) sn(e, t[r]);
}
function er(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    ce(e, Fe);
    var r = N;
    N = e;
    var n = G ? it(e.r) : null;
    if (0)
      var i, s;
    try {
      (t & 16777232) !== 0 ? qo(e) : xi(e), da(e);
      var a = Sa(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = kr, 0)
        for (var l of e.edges) ;
    } finally {
      N = r, G && st(n);
    }
  }
}
async function Zo() {
  if (q) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), gi();
}
function g(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  Wo?.add(e);
  var i = null;
  if (O !== null && !Pe && !(N !== null && (N.f & 16384) !== 0) && (Ne === null || !Ne.has(e))) {
    n = r && (e.f & 512) === 0 && (O.f & 512) !== 0;
    var s = O.deps;
    if ((O.f & 2097152) !== 0)
      e.rv < xt && (e.rv = xt, ee === null && s !== null && s[ye] === e ? ye++ : ee === null ? ee = [e] : ee.push(e));
    else {
      i = O;
      var a = O.edges;
      (a === null || !tr.call(a, e)) && (O.edges = a === null ? [e] : [...a, e]), Aa(e, O);
    }
  }
  if (0) {
    if (!Pe && re === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Pe && tracing_expressions !== null && O !== null && tracing_expressions.reaction === O && !e.trace) {
      if (l)
        var o, d;
    }
  }
  if (Ye) {
    var h = Ca(e);
    if (h !== void 0) {
      if (h.e) throw h.v;
      return h.v;
    }
  }
  var f;
  if (r) {
    var _ = e, c = (_.f & fi) === 0;
    if (n && (_.f |= 512), (t & 512) === 0 && !c && Je === 0) {
      Je = 1;
      try {
        T === null ? wr(_) : f = Ur(_);
      } finally {
        Jo();
      }
    } else T === null ? wr(_) : f = Ur(_);
    if (f !== void 0 && (_.f & 512) === 0 && O !== null && !Pe && (O.f & 2097152) !== 0) {
      var p = (Ct ?? (Ct = /* @__PURE__ */ new Map())).get(_);
      Ct.set(_, p === void 0 || p === f.wv ? f.wv : -1);
    }
    n && !c && (Ks(_), Pa(_));
  } else T !== null && (f = T.get(e));
  if (i !== null && Qo(i, e, f === void 0 ? e.wv : f.wv), f !== void 0 && f !== e) {
    if (f.e) throw f.v;
    return f.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Qo(e, t, r) {
  var n = ba(e), i = n.deps;
  n.dv !== null && (i === null || !tr.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Pa(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Aa(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ks(t), Pa(t));
}
function Ca(e) {
  var t = e.wv > gn ? void 0 : te?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (te ?? hn()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? T?.get(r), a = s === void 0 ? (r.f & Wt) !== 0 : s.assigned, l = s === void 0 && !a ? r.dv : null, o = r.deps ?? [], d = a || l !== null, h = l?.length ?? o.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var f = 0; d && f < h; f++) {
    var _ = Oa(o[f]);
    d = l === null ? _ <= s.wv : _ === l[f];
  }
  return d ? i = s : (dn(r), i = wa, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Oa(e) {
  return (Ca(e) ?? T?.get(e) ?? e).wv;
}
function yn(e) {
  var t = Pe;
  try {
    return Pe = !0, e();
  } finally {
    Pe = t;
  }
}
var eu = [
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
], Of = [
  ...eu,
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
], tu = ["touchstart", "touchmove"];
function ru(e) {
  return tu.includes(e);
}
var nu = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], Nf = [
  ...nu,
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
], Vt = /* @__PURE__ */ Symbol("events"), Fr = /* @__PURE__ */ Symbol("propagation stopped at"), Na = /* @__PURE__ */ new Set(), Zn = /* @__PURE__ */ new Set();
function iu(e, t, r, n = {}) {
  var i = m != null;
  function s(...a) {
    if (i) return tn(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || Qn.call(t, l), n.capture || l[Fr] !== t) return tn(() => r?.call(this, l));
  }
  return ca(t, e, s, n), s;
}
function su(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = iu(e, t, r, s);
  m == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Si(() => {
    To(t, e, a, s);
  });
}
function H(e, t, r) {
  (t[Vt] ?? (t[Vt] = {}))[e] = r;
}
function bn(e) {
  for (var t = 0; t < e.length; t++) Na.add(e[t]);
  for (var r of Zn) r(e);
}
var Rr = /* @__PURE__ */ new Map();
function au(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = ru(s);
        for (const d of [e, document]) {
          var l = Rr.get(d);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Rr.set(d, l));
          var o = l.get(s);
          o === void 0 ? (d.addEventListener(s, Qn, { passive: a }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return r(on(Na)), Zn.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Rr.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Qn), i.delete(n), i.size === 0 && Rr.delete(a)) : i.set(n, s);
    }
    Zn.delete(r);
  };
}
var Cn = null, On = !1;
function Qn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Fr] === t)) {
    r || delete e[Fr];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Cn = e, On || (On = !0, setTimeout(() => {
      On = !1, Cn = null;
    }));
    var l = 0, o = Cn === e && e[Vt];
    if (o) {
      var d = s.indexOf(o);
      if (d !== -1 && (t === document || t === window)) {
        e[Vt] = t;
        return;
      }
      var h = s.indexOf(t);
      if (h === -1) return;
      d <= h && (l = d);
    }
    if (a = s[l] || e.target, a !== t) {
      un(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var f = O, _ = N;
      Ee(null), Ke(null);
      try {
        for (var c, p = []; a !== null && a !== t; ) {
          try {
            var b = a[Vt]?.[i];
            b != null && (!a.disabled || e.target === a) && b.call(a, e);
          } catch (v) {
            c ? p.push(v) : c = v;
          }
          if (e.cancelBubble) {
            r || (e[Fr] = t);
            break;
          }
          l++, a = l < s.length ? s[l] : null;
        }
        if (c) {
          for (let v of p) queueMicrotask(() => {
            throw v;
          });
          throw c;
        }
      } finally {
        a = null, e[Vt] = t, delete e.currentTarget, Ee(f), Ke(_);
      }
    }
  }
}
var lu = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ou(e) {
  return lu?.createHTML(e) ?? e;
}
function uu(e) {
  var t = sa("template");
  return Eo(t, ou(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Xt(e, t) {
  var r = N;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (A)
      return Xt(L, null), L;
    n === void 0 && (n = uu(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ nt(n)));
    var s = xo(n, !0);
    return r ? Xt(/* @__PURE__ */ nt(s), la(s)) : Xt(s, s), s;
  };
}
function Ra() {
  if (A)
    return Xt(L, null), L;
  var e = jt(), t = wo(""), r = qt();
  return Re(e, t), Re(e, r), Xt(t, r), e;
}
function K(e, t) {
  if (A) {
    var r = N;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = L), vn();
    return;
  }
  e !== null && zt(e, t);
}
var fu = fn | rr, Ia = !1, De = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), tt = /* @__PURE__ */ new WeakMap(), Sr = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), Ce = /* @__PURE__ */ new WeakMap(), Ae = /* @__PURE__ */ new WeakMap(), Oe = /* @__PURE__ */ new WeakMap(), Yt = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ new WeakMap(), Lr = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakSet(), cu = class {
  constructor(e, t, r, n) {
    _i(this, ne), R(this, "parent", void 0), R(this, "is_pending", !1), R(this, "transform_error", void 0), C(this, De, void 0), C(this, ei, A ? L : null), C(this, tt, void 0), C(this, Sr, void 0), C(this, oe, void 0), C(this, Ce, null), C(this, Ae, null), C(this, Oe, null), C(this, Yt, null), R(this, "local_pending_count", 0), C(this, Ir, !1), C(this, Lr, []), R(this, "effect_pending", null), R(this, "effect_pending_subscriber", null), I(De, this, e), I(tt, this, t), I(Sr, this, (i) => {
      var s = N;
      s.b = this, s.f |= 128, r(i);
    }), this.parent = N.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), I(oe, this, pn(() => {
      if (A) {
        const i = vi(u(ei, this));
        vn();
        const s = q && i === "[!";
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          k(ne, this, du).call(this, a);
        } else s ? k(ne, this, hu).call(this) : k(ne, this, vu).call(this);
      } else k(ne, this, qa).call(this);
      if (q && t.pending) return () => {
        Lt.delete(this);
      };
    }, fu)), A && I(De, this, L);
  }
  defer_effect(e) {
    u(Lr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(u(Ce, this));
  }
  reveal() {
    if (this.is_pending = !1, q && Lt.delete(this), u(Ae, this) && nr(u(Ae, this), () => {
      I(Ae, this, null);
    }), u(Yt, this)) {
      var e = G ? it(u(oe, this).r) : null;
      try {
        zt(u(De, this), u(Yt, this)), I(Yt, this, null);
      } finally {
        G && st(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of u(Lr, this))
      ce(t, He), e.push(t);
    u(Lr, this).length = 0;
  }
  update_effect_pending(e) {
    q && (this.local_pending_count += e, !(!this.effect_pending || u(Ir, this)) && (I(Ir, this, !0), wt(() => {
      I(Ir, this, !1), this.effect_pending && Zr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === gt || !Ia || !u(tt, this).onerror && !u(tt, this).failed) throw e;
    q && E?.is_fork ? (u(Ce, this) && E.skip_effect(u(Ce, this)), u(Ae, this) && E.skip_effect(u(Ae, this)), u(Oe, this) && E.skip_effect(u(Oe, this)), E.oncommit(() => {
      k(ne, this, Nt).call(this) || k(ne, this, fs).call(this, e);
    })) : k(ne, this, fs).call(this, e);
  }
};
function vu() {
  var e = A;
  try {
    I(Ce, this, be(() => u(Sr, this).call(this, u(De, this))));
  } catch (t) {
    e && Se(!0), this.error(t);
  }
}
function du(e) {
  const t = u(tt, this).failed, { reset: r, invoke_onerror: n } = k(ne, this, La).call(this, e);
  wt(n), t && I(Oe, this, be(() => {
    t(u(De, this), () => e, () => r);
  }));
}
function La(e) {
  var t = !1, r = !1;
  const n = () => {
    if (!k(ne, this, Nt).call(this)) {
      if (t) {
        Pl();
        return;
      }
      t = !0, r && zl(), u(Oe, this) !== null && nr(u(Oe, this), () => {
        I(Oe, this, null);
      }), k(ne, this, Ni).call(this, () => {
        k(ne, this, qa).call(this);
      });
    }
  };
  return {
    reset: n,
    invoke_onerror: () => {
      if (!k(ne, this, Nt).call(this))
        try {
          r = !0, u(tt, this).onerror?.(e, n), r = !1;
        } catch (s) {
          Be(s, u(oe, this) && u(oe, this).parent);
        }
    }
  };
}
function Nt() {
  return (u(oe, this).f & (Rs | Bn)) !== 0;
}
function hu() {
  const e = u(tt, this).pending;
  !q || !e || (this.is_pending = !0, I(Ae, this, be(() => e(u(De, this)))), wt(() => {
    if (!k(ne, this, Nt).call(this)) {
      var t = G ? it(u(oe, this).r) : null, r = I(Yt, this, jt()), n = qt();
      Re(r, n);
      try {
        I(Ce, this, k(ne, this, Ni).call(this, () => be(() => u(Sr, this).call(this, n))));
        var i = at.ensure();
        !q || this.is_ready(i) ? this.reveal() : Lt.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          Be(a, u(oe, this).parent);
        }
      } finally {
        G && st(t);
      }
    }
  }));
}
function qa() {
  try {
    this.local_pending_count = 0, I(Ce, this, be(() => {
      u(Sr, this).call(this, u(De, this));
    }));
    const r = q ? u(tt, this).pending : void 0;
    var e = at.ensure();
    if (r && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = I(Yt, this, jt());
      Ti(u(Ce, this), t), I(Ae, this, be(() => r(u(De, this)))), Lt.add(this);
    }
  } catch (r) {
    this.error(r);
  }
}
function Ni(e) {
  var t = N, r = O, n = ie;
  Ke(u(oe, this)), Ee(u(oe, this)), Qt(u(oe, this).ctx);
  var i = G ? it(u(oe, this).r) : null;
  try {
    return at.ensure(), e();
  } finally {
    Ke(t), Ee(r), Qt(n), G && st(i);
  }
}
function fs(e) {
  if (!Ia) return;
  q && this.is_pending && (this.is_pending = !1, Lt.delete(this)), u(Ce, this) && (de(u(Ce, this)), I(Ce, this, null)), u(Ae, this) && (de(u(Ae, this)), I(Ae, this, null)), u(Oe, this) && (de(u(Oe, this)), I(Oe, this, null)), A && (we(u(ei, this)), Zt(), we(Hr()));
  let t = u(tt, this).failed;
  const r = (n) => {
    if (k(ne, this, Nt).call(this)) return;
    const { reset: i, invoke_onerror: s } = k(ne, this, La).call(this, n);
    s(), t && !k(ne, this, Nt).call(this) && I(Oe, this, k(ne, this, Ni).call(this, () => {
      try {
        return be(() => {
          var a = N;
          a.b = this, a.f |= 128, t(u(De, this), () => n, () => i);
        });
      } catch (a) {
        return Be(a, u(oe, this).parent), null;
      }
    }));
  };
  wt(() => {
    if (!k(ne, this, Nt).call(this)) {
      var n;
      try {
        n = this.transform_error(e);
      } catch (i) {
        Be(i, u(oe, this) && u(oe, this).parent);
        return;
      }
      n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(r, (i) => Be(i, u(oe, this) && u(oe, this).parent)) : r(n);
    }
  });
}
var cs = !0;
function Te(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[jr] ?? (e[jr] = Dt(e))) && (e[jr] = r, ko(e, `${r}`));
}
function Ar(e, t) {
  return ja(e, t);
}
function _u(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = A, i = L;
  try {
    for (var s = /* @__PURE__ */ nt(r); s && (Ge(s) !== 8 || Dt(s) !== "["); ) s = /* @__PURE__ */ Ue(s);
    if (!s) throw gt;
    Se(!0), we(s);
    const a = ja(e, {
      ...t,
      anchor: s
    });
    return q && E !== null && E.commit_writes(), Se(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== gt && console.warn("Failed to hydrate: ", a), t.recover === !1 && Ll(), mi(r), Se(!1), Ar(e, t);
  } finally {
    Se(n), we(i);
  }
}
function ja(e, t) {
  if (G && t.renderer) {
    var r = it(t.renderer);
    try {
      return vs(e, t);
    } finally {
      st(r);
    }
  }
  return vs(e, t);
}
function vs(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: l, renderer: o }) {
  var d = void 0, h = Ro(() => {
    var f = r ?? Re(t, qt());
    new cu(f, { pending: () => {
    } }, (c) => {
      xr({});
      var p = ie;
      if (s && (p.c = s), i && (n.$$events = i), A && Xt(c, null), cs = a, d = e(c, n) || hi(), cs = !0, A && (N.nodes.end = L, L === null || Ge(L) !== 8 || Dt(L) !== "]"))
        throw cn(), gt;
      Tr();
    }, l);
    var _ = o ? null : au(t);
    return () => {
      if (_?.(), f !== r) {
        var c = oa(f);
        c && bo(c, f);
      }
    };
  });
  return ti.set(d, h), d;
}
var ti = /* @__PURE__ */ new WeakMap();
function pu(e, t) {
  const r = ti.get(e);
  return r ? (ti.delete(e), r(t)) : Promise.resolve();
}
var ft = /* @__PURE__ */ new WeakMap(), ct = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), Nn = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), In = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), gu = class {
  constructor(e, t = !0) {
    R(this, "anchor", void 0), C(this, ft, /* @__PURE__ */ new Map()), C(this, ct, /* @__PURE__ */ new Map()), C(this, Xe, /* @__PURE__ */ new Map()), C(this, fr, /* @__PURE__ */ new Set()), C(this, Nn, !0), C(this, Rn, null), C(this, In, (r) => {
      if (u(ft, this).has(r)) {
        var n = G ? it(u(Rn, this)) : null;
        try {
          var i = u(ft, this).get(r), s = u(ct, this).get(i);
          if (s)
            en(s), u(fr, this).delete(i);
          else {
            var a = u(Xe, this).get(i);
            a && (en(a.effect), u(ct, this).set(i, a.effect), u(Xe, this).delete(i), ki(la(a.fragment)), zt(this.anchor, a.fragment), s = a.effect, s.f &= ~Mt);
          }
          u(Ln, this).call(this, r);
          for (const [l, o] of u(ct, this)) {
            if (l === i || u(fr, this).has(l)) continue;
            const d = () => {
              if (Array.from(u(ft, this).values()).includes(l)) {
                var h = jt();
                Ti(o, h), Re(h, qt()), u(Xe, this).set(l, {
                  effect: o,
                  fragment: h
                });
              } else de(o);
              u(fr, this).delete(l), u(ct, this).delete(l);
            };
            u(Nn, this) || !s ? (u(fr, this).add(l), nr(o, d, !1)) : d();
          }
        } finally {
          G && st(n);
        }
      }
    }), C(this, Ln, (r) => {
      for (const i of u(ft, this).keys()) (i === r || !i.linked) && u(ft, this).delete(i);
      const n = Array.from(u(ft, this).values());
      for (const [i, s] of u(Xe, this)) n.includes(i) || (de(s.effect), u(Xe, this).delete(i));
    }), this.anchor = e, I(Nn, this, t), I(Rn, this, m);
  }
  ensure(e, t) {
    var r = E, n = ia();
    if (t && !u(ct, this).has(e) && !u(Xe, this).has(e))
      if (n) {
        var i = jt(), s = qt();
        Re(i, s);
        var a = be(() => t(s));
        a.f |= Mt, r.unskip_new_effect(a), u(Xe, this).set(e, {
          effect: a,
          fragment: i
        });
      } else u(ct, this).set(e, be(() => t(this.anchor)));
    if (u(ft, this).set(r, e), n) {
      for (const [l, o] of u(ct, this)) l === e ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [l, o] of u(Xe, this)) l === e ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(u(In, this)), r.ondiscard(u(Ln, this));
    } else
      A && (this.anchor = L), u(In, this).call(this, r);
  }
};
function ze(e, t, r = !1) {
  var n;
  A && (n = L, vn());
  var i = new gu(e), s = r ? fn : 0;
  function a(l, o) {
    if (A) {
      var d = vi(n);
      if (l !== parseInt(d.substring(1))) {
        var h = Hr();
        we(h), i.anchor = h, Se(!1), i.ensure(l, o), Se(!0);
        return;
      }
    }
    i.ensure(l, o);
  }
  pn(() => {
    var l = !1;
    t((o, d = 0) => {
      l = !0, a(d, o);
    }), l || a(-1, null);
  }, s);
}
var ds = [...` 	
\r\f \v\uFEFF`];
function wu(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r) {
    for (var i of Object.keys(r)) if (r[i]) n = n ? n + " " + i : i;
    else if (n.length)
      for (var s = i.length, a = 0; (a = n.indexOf(i, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || ds.includes(n[a - 1])) && (l === n.length || ds.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
      }
  }
  return n === "" ? null : n;
}
function mu(e, t) {
  return t;
}
function yu(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let h = t[a];
    nr(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var f = e.outrogroups;
          ri(e, on(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else n.push(h);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var o = r, d = oa(o);
      mi(d), Re(d, o), e.items.clear();
    }
    ri(e, t, !l);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const h of n) s.pending.delete(h);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function Wa(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function ri(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Wa(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= Mt;
      const a = jt();
      Ti(s, a), s !== e.effect.last && (Me(e, s.prev, s.next), Me(e, e.effect.last, s), Me(e, s, null));
    } else de(t[i], r);
  }
}
function bu(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var hs = /* @__PURE__ */ new WeakMap(), _s = {};
function ps() {
  var e = hs.get(m ?? _s);
  if (e) return e;
  var t = qt();
  if (m) {
    var r = jt();
    Re(r, t);
  }
  return hs.set(m ?? _s, t), t;
}
function ni(e, t, r, n, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, d = m;
  if (o) {
    var h = e;
    a = A ? we(/* @__PURE__ */ nt(h)) : Re(h, qt());
  }
  A && vn();
  var f = null, _ = /* @__PURE__ */ Hs(() => {
    var S = r();
    return Cs(S) ? S : S == null ? [] : on(S);
  }), c = /* @__PURE__ */ new Map(), p = !0;
  function b(S) {
    if ((w.effect.f & 16384) === 0) {
      var $ = G ? it(d) : null;
      try {
        w.pending.delete(S);
        var z = g(_);
        w.fallback = f, ku(w, z, a, t, n), f !== null && (z.length === 0 ? (f.f & 33554432) === 0 ? en(f) : (f.f ^= Mt, hr(f, null, a)) : nr(f, () => {
          f = null;
        }));
      } finally {
        G && st($);
      }
      y();
    }
  }
  function v(S) {
    w.pending.delete(S), (w.effect.f & 16384) === 0 && y();
  }
  function y() {
    for (var S, $ = w.effect.last; $ !== null; ) {
      var z = $.prev;
      if (($.f & 32) !== 0 && $ !== f) {
        if (($.f & 33554432) === 0) break;
        S ?? (S = Wa(w)), !S.has($) && !bu(w, $) && de($);
      }
      $ = z;
    }
  }
  var w = {
    effect: pn(() => {
      var S = g(_), $ = S.length;
      let z = !1;
      A && vi(a) === "[!" != ($ === 0) && (a = Hr(), we(a), Se(!1), z = !0);
      for (var V = /* @__PURE__ */ new Set(), j = E, J = ia(), Y = 0; Y < $; Y += 1) {
        A && Ge(L) === 8 && Dt(L) === "]" && (a = L, z = !0, Se(!1));
        var he = S[Y], X = n(he, Y);
        if (0)
          var xe;
        var Z = p ? null : l.get(X);
        Z ? (Z.v && Zr(Z.v, he), Z.i && Zr(Z.i, Y), J && j.unskip_effect(Z.e)) : (Z = $u(l, p ? a : ps(), he, X, Y, i, t, r), p || (Z.e.f |= Mt, J && j.unskip_new_effect(Z.e)), l.set(X, Z)), V.add(X);
      }
      if ($ === 0 && s && !f && (p ? f = be(() => s(a)) : (f = be(() => s(ps())), f.f |= Mt, J && j.unskip_new_effect(f))), J && f !== null && ($ === 0 ? j.unskip_effect(f) : j.skip_effect(f)), $ > V.size && Cl("", "", ""), A && $ > 0 && we(Hr()), !p)
        if (c.set(j, V), J) {
          for (const [lt, ot] of l) V.has(lt) || j.skip_effect(ot.e);
          j.oncommit(b), j.ondiscard(v);
        } else b(j);
      z && Se(!0), g(_);
    }),
    flags: t,
    items: l,
    pending: c,
    outrogroups: null,
    fallback: f
  };
  p = !1, A && (a = L);
}
function cr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function ku(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, l = e.items, o = cr(e.effect.first), d, h = null, f, _ = [], c = [], p, b, v, y;
  if (s) for (y = 0; y < a; y += 1)
    p = t[y], b = i(p, y), v = l.get(b).e, (v.f & 33554432) === 0 && (v.nodes?.a?.measure(), (f ?? (f = /* @__PURE__ */ new Set())).add(v));
  for (y = 0; y < a; y += 1) {
    if (p = t[y], b = i(p, y), v = l.get(b).e, e.outrogroups !== null) for (const X of e.outrogroups)
      X.pending.delete(v), X.done.delete(v);
    if ((v.f & 8192) !== 0 && (en(v), s && (v.nodes?.a?.unfix(), (f ?? (f = /* @__PURE__ */ new Set())).delete(v))), (v.f & 33554432) !== 0)
      if (v.f ^= Mt, v === o) hr(v, null, r);
      else {
        var w = h ? h.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Me(e, h, v), Me(e, v, w), hr(v, w, r), h = v, _ = [], c = [], o = cr(h.next);
        continue;
      }
    if (v !== o) {
      if (d !== void 0 && d.has(v)) {
        if (_.length < c.length) {
          var S = c[0], $;
          h = S.prev;
          var z = _[0], V = _[_.length - 1];
          for ($ = 0; $ < _.length; $ += 1) hr(_[$], S, r);
          for ($ = 0; $ < c.length; $ += 1) d.delete(c[$]);
          Me(e, z.prev, V.next), Me(e, h, z), Me(e, V, S), o = S, h = V, y -= 1, _ = [], c = [];
        } else
          d.delete(v), hr(v, o, r), Me(e, v.prev, v.next), Me(e, v, h === null ? e.effect.first : h.next), Me(e, h, v), h = v;
        continue;
      }
      for (_ = [], c = []; o !== null && o !== v; )
        (d ?? (d = /* @__PURE__ */ new Set())).add(o), c.push(o), o = cr(o.next);
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && _.push(v), h = v, o = cr(v.next);
  }
  if (e.outrogroups !== null) {
    for (const X of e.outrogroups) X.pending.size === 0 && (ri(e, on(X.done)), e.outrogroups?.delete(X));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var j = [];
    if (d !== void 0)
      for (v of d) (v.f & 8192) === 0 && j.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && j.push(o), o = cr(o.next);
    var J = j.length;
    if (J > 0) {
      var Y = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (y = 0; y < J; y += 1) {
          var he = j[y].nodes?.a;
          he?.measure(), he?.capture_size();
        }
        for (y = 0; y < J; y += 1) j[y].nodes?.a?.set_position();
        for (y = 0; y < J; y += 1) j[y].nodes?.a?.set_transform();
      }
      yu(e, j, Y);
    }
  }
  s && wt(() => {
    if (f !== void 0)
      for (v of f) v.nodes?.a?.apply();
  });
}
function $u(e, t, r, n, i, s, a, l) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ wi(r, !1, !1) : br(r) : null, d = (a & 2) !== 0 ? br(i) : null;
  return {
    v: o,
    i: d,
    e: be(() => (s(t, o ?? r, d ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function hr(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Ue(n);
      if (zt(s, n), n === i) return;
      n = a;
    }
}
function Me(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function St(e, t, r, n, i, s) {
  var a = e[Fn];
  if (A || a !== r || a === void 0 || G && m !== null) {
    var l = wu(r, n, s);
    (!A || l !== $i(e, "class")) && (l == null ? fa(e, "class") : t ? e.className = l : aa(e, "class", l)), e[Fn] = r;
  } else if (s && i !== s) for (var o in s) {
    var d = !!s[o];
    (i == null || d !== !!i[o]) && Mo(e, o, d);
  }
  return s;
}
var Su = /* @__PURE__ */ Symbol("is custom element"), Eu = /* @__PURE__ */ Symbol("is html"), xu = Tl ? "link" : "LINK";
function an(e) {
  if (A) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, is(e, "value")) {
          var n = e.value;
          Rt(e, "value", null), e.value = n;
        }
        if (is(e, "checked")) {
          var i = e.checked;
          Rt(e, "checked", null), e.checked = i;
        }
      }
    };
    e[_r] = r, wt(r), ga();
  }
}
function gs(e, t) {
  var r = Ri(e);
  r.value === (r.value = t ?? void 0) || m == null && typeof t == "string" && e.value === t || $o(e, t);
}
function Tu(e, t) {
  var r = Ri(e);
  r.checked !== (r.checked = t ?? void 0) && So(e, t);
}
function Rt(e, t, r, n) {
  var i = Ri(e);
  if (A && (i[t] = $i(e, t), t === "src" || t === "srcset" || t === "href" && bi(e) === xu)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? fa(e, t) : typeof r != "string" && Au(e).has(t) ? e[t] = r : A && (typeof r == "number" || typeof r == "boolean") && s === String(r) || aa(e, t, r));
}
function Ri(e) {
  return e[Jn] ?? (e[Jn] = {
    [Su]: bi(e).includes("-"),
    [Eu]: m == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  });
}
var ws = /* @__PURE__ */ new Map(), Mu = /* @__PURE__ */ new Set();
function Au(e) {
  if (m) return Mu;
  var t = $i(e, "is"), r = t || bi(e), n = ws.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && ws.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = pl(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    s = Os(s);
  }
  return n;
}
function za(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Do(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = qn(e) ? jn(s) : s, r(s), E !== null && n.add(E), await Zo(), s !== (s = t())) {
      var a = e.selectionStart, l = e.selectionEnd, o = e.value.length;
      if (e.value = s ?? "", l !== null) {
        var d = e.value.length;
        a === l && l === o && d > o ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = a, e.selectionEnd = Math.min(l, d));
      }
    }
  }), (A && e.defaultValue !== e.value || yn(t) == null && e.value) && (r(qn(e) ? jn(e.value) : e.value), E !== null && n.add(E)), Ei(() => {
    var i = t();
    e === document.activeElement && n.has(re) || qn(e) && i === jn(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function qn(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function jn(e) {
  return e === "" ? null : +e;
}
var Da, Kt = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ new WeakMap(), Wn = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakSet(), Ba = class {
  constructor(e) {
    _i(this, ms), C(this, Kt, /* @__PURE__ */ new WeakMap()), C(this, ln, void 0), C(this, Wn, void 0), I(Wn, this, e);
  }
  observe(e, t) {
    var r = u(Kt, this).get(e) || /* @__PURE__ */ new Set();
    return r.add(t), u(Kt, this).set(e, r), k(ms, this, Pu).call(this).observe(e, u(Wn, this)), () => {
      var n = u(Kt, this).get(e);
      n.delete(t), n.size === 0 && (u(Kt, this).delete(e), u(ln, this).unobserve(e));
    };
  }
};
Da = Ba;
function Pu() {
  return u(ln, this) ?? I(ln, this, new ResizeObserver((e) => {
    for (var t of e) {
      Da.entries.set(t.target, t);
      for (var r of u(Kt, this).get(t.target) || []) r(t);
    }
  }));
}
R(Ba, "entries", /* @__PURE__ */ new WeakMap());
function zn(e, t) {
  return e === t || e?.[qr] === t;
}
function kn(e = hi(), t, r, n) {
  var i = ie.r, s = N;
  return Io(() => {
    var a, l;
    return Ei(() => {
      a = l, l = n?.() || [], yn(() => {
        zn(r(...l), e) || (t(e, ...l), a && zn(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const d = () => {
        l && zn(r(...l), e) && t(null, ...l);
      }, h = o.teardown;
      o.teardown = () => {
        d(), h?.();
      };
    };
  }), e;
}
function Ja(e, t, r) {
  if (e == null)
    return t(void 0), r && r(void 0), Tt;
  const n = yn(() => e.subscribe(t, r));
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
var Ft = [];
function Cu(e, t = Tt) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function i(l) {
    if (qs(e, l) && (e = l, r)) {
      const o = !Ft.length;
      for (const d of n)
        d[1](), Ft.push(d, e);
      if (o) {
        for (let d = 0; d < Ft.length; d += 2) Ft[d][0](Ft[d + 1]);
        Ft.length = 0;
      }
    }
  }
  function s(l) {
    i(l(e));
  }
  function a(l, o = Tt) {
    const d = [l, o];
    return n.add(d), n.size === 1 && (r = t(i, s) || Tt), l(e), () => {
      n.delete(d), n.size === 0 && r && (r(), r = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: a
  };
}
function Ou(e) {
  let t;
  return Ja(e, (r) => t = r)(), t;
}
var ii = /* @__PURE__ */ Symbol("unmounted");
function Nu(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ wi(void 0),
    unsubscribe: Tt
  });
  if (n.store !== e && !(ii in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = Tt;
    else {
      var i = !0;
      n.unsubscribe = Ja(e, (s) => {
        i ? n.source.v = s : M(n.source, s);
      }), i = !1;
    }
  return e && ii in r ? Ou(e) : g(n.source);
}
function Ru() {
  const e = {};
  function t() {
    Si(() => {
      for (var r in e) e[r].unsubscribe();
      un(e, ii, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Iu(e) {
  return new Lu(e);
}
var bt = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), Lu = class {
  constructor(e) {
    C(this, bt, void 0), C(this, qe, void 0);
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var l = /* @__PURE__ */ wi(a, !1, !1);
      return t.set(s, l), l;
    };
    const n = new Proxy({
      ...e.props || {},
      $$events: {}
    }, {
      get(s, a) {
        return g(t.get(a) ?? r(a, Reflect.get(s, a)));
      },
      has(s, a) {
        return a === Sl ? !0 : (g(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, l) {
        return M(t.get(a) ?? r(a, l), l), Reflect.set(s, a, l);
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
    I(qe, this, e.hydrate ? _u(e.component, i) : Ar(e.component, i)), !q && (!e?.props?.$$host || e.sync === !1) && gi(), I(bt, this, n.$$events);
    for (const s of Object.keys(u(qe, this)))
      s === "$set" || s === "$destroy" || s === "$on" || un(this, s, {
        get() {
          return u(qe, this)[s];
        },
        set(a) {
          u(qe, this)[s] = a;
        },
        enumerable: !0
      });
    u(qe, this).$set = (s) => {
      Object.assign(n, s);
    }, u(qe, this).$destroy = () => {
      pu(u(qe, this));
    };
  }
  $set(e) {
    u(qe, this).$set(e);
  }
  $on(e, t) {
    u(bt, this)[e] = u(bt, this)[e] || [];
    const r = (...n) => t.call(this, ...n);
    return u(bt, this)[e].push(r), () => {
      u(bt, this)[e] = u(bt, this)[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    u(qe, this).$destroy();
  }
}, qu;
typeof HTMLElement == "function" && (qu = class extends HTMLElement {
  constructor(e, t, r) {
    super(), R(this, "$$ctor", void 0), R(this, "$$s", void 0), R(this, "$$c", void 0), R(this, "$$cn", !1), R(this, "$$d", {}), R(this, "$$r", !1), R(this, "$$p_d", {}), R(this, "$$l", {}), R(this, "$$l_u", /* @__PURE__ */ new Map()), R(this, "$$me", void 0), R(this, "$$shadowRoot", null), this.$$ctor = e, this.$$s = t, r && (this.$$shadowRoot = this.attachShadow(r));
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
          const s = sa("slot");
          n !== "default" && (s.name = n), K(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = ju(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Dn(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = Iu({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = No(() => {
        Ei(() => {
          this.$$r = !0;
          for (const n of Ki(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Dn(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Dn(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Ki(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Dn(e, t, r, n) {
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
function ju(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
go();
if (typeof window < "u") {
  var ys, bs;
  ((ys = (bs = globalThis).__svelte ?? (bs.__svelte = {})).v ?? (ys.v = /* @__PURE__ */ new Set())).add("5");
}
var ks = (e) => document.querySelector(e)?.click(), Wu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, $s = [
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
    run: () => Wu("#toggle-search")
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
    run: () => ks("#btn-migrate-sqlite")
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
    run: () => ks("#tts-open-btn")
  },
  {
    id: "toggle-side-panel",
    title: "Mở/đóng Panel Ghi chú nhanh",
    hint: "Multi-pane",
    keywords: "panel ghi chú notes multi pane bảng phụ",
    run: () => window.JarvisUI?.toggleRightPanel?.()
  },
  {
    id: "toggle-agent-mode",
    title: "Bật/Tắt Agent mode (chat thật)",
    hint: "/agent",
    keywords: "agent mode tool tự động agent loop mcp tính toán",
    run: () => {
      const e = window.JarvisAgentChat, t = !!e?.isEnabled?.();
      e?.setEnabled?.(!t), window.showToast?.(t ? "🤖 Agent mode: TẮT" : "🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.", "info");
    }
  }
];
function zu(e) {
  const t = e.trim().toLowerCase();
  return t ? $s.filter((r) => `${r.title} ${r.keywords ?? ""}`.toLowerCase().includes(t)) : $s;
}
var Du = /* @__PURE__ */ ae('<span class="cp-hint svelte-43etrz"> </span>'), Bu = /* @__PURE__ */ ae('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Ju = /* @__PURE__ */ ae('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Fu = /* @__PURE__ */ ae('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Hu(e, t) {
  xr(t, !0);
  let r = /* @__PURE__ */ Q(!1), n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(0), s = /* @__PURE__ */ Q(void 0);
  const a = /* @__PURE__ */ At(() => zu(g(n)));
  function l() {
    M(r, !0), M(n, ""), M(i, 0), queueMicrotask(() => g(s)?.focus());
  }
  function o() {
    M(r, !1);
  }
  function d(p) {
    const b = g(a)[p];
    if (b) {
      o();
      try {
        b.run();
      } catch (v) {
        console.warn("[CommandPalette] command failed:", v);
      }
    }
  }
  function h(p) {
    if ((p.ctrlKey || p.metaKey) && (p.key === "k" || p.key === "K")) {
      p.preventDefault(), g(r) ? o() : l();
      return;
    }
    g(r) && (p.key === "Escape" ? (p.preventDefault(), o()) : p.key === "ArrowDown" ? (p.preventDefault(), M(i, (g(i) + 1) % Math.max(g(a).length, 1))) : p.key === "ArrowUp" ? (p.preventDefault(), M(i, (g(i) - 1 + Math.max(g(a).length, 1)) % Math.max(g(a).length, 1))) : p.key === "Enter" && (p.preventDefault(), d(g(i))));
  }
  pt(() => (window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h)));
  var f = Ra(), _ = _n(f), c = (p) => {
    var b = Fu(), v = B(b), y = W(v, 2), w = B(y);
    an(w), kn(w, ($) => M(s, $), () => g(s));
    var S = W(w, 2);
    ni(S, 23, () => g(a), ($) => $.id, ($, z, V) => {
      var j = Bu(), J = B(j);
      let Y;
      var he = B(J), X = ht(he, !0), xe = W(he, 2), Z = (lt) => {
        var ot = Du(), Pr = ht(ot, !0);
        We(() => Te(Pr, g(z).keywords)), K(lt, ot);
      };
      ze(xe, (lt) => {
        g(z).keywords && lt(Z);
      }), D(J), D(j), We(() => {
        Y = St(J, 1, "cp-item svelte-43etrz", null, Y, { active: g(V) === g(i) }), Rt(J, "aria-selected", g(V) === g(i)), Te(X, g(z).title);
      }), su("mouseenter", J, () => M(i, g(V), !0)), H("click", J, () => d(g(V))), K($, j);
    }, ($) => {
      var z = Ju();
      K($, z);
    }), D(S), Zt(2), D(y), D(b), H("click", v, o), H("input", w, () => M(i, 0)), za(w, () => g(n), ($) => M(n, $)), K(p, b);
  };
  ze(_, (p) => {
    g(r) && p(c);
  }), K(e, f), Tr();
}
bn(["click", "input"]);
var Ii = Cu([]), Ku = 0;
function Ss(e, t, r) {
  return new Promise((n) => {
    Ii.update((i) => [...i, {
      id: ++Ku,
      type: e,
      message: t,
      defaultValue: r,
      resolve: n
    }]);
  });
}
function Uu(e) {
  Ii.update((t) => {
    const [, ...r] = t, n = t[0];
    return n && n.resolve(e), r;
  });
}
var Gu = /* @__PURE__ */ ae('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Vu = /* @__PURE__ */ ae('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Yu(e, t) {
  xr(t, !0);
  const r = () => Nu(Ii, "$confirmQueue", n), [n, i] = Ru();
  let s = /* @__PURE__ */ Q(""), a = /* @__PURE__ */ Q(void 0);
  const l = /* @__PURE__ */ At(() => r()[0] ?? null), o = /* @__PURE__ */ At(() => g(l)?.type === "prompt");
  pt(() => {
    g(l) && g(l).type === "prompt" && (M(s, g(l).defaultValue ?? "", !0), queueMicrotask(() => {
      g(a)?.focus(), g(a)?.select();
    }));
  });
  function d(v) {
    Uu(v), M(s, "");
  }
  function h() {
    g(l) && d(g(o) ? g(s) : !0);
  }
  function f() {
    g(l) && d(g(o) ? null : !1);
  }
  function _(v) {
    v.key === "Enter" ? (v.preventDefault(), h()) : v.key === "Escape" && (v.preventDefault(), f());
  }
  var c = Ra(), p = _n(c), b = (v) => {
    var y = Vu(), w = B(y), S = W(w, 2), $ = B(S), z = ht($, !0), V = W($, 2), j = (X) => {
      var xe = Gu();
      an(xe), kn(xe, (Z) => M(a, Z), () => g(a)), za(xe, () => g(s), (Z) => M(s, Z)), K(X, xe);
    };
    ze(V, (X) => {
      g(o) && X(j);
    });
    var J = W(V, 2), Y = B(J), he = W(Y, 2);
    D(J), D(S), D(y), We(() => {
      Rt(y, "aria-label", g(l).message), Te(z, g(l).message);
    }), H("click", w, f), H("keydown", S, _), H("click", Y, f), H("click", he, h), K(v, y);
  };
  ze(p, (v) => {
    g(l) && v(b);
  }), K(e, c), Tr(), i();
}
bn(["click", "keydown"]);
var Xu = /* @__PURE__ */ ae("<!> <!> <!>", 1);
function Zu(e) {
  var t = Xu(), r = _n(t);
  var n = W(r, 2);
  Hu(n, {});
  var i = W(n, 2);
  Yu(i, {}), K(e, t);
}
var Li = "jarvis_agent_traces", qi = [
  Li,
  "jarvis_agent_trace",
  "jarvis_agentTrace",
  "jarvis_side_agent_trace",
  "jarvis_agent_trace_store"
];
var Qu = 2592e6, ef = /* @__PURE__ */ new Set([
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
]), tf = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi
];
function Ut(e) {
  let t = String(e ?? "");
  for (const r of tf)
    r.lastIndex = 0, t = t.replace(r, "[REDACTED]");
  return t;
}
function ji() {
  try {
    if (typeof localStorage < "u") return localStorage;
  } catch {
  }
  try {
    if (typeof window < "u" && window.localStorage) return window.localStorage;
  } catch {
  }
  return null;
}
function rf(e) {
  return ef.has(String(e || "").toLowerCase().replace(/-/g, ""));
}
function si(e, t = 0) {
  if (t > 8) return e;
  if (typeof e == "string") return Ut(e);
  if (Array.isArray(e)) return e.map((r) => si(r, t + 1));
  if (e && typeof e == "object") {
    const r = {};
    for (const [n, i] of Object.entries(e))
      rf(n) || (r[n] = si(i, t + 1));
    return r;
  }
  return e;
}
function nf(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {
    step: Ut(e.step == null ? "" : String(e.step)),
    ts: Number.isFinite(e.ts) ? e.ts : Date.now()
  };
  return e.tool != null && (t.tool = Ut(String(e.tool))), e.result != null && (t.result = Ut(String(e.result)).slice(0, 500)), typeof e.ok == "boolean" && (t.ok = e.ok), e.args != null && (t.args = si(e.args)), e.model != null && (t.model = Ut(String(e.model))), e.sessionId != null && (t.sessionId = Ut(String(e.sessionId))), t;
}
function sf(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Fa(e, t = Date.now()) {
  const r = t - Qu, n = e.filter(sf).map(nf).filter(Boolean).filter((i) => !Number.isFinite(i.ts) || i.ts >= r);
  return n.length <= 100 ? n : n.slice(n.length - 100);
}
function af() {
  const e = ji();
  if (!e) return [];
  for (const t of qi) try {
    const r = e.getItem(t);
    if (r == null) continue;
    let n;
    try {
      n = JSON.parse(r);
    } catch {
      continue;
    }
    if (!Array.isArray(n)) return [];
    const i = Fa(n);
    try {
      e.setItem(Li, JSON.stringify(i));
    } catch {
    }
    return i;
  } catch {
    return [];
  }
  return [];
}
function lf(e) {
  const t = ji(), r = Fa(Array.isArray(e) ? e : []);
  if (t) try {
    const n = JSON.stringify(r);
    t.setItem(Li, n);
    for (const i of qi) try {
      t.setItem(i, n);
    } catch {
    }
  } catch {
  }
  return r;
}
function of() {
  const e = ji();
  if (e) for (const t of qi) try {
    e.removeItem(t);
  } catch {
  }
  return [];
}
var ai = 280, li = 560, Ha = 360, Es = "jarvis_side_panel_width", xs = "jarvis_side_panel_open", oi = /* @__PURE__ */ new Set();
function uf(e, t, r, n) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= r && i <= n) return i;
  } catch {
  }
  return t;
}
function ff(e, t) {
  try {
    const r = localStorage.getItem(e);
    return r === null ? t : r === "true";
  } catch {
    return t;
  }
}
function cf() {
  const e = dt({
    rightPanelOpen: ff(xs, !1),
    rightPanelWidth: uf(Es, Ha, ai, li),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: af()
  }), t = () => {
    const n = { ...e };
    oi.forEach((i) => {
      try {
        i(n);
      } catch {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: n }));
  }, r = () => {
    try {
      localStorage.setItem(Es, String(e.rightPanelWidth)), localStorage.setItem(xs, String(e.rightPanelOpen));
    } catch {
    }
  };
  return {
    state: e,
    emit: t,
    persist: r,
    toggleRightPanel() {
      e.rightPanelOpen = !e.rightPanelOpen, r(), t();
    },
    setRightPanelOpen(n) {
      e.rightPanelOpen = !!n, r(), t();
    },
    setRightPanelWidth(n) {
      e.rightPanelWidth = Math.min(li, Math.max(ai, Math.round(n))), r(), t();
    },
    setPanelTab(n) {
      e.panelTab = n, t();
    },
    setComposerSending(n) {
      e.composerSending = !!n, t();
    },
    pushAgentTrace(n) {
      e.agentTrace.push(n);
      try {
        lf(e.agentTrace);
      } catch {
      }
      t();
    },
    clearAgentTrace() {
      e.agentTrace = [];
      try {
        of();
      } catch {
      }
      t();
    }
  };
}
var U = cf();
function Ka(e) {
  return oi.add(e), () => oi.delete(e);
}
function vf() {
  return { ...U.state };
}
var df = {
  min: ai,
  max: li,
  default: Ha
}, hf = /* @__PURE__ */ ae("<span>Dừng</span> 🛑", 1), _f = /* @__PURE__ */ ae('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), pf = /* @__PURE__ */ ae('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function gf(e, t) {
  xr(t, !0);
  let r = /* @__PURE__ */ Q(null), n = /* @__PURE__ */ At(() => U.state.composerSending);
  function i() {
    const v = g(r);
    v && (v.style.height = "auto", v.style.height = Math.min(v.scrollHeight, 150) + "px");
  }
  function s() {
    const v = g(r);
    if (v) {
      try {
        localStorage.setItem("jarvis_draft", v.value);
      } catch {
      }
      i(), window.updateTokenCount?.();
    }
  }
  function a(v) {
    const y = g(r);
    if (y && v.key === "Enter") {
      const w = y.value.trim();
      if (w.startsWith("/") && window.executeChatSlashCommand?.(w)) {
        v.preventDefault(), y.value = "", y.style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch {
        }
        window.updateTokenCount?.();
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
  pt(() => {
    if (g(r)) {
      try {
        g(r).value = localStorage.getItem("jarvis_draft") || "";
      } catch {
      }
      i(), window.updateTokenCount?.();
    }
  }), pt(() => {
    const v = (y) => {
      const w = y.detail;
      typeof w != "string" || !g(r) || (g(r).value = w, g(r).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), pt(() => {
    const v = () => {
      if (g(r)) {
        g(r).value = "", g(r).style.height = "auto";
        try {
          localStorage.removeItem("jarvis_draft");
        } catch {
        }
        window.updateTokenCount?.();
      }
    };
    return window.addEventListener("jarvis:composer-clear", v), () => window.removeEventListener("jarvis:composer-clear", v);
  });
  var d = pf(), h = B(d);
  kn(h, (v) => M(r, v), () => g(r));
  var f = W(h, 2);
  let _;
  var c = B(f), p = (v) => {
    var y = hf();
    Zt(), K(v, y);
  }, b = (v) => {
    var y = _f();
    Zt(2), K(v, y);
  };
  ze(c, (v) => {
    g(n) ? v(p) : v(b, -1);
  }), D(f), D(d), We(() => _ = St(f, 1, "svelte-1wgvafh", null, _, { "send-danger": g(n) })), H("input", h, s), H("keydown", h, a), H("click", f, l), K(e, d), Tr();
}
bn([
  "input",
  "keydown",
  "click"
]);
var wf = /* @__PURE__ */ ae('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú">🗑️</button></div></div>', 1), Ts = /* @__PURE__ */ ae("<li><code> </code> </li>"), mf = /* @__PURE__ */ ae('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), yf = /* @__PURE__ */ ae('<div class="agent-result"> </div>'), bf = /* @__PURE__ */ ae('<button class="link-btn">xoá</button>'), kf = /* @__PURE__ */ ae('<li class="muted">Chưa có bước nào.</li>'), $f = /* @__PURE__ */ ae(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), Sf = /* @__PURE__ */ ae('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel">×</button></div> <!></div>');
function Ef(e, t) {
  xr(t, !0);
  const r = "jarvis_side_notes";
  let n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null), a = /* @__PURE__ */ Q(dt([])), l = /* @__PURE__ */ Q("(12*8+5)/2"), o = /* @__PURE__ */ Q(0), d = /* @__PURE__ */ Q(""), h = /* @__PURE__ */ Q(!1);
  const f = /* @__PURE__ */ At(() => U.state.panelTab), _ = /* @__PURE__ */ At(() => U.state.agentTrace);
  pt(() => {
    const P = () => {
      try {
        M(h, !!window.JarvisAgentChat?.isEnabled?.());
      } catch {
        M(h, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function c(P) {
    const fe = P.currentTarget.checked;
    window.JarvisAgentChat?.setEnabled?.(fe), M(h, !!window.JarvisAgentChat?.isEnabled?.());
  }
  pt(() => {
    try {
      M(n, localStorage.getItem(r) || "", !0);
    } catch {
    }
  });
  const p = /* @__PURE__ */ At(() => g(n).trim() ? g(n).trim().split(/\s+/).length : 0);
  function b(P) {
    M(n, P.currentTarget.value, !0);
    try {
      localStorage.setItem(r, g(n));
    } catch {
    }
  }
  function v() {
    const P = g(n).trim();
    P && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: P }));
  }
  function y() {
    M(n, "");
    try {
      localStorage.removeItem(r);
    } catch {
    }
  }
  function w() {
    const P = window.JarvisAgent;
    if (!P) {
      M(a, [], !0), M(o, 0);
      return;
    }
    try {
      M(a, P.listTools?.() || [], !0), M(o, (P.mcpServers?.() || []).length, !0);
    } catch {
      M(a, [], !0), M(o, 0);
    }
  }
  pt(() => {
    g(f) === "agent" && w();
  });
  async function S() {
    const P = window.JarvisAgent;
    if (!P) {
      M(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    M(d, "…");
    const fe = await P.runTool("calculate", { expression: g(l) });
    M(d, fe.ok ? `= ${fe.result.value}` : `Lỗi: ${fe.error}`, !0), U.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: g(l) },
      result: g(d),
      ok: !!fe.ok
    });
  }
  function $() {
    U.clearAgentTrace();
  }
  function z(P) {
    P.preventDefault(), M(i, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function V(P) {
    if (!g(i) || !g(s)) return;
    const fe = g(s).parentElement;
    fe && U.setRightPanelWidth(fe.getBoundingClientRect().right - P.clientX);
  }
  function j(P) {
    M(i, !1), P.currentTarget.releasePointerCapture?.(P.pointerId);
  }
  var J = Sf();
  St(J, 1, "side-panel", null, {}, { open });
  var Y = B(J);
  let he;
  var X = W(Y, 2), xe = B(X), Z = B(xe);
  let lt;
  var ot = W(Z, 2);
  let Pr;
  D(xe);
  var el = W(xe, 2);
  D(X);
  var tl = W(X, 2), rl = (P) => {
    var fe = wf(), ut = _n(fe);
    zo(ut);
    var ir = W(ut, 2), Bt = B(ir), sr = ht(Bt), ar = W(Bt, 2), Cr = B(ar), Or = W(Cr, 2);
    D(ar), D(ir), We(() => {
      gs(ut, g(n)), Te(sr, `${g(p) ?? ""} từ`);
    }), H("input", ut, b), H("click", Cr, v), H("click", Or, y), K(P, fe);
  }, nl = (P) => {
    var fe = $f(), ut = B(fe), ir = B(ut), Bt = B(ir);
    an(Bt), Zt(2), D(ir), Zt(2), D(ut);
    var sr = W(ut, 2), ar = B(sr), Cr = ht(ar), Or = W(ar, 2), Di = B(Or);
    ni(Di, 17, () => g(a), (F) => F.name, (F, le) => {
      var Le = Ts(), or = B(Le), Nr = ht(or, !0), xn = W(or);
      D(Le), We(() => {
        Te(Nr, g(le).name), Te(xn, ` — ${g(le).description ?? ""}`);
      }), K(F, Le);
    });
    var il = W(Di, 2), sl = (F) => {
      var le = mf();
      K(F, le);
    };
    ze(il, (F) => {
      g(a).length === 0 && F(sl);
    }), D(Or), D(sr);
    var $n = W(sr, 2), Sn = W(B($n), 2), lr = B(Sn);
    an(lr);
    var al = W(lr, 2);
    D(Sn);
    var ll = W(Sn, 2), ol = (F) => {
      var le = yf(), Le = ht(le, !0);
      We(() => Te(Le, g(d))), K(F, le);
    };
    ze(ll, (F) => {
      g(d) && F(ol);
    }), D($n);
    var Bi = W($n, 2), En = B(Bi), Ji = B(En), ul = W(Ji), fl = (F) => {
      var le = bf();
      H("click", le, $), K(F, le);
    };
    ze(ul, (F) => {
      g(_).length && F(fl);
    }), D(En);
    var Fi = W(En, 2), Hi = B(Fi);
    ni(Hi, 17, () => g(_), mu, (F, le) => {
      var Le = Ts();
      let or;
      var Nr = B(Le), xn = ht(Nr, !0), dl = W(Nr);
      D(Le), We((hl) => {
        or = St(Le, 1, "", null, or, { err: g(le).ok === !1 }), Te(xn, g(le).tool || g(le).step), Te(dl, ` → ${hl ?? ""}`);
      }, [() => String(g(le).result).slice(0, 120)]), K(F, Le);
    });
    var cl = W(Hi, 2), vl = (F) => {
      var le = kf();
      K(F, le);
    };
    ze(cl, (F) => {
      g(_).length === 0 && F(vl);
    }), D(Fi), D(Bi), D(fe), We(() => {
      Tu(Bt, g(h)), Te(Cr, `Tool đã đăng ký (${g(a).length ?? ""}) · MCP server: ${g(o) ?? ""}`), gs(lr, g(l)), Te(Ji, `Trace (${g(_).length ?? ""}) `);
    }), H("change", Bt, c), H("input", lr, (F) => M(l, F.currentTarget.value, !0)), H("keydown", lr, (F) => F.key === "Enter" && S()), H("click", al, S), K(P, fe);
  };
  ze(tl, (P) => {
    g(f) === "notes" ? P(rl) : P(nl, -1);
  }), D(J), kn(J, (P) => M(s, P), () => g(s)), We(() => {
    he = St(Y, 1, "panel-resize-handle", null, he, { dragging: g(i) }), Rt(Y, "title", `Kéo để đổi cỡ panel (hẹp nhất ${df.min ?? ""}px)`), lt = St(Z, 1, "panel-tab", null, lt, { active: g(f) === "notes" }), Rt(Z, "aria-selected", g(f) === "notes"), Pr = St(ot, 1, "panel-tab", null, Pr, { active: g(f) === "agent" }), Rt(ot, "aria-selected", g(f) === "agent");
  }), H("pointerdown", Y, z), H("pointermove", Y, V), H("pointerup", Y, j), H("click", Z, () => U.setPanelTab("notes")), H("click", ot, () => U.setPanelTab("agent")), H("click", el, () => U.setRightPanelOpen(!1)), K(e, J), Tr();
}
bn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "change",
  "keydown"
]);
var Ua = class {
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
  async execute(e, t = {}, { timeoutMs: r = 15e3 } = {}) {
    const n = this.tools.get(e);
    if (!n) return {
      ok: !1,
      error: `Tool không tồn tại: ${e}`
    };
    const i = Array.isArray(n.parameters?.required) ? n.parameters.required : [];
    for (const o of i) if (t == null || t[o] === void 0) return {
      ok: !1,
      error: `Tool ${e}: thiếu tham số bắt buộc '${o}'`
    };
    const s = Promise.resolve().then(() => n.handler(t)).then((o) => ({
      ok: !0,
      result: o
    })).catch((o) => ({
      ok: !1,
      error: String(o?.message || o)
    }));
    if (!r) return s;
    let a;
    const l = new Promise((o) => {
      a = setTimeout(() => o({
        ok: !1,
        error: `Tool ${e}: timeout ${r}ms`
      }), r);
    });
    try {
      return await Promise.race([s, l]);
    } finally {
      clearTimeout(a);
    }
  }
};
function xf(e) {
  const t = [], r = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let n;
  for (; n = r.exec(e); ) t.push(n[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Ga(e) {
  const t = xf(String(e));
  let r = 0;
  const n = () => t[r], i = () => t[r++];
  function s() {
    const f = n();
    if (f === "(") {
      i();
      const c = d();
      if (i() !== ")") throw new Error("Thiếu đóng ngoặc");
      return c;
    }
    if (f === void 0 || !/^[0-9.]+$/.test(f)) throw new Error(`Token lạ: ${f}`);
    i();
    const _ = Number(f);
    if (!Number.isFinite(_)) throw new Error("Số không hợp lệ");
    return _;
  }
  function a() {
    return n() === "-" ? (i(), -a()) : n() === "+" ? (i(), a()) : l();
  }
  function l() {
    const f = s();
    return n() === "^" ? (i(), Math.pow(f, a())) : f;
  }
  function o() {
    let f = a();
    for (; n() === "*" || n() === "/" || n() === "%"; ) {
      const _ = i(), c = a();
      _ === "*" ? f *= c : _ === "/" ? f /= c : f %= c;
    }
    return f;
  }
  function d() {
    let f = o();
    for (; n() === "+" || n() === "-"; ) {
      const _ = i(), c = o();
      f = _ === "+" ? f + c : f - c;
    }
    return f;
  }
  const h = d();
  if (r < t.length) throw new Error("Biểu thức còn dư");
  return h;
}
function Va(e = {}) {
  const t = new Ua();
  return t.register({
    name: "get_current_time",
    description: "Lấy thời gian hiện tại (ISO + giờ Việt Nam).",
    parameters: {
      type: "object",
      properties: {},
      required: []
    },
    handler: () => {
      const r = /* @__PURE__ */ new Date();
      return {
        iso: r.toISOString(),
        vn: r.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
        epochMs: r.getTime()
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
    handler: ({ expression: r }) => ({
      expression: r,
      value: Ga(r)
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
    handler: async ({ query: r, topK: n = 4 }) => typeof e.ragSearch != "function" ? { error: "RAG search chưa sẵn sàng (module rag chưa nạp)" } : (await e.ragSearch(r, { topK: n }) || []).map((i) => ({
      text: i.item?.text || "",
      title: i.item?.title || i.item?.docName || "",
      similarity: i.similarity ?? i.finalScore
    }))
  }), t.register({
    name: "mcp_list_tools",
    description: "Liệt kê tool của các MCP server đã cấu hình.",
    parameters: {
      type: "object",
      properties: {},
      required: []
    },
    handler: async () => typeof e.mcp?.list != "function" ? { error: "Chưa cấu hình MCP server" } : e.mcp.list()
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
    handler: async ({ name: r, arguments: n = {} }) => typeof e.mcp?.call != "function" ? { error: "Chưa cấu hình MCP server" } : e.mcp.call(r, n)
  }), t;
}
typeof window < "u" && (window.JarvisToolRegistry = {
  ToolRegistry: Ua,
  createDefaultRegistry: Va,
  safeCalc: Ga
});
function Wi(e = []) {
  const t = e.map((r) => `- ${r.name}: ${r.description || "(không mô tả)"} Tham số: ${JSON.stringify(r.parameters || {})}`);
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
function Ya(e) {
  if (!e) return null;
  let t = String(e).trim();
  const r = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  r && (t = r[1].trim());
  const n = (l) => {
    try {
      return JSON.parse(l);
    } catch {
      return null;
    }
  };
  let i = n(t);
  if (!i) {
    const l = t.indexOf("{"), o = t.lastIndexOf("}");
    l >= 0 && o > l && (i = n(t.slice(l, o + 1)));
  }
  if (!i || typeof i != "object") return null;
  const s = i.action === "final" || i.action === "tool" ? i.action : void 0, a = i.name || i.tool;
  return !s && !a && !i.answer ? null : {
    action: s,
    name: a,
    arguments: i.arguments || i.args || i.input || {},
    answer: i.answer ?? i.response
  };
}
async function Xa(e = {}) {
  const { goal: t, llm: r, registry: n, maxSteps: i = 5, onStep: s, systemPrompt: a, history: l = [] } = e;
  if (!t || typeof t != "string") return {
    done: !1,
    answer: "Thiếu goal",
    steps: []
  };
  if (typeof r != "function") return {
    done: !1,
    answer: "Thiếu hàm llm (chưa tiêm provider)",
    steps: []
  };
  if (!n || typeof n.execute != "function") return {
    done: !1,
    answer: "Thiếu tool registry",
    steps: []
  };
  const o = typeof n.list == "function" ? n.list() : [], d = a || Wi(o), h = [];
  let f = [
    ...l,
    `Nhiệm vụ: ${t}`,
    "Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):"
  ].join(`
`), _ = 0;
  for (let c = 1; c <= Math.max(1, i); c++) {
    const p = `${d}

${f}`;
    let b;
    try {
      b = await r(p);
    } catch ($) {
      return h.push({
        step: c,
        tool: null,
        ok: !1,
        result: `LLM lỗi: ${$?.message || $}`
      }), s?.(h[h.length - 1], { goal: t }), {
        done: !1,
        answer: "LLM lỗi",
        steps: h
      };
    }
    const v = Ya(b);
    if (!v) {
      if (_++, f += `
(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`, _ >= 2) return {
        done: !1,
        answer: "LLM không trả JSON hợp lệ sau khi nhắc nhở",
        steps: h,
        rawReply: b
      };
      continue;
    }
    if (v.action === "final" || v.action !== "tool" && v.answer) {
      const $ = v.answer ?? "";
      return h.push({
        step: c,
        tool: null,
        ok: !0,
        result: $,
        final: !0
      }), s?.(h[h.length - 1], { goal: t }), {
        done: !0,
        answer: $,
        steps: h
      };
    }
    const y = v.name;
    if (!y) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: h
    };
    const w = await n.execute(y, v.arguments || {});
    _ = w.ok ? 0 : _ + 1;
    const S = {
      step: c,
      tool: y,
      args: v.arguments || {},
      ok: !!w.ok,
      result: w.ok ? w.result : w.error
    };
    if (h.push(S), s?.(S, { goal: t }), f += `
Kết quả công cụ [${y}]: ${JSON.stringify(w).slice(0, 4e3)}`, _ >= 3) return {
      done: !1,
      answer: "3 công cụ lỗi liên tiếp, dừng sớm",
      steps: h
    };
  }
  return {
    done: !1,
    answer: `Vượt quá ${i} bước mà chưa kết luận`,
    steps: h
  };
}
typeof window < "u" && (window.JarvisAgent = {
  buildSystemPrompt: Wi,
  extractJsonAction: Ya,
  runAgent: Xa
});
var Za = "jarvis_mcp_servers";
function zi() {
  try {
    const e = localStorage.getItem(Za), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((r) => r && r.url) : [];
  } catch {
    return [];
  }
}
function Qa(e) {
  try {
    return localStorage.setItem(Za, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch {
    return !1;
  }
}
function Tf(e = {}) {
  const { getClient: t } = e, r = zi();
  if (!r.length) return null;
  const n = r.map((i) => {
    const s = t ? t(i) : new window.McpClient(i);
    return {
      name: i.name || i.url,
      client: s
    };
  });
  return {
    list: async () => {
      const i = [];
      for (const { name: s, client: a } of n) try {
        (await a.listTools() || []).forEach((l) => i.push({
          server: s,
          ...l
        }));
      } catch (l) {
        i.push({
          server: s,
          error: String(l?.message || l)
        });
      }
      return i;
    },
    call: async (i, s) => {
      let a;
      for (const { client: l } of n) try {
        return await l.callTool(i, s);
      } catch (o) {
        a = o;
      }
      throw a || /* @__PURE__ */ new Error(`MCP: không gọi được tool ${i}`);
    }
  };
}
typeof window < "u" && (window.JarvisMcpTools = {
  loadMcpServers: zi,
  saveMcpServers: Qa,
  createMcpHandlers: Tf
});
function Ms(e) {
  const t = e ?? document.getElementById("svelte-root");
  return t ? Ar(Zu, { target: t }) : null;
}
function As(e) {
  const t = e ?? document.getElementById("composer-root");
  return t ? Ar(gf, { target: t }) : null;
}
function Ps(e) {
  const t = e ?? document.getElementById("side-panel-root");
  if (!t) return null;
  const r = Ar(Ef, { target: t }), n = () => {
    t.style.setProperty("--panel-width", U.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", U.state.rightPanelOpen), t.setAttribute("aria-hidden", U.state.rightPanelOpen ? "false" : "true");
  };
  return n(), Ka(n), r;
}
if (typeof window < "u") {
  let r = function() {
    const n = document.getElementById("btn-toggle-side-panel");
    if (!n) return;
    const i = () => {
      const s = U.state.rightPanelOpen;
      n.setAttribute("aria-pressed", s ? "true" : "false"), n.classList.toggle("active", s);
    };
    n.addEventListener("click", () => U.toggleRightPanel()), Ka(i), i();
  };
  window.appConfirm = (n) => Ss("confirm", String(n ?? "")).then((i) => i === !0), window.appPrompt = (n, i) => Ss("prompt", String(n ?? ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => U.toggleRightPanel(),
    setRightPanelOpen: (n) => U.setRightPanelOpen(n),
    setRightPanelWidth: (n) => U.setRightPanelWidth(n),
    setPanelTab: (n) => U.setPanelTab(n),
    setComposerSending: (n) => U.setComposerSending(n),
    pushAgentTrace: (n) => U.pushAgentTrace(n),
    clearAgentTrace: () => U.clearAgentTrace(),
    getSnapshot: () => vf()
  }, window.mountJarvisIsland = Ms, window.mountJarvisComposer = As, window.mountJarvisSidePanel = Ps;
  const e = Va({
    ragSearch: (n, i) => window.JarvisRAG?.searchSimilar?.(n, i) ?? Promise.resolve([]),
    mcp: {
      list: async () => {
        const n = window.JarvisMcpTools?.createMcpHandlers();
        return n ? n.list() : { error: "Chưa cấu hình MCP server" };
      },
      call: (n, i) => {
        const s = window.JarvisMcpTools?.createMcpHandlers();
        return s ? s.call(n, i) : Promise.resolve({ error: "Chưa cấu hình MCP server" });
      }
    }
  });
  window.JarvisAgent = {
    listTools: () => e.list(),
    runTool: (n, i) => e.execute(n, i),
    runAgent: (n) => Xa({
      registry: e,
      ...n
    }),
    systemPrompt: () => Wi(e.list()),
    mcpServers: () => zi(),
    setMcpServers: (n) => Qa(n)
  };
  const t = () => {
    document.getElementById("svelte-root") && Ms(), document.getElementById("composer-root") && As(), document.getElementById("side-panel-root") && Ps(), r();
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  As as mountJarvisComposer,
  Ms as mountJarvisIsland,
  Ps as mountJarvisSidePanel
};
