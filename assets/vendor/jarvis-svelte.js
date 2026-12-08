var xs = Array.isArray, ul = Array.prototype.indexOf, er = Array.prototype.includes, ln = Array.from, zi = Object.keys, on = Object.defineProperty, $t = Object.getOwnPropertyDescriptor, fl = Object.getOwnPropertyDescriptors, cl = Object.prototype, vl = Array.prototype, Ts = Object.getPrototypeOf, Bi = Object.isExtensible, Mt = () => {
};
function dl(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function Ms() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
function wr(e) {
  "@babel/helpers - typeof";
  return wr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wr(e);
}
function hl(e, t) {
  if (wr(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (wr(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function _l(e) {
  var t = hl(e, "string");
  return wr(t) == "symbol" ? t : t + "";
}
function R(e, t, r) {
  return (t = _l(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var _f = 1 << 24, He = 1024, Fe = 2048, ve = 4096, li = 8192, As = 16384, oi = 32768, zn = 1 << 25, un = 65536, pf = 1 << 17, gf = 1 << 18, tr = 1 << 19, pl = 1 << 20, At = 1 << 25, Ji = 1 << 21, ui = 1 << 22, Lt = 1 << 23, gl = 1 << 27, Wt = 1 << 26, qr = /* @__PURE__ */ Symbol("$state"), Ps = /* @__PURE__ */ Symbol("component"), wl = /* @__PURE__ */ Symbol("legacy props"), ml = /* @__PURE__ */ Symbol("proxy path"), Bn = /* @__PURE__ */ Symbol("attributes"), Jn = /* @__PURE__ */ Symbol("class"), yl = /* @__PURE__ */ Symbol("style"), Ir = /* @__PURE__ */ Symbol("text"), pr = /* @__PURE__ */ Symbol("form reset");
var Hn = new class extends Error {
  constructor(...t) {
    super(...t), R(this, "name", "StaleReactionError"), R(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), bl = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var kl = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, wt = {}, ae = /* @__PURE__ */ Symbol("uninitialized");
function $l() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function fn(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Sl() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var A = !1;
function Ee(e) {
  A = e;
}
var q;
function we(e) {
  if (e === null)
    throw fn(), wt;
  return q = e;
}
function cn() {
  return we(/* @__PURE__ */ Ke(q));
}
function z(e) {
  if (A) {
    if (/* @__PURE__ */ Ke(q) !== null)
      throw fn(), wt;
    q = e;
  }
}
function Qt(e = 1) {
  if (A) {
    for (var t = e, r = q; t--; ) r = /* @__PURE__ */ Ke(r);
    q = r;
  }
}
function Hr(e = !0) {
  for (var t = 0, r = q; ; ) {
    if (Ge(r) === 8) {
      var n = zt(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Ke(r);
    e && yi(r), r = i;
  }
}
function fi(e) {
  if (!e || Ge(e) !== 8)
    throw fn(), wt;
  return zt(e) ?? "";
}
function Cs(e) {
  return e === this.v;
}
function Os(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ns(e) {
  return !Os(e, this.v);
}
function Rs(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function El(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function xl(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Tl() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ml(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Al() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Pl() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ls() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Cl() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ol() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Nl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Rl() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var I = !1, ci = !1;
var V = !1, xt = [];
function qs() {
  var e = xt;
  xt = [], dl(e);
}
function mt(e) {
  if (xt.length === 0 && !gr) {
    var t = xt;
    queueMicrotask(() => {
      t === xt && qs();
    });
  }
  xt.push(e);
}
function Ll() {
  for (; xt.length > 0; ) qs();
}
var ql = ~(Fe | ve | He);
function ce(e, t) {
  e.f = e.f & ql | t;
}
function xr(e) {
  (e.f & 512) !== 0 || e.edges === null ? ce(e, He) : ce(e, ve);
}
var ie = null;
function Xt(e) {
  ie = e;
}
function rr(e, t = !1, r) {
  ie = {
    p: ie,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: N,
    l: ci && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function nr(e) {
  var t = ie, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) la(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ie = t.p, vi(e);
}
function vi(e = {}) {
  return on(e, Ps, { value: !0 }), e;
}
function Tr() {
  return !ci || ie !== null && ie.l === null;
}
var m = null;
function Is(e) {
  m = e;
}
var Fr = 0, jr = [];
function lt(e) {
  var t = m;
  return m = e, Fr += 1, A && e !== null && (Ee(!1), jr.push(Fr)), t;
}
function ot(e) {
  jr[jr.length - 1] === Fr && (jr.pop(), Ee(!0)), Fr -= 1, m = e;
}
function js(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function di(e, t) {
  js(e, t), t.add(e);
}
function C(e, t, r) {
  js(e, t), t.set(e, r);
}
function k(e, t, r) {
  if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : r;
  throw new TypeError("Private element is not present on this object");
}
function L(e, t, r) {
  return e.set(k(e, t), r), r;
}
function u(e, t) {
  return e.get(k(e, t));
}
function Il(e, t, r, n) {
  var i = N, s = t.map(Tr() ? hi : Ds);
  if (!I) {
    n(s);
    return;
  }
  var a = e.filter((h) => !h.settled);
  if (a.length > 0) {
    var l = jl(), o = Ws();
    (a.length === 1 ? a[0].promise : Promise.all(a.map((h) => h.promise))).then(() => {
      if ((i.f & 16384) === 0) {
        l(a[0].run.get_batch());
        try {
          d();
        } catch (h) {
          Be(h, i);
        }
        Fn();
      }
    }).finally(o);
  } else d();
  function d() {
    if (!e.some((_) => _.failed)) {
      if (r.length === 0) {
        n(s);
        return;
      }
      var h = r.map((_) => /* @__PURE__ */ zl(_)), f = null;
      _n(() => {
        for (var _ of h) if (Bl(_)) {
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
      }, un);
    }
  }
}
function jl() {
  var e = N, t = O, r = ie, n = E, i = V ? m : null;
  if (0) var s;
  return function(l = n) {
    Ue(e), xe(t), Xt(r), V && Is(i), l !== null && (e.f & 16384) === 0 && Se(l).activate();
  };
}
var Wl = !1;
function Fn(e = !0) {
  Wl = !1, Ue(null), xe(null), Xt(null), V && Is(null), e && E?.deactivate();
}
var Dl = null;
function Ws() {
  var e = N, t = e.b, r = Se(E);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), Se(r).decrement(e);
  };
}
function Se(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function hi(e) {
  var t = 2 | Fe;
  return N !== null && (N.f |= tr), {
    ctx: ie,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Cs,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: ae,
    wv: 0,
    parent: N,
    ac: null
  };
}
var We = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function zl(e, t, r, n) {
  var i = kr(ae);
  i.f |= ui;
  var s = /* @__PURE__ */ new Set(), a = Dl, l = a && E, o = a && [];
  function d(h = !1) {
    var f = o;
    if (f !== null) {
      o = h ? null : [], h && (l = null);
      for (const _ of f) _();
    }
  }
  return Po(() => {
    var h = N, f = Ms();
    try {
      var _ = e();
      if (_ === ae) return;
      var c = Promise.resolve(_), p = pe?.signal;
      c.then((w) => {
        Fn(), p?.aborted || f.resolve(w);
      }, (w) => {
        Fn(), !(p?.aborted || w === Hn && a === null) && f.reject(w === Hn ? We : w);
      });
    } catch (w) {
      f.reject(w);
    }
    var b = E, v = Ws();
    b.async_deriveds.get(h)?.reject(We), s.add(f), b.async_deriveds.set(h, f);
    const y = (w, S = void 0) => {
      if (o !== null && S !== We && (l ?? (l = b), Se(b) !== Se(l))) {
        o.push(() => {
          var D = (h.f & 16384) !== 0 || (b.linked ? b.async_deriveds.get(h) !== f : !Se(b).linked);
          y(w, D ? We : S);
        });
        return;
      }
      if (v(), s.delete(f), S) {
        if (o !== null && l !== null && (s.size > 0 || S === We) && Se(l) === Se(b) && Se(b).async_deriveds.get(h) === f) {
          l = null, d();
          return;
        } else if (S === We) return;
      }
      var $ = i.equals(w) && !S && (i.f & 8388608) === 0;
      Se(b).capture(i, S ?? w, $, !!S), a !== null && (a.switch(b), a.continued.push(() => d(!0)), a = null), n?.(S), n = void 0;
    };
    f.promise.then(y, (w) => y(null, w || "unknown"));
  }), ki(() => {
    n?.(We), n = void 0;
    for (const h of s) h.reject(We);
    o !== null && queueMicrotask(() => d(!0));
  }), i;
}
function Bl(e) {
  return (M?.get(e) ?? e).v === ae;
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
  const t = /* @__PURE__ */ hi(e);
  return I || ha(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ds(e) {
  const t = /* @__PURE__ */ hi(e);
  return t.equals = Ns, t;
}
function Jl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) de(t[r]);
  }
}
function vn(e) {
  var t = N, r = e.parent;
  if (!Ye && r !== null && e.v !== ae && (r.f & 24576) !== 0)
    return $l(), xr(e), e.v;
  Ue(r);
  var n = br;
  try {
    return Jl(e), ma(e);
  } finally {
    Ue(t);
  }
}
function mr(e) {
  var t = e;
  if (wn(t)) {
    var r = re?.records, n = r?.get(t);
    n !== void 0 && tn(n.deps, n.dv) ? (r.delete(t), ka(t, n)) : vn(t);
  }
}
function Ur(e) {
  var t = me, r = t.get(e);
  if (r !== void 0 || ge !== null && (e.f & 512) === 0 && (r = jo(e), r !== void 0))
    return r;
  var n = Sr, i = re, s = M.get(e), a = s ?? e, l = s === void 0 ? (e.f & Wt) !== 0 : s.assigned, o = i.get_record(e);
  return l && !Ti((o ?? e).deps, a.wv) ? r = a : o !== void 0 && tn(o.deps, o.dv) ? r = o : s === void 0 && !l && e.dv !== null && tn(e.deps, e.dv) ? r = e : (vn(e), r = i.records?.get(e) ?? e), (e.f & 512) !== 0 ? t.set(e, r) : ge !== null && Wo(e, r, n), r;
}
function Hl(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Ai(t), t.fn !== null && (t.teardown = Mt), Pi(t), Si(t));
}
function zs(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Zt(t);
}
var Bs, ue = null, St = null, E = null, Wr = null, te = null;
function Un(e) {
  te = e;
}
function dn(e) {
  var t = te = {
    reverted_values: new Map(te?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: te
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function Js(e) {
  for (var t = te; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var M = null, me = null, re = null, Kn = null, Dr = /* @__PURE__ */ new Set(), qt = /* @__PURE__ */ new Set(), gr = !1, yr = null, Kr = null, Hs = 0;
var bt = null, xn = 0, Fl = 1, Gr = null, Gn = /* @__PURE__ */ new WeakMap(), Tn = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ new WeakMap(), Ze = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakSet(), ut = class Fs {
  constructor() {
    di(this, x), R(this, "id", Fl++), R(this, "started", !1), R(this, "linked", !0), R(this, "prev", null), R(this, "next", null), R(this, "async_deriveds", /* @__PURE__ */ new Map()), R(this, "current", /* @__PURE__ */ new Map()), R(this, "previous", /* @__PURE__ */ new Map()), R(this, "records", null), R(this, "folded", []), C(this, Gn, /* @__PURE__ */ new Map()), C(this, Tn, /* @__PURE__ */ new Map()), C(this, _e, /* @__PURE__ */ new Map()), C(this, rt, []), C(this, dr, null), C(this, it, /* @__PURE__ */ new Map()), C(this, Ze, []), C(this, Kt, /* @__PURE__ */ new Set()), C(this, Ft, /* @__PURE__ */ new Set()), R(this, "is_fork", !1), R(this, "merged", null), R(this, "merge_requests", /* @__PURE__ */ new Set()), C(this, Mn, !1), C(this, fr, !1), St === null ? ue = St = this : (St.next = this, this.prev = St), St = this;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (k(x, this, hr).call(this, r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    if (!I) return !1;
    for (var n = t; n !== null && n !== r; n = n.parent)
      if (k(x, this, hr).call(this, n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
    return n === r;
  }
  is_boundary_ready(t) {
    if (!I) return !0;
    for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || k(x, this, hr).call(this, r)) return !1;
    for (var n = ue; n !== null; n = n.next)
      if (!(n !== this && !u(Mn, n))) {
        for (const i of u(_e, n).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    u(Kt, this).add(t), u(Ft, this).delete(t);
  }
  unskip_effect(t) {
    (u(Kt, this).delete(t) || !u(Ft, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((r) => u(Kt, r).has(t)))) && this.revalidate_branch(t), u(Ft, this).add(t);
  }
  unskip_new_effect(t) {
    u(Ft, this).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !k(x, this, hr).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, ve), this.revalidate_branch(r));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), l = eo(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== ae || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Lt) !== 0,
      assigned: (t.f & Wt) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Ye ? Js(t) : a !== void 0 && (te?.reverted_values.set(t, a), te?.derived_cache.clear());
    var o = {
      v: r,
      wv: n ? t.wv : xi(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & ui) !== 0
    };
    this.current.set(t, o), zr && (Ct ?? (Ct = /* @__PURE__ */ new Set())).add(t), M?.set(t, o), n && gn(), me?.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !n && l === null && to(t, o), n || (bt = null, xn = 0, this.mark(t, Fe, s), bt = null, es && br.size > 0 && io === 0 && so());
  }
  deactivate() {
    E = Wr = M = me = re = null;
  }
  flush() {
    var t = dn(this.previous);
    try {
      if (k(x, this, Fi).call(this), Dr.size > 0) for (const r of Dr)
        Dr.delete(r), r.linked && !u(fr, r) && k(x, r, Fi).call(r);
    } finally {
      Hs = 0, Kn = null, yr = null, Kr = null, te = t.parent, this.deactivate();
    }
  }
  discard() {
    k(x, this, Gs).call(this, u(Tn, this));
    for (const t of this.async_deriveds.values()) t.reject(We);
    k(x, this, Yr).call(this), u(dr, this)?.resolve();
  }
  commit_writes() {
    I && (L(Mn, this, !0), k(x, this, Yl).call(this), this.linked && this.prev !== null && k(x, this, Ql).call(this));
  }
  increment(t) {
    if (I) {
      var r = u(_e, this).get(t) ?? 0;
      u(_e, this).set(t, r + 1);
    }
  }
  decrement(t) {
    I && (u(rt, this).push(t), !u(fr, this) && (L(fr, this, !0), mt(() => {
      L(fr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    u(Gn, this).set(t, pt?.size ? pt : null);
  }
  ondiscard(t) {
    u(Tn, this).set(t, pt?.size ? pt : null);
  }
  settled() {
    return (u(dr, this) ?? L(dr, this, Ms())).promise;
  }
  static ensure() {
    if (E === null) {
      const t = E = new Fs();
      Wr === null && !gr && mt(() => {
        t.started || t.flush();
      });
    }
    return E;
  }
  activate() {
    if (E = this, re = this, Gr !== this.id && (Gr = null), !I) {
      M = me = null;
      return;
    }
    if (this.folded = [], !this.is_fork && this.prev === null && this.next === null) {
      M = me = null;
      return;
    }
    M = new Map(this.current), me = /* @__PURE__ */ new Map();
    for (let t = ue; t !== null; t = t.next)
      if (!(t === this || t.is_fork))
        if (t.id < this.id && k(x, t, Ks).call(t, this)) this.folded.push(t);
        else for (const [r, n] of t.previous) !M.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && M.set(r, n);
  }
  get_record(t) {
    for (var r = this.records?.get(t), n = this.folded.length; r === void 0 && n--; ) r = this.folded[n].records?.get(t);
    return r;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = Tr(), a = i.length;
      if (xn += a, xn > 1e5 && bt === null && (bt = /* @__PURE__ */ new Set()), bt !== null) {
        if (bt.has(t)) return;
        bt.add(t);
      }
      for (var l = 0; l < a; l++) {
        var o = i[l], d = o.f;
        if (!(!s && o === N)) {
          var h = (d & Fe) === 0;
          if (es && (d & 131072) !== 0)
            this.is_fork || (h && ce(o, r), br.add(o));
          else if ((d & 2) !== 0) {
            h && ce(o, r);
            var f = o;
            me?.delete(f), this.mark(f, ve, n);
          } else if (h) {
            var _ = o;
            (d & 16) !== 0 && Xe !== null && (ce(_, r), Xe.add(_)), n !== null ? (ce(_, r), n.push(_)) : this.schedule(_, r);
          }
        }
      }
    }
  }
  schedule(t, r) {
    if (Kn = t, re !== null && re !== this && t !== O) {
      k(x, this, Vr).call(this, t, (t.f & 2097152) !== 0 ? r : ve);
      return;
    }
    if (Wr !== this && O === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        k(x, this, Vr).call(this, t, ve);
        return;
      }
      r = ve;
    }
    k(x, this, Vs).call(this, t, r);
  }
};
Bs = ut;
function Hi() {
  if (!I) return !1;
  if (this.is_fork) return !0;
  for (const e of u(_e, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function hr(e) {
  return u(Kt, this).has(e) || (e.f & 33554432) !== 0 && !u(Ft, this).has(e);
}
function Ul() {
  var e = [];
  for (const i of u(Ze, this))
    if (!((i.f & 16384) !== 0 || (i.f & 6144) === 0)) {
      for (var t = i, r = !1; t.parent !== null; ) {
        t = t.parent;
        var n = t.f;
        if ((n & 96) !== 0) {
          if ((n & 1024) === 0) {
            r = !0;
            break;
          }
          t.f ^= He;
        }
      }
      r || e.push(t);
    }
  return L(Ze, this, []), e;
}
function Fi() {
  for (var e = this; e !== null; ) e = k(x, e, Kl).call(e);
}
function Kl() {
  if (E = Wr = this, u(rt, this).length > 0) {
    for (const c of u(rt, this)) {
      var e = u(_e, this).get(c) ?? 0;
      e <= 1 ? u(_e, this).delete(c) : u(_e, this).set(c, e - 1);
    }
    u(rt, this).length = 0;
  }
  if (te?.derived_cache.clear(), I && this.started && Gr !== this.id && k(x, this, Us).call(this, this.current.keys()), this.started = !0, Gr = this.id, u(it, this).size > 0) {
    for (const [c, p] of u(it, this)) k(x, this, Vs).call(this, c, p);
    u(it, this).clear();
  }
  this.activate();
  for (var t = yr = [], r = [], n = Kr = []; u(Ze, this).length > 0; ) {
    Hs++ > 1e3 && (k(x, this, Yr).call(this), Xl());
    for (const c of k(x, this, Ul).call(this)) try {
      k(x, this, Gl).call(this, c, t, r);
    } catch (p) {
      throw Vn(c, !0), k(x, this, Hi).call(this) || this.discard(), p;
    }
    if (u(Ze, this).length > 0) {
      for (const c of r) u(Ze, this).push(c);
      for (const c of t) u(Ze, this).push(c);
      r.length = 0, t.length = 0;
    }
  }
  if (E = null, n.length > 0) {
    var i = Bs.ensure();
    for (const c of n) (c.f & 1024) === 0 && i.schedule(c, ve);
  }
  if (yr = null, Kr = null, this.merge_requests.size > 0) {
    const c = Array.from(this.merge_requests, Se).filter((p) => p !== this && p.linked && !p.is_fork).sort((p, b) => p.id - b.id);
    if (this.merge_requests.clear(), c.length > 0) {
      k(x, this, Jt).call(this, r), k(x, this, Jt).call(this, t);
      for (var s = this, a = c.length; a--; ) {
        var l = c[a];
        l !== s && (k(x, l, Ui).call(l, s), s = l);
      }
      return s;
    }
  }
  if (k(x, this, Hi).call(this)) {
    k(x, this, Jt).call(this, r), k(x, this, Jt).call(this, t);
    for (const c of u(Kt, this)) Vn(c);
    return n.length > 0 ? E : null;
  }
  const o = k(x, this, Vl).call(this);
  if (o)
    return k(x, this, Jt).call(this, r), k(x, this, Jt).call(this, t), k(x, o, Ui).call(o, this), o;
  if (I && qt.size > 0)
    for (const c of qt) c.is_ready(this) && (c.reveal(), c.queue_effects(t));
  k(x, this, Ys).call(this, !0), k(x, this, Gs).call(this, u(Gn, this));
  var d = zr, h = Ct;
  try {
    zr = !0;
    var f = Gi(r);
    V && Ki !== null && Ki(), Gi(t, f);
  } finally {
    zr = d, Ct = h;
  }
  u(dr, this)?.resolve();
  var _ = E;
  if (u(_e, this).size === 0 && (u(Ze, this).length === 0 || _ !== null) && k(x, this, Yr).call(this), I && this.commit_writes(), _ !== null && te !== null)
    for (const [c, p] of te.reverted_values) _.previous.get(c)?.wv !== p.wv && te.reverted_values.delete(c);
  return _;
}
function Us(e) {
  if (I) {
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
function Gl(e, t, r) {
  e.f ^= He;
  for (var n = e.first; n !== null; ) {
    var i = n.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || k(x, this, hr).call(this, n)) && n.fn !== null) {
      s ? n.f ^= He : (i & 4) !== 0 ? t.push(n) : I && (i & 16777224) !== 0 ? r.push(n) : wn(n) && Zt(n);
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
function Vl() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && k(x, this, Ks).call(this, e)) return e;
  return null;
}
function Ks(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Ui(e) {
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
    (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(n, i), e.records?.delete(n), rn(n, t);
  }
  if (e.async_deriveds.clear(), u(_e, e).size > 0) {
    for (const [n, i] of u(_e, e)) u(_e, this).set(n, (u(_e, this).get(n) ?? 0) + i);
    u(_e, e).clear();
  }
  if (u(rt, e).length > 0) {
    for (const n of u(rt, e)) u(rt, this).push(n);
    u(rt, e).length = 0;
  }
  if (u(it, e).size > 0) {
    for (const [n, i] of u(it, e)) k(x, this, Vr).call(this, n, i);
    u(it, e).clear();
  }
  const r = () => e.discard();
  this.oncommit(r), this.ondiscard(r), e.merged = this, k(x, e, Yr).call(e);
}
function Vr(e, t) {
  (t === 2048 || u(it, this).get(e) !== 2048) && u(it, this).set(e, t);
}
function Jt(e) {
  for (var t = 0; t < e.length; t += 1) {
    var r = e[t], n = r.f & (Fe | ve);
    n !== 0 && (k(x, this, Vr).call(this, r, r.dv === null ? ve : n), ce(r, He));
  }
}
function Yl() {
  if (I) {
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
          n && e ? i.discard() : t.length > 0 && (k(x, i, Us).call(i, t), Dr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Gs(e) {
  mn(() => {
    for (const [r, n] of e) {
      if (n === null) {
        r(this);
        continue;
      }
      var t = dn();
      for (const [i, s] of n) t.reverted_values.has(i) && t.reverted_values.set(i, s);
      try {
        r(this);
      } finally {
        te = t.parent;
      }
    }
  }), e.clear();
}
function Vs(e, t) {
  (e.f & 2048) === 0 && ce(e, t), u(Ze, this).push(e);
}
function Ys(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [n, i] of t) {
      if ((n.f & 16386) === 0) {
        var r = (n.f & 4194304) !== 0 && Yn(i) && !Yn(n);
        if (e && !r && (ka(n, i), (n.f & 4194304) !== 0))
          for (let s = ue; s !== null; s = s.next) s !== this && !s.records?.has(n) && s.async_deriveds.get(n)?.reject(We);
        Fo(n);
      }
      rn(n, i);
    }
  }
}
function Ql() {
  if (I) {
    var e = this.prev, t = ue;
    e.next = this.next, this.next === null ? St = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = ue = this, this.id = t.id - 1;
  }
}
function Yr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? ue = t : e.next = t, t === null ? St = e : t.prev = e, this.linked = !1, k(x, this, Ys).call(this);
  }
}
var Ki = null;
function _i(e) {
  var t = gr, r = re !== E ? re : null;
  gr = !0;
  try {
    var n;
    for (e && (_i(), n = e()); ; ) {
      if (Ll(), E === null) return n;
      E.flush();
    }
  } finally {
    gr = t, re = r;
  }
}
function Xl() {
  if (0) {
    var e;
    for (const r of E.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    Al();
  } catch (r) {
    Be(r, Kn);
  }
}
var zr = !1, Ct = null, Xe = null, pt = null;
function Zl(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Gi(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !E?.is_skipped(i) && !Zl(i) && wn(i)) {
      Xe = /* @__PURE__ */ new Set();
      var s = $r;
      if (Zt(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ua(i), Xe?.size > 0) {
        var a = te;
        t !== null && dn(t);
        var l = pt;
        pt = new Map(t);
        try {
          for (const d of Xe) {
            if ((d.f & 24576) !== 0 || E?.is_skipped(d)) continue;
            const h = [d];
            let f = d.parent;
            for (; f !== null; )
              Xe.has(f) && (Xe.delete(f), h.push(f)), f = f.parent;
            for (let _ = h.length - 1; _ >= 0; _--) {
              const c = h[_];
              (c.f & 24576) !== 0 || E?.is_skipped(c) || Zt(c);
            }
          }
        } finally {
          pt = l, Xe?.clear(), te = a;
        }
      }
      if ($r !== s && E !== null && Ct !== null) for (const d of Ct) {
        var o = E.current.get(d);
        o !== void 0 && o.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(d, o);
      }
    }
    Ct?.clear();
  }
  return Xe = null, t;
}
function eo(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function to(e, t) {
  gn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Lt : e.f & ~Lt, (e.f & 2) !== 0 && (e.f |= Wt, xr(e));
}
function ro(e) {
  var t = M, r = me, n = re;
  M = me = re = null;
  try {
    e();
  } finally {
    M = t, me = r, re = n;
  }
}
function Vn(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    ce(e, He);
    for (var r = e.first; r !== null; )
      Vn(r, t), r = r.next;
  }
}
function Vi(e, t) {
  return e.label = t, no(e.v, t), e;
}
function no(e, t) {
  var r;
  try {
    r = e?.[ml];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var br = /* @__PURE__ */ new Set();
var io = 0;
function kr(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: Cs,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function G(e, t) {
  const r = kr(e, t);
  return ha(r), r;
}
// @__NO_SIDE_EFFECTS__
function pi(e, t = !1, r = !0) {
  const n = kr(e);
  if (t || (n.equals = Ns), ci && r && ie !== null && ie.l !== null) {
    var i;
    ((i = ie.l).s ?? (i.s = [])).push(n);
  }
  return n;
}
function Br(e) {
  O !== null && (!Ce || (O.f & 131072) !== 0) && Tr() && (O.f & 4325394) !== 0 && (Re === null || !Re.has(e)) && Nl();
}
function T(e, t, r = !1) {
  return Br(e), _t(e, t, r);
}
function _t(e, t, r = !1) {
  let n = r ? et(t) : t;
  return Qr(e, n, Kr);
}
function Qr(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = M?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = ut.ensure();
    (e.f & 67110914) === 2050 && vn(e), s.capture(e, t, n, !1, r), Tr() && N !== null && (N.f & 1024) !== 0 && (N.f & 96) === 0 && (ke === null ? qo([e]) : ke.push(e));
  } else Ye && Js(e);
  return t;
}
function so() {
  ro(ao);
}
function ao() {
  for (const e of br) {
    (e.f & 1024) !== 0 && ce(e, ve);
    let t;
    try {
      t = wn(e);
    } catch {
      t = !0;
    }
    t && Zt(e);
  }
  br.clear();
}
function Yi(e) {
  _t(e, e.v + 1);
}
var lo = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function An(e) {
  return (M?.get(e) ?? e).v;
}
function Qi(e) {
  return ((Ye && e.wv <= pn ? te?.reverted_values.get(e) : void 0) ?? M?.get(e) ?? e).v;
}
function et(e) {
  if (typeof e != "object" || e === null || qr in e || Ps in e) return e;
  const t = Ts(e);
  if (t !== cl && t !== vl) return e;
  var r = /* @__PURE__ */ new Map(), n = xs(e), i = /* @__PURE__ */ G(0), s = null, a = Nt, l = (_) => {
    if (Nt === a) return _();
    var c = O, p = Nt;
    xe(null), ns(a);
    var b = _();
    return xe(c), ns(p), b;
  };
  n && r.set("length", /* @__PURE__ */ G(e.length, s));
  var o = "";
  let d = !1;
  function h(_) {
    if (!d) {
      d = !0, o = _, Vi(i, `${o} version`);
      for (const [c, p] of r) Vi(p, oo(o, c));
      d = !1;
    }
  }
  var f = (_, c) => l(() => {
    var p = c?.writable ? c.value : ae, b = /* @__PURE__ */ G(p, s);
    try {
      b.v = et(p);
    } catch {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(_, c, p) {
      (!("value" in p) || p.configurable === !1 || p.enumerable === !1 || p.writable === !1) && Cl(), Br(i);
      var b = r.get(c);
      return b === void 0 ? l(() => {
        var v = /* @__PURE__ */ G(p.value, s);
        return r.set(c, v), v;
      }) : _t(b, p.value, !0), !0;
    },
    deleteProperty(_, c) {
      Br(i);
      var p = r.get(c);
      return p === void 0 && c in _ && (p = f(c, $t(_, c)), r.set(c, p)), p !== void 0 && (_t(p, ae), Yi(i)), !0;
    },
    get(_, c, p) {
      if (c === qr) return e;
      var b = r.get(c), v = c in _;
      if (b === void 0 && (!v || $t(_, c)?.writable) && (b = l(() => {
        var w = et(v ? _[c] : ae), S = /* @__PURE__ */ G(w, s);
        return S;
      }), r.set(c, b)), b !== void 0) {
        var y = g(b);
        return y === ae ? void 0 : y;
      }
      return Reflect.get(_, c, p);
    },
    getOwnPropertyDescriptor(_, c) {
      this.has?.(_, c);
      var p = Reflect.getOwnPropertyDescriptor(_, c), b = r.get(c);
      if (b !== void 0) {
        var v = g(b);
        if (v === ae) return;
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
      return p !== void 0 || (N !== null || O !== null) && (!b || $t(_, c)?.writable) ? (p === void 0 && (p = l(() => {
        var v = b ? et(_[c]) : ae, y = /* @__PURE__ */ G(v, s);
        return y;
      }), r.set(c, p)), g(p) !== ae) : b;
    },
    set(_, c, p, b) {
      Br(i);
      var v = r.get(c), y = c in _;
      if (n && c === "length") for (var w = p; w < An(v); w += 1) {
        var S = r.get(w + "");
        S === void 0 && w in _ && (S = f(w + "", $t(_, w)), r.set(w + "", S)), S !== void 0 && _t(S, ae);
      }
      var $ = $t(_, c);
      if (v === void 0)
        (!y || $?.writable) && (v = f(c, $), _t(v, et(p)), r.set(c, v));
      else {
        y = An(v) !== ae;
        var D = l(() => et(p));
        _t(v, D);
      }
      if ($?.set && $.set.call(b, p), !y) {
        if (n && typeof c == "string") {
          var Y = r.get("length"), W = Number(c);
          Number.isInteger(W) && W >= An(Y) && _t(Y, W + 1);
        }
        Yi(i);
      }
      return !0;
    },
    ownKeys(_) {
      g(i);
      var c = Reflect.ownKeys(_).filter((v) => {
        var y = r.get(v);
        return y === void 0 || Qi(y) !== ae;
      });
      for (var [p, b] of r) Qi(b) !== ae && !(p in _) && c.push(p);
      return c;
    },
    setPrototypeOf() {
      Ol();
    }
  });
}
function oo(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : lo.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Xi, uo;
var Qs = Ls, Xs = Ls;
function fo() {
  if (Xi === void 0) {
    Xi = window, uo = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Qs = $t(t, "firstChild").get, Xs = $t(t, "nextSibling").get, Bi(e) && (e[Jn] = void 0, e[Bn] = null, e[yl] = void 0, e.__e = void 0), Bi(r) && (r[Ir] = void 0);
  }
}
function Xr() {
  return m ? m.createText("") : document.createTextNode("");
}
function It() {
  return m ? m.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function at(e) {
  return m ? m.getFirstChild(e) : Qs.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ke(e) {
  return m ? m.getNextSibling(e) : Xs.call(e);
}
function B(e, t) {
  if (!A) return /* @__PURE__ */ at(e);
  var r = /* @__PURE__ */ at(q);
  if (r === null) r = Le(q, Xr());
  else if (t && Ge(r) !== 3) {
    var n = Xr();
    return Dt(r, n), we(n), n;
  }
  return t && wi(r), we(r), r;
}
function hn(e, t = !1) {
  if (!A) {
    var r = /* @__PURE__ */ at(e);
    return vo(r) && zt(r) === "" ? /* @__PURE__ */ Ke(r) : r;
  }
  if (t) {
    if (Ge(q) !== 3) {
      var n = Xr();
      return q && Dt(q, n), we(n), n;
    }
    wi(q);
  }
  return q;
}
function tt(e, t = !1) {
  if (!A) return /* @__PURE__ */ at(e);
  var r = B(e, t);
  return z(e), r;
}
function j(e, t = 1, r = !1) {
  let n = A ? q : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Ke(n);
  if (!A) return n;
  if (r) {
    if (Ge(n) !== 3) {
      var s = Xr();
      return n === null ? i && ho(i, s) : Dt(n, s), we(s), s;
    }
    wi(n);
  }
  return we(n), n;
}
function gi(e) {
  if (m) {
    for (var t = m.getFirstChild(e); t !== null; ) {
      var r = m.getNextSibling(t);
      m.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Zs() {
  return !I && pt === null ? !1 : (N.f & oi) !== 0;
}
function ea(e, t, r) {
  return m ? m.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function jt() {
  return m ? m.createFragment() : document.createDocumentFragment();
}
function co(e = "") {
  return m ? m.createComment(e) : document.createComment(e);
}
function ta(e, t, r = "") {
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
function wi(e) {
  if (m || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ge(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function vo(e) {
  return m ? !!e && Ge(e) === 8 : e instanceof Comment;
}
function Ge(e) {
  if (e != null) {
    if (m) {
      const t = m.getNodeType(e);
      return kl[t];
    }
    return e.nodeType;
  }
}
function mi(e) {
  return m ? "" : e.nodeName;
}
function ra(e) {
  return m ? m.getLastChild(e) : e.lastChild;
}
function na(e) {
  return m ? m.getParent(e) : e.parentNode;
}
function Le(e, t) {
  return m ? (m.insert(e, t, null), t) : e.appendChild(t);
}
function Dt(e, t) {
  if (m) {
    var r = m.getParent(e);
    m.insert(r, t, e);
    return;
  }
  e.before(t);
}
function ho(e, t) {
  if (m) {
    var r = m.getParent(e), n = m.getNextSibling(e);
    m.insert(r, t, n);
    return;
  }
  e.after(t);
}
function yi(e) {
  if (m) {
    m.remove(e);
    return;
  }
  e.remove();
}
function _o(e, t) {
  return m ? (m.remove(t), t) : e.removeChild(t);
}
function po(e, t) {
  if (m) {
    m.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function zt(e) {
  return m ? m.getText(e) : e.nodeValue;
}
function ia(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function go(e, t) {
  if (m) {
    ia(m, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function wo(e, t) {
  if (m) {
    ia(m, e, "checked", t);
    return;
  }
  e.checked = t;
}
function bi(e, t) {
  return m ? m.getAttribute(e, t) : e.getAttribute(t);
}
function sa(e, t) {
  if (m) {
    m.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Zi(e, t) {
  return m ? m.hasAttribute(e, t) : e.hasAttribute(t);
}
function mo(e, t) {
  m && Rs("innerHTML"), e.innerHTML = t;
}
function yo(e, t) {
  return m && Rs("importNode"), document.importNode(e, t);
}
function aa(e, t, r, n) {
  if (m) {
    m.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function bo(e, t, r, n) {
  if (m) {
    m.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function ko(e, t, r) {
  e.classList.toggle(t, r);
}
function $o(e) {
  var t = N;
  if (t === null) return e;
  if ((t.f & 32768) === 0 && (t.f & 4) === 0)
    throw e;
  Be(e, t);
}
function Be(e, t) {
  if (e === wt) throw e;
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
function So(e) {
  N === null && (O === null && Ml(e), Tl()), Ye && xl(e);
}
function Eo(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ve(e, t) {
  var r = N;
  r !== null && (r.f & 8192) !== 0 && (e |= li);
  var n = {
    ctx: ie,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Fe | 512,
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
    yr !== null ? yr.push(n) : ut.ensure().schedule(n, Fe);
  else if (t !== null) {
    try {
      Zt(n);
    } catch (a) {
      throw de(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= un));
  }
  if (i !== null && (i.parent = r, r !== null && Eo(i, r), O !== null && (O.f & 2) !== 0 && (e & 64) === 0)) {
    var s = O;
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function xo() {
  return O !== null && !Ce;
}
function ki(e) {
  const t = Ve(8, null);
  return ce(t, He), t.teardown = e, t;
}
function st(e) {
  So("$effect");
  var t = N.f;
  if (!O && (t & 32) !== 0 && ie !== null && !ie.i) {
    var r = ie;
    (r.e ?? (r.e = [])).push(e);
  } else return la(e);
}
function la(e) {
  return Ve(4 | pl, e);
}
var es = !1;
function To(e) {
  ut.ensure();
  const t = Ve(64 | tr, e);
  return () => {
    de(t);
  };
}
function Mo(e) {
  ut.ensure();
  const t = Ve(64 | tr, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? ir(t, () => {
      de(t), n(void 0);
    }) : (de(t), n(void 0));
  });
}
function Ao(e) {
  return Ve(4, e);
}
function Po(e) {
  return Ve(ui | tr, e);
}
function $i(e, t = 0) {
  return Ve(8 | t, e);
}
function Ae(e, t = [], r = [], n = []) {
  Il(n, t, r, (i) => {
    Ve(8, () => {
      e(...i.map(g));
    });
  });
}
function _n(e, t = 0) {
  var r = Ve(16 | t, e);
  return r;
}
function be(e) {
  return Ve(32 | tr, e);
}
function oa(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ye, n = pn, i = te, s = O;
    rs(!0), xe(null);
    try {
      t.call(null);
    } catch (a) {
      Be(a, e.parent);
    } finally {
      rs(r, n), Un(i), xe(s);
    }
  }
}
function Si(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    Ai(r);
    var n = r.next;
    (r.f & 64) !== 0 ? r.parent = null : de(r, t), r = n;
  }
}
function Co(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 32) === 0 && de(t), t = r;
  }
}
function de(e, t = !0) {
  var r = !1, n = V ? lt(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (Oo(e.nodes.start, e.nodes.end), r = !0), e.f |= zn, Si(e, t && !r), Pi(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    oa(e);
  } finally {
    V && ot(n);
  }
  e.f ^= zn, e.f |= As;
  var s = e.parent;
  s !== null && s.first !== null && ua(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Oo(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ke(e);
    yi(e), e = r;
  }
}
function ua(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function ir(e, t, r = !0) {
  var n = [];
  e.f |= 256, fa(e, n, !0);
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
function fa(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= li;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        fa(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function Zr(e) {
  e.f &= -257, ca(e, !0);
}
function ca(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= li;
    var r = I && (e.f & 128) !== 0 && e.b?.is_pending;
    ((e.f & 1024) === 0 || r) && ut.ensure().schedule(e, ve);
    for (var n = e.first; n !== null; ) {
      var i = n.next, s = (n.f & 65536) !== 0 || (n.f & 32) !== 0;
      ca(n, s ? t : !1), n = i;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const l of a) (l.is_global || t) && l.in();
  }
}
function Ei(e, t) {
  if (e.nodes) {
    var r = V ? lt(e.r) : null;
    try {
      for (var n = e.nodes.start, i = e.nodes.end; n !== null; ) {
        var s = n === i ? null : /* @__PURE__ */ Ke(n);
        Le(t, n), n = s;
      }
    } finally {
      V && ot(r);
    }
  }
}
var No = null;
function Ro(e) {
  A && /* @__PURE__ */ at(e) !== null && gi(e);
}
var ts = !1;
function va() {
  ts || (ts = !0, aa(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const t of e.target.elements) t[pr]?.();
    });
  }, { capture: !0 }));
}
function en(e) {
  var t = O, r = N;
  xe(null), Ue(null);
  try {
    return e();
  } finally {
    xe(t), Ue(r);
  }
}
function Lo(e, t, r, n = r) {
  e.addEventListener(t, () => en(r));
  const i = e[pr];
  i ? e[pr] = () => {
    i(), n(!0);
  } : e[pr] = () => n(!0), va();
}
var Ye = !1, pn = 0;
function rs(e, t = $r) {
  Ye = e, pn = t;
}
var da = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, O = null, Ce = !1;
function xe(e) {
  O = e;
}
var N = null;
function Ue(e) {
  N = e;
}
var Re = null;
function ha(e) {
  O !== null && (!I && (O.f & 2097152) !== 0 || (O.f & 2) !== 0) && (Re ?? (Re = /* @__PURE__ */ new Set())).add(e);
}
var ee = null, ye = 0, Ot = null, ke = null;
function qo(e) {
  ke = e;
}
var $r = 1, Tt = 0, Nt = Tt;
function ns(e) {
  Nt = e;
}
var Je = 0, ge = null, Sr = 0;
function gn() {
  Je !== 0 && (ge?.clear(), Sr++);
}
function Io() {
  Je = 0, ge = null;
}
function jo(e) {
  if (ge !== null) {
    var t = ge.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function Wo(e, t, r) {
  ge !== null && r === Sr && ge.set(e, {
    entry: t,
    wv: t.wv
  });
}
function xi(e = !1) {
  return e || gn(), ++$r;
}
function _a(e) {
  return M === null ? (mr(e), e.wv) : (e.f & 2) !== 0 ? Ur(e).wv : (M.get(e) ?? e).wv;
}
function tn(e, t) {
  if (e !== null) {
    Je !== 0 && M !== null && (Je += t.length, Je > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map())));
    for (var r = 0; r < t.length; r++) if (_a(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function Ti(e, t, r = null) {
  if (e !== null) for (var n = 0; n < e.length; n++) {
    var i = e[n];
    if ((i.f & 2) === 0) {
      if (_a(i) > t) return !0;
      continue;
    }
    var s = i;
    if (M === null ? mr(i) : s = Ur(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (r === null) r = /* @__PURE__ */ new Set();
      else if (r.has(s)) continue;
      if (Ti(s.deps, t, r)) return !0;
      r.add(s);
    }
  }
  return !1;
}
function pa(e) {
  return (e.f & 4194320) !== 0 && re?.get_record(e) || e;
}
function wn(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (Ti(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var r = pa(e), n = r.deps, i = r.dv;
    if (i === null) return !0;
    if (M === null) {
      var s = Je !== 0, a = Sr;
      if (s && (Je += i.length, Je > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map()), (t & 512) === 0 && ge.get(e) === null)))
        return !1;
      for (var l = 0, o = i.length; l < o; l++) {
        var d = n[l];
        if (mr(d), d.wv !== i[l]) return !0;
      }
      s && (t & 514) === 2 && a === Sr && ge?.set(e, null);
    } else if (!tn(n, i)) return !0;
  }
  return (t & 512) !== 0 && ce(e, He), !1;
}
function ga(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(!I && Re !== null && Re.has(e)))
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(a)) continue;
        r.add(a), ga(a, t, r);
      } else t === s && E.schedule(t, r === void 0 ? Fe : ve);
    }
}
var pe = null, qe = !1;
function yt(e) {
  qe && e && en(() => e.abort(Hn));
}
function rn(e, t, r = !1) {
  if (!(!qe || !t?.ac)) {
    for (var n = ue; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === re || Mi(E, n)))) return;
    yt(t.ac), t.ac = null;
  }
}
function Do(e, t) {
  var r = E, n = (t & 2) !== 0;
  if (!(n && Ye)) {
    var i = r === null || !r.is_fork;
    rn(e, re?.records?.get(e), !0), (n ? M === null || i && Yn(e) : i) && yt(e.ac);
    for (var s = ue; s !== null; s = s.next) Mi(r, s) && rn(e, s.records?.get(e), !0);
  }
}
function wa(e) {
  yt(e.ac), e.ac = pe;
}
function Yn({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Mi(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (M === null || t.previous.size === 0 || e.folded.includes(t));
}
function Ai(e) {
  if (!qe || (e.f & 134217728) === 0) return !1;
  e.f ^= gl, yt(e.ac), e.ac = null;
  for (var t = ue; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (yt(r.ac), r.ac = null);
  }
  return !0;
}
function zo(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : re !== null && re === E;
}
function ma(e) {
  const t = E;
  var r = ee, n = ye, i = Ot, s = ke, a = O, l = Re, o = ie, d = Ce, h = Nt, f = e.f;
  ee = null, ye = 0, Ot = null, ke = null, O = (f & 96) === 0 ? e : null, Re = null, Xt(e.ctx), Ce = !1, Nt = ++Tt;
  var _ = pe;
  pe = null, qe && (f & 134217728) !== 0 && Do(e, f);
  try {
    e.f |= Ji;
    var c = e.fn, p = c();
    if (e.f |= oi, is(e, f, p, !1), Tr() && ke !== null && !Ce && (ee !== null || ye > 0) && (e.f & 6146) === 0) for (var b = 0; b < ke.length; b++) ga(ke[b], e);
    if (a !== null && a !== e) {
      if (Tt++, a.deps !== null) for (let w = 0; w < n; w += 1) a.deps[w].rv = Tt;
      if (r !== null) for (const w of r) w.rv = Tt;
      ke !== null && (s === null ? s = ke : s.push(...ke));
    }
    return p;
  } catch (w) {
    var v = w;
    try {
      v = $o(w);
    } finally {
      is(e, f, v, v === w);
    }
    return v;
  } finally {
    var y = pe?.signal;
    qe && t !== null && y !== void 0 && y.addEventListener("abort", () => {
      if (E !== null) {
        const w = Se(t);
        w !== E && w.linked && !w.is_fork && E.merge_requests.add(w);
      }
    }), e.f ^= Ji, ee = r, ye = n, Ot = i, ke = s, O = a, Re = l, Xt(o), Ce = d, Nt = h, pe = _;
  }
}
function is(e, t, r, n) {
  var i = e.deps, s = ye + (ee === null ? 0 : ee.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    yt(pe);
    return;
  }
  if (qe && pe !== null && (e.f & 134217728) === 0 && (yt(pe), pe = null), (t & 2) !== 0 && Ye) {
    for (var l = 0, o = 0; o < s; o++) {
      var d = o < ye ? i[o] : ee[o - ye];
      l = Math.max(l, Ta(d));
    }
    da = {
      v: r,
      wv: l,
      e: n,
      assigned: (t & Wt) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && M === null && ue !== null && ue.next !== null && ba(e, t), ee === null && M === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var h = 0; h < s; h++) a[h] = i[h].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && ya(e, r, n), qe && (e.ac || pe) && wa(e);
    return;
  }
  Bo(e, t, s, r, n);
}
function ya(e, t, r) {
  var n = e.f & ~Wt;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = xi(!0), n = r ? n | Lt : n & ~Lt), e.f = n, xr(e);
}
function Bo(e, t, r, n, i) {
  var s = zo(t);
  if (M !== null && (t & 2) !== 0) {
    var a = M.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  (ee !== null || ye !== l?.length) && (o = ye === 0 ? ee : l.slice(0, ye).concat(ee ?? []));
  for (var d = !s && M === null && e.dv !== null ? e.dv : [], h = 0; h < r; h++) {
    var f = o[h];
    d[h] = Jo(f), M !== null && (t & 2) !== 0 && (d[h] !== f.wv || (f.f & 1026) === 2) && (s = !0);
  }
  d.length !== r && (d.length = r), !s && M !== null && (t & 2) !== 0 && ba(e, t);
  var _ = s || $a(e), c = xo() && (e.f & 512) !== 0, p = e.edges;
  if (s && p !== null) {
    if (ee !== null) {
      e.edges = p = p.slice();
      for (f of ee) if (!er.call(p, f)) {
        var b;
        p.push(f), c && ((b = f).reactions ?? (b.reactions = [])).push(e);
      }
    }
  } else if (!_ && p === l) {
    if (p !== null) for (h = ye; h < p.length; h++) nn(e, p[h]);
    if (c && ee !== null) {
      var v;
      for (f of ee) ((v = f).reactions ?? (v.reactions = [])).push(e);
    }
    e.edges = o;
  } else {
    var y = new Set(o);
    if (_) for (var w = ue; w !== null; w = w.next) for (f of w.records?.get(e)?.deps ?? []) y.add(f);
    var S = _ ? Array.from(y) : o;
    for (f of p ?? []) y.delete(f) || nn(e, f);
    if (c) {
      var $;
      for (f of y) (($ = f).reactions ?? ($.reactions = [])).push(e);
    }
    e.edges = S;
  }
  if (s) {
    var D = re;
    (D.records ?? (D.records = /* @__PURE__ */ new Map())).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: n,
      e: i,
      wv: Ho(e, D, n, i),
      ac: pe
    } : {
      deps: o,
      dv: d,
      ac: pe
    });
  } else
    e.deps = o, e.dv = d, qe && (e.ac || pe) && wa(e), (t & 2) !== 0 && (ya(e, n, i), re?.records?.delete(e));
}
function ba(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = qe ? e.ac : null, s = i !== null && E !== null && E.is_fork && !i.signal.aborted, a = ue; a !== null; a = a.next) if (a !== re && !a.records?.has(e) && (i === null || s || Mi(E, a))) {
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
function Jo(e) {
  if (M === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = me.get(e);
    return t !== void 0 ? t.wv : Ot?.get(e) ?? -1;
  }
  return (M.get(e) ?? e).wv;
}
function Ho(e, t, r, n) {
  if (!n) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
  return xi(!0);
}
function ka(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Lt : r.f & ~Lt) & ~Wt, xr(r);
  }
  qe && yt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function $a(e) {
  for (var t = ue; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Fo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || $a(e))) {
    for (var n of t) (r === null || !er.call(r, n)) && nn(e, n);
    e.edges = r;
  }
}
function Sa(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  er.call(r, t) || r.push(t);
}
function nn(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = ul.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (ee === null || !er.call(ee, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, me?.delete(s)), s.v !== ae && xr(s), qe && Ai(s)) {
      gn(), ce(s, Fe), s.dv = null;
      for (var a = ue; a !== null; a = a.next) a.records?.delete(s);
      me?.delete(s);
    }
    Hl(s), Pi(s);
  }
}
function Pi(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) nn(e, t[r]);
}
function Zt(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    ce(e, He);
    var r = N;
    N = e;
    var n = V ? lt(e.r) : null;
    if (0)
      var i, s;
    try {
      (t & 16777232) !== 0 ? Co(e) : Si(e), oa(e);
      var a = ma(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = $r, 0)
        for (var l of e.edges) ;
    } finally {
      N = r, V && ot(n);
    }
  }
}
async function Uo() {
  if (I) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), _i();
}
function g(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  No?.add(e);
  var i = null;
  if (O !== null && !Ce && !(N !== null && (N.f & 16384) !== 0) && (Re === null || !Re.has(e))) {
    n = r && (e.f & 512) === 0 && (O.f & 512) !== 0;
    var s = O.deps;
    if ((O.f & 2097152) !== 0)
      e.rv < Tt && (e.rv = Tt, ee === null && s !== null && s[ye] === e ? ye++ : ee === null ? ee = [e] : ee.push(e));
    else {
      i = O;
      var a = O.edges;
      (a === null || !er.call(a, e)) && (O.edges = a === null ? [e] : [...a, e]), Sa(e, O);
    }
  }
  if (0) {
    if (!Ce && re === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Ce && tracing_expressions !== null && O !== null && tracing_expressions.reaction === O && !e.trace) {
      if (l)
        var o, d;
    }
  }
  if (Ye) {
    var h = xa(e);
    if (h !== void 0) {
      if (h.e) throw h.v;
      return h.v;
    }
  }
  var f;
  if (r) {
    var _ = e, c = (_.f & oi) === 0;
    if (n && (_.f |= 512), (t & 512) === 0 && !c && Je === 0) {
      Je = 1;
      try {
        M === null ? mr(_) : f = Ur(_);
      } finally {
        Io();
      }
    } else M === null ? mr(_) : f = Ur(_);
    if (f !== void 0 && (_.f & 512) === 0 && O !== null && !Ce && (O.f & 2097152) !== 0) {
      var p = (Ot ?? (Ot = /* @__PURE__ */ new Map())).get(_);
      Ot.set(_, p === void 0 || p === f.wv ? f.wv : -1);
    }
    n && !c && (zs(_), Ea(_));
  } else M !== null && (f = M.get(e));
  if (i !== null && Ko(i, e, f === void 0 ? e.wv : f.wv), f !== void 0 && f !== e) {
    if (f.e) throw f.v;
    return f.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function Ko(e, t, r) {
  var n = pa(e), i = n.deps;
  n.dv !== null && (i === null || !er.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function Ea(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      Sa(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (zs(t), Ea(t));
}
function xa(e) {
  var t = e.wv > pn ? void 0 : te?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (te ?? dn()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? M?.get(r), a = s === void 0 ? (r.f & Wt) !== 0 : s.assigned, l = s === void 0 && !a ? r.dv : null, o = r.deps ?? [], d = a || l !== null, h = l?.length ?? o.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var f = 0; d && f < h; f++) {
    var _ = Ta(o[f]);
    d = l === null ? _ <= s.wv : _ === l[f];
  }
  return d ? i = s : (vn(r), i = da, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Ta(e) {
  return (xa(e) ?? M?.get(e) ?? e).wv;
}
function mn(e) {
  var t = Ce;
  try {
    return Ce = !0, e();
  } finally {
    Ce = t;
  }
}
var Go = [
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
], mf = [
  ...Go,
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
], Vo = ["touchstart", "touchmove"];
function Yo(e) {
  return Vo.includes(e);
}
var Qo = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], yf = [
  ...Qo,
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
], Gt = /* @__PURE__ */ Symbol("events"), Jr = /* @__PURE__ */ Symbol("propagation stopped at"), Ma = /* @__PURE__ */ new Set(), Qn = /* @__PURE__ */ new Set();
function Xo(e, t, r, n = {}) {
  var i = m != null;
  function s(...a) {
    if (i) return en(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || Xn.call(t, l), n.capture || l[Jr] !== t) return en(() => r?.call(this, l));
  }
  return aa(t, e, s, n), s;
}
function Zo(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Xo(e, t, r, s);
  m == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ki(() => {
    bo(t, e, a, s);
  });
}
function F(e, t, r) {
  (t[Gt] ?? (t[Gt] = {}))[e] = r;
}
function yn(e) {
  for (var t = 0; t < e.length; t++) Ma.add(e[t]);
  for (var r of Qn) r(e);
}
var Nr = /* @__PURE__ */ new Map();
function eu(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Yo(s);
        for (const d of [e, document]) {
          var l = Nr.get(d);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Nr.set(d, l));
          var o = l.get(s);
          o === void 0 ? (d.addEventListener(s, Xn, { passive: a }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return r(ln(Ma)), Qn.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Nr.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Xn), i.delete(n), i.size === 0 && Nr.delete(a)) : i.set(n, s);
    }
    Qn.delete(r);
  };
}
var Pn = null, Cn = !1;
function Xn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Jr] === t)) {
    r || delete e[Jr];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    Pn = e, Cn || (Cn = !0, setTimeout(() => {
      Cn = !1, Pn = null;
    }));
    var l = 0, o = Pn === e && e[Gt];
    if (o) {
      var d = s.indexOf(o);
      if (d !== -1 && (t === document || t === window)) {
        e[Gt] = t;
        return;
      }
      var h = s.indexOf(t);
      if (h === -1) return;
      d <= h && (l = d);
    }
    if (a = s[l] || e.target, a !== t) {
      on(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var f = O, _ = N;
      xe(null), Ue(null);
      try {
        for (var c, p = []; a !== null && a !== t; ) {
          try {
            var b = a[Gt]?.[i];
            b != null && (!a.disabled || e.target === a) && b.call(a, e);
          } catch (v) {
            c ? p.push(v) : c = v;
          }
          if (e.cancelBubble) {
            r || (e[Jr] = t);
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
        a = null, e[Gt] = t, delete e.currentTarget, xe(f), Ue(_);
      }
    }
  }
}
var tu = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ru(e) {
  return tu?.createHTML(e) ?? e;
}
function nu(e) {
  var t = ea("template");
  return mo(t, ru(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Yt(e, t) {
  var r = N;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function se(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (A)
      return Yt(q, null), q;
    n === void 0 && (n = nu(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ at(n)));
    var s = yo(n, !0);
    return r ? Yt(/* @__PURE__ */ at(s), ra(s)) : Yt(s, s), s;
  };
}
function Aa() {
  if (A)
    return Yt(q, null), q;
  var e = jt(), t = co(""), r = It();
  return Le(e, t), Le(e, r), Yt(t, r), e;
}
function U(e, t) {
  if (A) {
    var r = N;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = q), cn();
    return;
  }
  e !== null && Dt(e, t);
}
var iu = un | tr, Pa = !1, ze = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), Oe = /* @__PURE__ */ new WeakMap(), Pe = /* @__PURE__ */ new WeakMap(), Ne = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Rr = /* @__PURE__ */ new WeakMap(), Lr = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakSet(), su = class {
  constructor(e, t, r, n) {
    di(this, ne), R(this, "parent", void 0), R(this, "is_pending", !1), R(this, "transform_error", void 0), C(this, ze, void 0), C(this, Zn, A ? q : null), C(this, nt, void 0), C(this, Er, void 0), C(this, oe, void 0), C(this, Oe, null), C(this, Pe, null), C(this, Ne, null), C(this, Vt, null), R(this, "local_pending_count", 0), C(this, Rr, !1), C(this, Lr, []), R(this, "effect_pending", null), R(this, "effect_pending_subscriber", null), L(ze, this, e), L(nt, this, t), L(Er, this, (i) => {
      var s = N;
      s.b = this, s.f |= 128, r(i);
    }), this.parent = N.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), L(oe, this, _n(() => {
      if (A) {
        const i = fi(u(Zn, this));
        cn();
        const s = I && i === "[!";
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          k(ne, this, lu).call(this, a);
        } else s ? k(ne, this, ou).call(this) : k(ne, this, au).call(this);
      } else k(ne, this, Oa).call(this);
      if (I && t.pending) return () => {
        qt.delete(this);
      };
    }, iu)), A && L(ze, this, q);
  }
  defer_effect(e) {
    u(Lr, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(u(Oe, this));
  }
  reveal() {
    if (this.is_pending = !1, I && qt.delete(this), u(Pe, this) && ir(u(Pe, this), () => {
      L(Pe, this, null);
    }), u(Vt, this)) {
      var e = V ? lt(u(oe, this).r) : null;
      try {
        Dt(u(ze, this), u(Vt, this)), L(Vt, this, null);
      } finally {
        V && ot(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of u(Lr, this))
      ce(t, Fe), e.push(t);
    u(Lr, this).length = 0;
  }
  update_effect_pending(e) {
    I && (this.local_pending_count += e, !(!this.effect_pending || u(Rr, this)) && (L(Rr, this, !0), mt(() => {
      L(Rr, this, !1), this.effect_pending && Qr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === wt || !Pa || !u(nt, this).onerror && !u(nt, this).failed) throw e;
    I && E?.is_fork ? (u(Oe, this) && E.skip_effect(u(Oe, this)), u(Pe, this) && E.skip_effect(u(Pe, this)), u(Ne, this) && E.skip_effect(u(Ne, this)), E.oncommit(() => {
      k(ne, this, Rt).call(this) || k(ne, this, ss).call(this, e);
    })) : k(ne, this, ss).call(this, e);
  }
};
function au() {
  var e = A;
  try {
    L(Oe, this, be(() => u(Er, this).call(this, u(ze, this))));
  } catch (t) {
    e && Ee(!0), this.error(t);
  }
}
function lu(e) {
  const t = u(nt, this).failed, { reset: r, invoke_onerror: n } = k(ne, this, Ca).call(this, e);
  mt(n), t && L(Ne, this, be(() => {
    t(u(ze, this), () => e, () => r);
  }));
}
function Ca(e) {
  var t = !1, r = !1;
  const n = () => {
    if (!k(ne, this, Rt).call(this)) {
      if (t) {
        Sl();
        return;
      }
      t = !0, r && Rl(), u(Ne, this) !== null && ir(u(Ne, this), () => {
        L(Ne, this, null);
      }), k(ne, this, Ci).call(this, () => {
        k(ne, this, Oa).call(this);
      });
    }
  };
  return {
    reset: n,
    invoke_onerror: () => {
      if (!k(ne, this, Rt).call(this))
        try {
          r = !0, u(nt, this).onerror?.(e, n), r = !1;
        } catch (s) {
          Be(s, u(oe, this) && u(oe, this).parent);
        }
    }
  };
}
function Rt() {
  return (u(oe, this).f & (As | zn)) !== 0;
}
function ou() {
  const e = u(nt, this).pending;
  !I || !e || (this.is_pending = !0, L(Pe, this, be(() => e(u(ze, this)))), mt(() => {
    if (!k(ne, this, Rt).call(this)) {
      var t = V ? lt(u(oe, this).r) : null, r = L(Vt, this, jt()), n = It();
      Le(r, n);
      try {
        L(Oe, this, k(ne, this, Ci).call(this, () => be(() => u(Er, this).call(this, n))));
        var i = ut.ensure();
        !I || this.is_ready(i) ? this.reveal() : qt.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          Be(a, u(oe, this).parent);
        }
      } finally {
        V && ot(t);
      }
    }
  }));
}
function Oa() {
  try {
    this.local_pending_count = 0, L(Oe, this, be(() => {
      u(Er, this).call(this, u(ze, this));
    }));
    const r = I ? u(nt, this).pending : void 0;
    var e = ut.ensure();
    if (r && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = L(Vt, this, jt());
      Ei(u(Oe, this), t), L(Pe, this, be(() => r(u(ze, this)))), qt.add(this);
    }
  } catch (r) {
    this.error(r);
  }
}
function Ci(e) {
  var t = N, r = O, n = ie;
  Ue(u(oe, this)), xe(u(oe, this)), Xt(u(oe, this).ctx);
  var i = V ? lt(u(oe, this).r) : null;
  try {
    return ut.ensure(), e();
  } finally {
    Ue(t), xe(r), Xt(n), V && ot(i);
  }
}
function ss(e) {
  if (!Pa) return;
  I && this.is_pending && (this.is_pending = !1, qt.delete(this)), u(Oe, this) && (de(u(Oe, this)), L(Oe, this, null)), u(Pe, this) && (de(u(Pe, this)), L(Pe, this, null)), u(Ne, this) && (de(u(Ne, this)), L(Ne, this, null)), A && (we(u(Zn, this)), Qt(), we(Hr()));
  let t = u(nt, this).failed;
  const r = (n) => {
    if (k(ne, this, Rt).call(this)) return;
    const { reset: i, invoke_onerror: s } = k(ne, this, Ca).call(this, n);
    s(), t && !k(ne, this, Rt).call(this) && L(Ne, this, k(ne, this, Ci).call(this, () => {
      try {
        return be(() => {
          var a = N;
          a.b = this, a.f |= 128, t(u(ze, this), () => n, () => i);
        });
      } catch (a) {
        return Be(a, u(oe, this).parent), null;
      }
    }));
  };
  mt(() => {
    if (!k(ne, this, Rt).call(this)) {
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
var as = !0;
function $e(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Ir] ?? (e[Ir] = zt(e))) && (e[Ir] = r, po(e, `${r}`));
}
function Mr(e, t) {
  return Na(e, t);
}
function uu(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = A, i = q;
  try {
    for (var s = /* @__PURE__ */ at(r); s && (Ge(s) !== 8 || zt(s) !== "["); ) s = /* @__PURE__ */ Ke(s);
    if (!s) throw wt;
    Ee(!0), we(s);
    const a = Na(e, {
      ...t,
      anchor: s
    });
    return I && E !== null && E.commit_writes(), Ee(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== wt && console.warn("Failed to hydrate: ", a), t.recover === !1 && Pl(), gi(r), Ee(!1), Mr(e, t);
  } finally {
    Ee(n), we(i);
  }
}
function Na(e, t) {
  if (V && t.renderer) {
    var r = lt(t.renderer);
    try {
      return ls(e, t);
    } finally {
      ot(r);
    }
  }
  return ls(e, t);
}
function ls(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: l, renderer: o }) {
  var d = void 0, h = Mo(() => {
    var f = r ?? Le(t, It());
    new su(f, { pending: () => {
    } }, (c) => {
      rr({});
      var p = ie;
      if (s && (p.c = s), i && (n.$$events = i), A && Yt(c, null), as = a, d = e(c, n) || vi(), as = !0, A && (N.nodes.end = q, q === null || Ge(q) !== 8 || zt(q) !== "]"))
        throw fn(), wt;
      nr();
    }, l);
    var _ = o ? null : eu(t);
    return () => {
      if (_?.(), f !== r) {
        var c = na(f);
        c && _o(c, f);
      }
    };
  });
  return ei.set(d, h), d;
}
var ei = /* @__PURE__ */ new WeakMap();
function fu(e, t) {
  const r = ei.get(e);
  return r ? (ei.delete(e), r(t)) : Promise.resolve();
}
var dt = /* @__PURE__ */ new WeakMap(), ht = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), cr = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), Nn = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), Ln = /* @__PURE__ */ new WeakMap(), cu = class {
  constructor(e, t = !0) {
    R(this, "anchor", void 0), C(this, dt, /* @__PURE__ */ new Map()), C(this, ht, /* @__PURE__ */ new Map()), C(this, Qe, /* @__PURE__ */ new Map()), C(this, cr, /* @__PURE__ */ new Set()), C(this, On, !0), C(this, Nn, null), C(this, Rn, (r) => {
      if (u(dt, this).has(r)) {
        var n = V ? lt(u(Nn, this)) : null;
        try {
          var i = u(dt, this).get(r), s = u(ht, this).get(i);
          if (s)
            Zr(s), u(cr, this).delete(i);
          else {
            var a = u(Qe, this).get(i);
            a && (Zr(a.effect), u(ht, this).set(i, a.effect), u(Qe, this).delete(i), yi(ra(a.fragment)), Dt(this.anchor, a.fragment), s = a.effect, s.f &= ~At);
          }
          u(Ln, this).call(this, r);
          for (const [l, o] of u(ht, this)) {
            if (l === i || u(cr, this).has(l)) continue;
            const d = () => {
              if (Array.from(u(dt, this).values()).includes(l)) {
                var h = jt();
                Ei(o, h), Le(h, It()), u(Qe, this).set(l, {
                  effect: o,
                  fragment: h
                });
              } else de(o);
              u(cr, this).delete(l), u(ht, this).delete(l);
            };
            u(On, this) || !s ? (u(cr, this).add(l), ir(o, d, !1)) : d();
          }
        } finally {
          V && ot(n);
        }
      }
    }), C(this, Ln, (r) => {
      for (const i of u(dt, this).keys()) (i === r || !i.linked) && u(dt, this).delete(i);
      const n = Array.from(u(dt, this).values());
      for (const [i, s] of u(Qe, this)) n.includes(i) || (de(s.effect), u(Qe, this).delete(i));
    }), this.anchor = e, L(On, this, t), L(Nn, this, m);
  }
  ensure(e, t) {
    var r = E, n = Zs();
    if (t && !u(ht, this).has(e) && !u(Qe, this).has(e))
      if (n) {
        var i = jt(), s = It();
        Le(i, s);
        var a = be(() => t(s));
        a.f |= At, r.unskip_new_effect(a), u(Qe, this).set(e, {
          effect: a,
          fragment: i
        });
      } else u(ht, this).set(e, be(() => t(this.anchor)));
    if (u(dt, this).set(r, e), n) {
      for (const [l, o] of u(ht, this)) l === e ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [l, o] of u(Qe, this)) l === e ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(u(Rn, this)), r.ondiscard(u(Ln, this));
    } else
      A && (this.anchor = q), u(Rn, this).call(this, r);
  }
};
function De(e, t, r = !1) {
  var n;
  A && (n = q, cn());
  var i = new cu(e), s = r ? un : 0;
  function a(l, o) {
    if (A) {
      var d = fi(n);
      if (l !== parseInt(d.substring(1))) {
        var h = Hr();
        we(h), i.anchor = h, Ee(!1), i.ensure(l, o), Ee(!0);
        return;
      }
    }
    i.ensure(l, o);
  }
  _n(() => {
    var l = !1;
    t((o, d = 0) => {
      l = !0, a(d, o);
    }), l || a(-1, null);
  }, s);
}
var os = [...` 	
\r\f \v\uFEFF`];
function vu(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r) {
    for (var i of Object.keys(r)) if (r[i]) n = n ? n + " " + i : i;
    else if (n.length)
      for (var s = i.length, a = 0; (a = n.indexOf(i, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || os.includes(n[a - 1])) && (l === n.length || os.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
      }
  }
  return n === "" ? null : n;
}
function du(e, t) {
  return t;
}
function hu(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let h = t[a];
    ir(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var f = e.outrogroups;
          ti(e, ln(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else n.push(h);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var o = r, d = na(o);
      gi(d), Le(d, o), e.items.clear();
    }
    ti(e, t, !l);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const h of n) s.pending.delete(h);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function Ra(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function ti(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Ra(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= At;
      const a = jt();
      Ei(s, a), s !== e.effect.last && (Me(e, s.prev, s.next), Me(e, e.effect.last, s), Me(e, s, null));
    } else de(t[i], r);
  }
}
function _u(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var us = /* @__PURE__ */ new WeakMap(), fs = {};
function cs() {
  var e = us.get(m ?? fs);
  if (e) return e;
  var t = It();
  if (m) {
    var r = jt();
    Le(r, t);
  }
  return us.set(m ?? fs, t), t;
}
function ri(e, t, r, n, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, d = m;
  if (o) {
    var h = e;
    a = A ? we(/* @__PURE__ */ at(h)) : Le(h, It());
  }
  A && cn();
  var f = null, _ = /* @__PURE__ */ Ds(() => {
    var S = r();
    return xs(S) ? S : S == null ? [] : ln(S);
  }), c = /* @__PURE__ */ new Map(), p = !0;
  function b(S) {
    if ((w.effect.f & 16384) === 0) {
      var $ = V ? lt(d) : null;
      try {
        w.pending.delete(S);
        var D = g(_);
        w.fallback = f, pu(w, D, a, t, n), f !== null && (D.length === 0 ? (f.f & 33554432) === 0 ? Zr(f) : (f.f ^= At, _r(f, null, a)) : ir(f, () => {
          f = null;
        }));
      } finally {
        V && ot($);
      }
      y();
    }
  }
  function v(S) {
    w.pending.delete(S), (w.effect.f & 16384) === 0 && y();
  }
  function y() {
    for (var S, $ = w.effect.last; $ !== null; ) {
      var D = $.prev;
      if (($.f & 32) !== 0 && $ !== f) {
        if (($.f & 33554432) === 0) break;
        S ?? (S = Ra(w)), !S.has($) && !_u(w, $) && de($);
      }
      $ = D;
    }
  }
  var w = {
    effect: _n(() => {
      var S = g(_), $ = S.length;
      let D = !1;
      A && fi(a) === "[!" != ($ === 0) && (a = Hr(), we(a), Ee(!1), D = !0);
      for (var Y = /* @__PURE__ */ new Set(), W = E, J = Zs(), Q = 0; Q < $; Q += 1) {
        A && Ge(q) === 8 && zt(q) === "]" && (a = q, D = !0, Ee(!1));
        var he = S[Q], X = n(he, Q);
        if (0)
          var Te;
        var Z = p ? null : l.get(X);
        Z ? (Z.v && Qr(Z.v, he), Z.i && Qr(Z.i, Q), J && W.unskip_effect(Z.e)) : (Z = gu(l, p ? a : cs(), he, X, Q, i, t, r), p || (Z.e.f |= At, J && W.unskip_new_effect(Z.e)), l.set(X, Z)), Y.add(X);
      }
      if ($ === 0 && s && !f && (p ? f = be(() => s(a)) : (f = be(() => s(cs())), f.f |= At, J && W.unskip_new_effect(f))), J && f !== null && ($ === 0 ? W.unskip_effect(f) : W.skip_effect(f)), $ > Y.size && El("", "", ""), A && $ > 0 && we(Hr()), !p)
        if (c.set(W, Y), J) {
          for (const [ft, ct] of l) Y.has(ft) || W.skip_effect(ct.e);
          W.oncommit(b), W.ondiscard(v);
        } else b(W);
      D && Ee(!0), g(_);
    }),
    flags: t,
    items: l,
    pending: c,
    outrogroups: null,
    fallback: f
  };
  p = !1, A && (a = q);
}
function vr(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function pu(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, l = e.items, o = vr(e.effect.first), d, h = null, f, _ = [], c = [], p, b, v, y;
  if (s) for (y = 0; y < a; y += 1)
    p = t[y], b = i(p, y), v = l.get(b).e, (v.f & 33554432) === 0 && (v.nodes?.a?.measure(), (f ?? (f = /* @__PURE__ */ new Set())).add(v));
  for (y = 0; y < a; y += 1) {
    if (p = t[y], b = i(p, y), v = l.get(b).e, e.outrogroups !== null) for (const X of e.outrogroups)
      X.pending.delete(v), X.done.delete(v);
    if ((v.f & 8192) !== 0 && (Zr(v), s && (v.nodes?.a?.unfix(), (f ?? (f = /* @__PURE__ */ new Set())).delete(v))), (v.f & 33554432) !== 0)
      if (v.f ^= At, v === o) _r(v, null, r);
      else {
        var w = h ? h.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Me(e, h, v), Me(e, v, w), _r(v, w, r), h = v, _ = [], c = [], o = vr(h.next);
        continue;
      }
    if (v !== o) {
      if (d !== void 0 && d.has(v)) {
        if (_.length < c.length) {
          var S = c[0], $;
          h = S.prev;
          var D = _[0], Y = _[_.length - 1];
          for ($ = 0; $ < _.length; $ += 1) _r(_[$], S, r);
          for ($ = 0; $ < c.length; $ += 1) d.delete(c[$]);
          Me(e, D.prev, Y.next), Me(e, h, D), Me(e, Y, S), o = S, h = Y, y -= 1, _ = [], c = [];
        } else
          d.delete(v), _r(v, o, r), Me(e, v.prev, v.next), Me(e, v, h === null ? e.effect.first : h.next), Me(e, h, v), h = v;
        continue;
      }
      for (_ = [], c = []; o !== null && o !== v; )
        (d ?? (d = /* @__PURE__ */ new Set())).add(o), c.push(o), o = vr(o.next);
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && _.push(v), h = v, o = vr(v.next);
  }
  if (e.outrogroups !== null) {
    for (const X of e.outrogroups) X.pending.size === 0 && (ti(e, ln(X.done)), e.outrogroups?.delete(X));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var W = [];
    if (d !== void 0)
      for (v of d) (v.f & 8192) === 0 && W.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && W.push(o), o = vr(o.next);
    var J = W.length;
    if (J > 0) {
      var Q = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (y = 0; y < J; y += 1) {
          var he = W[y].nodes?.a;
          he?.measure(), he?.capture_size();
        }
        for (y = 0; y < J; y += 1) W[y].nodes?.a?.set_position();
        for (y = 0; y < J; y += 1) W[y].nodes?.a?.set_transform();
      }
      hu(e, W, Q);
    }
  }
  s && mt(() => {
    if (f !== void 0)
      for (v of f) v.nodes?.a?.apply();
  });
}
function gu(e, t, r, n, i, s, a, l) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ pi(r, !1, !1) : kr(r) : null, d = (a & 2) !== 0 ? kr(i) : null;
  return {
    v: o,
    i: d,
    e: be(() => (s(t, o ?? r, d ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function _r(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Ke(n);
      if (Dt(s, n), n === i) return;
      n = a;
    }
}
function Me(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Et(e, t, r, n, i, s) {
  var a = e[Jn];
  if (A || a !== r || a === void 0 || V && m !== null) {
    var l = vu(r, n, s);
    (!A || l !== bi(e, "class")) && (l == null ? sa(e, "class") : t ? e.className = l : ta(e, "class", l)), e[Jn] = r;
  } else if (s && i !== s) for (var o in s) {
    var d = !!s[o];
    (i == null || d !== !!i[o]) && ko(e, o, d);
  }
  return s;
}
var wu = /* @__PURE__ */ Symbol("is custom element"), mu = /* @__PURE__ */ Symbol("is html"), yu = bl ? "link" : "LINK";
function sn(e) {
  if (A) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Zi(e, "value")) {
          var n = e.value;
          gt(e, "value", null), e.value = n;
        }
        if (Zi(e, "checked")) {
          var i = e.checked;
          gt(e, "checked", null), e.checked = i;
        }
      }
    };
    e[pr] = r, mt(r), va();
  }
}
function vs(e, t) {
  var r = Oi(e);
  r.value === (r.value = t ?? void 0) || m == null && typeof t == "string" && e.value === t || go(e, t);
}
function bu(e, t) {
  var r = Oi(e);
  r.checked !== (r.checked = t ?? void 0) && wo(e, t);
}
function gt(e, t, r, n) {
  var i = Oi(e);
  if (A && (i[t] = bi(e, t), t === "src" || t === "srcset" || t === "href" && mi(e) === yu)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? sa(e, t) : typeof r != "string" && $u(e).has(t) ? e[t] = r : A && (typeof r == "number" || typeof r == "boolean") && s === String(r) || ta(e, t, r));
}
function Oi(e) {
  return e[Bn] ?? (e[Bn] = {
    [wu]: mi(e).includes("-"),
    [mu]: m == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  });
}
var ds = /* @__PURE__ */ new Map(), ku = /* @__PURE__ */ new Set();
function $u(e) {
  if (m) return ku;
  var t = bi(e, "is"), r = t || mi(e), n = ds.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && ds.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = fl(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    s = Ts(s);
  }
  return n;
}
function La(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Lo(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = qn(e) ? In(s) : s, r(s), E !== null && n.add(E), await Uo(), s !== (s = t())) {
      var a = e.selectionStart, l = e.selectionEnd, o = e.value.length;
      if (e.value = s ?? "", l !== null) {
        var d = e.value.length;
        a === l && l === o && d > o ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = a, e.selectionEnd = Math.min(l, d));
      }
    }
  }), (A && e.defaultValue !== e.value || mn(t) == null && e.value) && (r(qn(e) ? In(e.value) : e.value), E !== null && n.add(E)), $i(() => {
    var i = t();
    e === document.activeElement && n.has(re) || qn(e) && i === In(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function qn(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function In(e) {
  return e === "" ? null : +e;
}
var qa, Ut = /* @__PURE__ */ new WeakMap(), an = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakSet(), Ia = class {
  constructor(e) {
    di(this, hs), C(this, Ut, /* @__PURE__ */ new WeakMap()), C(this, an, void 0), C(this, jn, void 0), L(jn, this, e);
  }
  observe(e, t) {
    var r = u(Ut, this).get(e) || /* @__PURE__ */ new Set();
    return r.add(t), u(Ut, this).set(e, r), k(hs, this, Su).call(this).observe(e, u(jn, this)), () => {
      var n = u(Ut, this).get(e);
      n.delete(t), n.size === 0 && (u(Ut, this).delete(e), u(an, this).unobserve(e));
    };
  }
};
qa = Ia;
function Su() {
  return u(an, this) ?? L(an, this, new ResizeObserver((e) => {
    for (var t of e) {
      qa.entries.set(t.target, t);
      for (var r of u(Ut, this).get(t.target) || []) r(t);
    }
  }));
}
R(Ia, "entries", /* @__PURE__ */ new WeakMap());
function Wn(e, t) {
  return e === t || e?.[qr] === t;
}
function bn(e = vi(), t, r, n) {
  var i = ie.r, s = N;
  return Ao(() => {
    var a, l;
    return $i(() => {
      a = l, l = n?.() || [], mn(() => {
        Wn(r(...l), e) || (t(e, ...l), a && Wn(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const d = () => {
        l && Wn(r(...l), e) && t(null, ...l);
      }, h = o.teardown;
      o.teardown = () => {
        d(), h?.();
      };
    };
  }), e;
}
function ja(e, t, r) {
  if (e == null)
    return t(void 0), r && r(void 0), Mt;
  const n = mn(() => e.subscribe(t, r));
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
var Ht = [];
function Eu(e, t = Mt) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function i(l) {
    if (Os(e, l) && (e = l, r)) {
      const o = !Ht.length;
      for (const d of n)
        d[1](), Ht.push(d, e);
      if (o) {
        for (let d = 0; d < Ht.length; d += 2) Ht[d][0](Ht[d + 1]);
        Ht.length = 0;
      }
    }
  }
  function s(l) {
    i(l(e));
  }
  function a(l, o = Mt) {
    const d = [l, o];
    return n.add(d), n.size === 1 && (r = t(i, s) || Mt), l(e), () => {
      n.delete(d), n.size === 0 && r && (r(), r = null);
    };
  }
  return {
    set: i,
    update: s,
    subscribe: a
  };
}
function xu(e) {
  let t;
  return ja(e, (r) => t = r)(), t;
}
var ni = /* @__PURE__ */ Symbol("unmounted");
function Tu(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ pi(void 0),
    unsubscribe: Mt
  });
  if (n.store !== e && !(ni in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = Mt;
    else {
      var i = !0;
      n.unsubscribe = ja(e, (s) => {
        i ? n.source.v = s : T(n.source, s);
      }), i = !1;
    }
  return e && ni in r ? xu(e) : g(n.source);
}
function Mu() {
  const e = {};
  function t() {
    ki(() => {
      for (var r in e) e[r].unsubscribe();
      on(e, ni, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function Au(e) {
  return new Pu(e);
}
var kt = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), Pu = class {
  constructor(e) {
    C(this, kt, void 0), C(this, je, void 0);
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var l = /* @__PURE__ */ pi(a, !1, !1);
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
        return a === wl ? !0 : (g(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, l) {
        return T(t.get(a) ?? r(a, l), l), Reflect.set(s, a, l);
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
    L(je, this, e.hydrate ? uu(e.component, i) : Mr(e.component, i)), !I && (!e?.props?.$$host || e.sync === !1) && _i(), L(kt, this, n.$$events);
    for (const s of Object.keys(u(je, this)))
      s === "$set" || s === "$destroy" || s === "$on" || on(this, s, {
        get() {
          return u(je, this)[s];
        },
        set(a) {
          u(je, this)[s] = a;
        },
        enumerable: !0
      });
    u(je, this).$set = (s) => {
      Object.assign(n, s);
    }, u(je, this).$destroy = () => {
      fu(u(je, this));
    };
  }
  $set(e) {
    u(je, this).$set(e);
  }
  $on(e, t) {
    u(kt, this)[e] = u(kt, this)[e] || [];
    const r = (...n) => t.call(this, ...n);
    return u(kt, this)[e].push(r), () => {
      u(kt, this)[e] = u(kt, this)[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    u(je, this).$destroy();
  }
}, Cu;
typeof HTMLElement == "function" && (Cu = class extends HTMLElement {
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
          const s = ea("slot");
          n !== "default" && (s.name = n), U(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = Ou(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Dn(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = Au({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = To(() => {
        $i(() => {
          this.$$r = !0;
          for (const n of zi(this.$$c)) {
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
    return zi(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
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
function Ou(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
fo();
if (typeof window < "u") {
  var _s, ps;
  ((_s = (ps = globalThis).__svelte ?? (ps.__svelte = {})).v ?? (_s.v = /* @__PURE__ */ new Set())).add("5");
}
var Nu = /* @__PURE__ */ se('<div class="jarvis-svelte-island svelte-1w4d19e" title="Jarvis Svelte island"><span class="dot svelte-1w4d19e"></span> <span class="label svelte-1w4d19e">Svelte ✓</span> <span class="sub svelte-1w4d19e"> </span></div>');
function Ru(e, t) {
  rr(t, !0);
  let r = /* @__PURE__ */ G(et(typeof window < "u" && window.useSqliteSessions?.()));
  st(() => {
    const l = setInterval(() => {
      T(r, typeof window < "u" && window.useSqliteSessions?.(), !0);
    }, 2e3);
    return () => clearInterval(l);
  });
  var n = Nu(), i = B(n), s = j(i, 4), a = tt(s, !0);
  z(n), Ae(() => {
    gt(i, "data-on", g(r)), $e(a, g(r) ? "SQLite ON" : "SQLite off");
  }), U(e, n), nr();
}
var gs = (e) => document.querySelector(e)?.click(), Lu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, ws = [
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
    run: () => Lu("#toggle-search")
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
    run: () => gs("#btn-migrate-sqlite")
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
    run: () => gs("#tts-open-btn")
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
function qu(e) {
  const t = e.trim().toLowerCase();
  return t ? ws.filter((r) => `${r.title} ${r.keywords ?? ""}`.toLowerCase().includes(t)) : ws;
}
var Iu = /* @__PURE__ */ se('<span class="cp-hint svelte-43etrz"> </span>'), ju = /* @__PURE__ */ se('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Wu = /* @__PURE__ */ se('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Du = /* @__PURE__ */ se('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function zu(e, t) {
  rr(t, !0);
  let r = /* @__PURE__ */ G(!1), n = /* @__PURE__ */ G(""), i = /* @__PURE__ */ G(0), s = /* @__PURE__ */ G(void 0);
  const a = /* @__PURE__ */ Pt(() => qu(g(n)));
  function l() {
    T(r, !0), T(n, ""), T(i, 0), queueMicrotask(() => g(s)?.focus());
  }
  function o() {
    T(r, !1);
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
    g(r) && (p.key === "Escape" ? (p.preventDefault(), o()) : p.key === "ArrowDown" ? (p.preventDefault(), T(i, (g(i) + 1) % Math.max(g(a).length, 1))) : p.key === "ArrowUp" ? (p.preventDefault(), T(i, (g(i) - 1 + Math.max(g(a).length, 1)) % Math.max(g(a).length, 1))) : p.key === "Enter" && (p.preventDefault(), d(g(i))));
  }
  st(() => (window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h)));
  var f = Aa(), _ = hn(f), c = (p) => {
    var b = Du(), v = B(b), y = j(v, 2), w = B(y);
    sn(w), bn(w, ($) => T(s, $), () => g(s));
    var S = j(w, 2);
    ri(S, 23, () => g(a), ($) => $.id, ($, D, Y) => {
      var W = ju(), J = B(W);
      let Q;
      var he = B(J), X = tt(he, !0), Te = j(he, 2), Z = (ft) => {
        var ct = Iu(), Ar = tt(ct, !0);
        Ae(() => $e(Ar, g(D).keywords)), U(ft, ct);
      };
      De(Te, (ft) => {
        g(D).keywords && ft(Z);
      }), z(J), z(W), Ae(() => {
        Q = Et(J, 1, "cp-item svelte-43etrz", null, Q, { active: g(Y) === g(i) }), gt(J, "aria-selected", g(Y) === g(i)), $e(X, g(D).title);
      }), Zo("mouseenter", J, () => T(i, g(Y), !0)), F("click", J, () => d(g(Y))), U($, W);
    }, ($) => {
      var D = Wu();
      U($, D);
    }), z(S), Qt(2), z(y), z(b), F("click", v, o), F("input", w, () => T(i, 0)), La(w, () => g(n), ($) => T(n, $)), U(p, b);
  };
  De(_, (p) => {
    g(r) && p(c);
  }), U(e, f), nr();
}
yn(["click", "input"]);
var Ni = Eu([]), Bu = 0;
function ms(e, t, r) {
  return new Promise((n) => {
    Ni.update((i) => [...i, {
      id: ++Bu,
      type: e,
      message: t,
      defaultValue: r,
      resolve: n
    }]);
  });
}
function Ju(e) {
  Ni.update((t) => {
    const [, ...r] = t, n = t[0];
    return n && n.resolve(e), r;
  });
}
var Hu = /* @__PURE__ */ se('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), Fu = /* @__PURE__ */ se('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Uu(e, t) {
  rr(t, !0);
  const r = () => Tu(Ni, "$confirmQueue", n), [n, i] = Mu();
  let s = /* @__PURE__ */ G(""), a = /* @__PURE__ */ G(void 0);
  const l = /* @__PURE__ */ Pt(() => r()[0] ?? null), o = /* @__PURE__ */ Pt(() => g(l)?.type === "prompt");
  st(() => {
    g(l) && g(l).type === "prompt" && (T(s, g(l).defaultValue ?? "", !0), queueMicrotask(() => {
      g(a)?.focus(), g(a)?.select();
    }));
  });
  function d(v) {
    Ju(v), T(s, "");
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
  var c = Aa(), p = hn(c), b = (v) => {
    var y = Fu(), w = B(y), S = j(w, 2), $ = B(S), D = tt($, !0), Y = j($, 2), W = (X) => {
      var Te = Hu();
      sn(Te), bn(Te, (Z) => T(a, Z), () => g(a)), La(Te, () => g(s), (Z) => T(s, Z)), U(X, Te);
    };
    De(Y, (X) => {
      g(o) && X(W);
    });
    var J = j(Y, 2), Q = B(J), he = j(Q, 2);
    z(J), z(S), z(y), Ae(() => {
      gt(y, "aria-label", g(l).message), $e(D, g(l).message);
    }), F("click", w, f), F("keydown", S, _), F("click", Q, f), F("click", he, h), U(v, y);
  };
  De(p, (v) => {
    g(l) && v(b);
  }), U(e, c), nr(), i();
}
yn(["click", "keydown"]);
var Ku = /* @__PURE__ */ se("<!> <!> <!>", 1);
function Gu(e) {
  var t = Ku(), r = hn(t);
  Ru(r, {});
  var n = j(r, 2);
  zu(n, {});
  var i = j(n, 2);
  Uu(i, {}), U(e, t);
}
var ii = 280, si = 560, Wa = 360, ys = "jarvis_side_panel_width", bs = "jarvis_side_panel_open", ai = /* @__PURE__ */ new Set();
function Vu(e, t, r, n) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= r && i <= n) return i;
  } catch {
  }
  return t;
}
function Yu(e, t) {
  try {
    const r = localStorage.getItem(e);
    return r === null ? t : r === "true";
  } catch {
    return t;
  }
}
function Qu() {
  const e = et({
    rightPanelOpen: Yu(bs, !1),
    rightPanelWidth: Vu(ys, Wa, ii, si),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: []
  }), t = () => {
    const n = { ...e };
    ai.forEach((i) => {
      try {
        i(n);
      } catch {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: n }));
  }, r = () => {
    try {
      localStorage.setItem(ys, String(e.rightPanelWidth)), localStorage.setItem(bs, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(si, Math.max(ii, Math.round(n))), r(), t();
    },
    setPanelTab(n) {
      e.panelTab = n, t();
    },
    setComposerSending(n) {
      e.composerSending = !!n, t();
    },
    pushAgentTrace(n) {
      e.agentTrace.push(n), t();
    },
    clearAgentTrace() {
      e.agentTrace = [], t();
    }
  };
}
var K = Qu();
function Da(e) {
  return ai.add(e), () => ai.delete(e);
}
function Xu() {
  return { ...K.state };
}
var Zu = {
  min: ii,
  max: si,
  default: Wa
}, ef = /* @__PURE__ */ se("<span>Dừng</span> 🛑", 1), tf = /* @__PURE__ */ se('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), rf = /* @__PURE__ */ se('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function nf(e, t) {
  rr(t, !0);
  let r = /* @__PURE__ */ G(null), n = /* @__PURE__ */ Pt(() => K.state.composerSending);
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
  st(() => {
    if (g(r)) {
      try {
        g(r).value = localStorage.getItem("jarvis_draft") || "";
      } catch {
      }
      i(), window.updateTokenCount?.();
    }
  }), st(() => {
    const v = (y) => {
      const w = y.detail;
      typeof w != "string" || !g(r) || (g(r).value = w, g(r).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), st(() => {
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
  var d = rf(), h = B(d);
  bn(h, (v) => T(r, v), () => g(r));
  var f = j(h, 2);
  let _;
  var c = B(f), p = (v) => {
    var y = ef();
    Qt(), U(v, y);
  }, b = (v) => {
    var y = tf();
    Qt(2), U(v, y);
  };
  De(c, (v) => {
    g(n) ? v(p) : v(b, -1);
  }), z(f), z(d), Ae(() => _ = Et(f, 1, "svelte-1wgvafh", null, _, { "send-danger": g(n) })), F("input", h, s), F("keydown", h, a), F("click", f, l), U(e, d), nr();
}
yn([
  "input",
  "keydown",
  "click"
]);
var sf = /* @__PURE__ */ se('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú">🗑️</button></div></div>', 1), ks = /* @__PURE__ */ se("<li><code> </code> </li>"), af = /* @__PURE__ */ se('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), lf = /* @__PURE__ */ se('<div class="agent-result"> </div>'), of = /* @__PURE__ */ se('<button class="link-btn">xoá</button>'), uf = /* @__PURE__ */ se('<li class="muted">Chưa có bước nào.</li>'), ff = /* @__PURE__ */ se(`<div class="agent-body"><div class="agent-section"><label class="agent-toggle"><input type="checkbox"/> <span>Agent mode</span></label> <div class="agent-hint">Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.</div></div> <div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>`), cf = /* @__PURE__ */ se('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel">×</button></div> <!></div>');
function vf(e, t) {
  rr(t, !0);
  const r = "jarvis_side_notes";
  let n = /* @__PURE__ */ G(""), i = /* @__PURE__ */ G(!1), s = /* @__PURE__ */ G(null), a = /* @__PURE__ */ G(et([])), l = /* @__PURE__ */ G("(12*8+5)/2"), o = /* @__PURE__ */ G(0), d = /* @__PURE__ */ G(""), h = /* @__PURE__ */ G(!1);
  const f = /* @__PURE__ */ Pt(() => K.state.panelTab), _ = /* @__PURE__ */ Pt(() => K.state.agentTrace);
  st(() => {
    const P = () => {
      try {
        T(h, !!window.JarvisAgentChat?.isEnabled?.());
      } catch {
        T(h, !1);
      }
    };
    return P(), window.addEventListener("jarvis:agent-mode", P), () => window.removeEventListener("jarvis:agent-mode", P);
  });
  function c(P) {
    const fe = P.currentTarget.checked;
    window.JarvisAgentChat?.setEnabled?.(fe), T(h, !!window.JarvisAgentChat?.isEnabled?.());
  }
  st(() => {
    try {
      T(n, localStorage.getItem(r) || "", !0);
    } catch {
    }
  });
  const p = /* @__PURE__ */ Pt(() => g(n).trim() ? g(n).trim().split(/\s+/).length : 0);
  function b(P) {
    T(n, P.currentTarget.value, !0);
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
    T(n, "");
    try {
      localStorage.removeItem(r);
    } catch {
    }
  }
  function w() {
    const P = window.JarvisAgent;
    if (!P) {
      T(a, [], !0), T(o, 0);
      return;
    }
    try {
      T(a, P.listTools?.() || [], !0), T(o, (P.mcpServers?.() || []).length, !0);
    } catch {
      T(a, [], !0), T(o, 0);
    }
  }
  st(() => {
    g(f) === "agent" && w();
  });
  async function S() {
    const P = window.JarvisAgent;
    if (!P) {
      T(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    T(d, "…");
    const fe = await P.runTool("calculate", { expression: g(l) });
    T(d, fe.ok ? `= ${fe.result.value}` : `Lỗi: ${fe.error}`, !0), K.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: g(l) },
      result: g(d),
      ok: !!fe.ok
    });
  }
  function $() {
    K.clearAgentTrace();
  }
  function D(P) {
    P.preventDefault(), T(i, !0), P.currentTarget.setPointerCapture(P.pointerId);
  }
  function Y(P) {
    if (!g(i) || !g(s)) return;
    const fe = g(s).parentElement;
    fe && K.setRightPanelWidth(fe.getBoundingClientRect().right - P.clientX);
  }
  function W(P) {
    T(i, !1), P.currentTarget.releasePointerCapture?.(P.pointerId);
  }
  var J = cf();
  Et(J, 1, "side-panel", null, {}, { open });
  var Q = B(J);
  let he;
  var X = j(Q, 2), Te = B(X), Z = B(Te);
  let ft;
  var ct = j(Z, 2);
  let Ar;
  z(Te);
  var Ga = j(Te, 2);
  z(X);
  var Va = j(X, 2), Ya = (P) => {
    var fe = sf(), vt = hn(fe);
    Ro(vt);
    var sr = j(vt, 2), Bt = B(sr), ar = tt(Bt), lr = j(Bt, 2), Pr = B(lr), Cr = j(Pr, 2);
    z(lr), z(sr), Ae(() => {
      vs(vt, g(n)), $e(ar, `${g(p) ?? ""} từ`);
    }), F("input", vt, b), F("click", Pr, v), F("click", Cr, y), U(P, fe);
  }, Qa = (P) => {
    var fe = ff(), vt = B(fe), sr = B(vt), Bt = B(sr);
    sn(Bt), Qt(2), z(sr), Qt(2), z(vt);
    var ar = j(vt, 2), lr = B(ar), Pr = tt(lr), Cr = j(lr, 2), qi = B(Cr);
    ri(qi, 17, () => g(a), (H) => H.name, (H, le) => {
      var Ie = ks(), ur = B(Ie), Or = tt(ur, !0), En = j(ur);
      z(Ie), Ae(() => {
        $e(Or, g(le).name), $e(En, ` — ${g(le).description ?? ""}`);
      }), U(H, Ie);
    });
    var Xa = j(qi, 2), Za = (H) => {
      var le = af();
      U(H, le);
    };
    De(Xa, (H) => {
      g(a).length === 0 && H(Za);
    }), z(Cr), z(ar);
    var kn = j(ar, 2), $n = j(B(kn), 2), or = B($n);
    sn(or);
    var el = j(or, 2);
    z($n);
    var tl = j($n, 2), rl = (H) => {
      var le = lf(), Ie = tt(le, !0);
      Ae(() => $e(Ie, g(d))), U(H, le);
    };
    De(tl, (H) => {
      g(d) && H(rl);
    }), z(kn);
    var Ii = j(kn, 2), Sn = B(Ii), ji = B(Sn), nl = j(ji), il = (H) => {
      var le = of();
      F("click", le, $), U(H, le);
    };
    De(nl, (H) => {
      g(_).length && H(il);
    }), z(Sn);
    var Wi = j(Sn, 2), Di = B(Wi);
    ri(Di, 17, () => g(_), du, (H, le) => {
      var Ie = ks();
      let ur;
      var Or = B(Ie), En = tt(Or, !0), ll = j(Or);
      z(Ie), Ae((ol) => {
        ur = Et(Ie, 1, "", null, ur, { err: g(le).ok === !1 }), $e(En, g(le).tool || g(le).step), $e(ll, ` → ${ol ?? ""}`);
      }, [() => String(g(le).result).slice(0, 120)]), U(H, Ie);
    });
    var sl = j(Di, 2), al = (H) => {
      var le = uf();
      U(H, le);
    };
    De(sl, (H) => {
      g(_).length === 0 && H(al);
    }), z(Wi), z(Ii), z(fe), Ae(() => {
      bu(Bt, g(h)), $e(Pr, `Tool đã đăng ký (${g(a).length ?? ""}) · MCP server: ${g(o) ?? ""}`), vs(or, g(l)), $e(ji, `Trace (${g(_).length ?? ""}) `);
    }), F("change", Bt, c), F("input", or, (H) => T(l, H.currentTarget.value, !0)), F("keydown", or, (H) => H.key === "Enter" && S()), F("click", el, S), U(P, fe);
  };
  De(Va, (P) => {
    g(f) === "notes" ? P(Ya) : P(Qa, -1);
  }), z(J), bn(J, (P) => T(s, P), () => g(s)), Ae(() => {
    he = Et(Q, 1, "panel-resize-handle", null, he, { dragging: g(i) }), gt(Q, "title", `Kéo để đổi cỡ panel (hẹp nhất ${Zu.min ?? ""}px)`), ft = Et(Z, 1, "panel-tab", null, ft, { active: g(f) === "notes" }), gt(Z, "aria-selected", g(f) === "notes"), Ar = Et(ct, 1, "panel-tab", null, Ar, { active: g(f) === "agent" }), gt(ct, "aria-selected", g(f) === "agent");
  }), F("pointerdown", Q, D), F("pointermove", Q, Y), F("pointerup", Q, W), F("click", Z, () => K.setPanelTab("notes")), F("click", ct, () => K.setPanelTab("agent")), F("click", Ga, () => K.setRightPanelOpen(!1)), U(e, J), nr();
}
yn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "change",
  "keydown"
]);
var za = class {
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
function df(e) {
  const t = [], r = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let n;
  for (; n = r.exec(e); ) t.push(n[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Ba(e) {
  const t = df(String(e));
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
function Ja(e = {}) {
  const t = new za();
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
      value: Ba(r)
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
  ToolRegistry: za,
  createDefaultRegistry: Ja,
  safeCalc: Ba
});
function Ri(e = []) {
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
function Ha(e) {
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
async function Fa(e = {}) {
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
  const o = typeof n.list == "function" ? n.list() : [], d = a || Ri(o), h = [];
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
    const v = Ha(b);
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
  buildSystemPrompt: Ri,
  extractJsonAction: Ha,
  runAgent: Fa
});
var Ua = "jarvis_mcp_servers";
function Li() {
  try {
    const e = localStorage.getItem(Ua), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((r) => r && r.url) : [];
  } catch {
    return [];
  }
}
function Ka(e) {
  try {
    return localStorage.setItem(Ua, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch {
    return !1;
  }
}
function hf(e = {}) {
  const { getClient: t } = e, r = Li();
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
  loadMcpServers: Li,
  saveMcpServers: Ka,
  createMcpHandlers: hf
});
function $s(e) {
  const t = e ?? document.getElementById("svelte-root");
  return t ? Mr(Gu, { target: t }) : null;
}
function Ss(e) {
  const t = e ?? document.getElementById("composer-root");
  return t ? Mr(nf, { target: t }) : null;
}
function Es(e) {
  const t = e ?? document.getElementById("side-panel-root");
  if (!t) return null;
  const r = Mr(vf, { target: t }), n = () => {
    t.style.setProperty("--panel-width", K.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", K.state.rightPanelOpen), t.setAttribute("aria-hidden", K.state.rightPanelOpen ? "false" : "true");
  };
  return n(), Da(n), r;
}
if (typeof window < "u") {
  let r = function() {
    const n = document.getElementById("btn-toggle-side-panel");
    if (!n) return;
    const i = () => {
      const s = K.state.rightPanelOpen;
      n.setAttribute("aria-pressed", s ? "true" : "false"), n.classList.toggle("active", s);
    };
    n.addEventListener("click", () => K.toggleRightPanel()), Da(i), i();
  };
  window.appConfirm = (n) => ms("confirm", String(n ?? "")).then((i) => i === !0), window.appPrompt = (n, i) => ms("prompt", String(n ?? ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => K.toggleRightPanel(),
    setRightPanelOpen: (n) => K.setRightPanelOpen(n),
    setRightPanelWidth: (n) => K.setRightPanelWidth(n),
    setPanelTab: (n) => K.setPanelTab(n),
    setComposerSending: (n) => K.setComposerSending(n),
    pushAgentTrace: (n) => K.pushAgentTrace(n),
    clearAgentTrace: () => K.clearAgentTrace(),
    getSnapshot: () => Xu()
  }, window.mountJarvisIsland = $s, window.mountJarvisComposer = Ss, window.mountJarvisSidePanel = Es;
  const e = Ja({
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
    runAgent: (n) => Fa({
      registry: e,
      ...n
    }),
    systemPrompt: () => Ri(e.list()),
    mcpServers: () => Li(),
    setMcpServers: (n) => Ka(n)
  };
  const t = () => {
    document.getElementById("svelte-root") && $s(), document.getElementById("composer-root") && Ss(), document.getElementById("side-panel-root") && Es(), r();
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  Ss as mountJarvisComposer,
  $s as mountJarvisIsland,
  Es as mountJarvisSidePanel
};
