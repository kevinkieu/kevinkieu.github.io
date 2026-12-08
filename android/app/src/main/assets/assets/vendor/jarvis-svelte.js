var Ss = Array.isArray, nl = Array.prototype.indexOf, Xt = Array.prototype.includes, nn = Array.from, Wi = Object.keys, sn = Object.defineProperty, kt = Object.getOwnPropertyDescriptor, il = Object.getOwnPropertyDescriptors, sl = Object.prototype, al = Array.prototype, Es = Object.getPrototypeOf, Di = Object.isExtensible, Tt = () => {
};
function ll(e) {
  for (var t = 0; t < e.length; t++) e[t]();
}
function xs() {
  var e, t;
  return {
    promise: new Promise((r, n) => {
      e = r, t = n;
    }),
    resolve: e,
    reject: t
  };
}
function _r(e) {
  "@babel/helpers - typeof";
  return _r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _r(e);
}
function ol(e, t) {
  if (_r(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (_r(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ul(e) {
  var t = ol(e, "string");
  return _r(t) == "symbol" ? t : t + "";
}
function R(e, t, r) {
  return (t = ul(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var of = 1 << 24, Fe = 1024, Je = 2048, ve = 4096, ai = 8192, Ts = 16384, li = 32768, Dn = 1 << 25, an = 65536, uf = 1 << 17, ff = 1 << 18, Zt = 1 << 19, fl = 1 << 20, Mt = 1 << 25, zi = 1 << 21, oi = 1 << 22, Rt = 1 << 23, cl = 1 << 27, jt = 1 << 26, Nr = /* @__PURE__ */ Symbol("$state"), Ms = /* @__PURE__ */ Symbol("component"), vl = /* @__PURE__ */ Symbol("legacy props"), dl = /* @__PURE__ */ Symbol("proxy path"), zn = /* @__PURE__ */ Symbol("attributes"), Bn = /* @__PURE__ */ Symbol("class"), hl = /* @__PURE__ */ Symbol("style"), Rr = /* @__PURE__ */ Symbol("text"), dr = /* @__PURE__ */ Symbol("form reset");
var Hn = new class extends Error {
  constructor(...t) {
    super(...t), R(this, "name", "StaleReactionError"), R(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), _l = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var pl = {
  fragment: 11,
  element: 1,
  text: 3,
  comment: 8
}, gt = {}, ae = /* @__PURE__ */ Symbol("uninitialized");
function gl() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ln(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
function wl() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var M = !1;
function Ee(e) {
  M = e;
}
var I;
function we(e) {
  if (e === null)
    throw ln(), gt;
  return I = e;
}
function on() {
  return we(/* @__PURE__ */ Ke(I));
}
function z(e) {
  if (M) {
    if (/* @__PURE__ */ Ke(I) !== null)
      throw ln(), gt;
    I = e;
  }
}
function zr(e = 1) {
  if (M) {
    for (var t = e, r = I; t--; ) r = /* @__PURE__ */ Ke(r);
    I = r;
  }
}
function Br(e = !0) {
  for (var t = 0, r = I; ; ) {
    if (Ge(r) === 8) {
      var n = Dt(r) ?? "";
      if (n === "]") {
        if (t === 0) return r;
        t -= 1;
      } else (n === "[" || n === "[!" || n.startsWith("[?") || n[0] === "[" && !isNaN(Number(n.slice(1)))) && (t += 1);
    }
    var i = /* @__PURE__ */ Ke(r);
    e && mi(r), r = i;
  }
}
function ui(e) {
  if (!e || Ge(e) !== 8)
    throw ln(), gt;
  return Dt(e) ?? "";
}
function As(e) {
  return e === this.v;
}
function Ps(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Cs(e) {
  return !Ps(e, this.v);
}
function Os(e) {
  throw new Error("https://svelte.dev/e/custom_renderer_unsupported_operation");
}
function ml(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function yl(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function bl() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function kl(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function $l() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Sl() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Ns() {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function El() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function xl() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Tl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ml() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
var q = !1, fi = !1;
var Y = !1, Et = [];
function Rs() {
  var e = Et;
  Et = [], ll(e);
}
function wt(e) {
  if (Et.length === 0 && !hr) {
    var t = Et;
    queueMicrotask(() => {
      t === Et && Rs();
    });
  }
  Et.push(e);
}
function Al() {
  for (; Et.length > 0; ) Rs();
}
var Pl = ~(Je | ve | Fe);
function fe(e, t) {
  e.f = e.f & Pl | t;
}
function $r(e) {
  (e.f & 512) !== 0 || e.edges === null ? fe(e, Fe) : fe(e, ve);
}
var ne = null;
function Yt(e) {
  ne = e;
}
function er(e, t = !1, r) {
  ne = {
    p: ne,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: O,
    l: fi && !t ? {
      s: null,
      u: null,
      $: []
    } : null
  };
}
function tr(e) {
  var t = ne, r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r) ia(n);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ne = t.p, ci(e);
}
function ci(e = {}) {
  return sn(e, Ms, { value: !0 }), e;
}
function Sr() {
  return !fi || ne !== null && ne.l === null;
}
var y = null;
function Ls(e) {
  y = e;
}
var Hr = 0, Lr = [];
function at(e) {
  var t = y;
  return y = e, Hr += 1, M && e !== null && (Ee(!1), Lr.push(Hr)), t;
}
function lt(e) {
  Lr[Lr.length - 1] === Hr && (Lr.pop(), Ee(!0)), Hr -= 1, y = e;
}
function Is(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function vi(e, t) {
  Is(e, t), t.add(e);
}
function P(e, t, r) {
  Is(e, t), t.set(e, r);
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
function Cl(e, t, r, n) {
  var i = O, s = t.map(Sr() ? di : js);
  if (!q) {
    n(s);
    return;
  }
  var a = e.filter((h) => !h.settled);
  if (a.length > 0) {
    var l = Ol(), o = qs();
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
      var h = r.map((_) => /* @__PURE__ */ Ll(_)), f = null;
      vn(() => {
        for (var _ of h) if (Il(_)) {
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
      }, an);
    }
  }
}
function Ol() {
  var e = O, t = C, r = ne, n = E, i = Y ? y : null;
  if (0) var s;
  return function(l = n) {
    Ue(e), xe(t), Yt(r), Y && Ls(i), l !== null && (e.f & 16384) === 0 && Se(l).activate();
  };
}
var Nl = !1;
function Fn(e = !0) {
  Nl = !1, Ue(null), xe(null), Yt(null), Y && Ls(null), e && E?.deactivate();
}
var Rl = null;
function qs() {
  var e = O, t = e.b, r = Se(E);
  return r.increment(e), t?.update_effect_pending(1), () => {
    t?.update_effect_pending(-1), Se(r).decrement(e);
  };
}
function Se(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function di(e) {
  var t = 2 | Je;
  return O !== null && (O.f |= Zt), {
    ctx: ne,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: As,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: ae,
    wv: 0,
    parent: O,
    ac: null
  };
}
var We = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ll(e, t, r, n) {
  var i = mr(ae);
  i.f |= oi;
  var s = /* @__PURE__ */ new Set(), a = Rl, l = a && E, o = a && [];
  function d(h = !1) {
    var f = o;
    if (f !== null) {
      o = h ? null : [], h && (l = null);
      for (const _ of f) _();
    }
  }
  return So(() => {
    var h = O, f = xs();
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
    var b = E, v = qs();
    b.async_deriveds.get(h)?.reject(We), s.add(f), b.async_deriveds.set(h, f);
    const m = (w, S = void 0) => {
      if (o !== null && S !== We && (l ?? (l = b), Se(b) !== Se(l))) {
        o.push(() => {
          var W = (h.f & 16384) !== 0 || (b.linked ? b.async_deriveds.get(h) !== f : !Se(b).linked);
          m(w, W ? We : S);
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
    f.promise.then(m, (w) => m(null, w || "unknown"));
  }), bi(() => {
    n?.(We), n = void 0;
    for (const h of s) h.reject(We);
    o !== null && queueMicrotask(() => d(!0));
  }), i;
}
function Il(e) {
  return (T?.get(e) ?? e).v === ae;
}
// @__NO_SIDE_EFFECTS__
function At(e) {
  const t = /* @__PURE__ */ di(e);
  return q || ca(t), t;
}
// @__NO_SIDE_EFFECTS__
function js(e) {
  const t = /* @__PURE__ */ di(e);
  return t.equals = Cs, t;
}
function ql(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1) de(t[r]);
  }
}
function un(e) {
  var t = O, r = e.parent;
  if (!Ye && r !== null && e.v !== ae && (r.f & 24576) !== 0)
    return gl(), $r(e), e.v;
  Ue(r);
  var n = wr;
  try {
    return ql(e), pa(e);
  } finally {
    Ue(t);
  }
}
function pr(e) {
  var t = e;
  if (_n(t)) {
    var r = ee?.records, n = r?.get(t);
    n !== void 0 && Zr(n.deps, n.dv) ? (r.delete(t), ma(t, n)) : un(t);
  }
}
function Fr(e) {
  var t = me, r = t.get(e);
  if (r !== void 0 || ge !== null && (e.f & 512) === 0 && (r = Oo(e), r !== void 0))
    return r;
  var n = br, i = ee, s = T.get(e), a = s ?? e, l = s === void 0 ? (e.f & jt) !== 0 : s.assigned, o = i.get_record(e);
  return l && !xi((o ?? e).deps, a.wv) ? r = a : o !== void 0 && Zr(o.deps, o.dv) ? r = o : s === void 0 && !l && e.dv !== null && Zr(e.deps, e.dv) ? r = e : (un(e), r = i.records?.get(e) ?? e), (e.f & 512) !== 0 ? t.set(e, r) : ge !== null && No(e, r, n), r;
}
function jl(e) {
  if (e.effects !== null)
    for (const t of e.effects) (t.teardown || (t.f & 134217728) !== 0) && (t.teardown?.(), Mi(t), t.fn !== null && (t.teardown = Tt), Ai(t), $i(t));
}
function Ws(e) {
  if (e.effects !== null)
    for (const t of e.effects) t.teardown && t.fn !== null && Qt(t);
}
var Ds, ue = null, $t = null, E = null, Ir = null, Z = null;
function Jn(e) {
  Z = e;
}
function fn(e) {
  var t = Z = {
    reverted_values: new Map(Z?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: Z
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function zs(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
var T = null, me = null, ee = null, Un = null, qr = /* @__PURE__ */ new Set(), Lt = /* @__PURE__ */ new Set(), hr = !1, gr = null, Jr = null, Bs = 0;
var yt = null, En = 0, Wl = 1, Ur = null, Kn = /* @__PURE__ */ new WeakMap(), xn = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ new WeakMap(), Ze = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), Tn = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakSet(), ot = class Hs {
  constructor() {
    vi(this, x), R(this, "id", Wl++), R(this, "started", !1), R(this, "linked", !0), R(this, "prev", null), R(this, "next", null), R(this, "async_deriveds", /* @__PURE__ */ new Map()), R(this, "current", /* @__PURE__ */ new Map()), R(this, "previous", /* @__PURE__ */ new Map()), R(this, "records", null), R(this, "folded", []), P(this, Kn, /* @__PURE__ */ new Map()), P(this, xn, /* @__PURE__ */ new Map()), P(this, _e, /* @__PURE__ */ new Map()), P(this, rt, []), P(this, fr, null), P(this, it, /* @__PURE__ */ new Map()), P(this, Ze, []), P(this, Ut, /* @__PURE__ */ new Set()), P(this, Ft, /* @__PURE__ */ new Set()), R(this, "is_fork", !1), R(this, "merged", null), R(this, "merge_requests", /* @__PURE__ */ new Set()), P(this, Tn, !1), P(this, lr, !1), $t === null ? ue = $t = this : ($t.next = this, this.prev = $t), $t = this;
  }
  is_skipped(t) {
    for (var r = t; r !== null; r = r.parent) if (k(x, this, cr).call(this, r)) return !0;
    return !1;
  }
  is_blocked_by(t, r = null) {
    if (!q) return !1;
    for (var n = t; n !== null && n !== r; n = n.parent)
      if (k(x, this, cr).call(this, n) || (n.f & 16512) === 128 && n.b.is_pending) return !1;
    return n === r;
  }
  is_boundary_ready(t) {
    if (!q) return !0;
    for (var r = t; r !== null; r = r.parent) if ((r.f & 24576) !== 0 || k(x, this, cr).call(this, r)) return !1;
    for (var n = ue; n !== null; n = n.next)
      if (!(n !== this && !u(Tn, n))) {
        for (const i of u(_e, n).keys()) if (this.is_blocked_by(i, t)) return !1;
      }
    return !0;
  }
  skip_effect(t) {
    u(Ut, this).add(t), u(Ft, this).delete(t);
  }
  unskip_effect(t) {
    (u(Ut, this).delete(t) || !u(Ft, this).has(t) && ((t.f & 33554432) !== 0 || this.folded.some((r) => u(Ut, r).has(t)))) && this.revalidate_branch(t), u(Ft, this).add(t);
  }
  unskip_new_effect(t) {
    u(Ft, this).add(t);
  }
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & 24576) === 0 && !k(x, this, cr).call(this, r) && ((n & 131168) === 0 && r.fn !== null && this.schedule(r, ve), this.revalidate_branch(r));
    }
  }
  capture(t, r, n, i = !1, s = null) {
    var a = this.previous.get(t), l = Gl(this, t);
    a === void 0 && (a = l?.previous.get(t), a === void 0 && (t.v !== ae || (t.f & 4194306) === 0) && (a = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Rt) !== 0,
      assigned: (t.f & jt) !== 0
    }), a !== void 0 && this.previous.set(t, a)), Ye ? zs(t) : a !== void 0 && (Z?.reverted_values.set(t, a), Z?.derived_cache.clear());
    var o = {
      v: r,
      wv: n ? t.wv : Ei(),
      e: i,
      assigned: (t.f & 2) !== 0,
      async: (t.f & oi) !== 0
    };
    this.current.set(t, o), jr && (Pt ?? (Pt = /* @__PURE__ */ new Set())).add(t), T?.set(t, o), n && hn(), me?.delete(t), !this.is_fork && l !== null && l.previous.set(t, o), !this.is_fork && !n && l === null && Vl(t, o), n || (yt = null, En = 0, this.mark(t, Je, s), yt = null, Xi && wr.size > 0 && Xl === 0 && Zl());
  }
  deactivate() {
    E = Ir = T = me = ee = null;
  }
  flush() {
    var t = fn(this.previous);
    try {
      if (k(x, this, Hi).call(this), qr.size > 0) for (const r of qr)
        qr.delete(r), r.linked && !u(lr, r) && k(x, r, Hi).call(r);
    } finally {
      Bs = 0, Un = null, gr = null, Jr = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    k(x, this, Us).call(this, u(xn, this));
    for (const t of this.async_deriveds.values()) t.reject(We);
    k(x, this, Gr).call(this), u(fr, this)?.resolve();
  }
  commit_writes() {
    q && (L(Tn, this, !0), k(x, this, Fl).call(this), this.linked && this.prev !== null && k(x, this, Jl).call(this));
  }
  increment(t) {
    if (q) {
      var r = u(_e, this).get(t) ?? 0;
      u(_e, this).set(t, r + 1);
    }
  }
  decrement(t) {
    q && (u(rt, this).push(t), !u(lr, this) && (L(lr, this, !0), wt(() => {
      L(lr, this, !1), this.linked && this.flush();
    })));
  }
  oncommit(t) {
    u(Kn, this).set(t, ht?.size ? ht : null);
  }
  ondiscard(t) {
    u(xn, this).set(t, ht?.size ? ht : null);
  }
  settled() {
    return (u(fr, this) ?? L(fr, this, xs())).promise;
  }
  static ensure() {
    if (E === null) {
      const t = E = new Hs();
      Ir === null && !hr && wt(() => {
        t.started || t.flush();
      });
    }
    return E;
  }
  activate() {
    if (E = this, ee = this, Ur !== this.id && (Ur = null), !q) {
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
        if (t.id < this.id && k(x, t, Js).call(t, this)) this.folded.push(t);
        else for (const [r, n] of t.previous) !T.has(r) && ((r.f & 2) !== 0 || !r.equals(n.v)) && T.set(r, n);
  }
  get_record(t) {
    for (var r = this.records?.get(t), n = this.folded.length; r === void 0 && n--; ) r = this.folded[n].records?.get(t);
    return r;
  }
  mark(t, r, n = null) {
    var i = t.reactions;
    if (i !== null) {
      var s = Sr(), a = i.length;
      if (En += a, En > 1e5 && yt === null && (yt = /* @__PURE__ */ new Set()), yt !== null) {
        if (yt.has(t)) return;
        yt.add(t);
      }
      for (var l = 0; l < a; l++) {
        var o = i[l], d = o.f;
        if (!(!s && o === O)) {
          var h = (d & Je) === 0;
          if (Xi && (d & 131072) !== 0)
            this.is_fork || (h && fe(o, r), wr.add(o));
          else if ((d & 2) !== 0) {
            h && fe(o, r);
            var f = o;
            me?.delete(f), this.mark(f, ve, n);
          } else if (h) {
            var _ = o;
            (d & 16) !== 0 && Xe !== null && (fe(_, r), Xe.add(_)), n !== null ? (fe(_, r), n.push(_)) : this.schedule(_, r);
          }
        }
      }
    }
  }
  schedule(t, r) {
    if (Un = t, ee !== null && ee !== this && t !== C) {
      k(x, this, Kr).call(this, t, (t.f & 2097152) !== 0 ? r : ve);
      return;
    }
    if (Ir !== this && C === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        k(x, this, Kr).call(this, t, ve);
        return;
      }
      r = ve;
    }
    k(x, this, Ks).call(this, t, r);
  }
};
Ds = ot;
function Bi() {
  if (!q) return !1;
  if (this.is_fork) return !0;
  for (const e of u(_e, this).keys()) if (this.is_blocked_by(e)) return !0;
  return !1;
}
function cr(e) {
  return u(Ut, this).has(e) || (e.f & 33554432) !== 0 && !u(Ft, this).has(e);
}
function Dl() {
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
          t.f ^= Fe;
        }
      }
      r || e.push(t);
    }
  return L(Ze, this, []), e;
}
function Hi() {
  for (var e = this; e !== null; ) e = k(x, e, zl).call(e);
}
function zl() {
  if (E = Ir = this, u(rt, this).length > 0) {
    for (const c of u(rt, this)) {
      var e = u(_e, this).get(c) ?? 0;
      e <= 1 ? u(_e, this).delete(c) : u(_e, this).set(c, e - 1);
    }
    u(rt, this).length = 0;
  }
  if (Z?.derived_cache.clear(), q && this.started && Ur !== this.id && k(x, this, Fs).call(this, this.current.keys()), this.started = !0, Ur = this.id, u(it, this).size > 0) {
    for (const [c, p] of u(it, this)) k(x, this, Ks).call(this, c, p);
    u(it, this).clear();
  }
  this.activate();
  for (var t = gr = [], r = [], n = Jr = []; u(Ze, this).length > 0; ) {
    Bs++ > 1e3 && (k(x, this, Gr).call(this), Ul());
    for (const c of k(x, this, Dl).call(this)) try {
      k(x, this, Bl).call(this, c, t, r);
    } catch (p) {
      throw Gn(c, !0), k(x, this, Bi).call(this) || this.discard(), p;
    }
    if (u(Ze, this).length > 0) {
      for (const c of r) u(Ze, this).push(c);
      for (const c of t) u(Ze, this).push(c);
      r.length = 0, t.length = 0;
    }
  }
  if (E = null, n.length > 0) {
    var i = Ds.ensure();
    for (const c of n) (c.f & 1024) === 0 && i.schedule(c, ve);
  }
  if (gr = null, Jr = null, this.merge_requests.size > 0) {
    const c = Array.from(this.merge_requests, Se).filter((p) => p !== this && p.linked && !p.is_fork).sort((p, b) => p.id - b.id);
    if (this.merge_requests.clear(), c.length > 0) {
      k(x, this, Bt).call(this, r), k(x, this, Bt).call(this, t);
      for (var s = this, a = c.length; a--; ) {
        var l = c[a];
        l !== s && (k(x, l, Fi).call(l, s), s = l);
      }
      return s;
    }
  }
  if (k(x, this, Bi).call(this)) {
    k(x, this, Bt).call(this, r), k(x, this, Bt).call(this, t);
    for (const c of u(Ut, this)) Gn(c);
    return n.length > 0 ? E : null;
  }
  const o = k(x, this, Hl).call(this);
  if (o)
    return k(x, this, Bt).call(this, r), k(x, this, Bt).call(this, t), k(x, o, Fi).call(o, this), o;
  if (q && Lt.size > 0)
    for (const c of Lt) c.is_ready(this) && (c.reveal(), c.queue_effects(t));
  k(x, this, Gs).call(this, !0), k(x, this, Us).call(this, u(Kn, this));
  var d = jr, h = Pt;
  try {
    jr = !0;
    var f = Ui(r);
    Y && Ji !== null && Ji(), Ui(t, f);
  } finally {
    jr = d, Pt = h;
  }
  u(fr, this)?.resolve();
  var _ = E;
  if (u(_e, this).size === 0 && (u(Ze, this).length === 0 || _ !== null) && k(x, this, Gr).call(this), q && this.commit_writes(), _ !== null && Z !== null)
    for (const [c, p] of Z.reverted_values) _.previous.get(c)?.wv !== p.wv && Z.reverted_values.delete(c);
  return _;
}
function Fs(e) {
  if (q) {
    var t = new Set(e), r = /* @__PURE__ */ new Set();
    for (const a of t) {
      var n = a.reactions;
      if (n !== null)
        for (const l of n) {
          var i = l.f;
          if ((i & 2) !== 0) {
            (i & 1024) !== 0 && fe(l, ve), t.add(l);
            continue;
          }
          var s = l;
          r.has(s) || (r.add(s), (i & 155648) === 0 && !this.is_skipped(s) && this.schedule(s, ve));
        }
    }
  }
}
function Bl(e, t, r) {
  e.f ^= Fe;
  for (var n = e.first; n !== null; ) {
    var i = n.f, s = (i & 96) !== 0;
    if (!(s && (i & 1024) !== 0 || (i & 139264) !== 0 || k(x, this, cr).call(this, n)) && n.fn !== null) {
      s ? n.f ^= Fe : (i & 4) !== 0 ? t.push(n) : q && (i & 16777224) !== 0 ? r.push(n) : _n(n) && Qt(n);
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
function Hl() {
  for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && k(x, this, Js).call(this, e)) return e;
  return null;
}
function Js(e) {
  for (const t of this.current.keys()) if (e.current.has(t)) return !0;
  return !1;
}
function Fi(e) {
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
    (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(n, i), e.records?.delete(n), en(n, t);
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
    for (const [n, i] of u(it, e)) k(x, this, Kr).call(this, n, i);
    u(it, e).clear();
  }
  const r = () => e.discard();
  this.oncommit(r), this.ondiscard(r), e.merged = this, k(x, e, Gr).call(e);
}
function Kr(e, t) {
  (t === 2048 || u(it, this).get(e) !== 2048) && u(it, this).set(e, t);
}
function Bt(e) {
  for (var t = 0; t < e.length; t += 1) {
    var r = e[t], n = r.f & (Je | ve);
    n !== 0 && (k(x, this, Kr).call(this, r, r.dv === null ? ve : n), fe(r, Fe));
  }
}
function Fl() {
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
          n && e ? i.discard() : t.length > 0 && (k(x, i, Fs).call(i, t), qr.add(i));
        }
      }
    this.current.clear(), this.previous.clear();
  }
}
function Us(e) {
  pn(() => {
    for (const [r, n] of e) {
      if (n === null) {
        r(this);
        continue;
      }
      var t = fn();
      for (const [i, s] of n) t.reverted_values.has(i) && t.reverted_values.set(i, s);
      try {
        r(this);
      } finally {
        Z = t.parent;
      }
    }
  }), e.clear();
}
function Ks(e, t) {
  (e.f & 2048) === 0 && fe(e, t), u(Ze, this).push(e);
}
function Gs(e = !1) {
  var t = this.records;
  if (t !== null) {
    this.records = null;
    for (const [n, i] of t) {
      if ((n.f & 16386) === 0) {
        var r = (n.f & 4194304) !== 0 && Vn(i) && !Vn(n);
        if (e && !r && (ma(n, i), (n.f & 4194304) !== 0))
          for (let s = ue; s !== null; s = s.next) s !== this && !s.records?.has(n) && s.async_deriveds.get(n)?.reject(We);
        Wo(n);
      }
      en(n, i);
    }
  }
}
function Jl() {
  if (q) {
    var e = this.prev, t = ue;
    e.next = this.next, this.next === null ? $t = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = ue = this, this.id = t.id - 1;
  }
}
function Gr() {
  if (this.linked) {
    var e = this.prev, t = this.next;
    e === null ? ue = t : e.next = t, t === null ? $t = e : t.prev = e, this.linked = !1, k(x, this, Gs).call(this);
  }
}
var Ji = null;
function hi(e) {
  var t = hr, r = ee !== E ? ee : null;
  hr = !0;
  try {
    var n;
    for (e && (hi(), n = e()); ; ) {
      if (Al(), E === null) return n;
      E.flush();
    }
  } finally {
    hr = t, ee = r;
  }
}
function Ul() {
  if (0) {
    var e;
    for (const r of E.current.keys()) for (const [n, i] of r.updated ?? [])
      var t;
  }
  try {
    $l();
  } catch (r) {
    Be(r, Un);
  }
}
var jr = !1, Pt = null, Xe = null, ht = null;
function Kl(e) {
  if ((e.f & 32772) !== 4) return !1;
  for (var t = e.b; t !== null; t = t.parent) if (t.is_pending)
    return t.defer_effect(e), !0;
  return !1;
}
function Ui(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var i = e[n++];
    if ((i.f & 24576) === 0 && !E?.is_skipped(i) && !Kl(i) && _n(i)) {
      Xe = /* @__PURE__ */ new Set();
      var s = yr;
      if (Qt(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && aa(i), Xe?.size > 0) {
        var a = Z;
        t !== null && fn(t);
        var l = ht;
        ht = new Map(t);
        try {
          for (const d of Xe) {
            if ((d.f & 24576) !== 0 || E?.is_skipped(d)) continue;
            const h = [d];
            let f = d.parent;
            for (; f !== null; )
              Xe.has(f) && (Xe.delete(f), h.push(f)), f = f.parent;
            for (let _ = h.length - 1; _ >= 0; _--) {
              const c = h[_];
              (c.f & 24576) !== 0 || E?.is_skipped(c) || Qt(c);
            }
          }
        } finally {
          ht = l, Xe?.clear(), Z = a;
        }
      }
      if (yr !== s && E !== null && Pt !== null) for (const d of Pt) {
        var o = E.current.get(d);
        o !== void 0 && o.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(d, o);
      }
    }
    Pt?.clear();
  }
  return Xe = null, t;
}
function Gl(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); ) r = r.next;
  return r;
}
function Vl(e, t) {
  hn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Rt : e.f & ~Rt, (e.f & 2) !== 0 && (e.f |= jt, $r(e));
}
function Yl(e) {
  var t = T, r = me, n = ee;
  T = me = ee = null;
  try {
    e();
  } finally {
    T = t, me = r, ee = n;
  }
}
function Gn(e, t = !1) {
  if (!(!t && (e.f & 32) !== 0 && (e.f & 1024) !== 0)) {
    fe(e, Fe);
    for (var r = e.first; r !== null; )
      Gn(r, t), r = r.next;
  }
}
function Ki(e, t) {
  return e.label = t, Ql(e.v, t), e;
}
function Ql(e, t) {
  var r;
  try {
    r = e?.[dl];
  } catch {
    return e;
  }
  return r?.call(e, t), e;
}
var wr = /* @__PURE__ */ new Set();
var Xl = 0;
function mr(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: As,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Q(e, t) {
  const r = mr(e, t);
  return ca(r), r;
}
// @__NO_SIDE_EFFECTS__
function _i(e, t = !1, r = !0) {
  const n = mr(e);
  if (t || (n.equals = Cs), fi && r && ne !== null && ne.l !== null) {
    var i;
    ((i = ne.l).s ?? (i.s = [])).push(n);
  }
  return n;
}
function Wr(e) {
  C !== null && (!Pe || (C.f & 131072) !== 0) && Sr() && (C.f & 4325394) !== 0 && (Ne === null || !Ne.has(e)) && Tl();
}
function N(e, t, r = !1) {
  return Wr(e), dt(e, t, r);
}
function dt(e, t, r = !1) {
  let n = r ? et(t) : t;
  return Vr(e, n, Jr);
}
function Vr(e, t, r = null) {
  var n = e.equals(t) && (e.f & 8388608) === 0, i = T?.get(e);
  if (!n || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var s = ot.ensure();
    (e.f & 67110914) === 2050 && un(e), s.capture(e, t, n, !1, r), Sr() && O !== null && (O.f & 1024) !== 0 && (O.f & 96) === 0 && (ke === null ? Po([e]) : ke.push(e));
  } else Ye && zs(e);
  return t;
}
function Zl() {
  Yl(eo);
}
function eo() {
  for (const e of wr) {
    (e.f & 1024) !== 0 && fe(e, ve);
    let t;
    try {
      t = _n(e);
    } catch {
      t = !0;
    }
    t && Qt(e);
  }
  wr.clear();
}
function Gi(e) {
  dt(e, e.v + 1);
}
var to = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function Mn(e) {
  return (T?.get(e) ?? e).v;
}
function Vi(e) {
  return ((Ye && e.wv <= dn ? Z?.reverted_values.get(e) : void 0) ?? T?.get(e) ?? e).v;
}
function et(e) {
  if (typeof e != "object" || e === null || Nr in e || Ms in e) return e;
  const t = Es(e);
  if (t !== sl && t !== al) return e;
  var r = /* @__PURE__ */ new Map(), n = Ss(e), i = /* @__PURE__ */ Q(0), s = null, a = Ot, l = (_) => {
    if (Ot === a) return _();
    var c = C, p = Ot;
    xe(null), ts(a);
    var b = _();
    return xe(c), ts(p), b;
  };
  n && r.set("length", /* @__PURE__ */ Q(e.length, s));
  var o = "";
  let d = !1;
  function h(_) {
    if (!d) {
      d = !0, o = _, Ki(i, `${o} version`);
      for (const [c, p] of r) Ki(p, ro(o, c));
      d = !1;
    }
  }
  var f = (_, c) => l(() => {
    var p = c?.writable ? c.value : ae, b = /* @__PURE__ */ Q(p, s);
    try {
      b.v = et(p);
    } catch {
    }
    return b;
  });
  return new Proxy(e, {
    defineProperty(_, c, p) {
      (!("value" in p) || p.configurable === !1 || p.enumerable === !1 || p.writable === !1) && El(), Wr(i);
      var b = r.get(c);
      return b === void 0 ? l(() => {
        var v = /* @__PURE__ */ Q(p.value, s);
        return r.set(c, v), v;
      }) : dt(b, p.value, !0), !0;
    },
    deleteProperty(_, c) {
      Wr(i);
      var p = r.get(c);
      return p === void 0 && c in _ && (p = f(c, kt(_, c)), r.set(c, p)), p !== void 0 && (dt(p, ae), Gi(i)), !0;
    },
    get(_, c, p) {
      if (c === Nr) return e;
      var b = r.get(c), v = c in _;
      if (b === void 0 && (!v || kt(_, c)?.writable) && (b = l(() => {
        var w = et(v ? _[c] : ae), S = /* @__PURE__ */ Q(w, s);
        return S;
      }), r.set(c, b)), b !== void 0) {
        var m = g(b);
        return m === ae ? void 0 : m;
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
      if (c === Nr) return !0;
      var p = r.get(c), b = p === void 0 && Reflect.has(_, c);
      return p !== void 0 || (O !== null || C !== null) && (!b || kt(_, c)?.writable) ? (p === void 0 && (p = l(() => {
        var v = b ? et(_[c]) : ae, m = /* @__PURE__ */ Q(v, s);
        return m;
      }), r.set(c, p)), g(p) !== ae) : b;
    },
    set(_, c, p, b) {
      Wr(i);
      var v = r.get(c), m = c in _;
      if (n && c === "length") for (var w = p; w < Mn(v); w += 1) {
        var S = r.get(w + "");
        S === void 0 && w in _ && (S = f(w + "", kt(_, w)), r.set(w + "", S)), S !== void 0 && dt(S, ae);
      }
      var $ = kt(_, c);
      if (v === void 0)
        (!m || $?.writable) && (v = f(c, $), dt(v, et(p)), r.set(c, v));
      else {
        m = Mn(v) !== ae;
        var W = l(() => et(p));
        dt(v, W);
      }
      if ($?.set && $.set.call(b, p), !m) {
        if (n && typeof c == "string") {
          var H = r.get("length"), A = Number(c);
          Number.isInteger(A) && A >= Mn(H) && dt(H, A + 1);
        }
        Gi(i);
      }
      return !0;
    },
    ownKeys(_) {
      g(i);
      var c = Reflect.ownKeys(_).filter((v) => {
        var m = r.get(v);
        return m === void 0 || Vi(m) !== ae;
      });
      for (var [p, b] of r) Vi(b) !== ae && !(p in _) && c.push(p);
      return c;
    },
    setPrototypeOf() {
      xl();
    }
  });
}
function ro(e, t) {
  return typeof t == "symbol" ? `${e}[Symbol(${t.description ?? ""})]` : to.test(t) ? `${e}.${t}` : /^\d+$/.test(t) ? `${e}[${t}]` : `${e}['${t}']`;
}
var Yi, no;
var Vs = Ns, Ys = Ns;
function io() {
  if (Yi === void 0) {
    Yi = window, no = document;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Vs = kt(t, "firstChild").get, Ys = kt(t, "nextSibling").get, Di(e) && (e[Bn] = void 0, e[zn] = null, e[hl] = void 0, e.__e = void 0), Di(r) && (r[Rr] = void 0);
  }
}
function Yr() {
  return y ? y.createText("") : document.createTextNode("");
}
function It() {
  return y ? y.createComment("") : document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function st(e) {
  return y ? y.getFirstChild(e) : Vs.call(e);
}
// @__NO_SIDE_EFFECTS__
function Ke(e) {
  return y ? y.getNextSibling(e) : Ys.call(e);
}
function B(e, t) {
  if (!M) return /* @__PURE__ */ st(e);
  var r = /* @__PURE__ */ st(I);
  if (r === null) r = Re(I, Yr());
  else if (t && Ge(r) !== 3) {
    var n = Yr();
    return Wt(r, n), we(n), n;
  }
  return t && gi(r), we(r), r;
}
function cn(e, t = !1) {
  if (!M) {
    var r = /* @__PURE__ */ st(e);
    return ao(r) && Dt(r) === "" ? /* @__PURE__ */ Ke(r) : r;
  }
  if (t) {
    if (Ge(I) !== 3) {
      var n = Yr();
      return I && Wt(I, n), we(n), n;
    }
    gi(I);
  }
  return I;
}
function tt(e, t = !1) {
  if (!M) return /* @__PURE__ */ st(e);
  var r = B(e, t);
  return z(e), r;
}
function j(e, t = 1, r = !1) {
  let n = M ? I : e;
  for (var i; t--; )
    i = n, n = /* @__PURE__ */ Ke(n);
  if (!M) return n;
  if (r) {
    if (Ge(n) !== 3) {
      var s = Yr();
      return n === null ? i && lo(i, s) : Wt(n, s), we(s), s;
    }
    gi(n);
  }
  return we(n), n;
}
function pi(e) {
  if (y) {
    for (var t = y.getFirstChild(e); t !== null; ) {
      var r = y.getNextSibling(t);
      y.remove(t), t = r;
    }
    return;
  }
  e.textContent = "";
}
function Qs() {
  return !q && ht === null ? !1 : (O.f & li) !== 0;
}
function Xs(e, t, r) {
  return y ? y.createElement(e) : t == null || t === "http://www.w3.org/1999/xhtml" ? r ? document.createElement(e, { is: r }) : document.createElement(e) : r ? document.createElementNS(t, e, { is: r }) : document.createElementNS(t, e);
}
function qt() {
  return y ? y.createFragment() : document.createDocumentFragment();
}
function so(e = "") {
  return y ? y.createComment(e) : document.createComment(e);
}
function Zs(e, t, r = "") {
  if (y) {
    y.setAttribute(e, t, r);
    return;
  }
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function gi(e) {
  if (y || e.nodeValue.length < 65536) return;
  let t = e.nextSibling;
  for (; t !== null && Ge(t) === 3; )
    t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ao(e) {
  return y ? !!e && Ge(e) === 8 : e instanceof Comment;
}
function Ge(e) {
  if (e != null) {
    if (y) {
      const t = y.getNodeType(e);
      return pl[t];
    }
    return e.nodeType;
  }
}
function wi(e) {
  return y ? "" : e.nodeName;
}
function ea(e) {
  return y ? y.getLastChild(e) : e.lastChild;
}
function ta(e) {
  return y ? y.getParent(e) : e.parentNode;
}
function Re(e, t) {
  return y ? (y.insert(e, t, null), t) : e.appendChild(t);
}
function Wt(e, t) {
  if (y) {
    var r = y.getParent(e);
    y.insert(r, t, e);
    return;
  }
  e.before(t);
}
function lo(e, t) {
  if (y) {
    var r = y.getParent(e), n = y.getNextSibling(e);
    y.insert(r, t, n);
    return;
  }
  e.after(t);
}
function mi(e) {
  if (y) {
    y.remove(e);
    return;
  }
  e.remove();
}
function oo(e, t) {
  return y ? (y.remove(t), t) : e.removeChild(t);
}
function uo(e, t) {
  if (y) {
    y.setText(e, t);
    return;
  }
  e.nodeValue = t;
}
function Dt(e) {
  return y ? y.getText(e) : e.nodeValue;
}
function fo(e, t, r, n) {
  n == null ? e.removeAttribute(t, r) : e.setAttribute(t, r, n);
}
function co(e, t) {
  if (y) {
    fo(y, e, "value", t);
    return;
  }
  e.value = t ?? "";
}
function yi(e, t) {
  return y ? y.getAttribute(e, t) : e.getAttribute(t);
}
function ra(e, t) {
  if (y) {
    y.removeAttribute(e, t);
    return;
  }
  e.removeAttribute(t);
}
function Qi(e, t) {
  return y ? y.hasAttribute(e, t) : e.hasAttribute(t);
}
function vo(e, t) {
  y && Os("innerHTML"), e.innerHTML = t;
}
function ho(e, t) {
  return y && Os("importNode"), document.importNode(e, t);
}
function na(e, t, r, n) {
  if (y) {
    y.addEventListener(e, t, r, n);
    return;
  }
  e.addEventListener(t, r, n);
}
function _o(e, t, r, n) {
  if (y) {
    y.removeEventListener(e, t, r, n);
    return;
  }
  e.removeEventListener(t, r, n);
}
function po(e, t, r) {
  e.classList.toggle(t, r);
}
function go(e) {
  var t = O;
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
function wo(e) {
  O === null && (C === null && kl(e), bl()), Ye && yl(e);
}
function mo(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ve(e, t) {
  var r = O;
  r !== null && (r.f & 8192) !== 0 && (e |= ai);
  var n = {
    ctx: ne,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | Je | 512,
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
    r: y
  }, i = n;
  if ((e & 4) !== 0)
    gr !== null ? gr.push(n) : ot.ensure().schedule(n, Je);
  else if (t !== null) {
    try {
      Qt(n);
    } catch (a) {
      throw de(n), a;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && (i.f & 524288) === 0 && (i = i.first, (e & 16) !== 0 && (e & 65536) !== 0 && i !== null && (i.f |= an));
  }
  if (i !== null && (i.parent = r, r !== null && mo(i, r), C !== null && (C.f & 2) !== 0 && (e & 64) === 0)) {
    var s = C;
    (s.effects ?? (s.effects = [])).push(i);
  }
  return n;
}
function yo() {
  return C !== null && !Pe;
}
function bi(e) {
  const t = Ve(8, null);
  return fe(t, Fe), t.teardown = e, t;
}
function _t(e) {
  wo("$effect");
  var t = O.f;
  if (!C && (t & 32) !== 0 && ne !== null && !ne.i) {
    var r = ne;
    (r.e ?? (r.e = [])).push(e);
  } else return ia(e);
}
function ia(e) {
  return Ve(4 | fl, e);
}
var Xi = !1;
function bo(e) {
  ot.ensure();
  const t = Ve(64 | Zt, e);
  return () => {
    de(t);
  };
}
function ko(e) {
  ot.ensure();
  const t = Ve(64 | Zt, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? rr(t, () => {
      de(t), n(void 0);
    }) : (de(t), n(void 0));
  });
}
function $o(e) {
  return Ve(4, e);
}
function So(e) {
  return Ve(oi | Zt, e);
}
function ki(e, t = 0) {
  return Ve(8 | t, e);
}
function Me(e, t = [], r = [], n = []) {
  Cl(n, t, r, (i) => {
    Ve(8, () => {
      e(...i.map(g));
    });
  });
}
function vn(e, t = 0) {
  var r = Ve(16 | t, e);
  return r;
}
function be(e) {
  return Ve(32 | Zt, e);
}
function sa(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ye, n = dn, i = Z, s = C;
    es(!0), xe(null);
    try {
      t.call(null);
    } catch (a) {
      Be(a, e.parent);
    } finally {
      es(r, n), Jn(i), xe(s);
    }
  }
}
function $i(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    Mi(r);
    var n = r.next;
    (r.f & 64) !== 0 ? r.parent = null : de(r, t), r = n;
  }
}
function Eo(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & 32) === 0 && de(t), t = r;
  }
}
function de(e, t = !0) {
  var r = !1, n = Y ? at(e.r) : null;
  try {
    (t || (e.f & 262144) !== 0) && e.nodes !== null && e.nodes.end !== null && (xo(e.nodes.start, e.nodes.end), r = !0), e.f |= Dn, $i(e, t && !r), Ai(e);
    var i = e.nodes && e.nodes.t;
    if (i !== null) for (const a of i) a.stop();
    sa(e);
  } finally {
    Y && lt(n);
  }
  e.f ^= Dn, e.f |= Ts;
  var s = e.parent;
  s !== null && s.first !== null && aa(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function xo(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ke(e);
    mi(e), e = r;
  }
}
function aa(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r));
}
function rr(e, t, r = !0) {
  var n = [];
  e.f |= 256, la(e, n, !0);
  var i = () => {
    r && de(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var a = Z, l = () => {
      if (!--s) {
        var d = Z;
        try {
          a && (a.derived_cache.clear(), Jn(a)), i();
        } finally {
          a && Jn(d);
        }
      }
    };
    for (var o of n) o.out(l);
  } else i();
}
function la(e, t, r) {
  if ((e.f & 8192) === 0) {
    e.f ^= ai;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const l of n) (l.is_global || r) && t.push(l);
    for (var i = e.first; i !== null; ) {
      var s = i.next;
      if ((i.f & 64) === 0) {
        var a = (i.f & 65536) !== 0 || (i.f & 32) !== 0 && (e.f & 16) !== 0;
        la(i, t, a ? r : !1);
      }
      i = s;
    }
  }
}
function Qr(e) {
  e.f &= -257, oa(e, !0);
}
function oa(e, t) {
  if ((e.f & 256) === 0 && (e.f & 8192) !== 0) {
    e.f ^= ai;
    var r = q && (e.f & 128) !== 0 && e.b?.is_pending;
    ((e.f & 1024) === 0 || r) && ot.ensure().schedule(e, ve);
    for (var n = e.first; n !== null; ) {
      var i = n.next, s = (n.f & 65536) !== 0 || (n.f & 32) !== 0;
      oa(n, s ? t : !1), n = i;
    }
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const l of a) (l.is_global || t) && l.in();
  }
}
function Si(e, t) {
  if (e.nodes) {
    var r = Y ? at(e.r) : null;
    try {
      for (var n = e.nodes.start, i = e.nodes.end; n !== null; ) {
        var s = n === i ? null : /* @__PURE__ */ Ke(n);
        Re(t, n), n = s;
      }
    } finally {
      Y && lt(r);
    }
  }
}
var To = null;
function Mo(e) {
  M && /* @__PURE__ */ st(e) !== null && pi(e);
}
var Zi = !1;
function ua() {
  Zi || (Zi = !0, na(document, "reset", (e) => {
    Promise.resolve().then(() => {
      if (!e.defaultPrevented) for (const t of e.target.elements) t[dr]?.();
    });
  }, { capture: !0 }));
}
function Xr(e) {
  var t = C, r = O;
  xe(null), Ue(null);
  try {
    return e();
  } finally {
    xe(t), Ue(r);
  }
}
function Ao(e, t, r, n = r) {
  e.addEventListener(t, () => Xr(r));
  const i = e[dr];
  i ? e[dr] = () => {
    i(), n(!0);
  } : e[dr] = () => n(!0), ua();
}
var Ye = !1, dn = 0;
function es(e, t = yr) {
  Ye = e, dn = t;
}
var fa = {
  v: void 0,
  wv: 0,
  e: !1,
  assigned: !1
}, C = null, Pe = !1;
function xe(e) {
  C = e;
}
var O = null;
function Ue(e) {
  O = e;
}
var Ne = null;
function ca(e) {
  C !== null && (!q && (C.f & 2097152) !== 0 || (C.f & 2) !== 0) && (Ne ?? (Ne = /* @__PURE__ */ new Set())).add(e);
}
var X = null, ye = 0, Ct = null, ke = null;
function Po(e) {
  ke = e;
}
var yr = 1, xt = 0, Ot = xt;
function ts(e) {
  Ot = e;
}
var He = 0, ge = null, br = 0;
function hn() {
  He !== 0 && (ge?.clear(), br++);
}
function Co() {
  He = 0, ge = null;
}
function Oo(e) {
  if (ge !== null) {
    var t = ge.get(e);
    if (t && t.entry.wv === t.wv) return t.entry;
  }
}
function No(e, t, r) {
  ge !== null && r === br && ge.set(e, {
    entry: t,
    wv: t.wv
  });
}
function Ei(e = !1) {
  return e || hn(), ++yr;
}
function va(e) {
  return T === null ? (pr(e), e.wv) : (e.f & 2) !== 0 ? Fr(e).wv : (T.get(e) ?? e).wv;
}
function Zr(e, t) {
  if (e !== null) {
    He !== 0 && T !== null && (He += t.length, He > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map())));
    for (var r = 0; r < t.length; r++) if (va(e[r]) !== t[r]) return !1;
  }
  return !0;
}
function xi(e, t, r = null) {
  if (e !== null) for (var n = 0; n < e.length; n++) {
    var i = e[n];
    if ((i.f & 2) === 0) {
      if (va(i) > t) return !0;
      continue;
    }
    var s = i;
    if (T === null ? pr(i) : s = Fr(i), s.wv > t) {
      if (s === i ? (i.f & 67108864) !== 0 : !("dv" in s)) return !0;
      if (r === null) r = /* @__PURE__ */ new Set();
      else if (r.has(s)) continue;
      if (xi(s.deps, t, r)) return !0;
      r.add(s);
    }
  }
  return !1;
}
function da(e) {
  return (e.f & 4194320) !== 0 && ee?.get_record(e) || e;
}
function _n(e) {
  var t = e.f;
  if ((t & 6144) === 0) return !1;
  if ((t & 67108864) !== 0) {
    if (xi(e.deps, e.wv)) return !0;
  } else {
    if ((t & 2048) !== 0) return !0;
    var r = da(e), n = r.deps, i = r.dv;
    if (i === null) return !0;
    if (T === null) {
      var s = He !== 0, a = br;
      if (s && (He += i.length, He > 1e5 && (ge ?? (ge = /* @__PURE__ */ new Map()), (t & 512) === 0 && ge.get(e) === null)))
        return !1;
      for (var l = 0, o = i.length; l < o; l++) {
        var d = n[l];
        if (pr(d), d.wv !== i[l]) return !0;
      }
      s && (t & 514) === 2 && a === br && ge?.set(e, null);
    } else if (!Zr(n, i)) return !0;
  }
  return (t & 512) !== 0 && fe(e, Fe), !1;
}
function ha(e, t, r) {
  var n = e.reactions;
  if (n !== null && !(!q && Ne !== null && Ne.has(e)))
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if ((s.f & 2) !== 0) {
        var a = s;
        if (r ?? (r = /* @__PURE__ */ new Set()), r.has(a)) continue;
        r.add(a), ha(a, t, r);
      } else t === s && E.schedule(t, r === void 0 ? Je : ve);
    }
}
var pe = null, Le = !1;
function mt(e) {
  Le && e && Xr(() => e.abort(Hn));
}
function en(e, t, r = !1) {
  if (!(!Le || !t?.ac)) {
    for (var n = ue; n !== null; n = n.next) if (n.records?.get(e) === t && !(r && (n === ee || Ti(E, n)))) return;
    mt(t.ac), t.ac = null;
  }
}
function Ro(e, t) {
  var r = E, n = (t & 2) !== 0;
  if (!(n && Ye)) {
    var i = r === null || !r.is_fork;
    en(e, ee?.records?.get(e), !0), (n ? T === null || i && Vn(e) : i) && mt(e.ac);
    for (var s = ue; s !== null; s = s.next) Ti(r, s) && en(e, s.records?.get(e), !0);
  }
}
function _a(e) {
  mt(e.ac), e.ac = pe;
}
function Vn({ deps: e, dv: t }) {
  return t === null || t.some((r, n) => e[n].wv !== r);
}
function Ti(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (T === null || t.previous.size === 0 || e.folded.includes(t));
}
function Mi(e) {
  if (!Le || (e.f & 134217728) === 0) return !1;
  e.f ^= cl, mt(e.ac), e.ac = null;
  for (var t = ue; t !== null; t = t.next) {
    var r = t.records?.get(e);
    r?.ac && (mt(r.ac), r.ac = null);
  }
  return !0;
}
function Lo(e) {
  return (e & 4194304) === 0 && (e & 32784) !== 32784 ? !1 : ee !== null && ee === E;
}
function pa(e) {
  const t = E;
  var r = X, n = ye, i = Ct, s = ke, a = C, l = Ne, o = ne, d = Pe, h = Ot, f = e.f;
  X = null, ye = 0, Ct = null, ke = null, C = (f & 96) === 0 ? e : null, Ne = null, Yt(e.ctx), Pe = !1, Ot = ++xt;
  var _ = pe;
  pe = null, Le && (f & 134217728) !== 0 && Ro(e, f);
  try {
    e.f |= zi;
    var c = e.fn, p = c();
    if (e.f |= li, rs(e, f, p, !1), Sr() && ke !== null && !Pe && (X !== null || ye > 0) && (e.f & 6146) === 0) for (var b = 0; b < ke.length; b++) ha(ke[b], e);
    if (a !== null && a !== e) {
      if (xt++, a.deps !== null) for (let w = 0; w < n; w += 1) a.deps[w].rv = xt;
      if (r !== null) for (const w of r) w.rv = xt;
      ke !== null && (s === null ? s = ke : s.push(...ke));
    }
    return p;
  } catch (w) {
    var v = w;
    try {
      v = go(w);
    } finally {
      rs(e, f, v, v === w);
    }
    return v;
  } finally {
    var m = pe?.signal;
    Le && t !== null && m !== void 0 && m.addEventListener("abort", () => {
      if (E !== null) {
        const w = Se(t);
        w !== E && w.linked && !w.is_fork && E.merge_requests.add(w);
      }
    }), e.f ^= zi, X = r, ye = n, Ct = i, ke = s, C = a, Ne = l, Yt(o), Pe = d, Ot = h, pe = _;
  }
}
function rs(e, t, r, n) {
  var i = e.deps, s = ye + (X === null ? 0 : X.length), a = e.dv;
  if ((e.f & 16384) !== 0) {
    mt(pe);
    return;
  }
  if (Le && pe !== null && (e.f & 134217728) === 0 && (mt(pe), pe = null), (t & 2) !== 0 && Ye) {
    for (var l = 0, o = 0; o < s; o++) {
      var d = o < ye ? i[o] : X[o - ye];
      l = Math.max(l, Sa(d));
    }
    fa = {
      v: r,
      wv: l,
      e: n,
      assigned: (t & jt) !== 0
    };
    return;
  }
  if ((t & 2) !== 0 && T === null && ue !== null && ue.next !== null && wa(e, t), X === null && T === null && a !== null && s === i?.length && e.edges === i && (t & 4194320) === 0) {
    for (var h = 0; h < s; h++) a[h] = i[h].wv;
    a.length !== s && (a.length = s), (t & 2) !== 0 && ga(e, r, n), Le && (e.ac || pe) && _a(e);
    return;
  }
  Io(e, t, s, r, n);
}
function ga(e, t, r) {
  var n = e.f & ~jt;
  (r || (n & 8388608) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ei(!0), n = r ? n | Rt : n & ~Rt), e.f = n, $r(e);
}
function Io(e, t, r, n, i) {
  var s = Lo(t);
  if (T !== null && (t & 2) !== 0) {
    var a = T.get(e);
    a !== void 0 && a.wv !== e.wv && (s = !0);
  }
  var l = e.deps, o = l;
  (X !== null || ye !== l?.length) && (o = ye === 0 ? X : l.slice(0, ye).concat(X ?? []));
  for (var d = !s && T === null && e.dv !== null ? e.dv : [], h = 0; h < r; h++) {
    var f = o[h];
    d[h] = qo(f), T !== null && (t & 2) !== 0 && (d[h] !== f.wv || (f.f & 1026) === 2) && (s = !0);
  }
  d.length !== r && (d.length = r), !s && T !== null && (t & 2) !== 0 && wa(e, t);
  var _ = s || ya(e), c = yo() && (e.f & 512) !== 0, p = e.edges;
  if (s && p !== null) {
    if (X !== null) {
      e.edges = p = p.slice();
      for (f of X) if (!Xt.call(p, f)) {
        var b;
        p.push(f), c && ((b = f).reactions ?? (b.reactions = [])).push(e);
      }
    }
  } else if (!_ && p === l) {
    if (p !== null) for (h = ye; h < p.length; h++) tn(e, p[h]);
    if (c && X !== null) {
      var v;
      for (f of X) ((v = f).reactions ?? (v.reactions = [])).push(e);
    }
    e.edges = o;
  } else {
    var m = new Set(o);
    if (_) for (var w = ue; w !== null; w = w.next) for (f of w.records?.get(e)?.deps ?? []) m.add(f);
    var S = _ ? Array.from(m) : o;
    for (f of p ?? []) m.delete(f) || tn(e, f);
    if (c) {
      var $;
      for (f of m) (($ = f).reactions ?? ($.reactions = [])).push(e);
    }
    e.edges = S;
  }
  if (s) {
    var W = ee;
    (W.records ?? (W.records = /* @__PURE__ */ new Map())).set(e, (t & 2) !== 0 ? {
      deps: o,
      dv: d,
      v: n,
      e: i,
      wv: jo(e, W, n, i),
      ac: pe
    } : {
      deps: o,
      dv: d,
      ac: pe
    });
  } else
    e.deps = o, e.dv = d, Le && (e.ac || pe) && _a(e), (t & 2) !== 0 && (ga(e, n, i), ee?.records?.delete(e));
}
function wa(e, t) {
  var r = e.dv;
  if (!(r === null || r.length === 0 || (t & 67108864) !== 0)) {
    for (var n, i = Le ? e.ac : null, s = i !== null && E !== null && E.is_fork && !i.signal.aborted, a = ue; a !== null; a = a.next) if (a !== ee && !a.records?.has(e) && (i === null || s || Ti(E, a))) {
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
function qo(e) {
  if (T === null) return e.wv;
  if ((e.f & 2) !== 0) {
    var t = me.get(e);
    return t !== void 0 ? t.wv : Ct?.get(e) ?? -1;
  }
  return (T.get(e) ?? e).wv;
}
function jo(e, t, r, n) {
  if (!n) {
    var i = t.get_record(e);
    if (i !== void 0 && !i.e && e.equals.call(i, r)) return i.wv;
    if ((e.f & 8388608) === 0 && e.equals(r)) return e.wv;
  }
  return Ei(!0);
}
function ma(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & 2) !== 0 ? t.dv.slice() : t.dv, (e.f & 2) !== 0) {
    var r = e;
    r.v = t.v, r.wv = t.wv, r.f = (t.e ? r.f | Rt : r.f & ~Rt) & ~jt, $r(r);
  }
  Le && mt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function ya(e) {
  for (var t = ue; t !== null; t = t.next) if (t.records?.has(e)) return !0;
  return !1;
}
function Wo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || ya(e))) {
    for (var n of t) (r === null || !Xt.call(r, n)) && tn(e, n);
    e.edges = r;
  }
}
function ba(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  Xt.call(r, t) || r.push(t);
}
function tn(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = nl.call(r, e);
    if (n !== -1) {
      var i = r.length - 1;
      i === 0 ? r = t.reactions = null : (r[n] = r[i], r.pop());
    }
  }
  if (r === null && (t.f & 2) !== 0 && (X === null || !Xt.call(X, t))) {
    var s = t;
    if ((s.f & 512) !== 0 && (s.f ^= 512, me?.delete(s)), s.v !== ae && $r(s), Le && Mi(s)) {
      hn(), fe(s, Je), s.dv = null;
      for (var a = ue; a !== null; a = a.next) a.records?.delete(s);
      me?.delete(s);
    }
    jl(s), Ai(s);
  }
}
function Ai(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++) tn(e, t[r]);
}
function Qt(e) {
  var t = e.f;
  if ((t & 16384) === 0) {
    fe(e, Fe);
    var r = O;
    O = e;
    var n = Y ? at(e.r) : null;
    if (0)
      var i, s;
    try {
      (t & 16777232) !== 0 ? Eo(e) : $i(e), sa(e);
      var a = pa(e);
      if (e.teardown = typeof a == "function" ? a : null, e.wv = yr, 0)
        for (var l of e.edges) ;
    } finally {
      O = r, Y && lt(n);
    }
  }
}
async function Do() {
  if (q) return new Promise((e) => {
    typeof requestAnimationFrame == "function" && requestAnimationFrame(() => e()), setTimeout(() => e());
  });
  await Promise.resolve(), hi();
}
function g(e) {
  var t = e.f, r = (t & 2) !== 0, n = !1;
  To?.add(e);
  var i = null;
  if (C !== null && !Pe && !(O !== null && (O.f & 16384) !== 0) && (Ne === null || !Ne.has(e))) {
    n = r && (e.f & 512) === 0 && (C.f & 512) !== 0;
    var s = C.deps;
    if ((C.f & 2097152) !== 0)
      e.rv < xt && (e.rv = xt, X === null && s !== null && s[ye] === e ? ye++ : X === null ? X = [e] : X.push(e));
    else {
      i = C;
      var a = C.edges;
      (a === null || !Xt.call(a, e)) && (C.edges = a === null ? [e] : [...a, e]), ba(e, C);
    }
  }
  if (0) {
    if (!Pe && ee === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (reactivity_loss_tracker.effect.f & 2097152) === 0 && !reactivity_loss_tracker.effect_deps.has(e))
      var l;
    if (tracing_mode_flag && !Pe && tracing_expressions !== null && C !== null && tracing_expressions.reaction === C && !e.trace) {
      if (l)
        var o, d;
    }
  }
  if (Ye) {
    var h = $a(e);
    if (h !== void 0) {
      if (h.e) throw h.v;
      return h.v;
    }
  }
  var f;
  if (r) {
    var _ = e, c = (_.f & li) === 0;
    if (n && (_.f |= 512), (t & 512) === 0 && !c && He === 0) {
      He = 1;
      try {
        T === null ? pr(_) : f = Fr(_);
      } finally {
        Co();
      }
    } else T === null ? pr(_) : f = Fr(_);
    if (f !== void 0 && (_.f & 512) === 0 && C !== null && !Pe && (C.f & 2097152) !== 0) {
      var p = (Ct ?? (Ct = /* @__PURE__ */ new Map())).get(_);
      Ct.set(_, p === void 0 || p === f.wv ? f.wv : -1);
    }
    n && !c && (Ws(_), ka(_));
  } else T !== null && (f = T.get(e));
  if (i !== null && zo(i, e, f === void 0 ? e.wv : f.wv), f !== void 0 && f !== e) {
    if (f.e) throw f.v;
    return f.v;
  }
  if ((e.f & 8388608) !== 0) throw e.v;
  return e.v;
}
function zo(e, t, r) {
  var n = da(e), i = n.deps;
  n.dv !== null && (i === null || !Xt.call(i, t)) && (n.deps = i === null ? [t] : [...i, t], n.dv.push(r));
}
function ka(e) {
  if (e.f |= 512, e.edges !== null)
    for (const t of e.edges)
      ba(t, e), (t.f & 2) !== 0 && (t.f & 512) === 0 && (Ws(t), ka(t));
}
function $a(e) {
  var t = e.wv > dn ? void 0 : Z?.reverted_values.get(e);
  if ((e.f & 2) === 0) return t;
  var r = e, n = (Z ?? fn()).derived_cache, i = n.get(r);
  if (i !== void 0) return i;
  var s = t ?? T?.get(r), a = s === void 0 ? (r.f & jt) !== 0 : s.assigned, l = s === void 0 && !a ? r.dv : null, o = r.deps ?? [], d = a || l !== null, h = l?.length ?? o.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & 8388608) !== 0,
    assigned: (r.f & 67108864) !== 0
  });
  for (var f = 0; d && f < h; f++) {
    var _ = Sa(o[f]);
    d = l === null ? _ <= s.wv : _ === l[f];
  }
  return d ? i = s : (un(r), i = fa, s.wv < i.wv && !s.e && !i.e && r.equals.call(s, i.v) && (i.wv = s.wv)), n.set(r, i), i;
}
function Sa(e) {
  return ($a(e) ?? T?.get(e) ?? e).wv;
}
function pn(e) {
  var t = Pe;
  try {
    return Pe = !0, e();
  } finally {
    Pe = t;
  }
}
var Bo = [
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
], vf = [
  ...Bo,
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
], Ho = ["touchstart", "touchmove"];
function Fo(e) {
  return Ho.includes(e);
}
var Jo = [
  "$state",
  "$state.raw",
  "$derived",
  "$derived.by"
], df = [
  ...Jo,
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
], Kt = /* @__PURE__ */ Symbol("events"), Dr = /* @__PURE__ */ Symbol("propagation stopped at"), Ea = /* @__PURE__ */ new Set(), Yn = /* @__PURE__ */ new Set();
function Uo(e, t, r, n = {}) {
  var i = y != null;
  function s(...a) {
    if (i) return Xr(() => r?.apply(this, a));
    var l = a[0];
    if (n.capture || Qn.call(t, l), n.capture || l[Dr] !== t) return Xr(() => r?.call(this, l));
  }
  return na(t, e, s, n), s;
}
function Ko(e, t, r, n, i) {
  var s = {
    capture: n,
    passive: i
  }, a = Uo(e, t, r, s);
  y == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && bi(() => {
    _o(t, e, a, s);
  });
}
function U(e, t, r) {
  (t[Kt] ?? (t[Kt] = {}))[e] = r;
}
function gn(e) {
  for (var t = 0; t < e.length; t++) Ea.add(e[t]);
  for (var r of Yn) r(e);
}
var Pr = /* @__PURE__ */ new Map();
function Go(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var i = 0; i < n.length; i++) {
      var s = n[i];
      if (!t.has(s)) {
        t.add(s);
        var a = Fo(s);
        for (const d of [e, document]) {
          var l = Pr.get(d);
          l === void 0 && (l = /* @__PURE__ */ new Map(), Pr.set(d, l));
          var o = l.get(s);
          o === void 0 ? (d.addEventListener(s, Qn, { passive: a }), l.set(s, 1)) : l.set(s, o + 1);
        }
      }
    }
  };
  return r(nn(Ea)), Yn.add(r), () => {
    for (var n of t) for (const a of [e, document]) {
      var i = Pr.get(a), s = i.get(n);
      --s == 0 ? (a.removeEventListener(n, Qn), i.delete(n), i.size === 0 && Pr.delete(a)) : i.set(n, s);
    }
    Yn.delete(r);
  };
}
var An = null, Pn = !1;
function Qn(e) {
  var t = this, r = e.cancelBubble;
  if (!(r && e[Dr] === t)) {
    r || delete e[Dr];
    var n = t.ownerDocument, i = e.type, s = e.composedPath?.() || [], a = s[0] || e.target;
    An = e, Pn || (Pn = !0, setTimeout(() => {
      Pn = !1, An = null;
    }));
    var l = 0, o = An === e && e[Kt];
    if (o) {
      var d = s.indexOf(o);
      if (d !== -1 && (t === document || t === window)) {
        e[Kt] = t;
        return;
      }
      var h = s.indexOf(t);
      if (h === -1) return;
      d <= h && (l = d);
    }
    if (a = s[l] || e.target, a !== t) {
      sn(e, "currentTarget", {
        configurable: !0,
        get() {
          return a || n;
        }
      });
      var f = C, _ = O;
      xe(null), Ue(null);
      try {
        for (var c, p = []; a !== null && a !== t; ) {
          try {
            var b = a[Kt]?.[i];
            b != null && (!a.disabled || e.target === a) && b.call(a, e);
          } catch (v) {
            c ? p.push(v) : c = v;
          }
          if (e.cancelBubble) {
            r || (e[Dr] = t);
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
        a = null, e[Kt] = t, delete e.currentTarget, xe(f), Ue(_);
      }
    }
  }
}
var Vo = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Yo(e) {
  return Vo?.createHTML(e) ?? e;
}
function Qo(e) {
  var t = Xs("template");
  return vo(t, Yo(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Vt(e, t) {
  var r = O;
  r.nodes === null && (r.nodes = {
    start: e,
    end: t,
    a: null,
    t: null
  });
}
// @__NO_SIDE_EFFECTS__
function ie(e, t) {
  var r = (t & 1) !== 0, n, i = !e.startsWith("<!>");
  return () => {
    if (M)
      return Vt(I, null), I;
    n === void 0 && (n = Qo(i ? e : "<!>" + e), r || (n = /* @__PURE__ */ st(n)));
    var s = ho(n, !0);
    return r ? Vt(/* @__PURE__ */ st(s), ea(s)) : Vt(s, s), s;
  };
}
function xa() {
  if (M)
    return Vt(I, null), I;
  var e = qt(), t = so(""), r = It();
  return Re(e, t), Re(e, r), Vt(t, r), e;
}
function K(e, t) {
  if (M) {
    var r = O;
    ((r.f & 32768) === 0 || r.nodes.end === null) && (r.nodes.end = I), on();
    return;
  }
  e !== null && Wt(e, t);
}
var Xo = an | Zt, Ta = !1, ze = /* @__PURE__ */ new WeakMap(), Xn = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), oe = /* @__PURE__ */ new WeakMap(), Ce = /* @__PURE__ */ new WeakMap(), Ae = /* @__PURE__ */ new WeakMap(), Oe = /* @__PURE__ */ new WeakMap(), Gt = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ new WeakMap(), re = /* @__PURE__ */ new WeakSet(), Zo = class {
  constructor(e, t, r, n) {
    vi(this, re), R(this, "parent", void 0), R(this, "is_pending", !1), R(this, "transform_error", void 0), P(this, ze, void 0), P(this, Xn, M ? I : null), P(this, nt, void 0), P(this, kr, void 0), P(this, oe, void 0), P(this, Ce, null), P(this, Ae, null), P(this, Oe, null), P(this, Gt, null), R(this, "local_pending_count", 0), P(this, Cr, !1), P(this, Or, []), R(this, "effect_pending", null), R(this, "effect_pending_subscriber", null), L(ze, this, e), L(nt, this, t), L(kr, this, (i) => {
      var s = O;
      s.b = this, s.f |= 128, r(i);
    }), this.parent = O.b, this.transform_error = n ?? this.parent?.transform_error ?? ((i) => i), L(oe, this, vn(() => {
      if (M) {
        const i = ui(u(Xn, this));
        on();
        const s = q && i === "[!";
        if (i.startsWith("[?")) {
          const a = JSON.parse(i.slice(2));
          k(re, this, tu).call(this, a);
        } else s ? k(re, this, ru).call(this) : k(re, this, eu).call(this);
      } else k(re, this, Aa).call(this);
      if (q && t.pending) return () => {
        Lt.delete(this);
      };
    }, Xo)), M && L(ze, this, I);
  }
  defer_effect(e) {
    u(Or, this).push(e);
  }
  is_ready(e) {
    return e.is_boundary_ready(u(Ce, this));
  }
  reveal() {
    if (this.is_pending = !1, q && Lt.delete(this), u(Ae, this) && rr(u(Ae, this), () => {
      L(Ae, this, null);
    }), u(Gt, this)) {
      var e = Y ? at(u(oe, this).r) : null;
      try {
        Wt(u(ze, this), u(Gt, this)), L(Gt, this, null);
      } finally {
        Y && lt(e);
      }
    }
  }
  queue_effects(e) {
    for (const t of u(Or, this))
      fe(t, Je), e.push(t);
    u(Or, this).length = 0;
  }
  update_effect_pending(e) {
    q && (this.local_pending_count += e, !(!this.effect_pending || u(Cr, this)) && (L(Cr, this, !0), wt(() => {
      L(Cr, this, !1), this.effect_pending && Vr(this.effect_pending, this.local_pending_count);
    })));
  }
  error(e) {
    if (e === gt || !Ta || !u(nt, this).onerror && !u(nt, this).failed) throw e;
    q && E?.is_fork ? (u(Ce, this) && E.skip_effect(u(Ce, this)), u(Ae, this) && E.skip_effect(u(Ae, this)), u(Oe, this) && E.skip_effect(u(Oe, this)), E.oncommit(() => {
      k(re, this, Nt).call(this) || k(re, this, ns).call(this, e);
    })) : k(re, this, ns).call(this, e);
  }
};
function eu() {
  var e = M;
  try {
    L(Ce, this, be(() => u(kr, this).call(this, u(ze, this))));
  } catch (t) {
    e && Ee(!0), this.error(t);
  }
}
function tu(e) {
  const t = u(nt, this).failed, { reset: r, invoke_onerror: n } = k(re, this, Ma).call(this, e);
  wt(n), t && L(Oe, this, be(() => {
    t(u(ze, this), () => e, () => r);
  }));
}
function Ma(e) {
  var t = !1, r = !1;
  const n = () => {
    if (!k(re, this, Nt).call(this)) {
      if (t) {
        wl();
        return;
      }
      t = !0, r && Ml(), u(Oe, this) !== null && rr(u(Oe, this), () => {
        L(Oe, this, null);
      }), k(re, this, Pi).call(this, () => {
        k(re, this, Aa).call(this);
      });
    }
  };
  return {
    reset: n,
    invoke_onerror: () => {
      if (!k(re, this, Nt).call(this))
        try {
          r = !0, u(nt, this).onerror?.(e, n), r = !1;
        } catch (s) {
          Be(s, u(oe, this) && u(oe, this).parent);
        }
    }
  };
}
function Nt() {
  return (u(oe, this).f & (Ts | Dn)) !== 0;
}
function ru() {
  const e = u(nt, this).pending;
  !q || !e || (this.is_pending = !0, L(Ae, this, be(() => e(u(ze, this)))), wt(() => {
    if (!k(re, this, Nt).call(this)) {
      var t = Y ? at(u(oe, this).r) : null, r = L(Gt, this, qt()), n = It();
      Re(r, n);
      try {
        L(Ce, this, k(re, this, Pi).call(this, () => be(() => u(kr, this).call(this, n))));
        var i = ot.ensure();
        !q || this.is_ready(i) ? this.reveal() : Lt.add(this);
      } catch (s) {
        try {
          this.error(s);
        } catch (a) {
          Be(a, u(oe, this).parent);
        }
      } finally {
        Y && lt(t);
      }
    }
  }));
}
function Aa() {
  try {
    this.local_pending_count = 0, L(Ce, this, be(() => {
      u(kr, this).call(this, u(ze, this));
    }));
    const r = q ? u(nt, this).pending : void 0;
    var e = ot.ensure();
    if (r && !this.is_ready(e)) {
      this.is_pending = !0;
      var t = L(Gt, this, qt());
      Si(u(Ce, this), t), L(Ae, this, be(() => r(u(ze, this)))), Lt.add(this);
    }
  } catch (r) {
    this.error(r);
  }
}
function Pi(e) {
  var t = O, r = C, n = ne;
  Ue(u(oe, this)), xe(u(oe, this)), Yt(u(oe, this).ctx);
  var i = Y ? at(u(oe, this).r) : null;
  try {
    return ot.ensure(), e();
  } finally {
    Ue(t), xe(r), Yt(n), Y && lt(i);
  }
}
function ns(e) {
  if (!Ta) return;
  q && this.is_pending && (this.is_pending = !1, Lt.delete(this)), u(Ce, this) && (de(u(Ce, this)), L(Ce, this, null)), u(Ae, this) && (de(u(Ae, this)), L(Ae, this, null)), u(Oe, this) && (de(u(Oe, this)), L(Oe, this, null)), M && (we(u(Xn, this)), zr(), we(Br()));
  let t = u(nt, this).failed;
  const r = (n) => {
    if (k(re, this, Nt).call(this)) return;
    const { reset: i, invoke_onerror: s } = k(re, this, Ma).call(this, n);
    s(), t && !k(re, this, Nt).call(this) && L(Oe, this, k(re, this, Pi).call(this, () => {
      try {
        return be(() => {
          var a = O;
          a.b = this, a.f |= 128, t(u(ze, this), () => n, () => i);
        });
      } catch (a) {
        return Be(a, u(oe, this).parent), null;
      }
    }));
  };
  wt(() => {
    if (!k(re, this, Nt).call(this)) {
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
var is = !0;
function $e(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== (e[Rr] ?? (e[Rr] = Dt(e))) && (e[Rr] = r, uo(e, `${r}`));
}
function Er(e, t) {
  return Pa(e, t);
}
function nu(e, t) {
  t.intro = t.intro ?? !1;
  const r = t.target, n = M, i = I;
  try {
    for (var s = /* @__PURE__ */ st(r); s && (Ge(s) !== 8 || Dt(s) !== "["); ) s = /* @__PURE__ */ Ke(s);
    if (!s) throw gt;
    Ee(!0), we(s);
    const a = Pa(e, {
      ...t,
      anchor: s
    });
    return q && E !== null && E.commit_writes(), Ee(!1), a;
  } catch (a) {
    if (a instanceof Error && a.message.split(`
`).some((l) => l.startsWith("https://svelte.dev/e/"))) throw a;
    return a !== gt && console.warn("Failed to hydrate: ", a), t.recover === !1 && Sl(), pi(r), Ee(!1), Er(e, t);
  } finally {
    Ee(n), we(i);
  }
}
function Pa(e, t) {
  if (Y && t.renderer) {
    var r = at(t.renderer);
    try {
      return ss(e, t);
    } finally {
      lt(r);
    }
  }
  return ss(e, t);
}
function ss(e, { target: t, anchor: r, props: n = {}, events: i, context: s, intro: a = !0, transformError: l, renderer: o }) {
  var d = void 0, h = ko(() => {
    var f = r ?? Re(t, It());
    new Zo(f, { pending: () => {
    } }, (c) => {
      er({});
      var p = ne;
      if (s && (p.c = s), i && (n.$$events = i), M && Vt(c, null), is = a, d = e(c, n) || ci(), is = !0, M && (O.nodes.end = I, I === null || Ge(I) !== 8 || Dt(I) !== "]"))
        throw ln(), gt;
      tr();
    }, l);
    var _ = o ? null : Go(t);
    return () => {
      if (_?.(), f !== r) {
        var c = ta(f);
        c && oo(c, f);
      }
    };
  });
  return Zn.set(d, h), d;
}
var Zn = /* @__PURE__ */ new WeakMap();
function iu(e, t) {
  const r = Zn.get(e);
  return r ? (Zn.delete(e), r(t)) : Promise.resolve();
}
var ct = /* @__PURE__ */ new WeakMap(), vt = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ new WeakMap(), Cn = /* @__PURE__ */ new WeakMap(), On = /* @__PURE__ */ new WeakMap(), Nn = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ new WeakMap(), su = class {
  constructor(e, t = !0) {
    R(this, "anchor", void 0), P(this, ct, /* @__PURE__ */ new Map()), P(this, vt, /* @__PURE__ */ new Map()), P(this, Qe, /* @__PURE__ */ new Map()), P(this, or, /* @__PURE__ */ new Set()), P(this, Cn, !0), P(this, On, null), P(this, Nn, (r) => {
      if (u(ct, this).has(r)) {
        var n = Y ? at(u(On, this)) : null;
        try {
          var i = u(ct, this).get(r), s = u(vt, this).get(i);
          if (s)
            Qr(s), u(or, this).delete(i);
          else {
            var a = u(Qe, this).get(i);
            a && (Qr(a.effect), u(vt, this).set(i, a.effect), u(Qe, this).delete(i), mi(ea(a.fragment)), Wt(this.anchor, a.fragment), s = a.effect, s.f &= ~Mt);
          }
          u(Rn, this).call(this, r);
          for (const [l, o] of u(vt, this)) {
            if (l === i || u(or, this).has(l)) continue;
            const d = () => {
              if (Array.from(u(ct, this).values()).includes(l)) {
                var h = qt();
                Si(o, h), Re(h, It()), u(Qe, this).set(l, {
                  effect: o,
                  fragment: h
                });
              } else de(o);
              u(or, this).delete(l), u(vt, this).delete(l);
            };
            u(Cn, this) || !s ? (u(or, this).add(l), rr(o, d, !1)) : d();
          }
        } finally {
          Y && lt(n);
        }
      }
    }), P(this, Rn, (r) => {
      for (const i of u(ct, this).keys()) (i === r || !i.linked) && u(ct, this).delete(i);
      const n = Array.from(u(ct, this).values());
      for (const [i, s] of u(Qe, this)) n.includes(i) || (de(s.effect), u(Qe, this).delete(i));
    }), this.anchor = e, L(Cn, this, t), L(On, this, y);
  }
  ensure(e, t) {
    var r = E, n = Qs();
    if (t && !u(vt, this).has(e) && !u(Qe, this).has(e))
      if (n) {
        var i = qt(), s = It();
        Re(i, s);
        var a = be(() => t(s));
        a.f |= Mt, r.unskip_new_effect(a), u(Qe, this).set(e, {
          effect: a,
          fragment: i
        });
      } else u(vt, this).set(e, be(() => t(this.anchor)));
    if (u(ct, this).set(r, e), n) {
      for (const [l, o] of u(vt, this)) l === e ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [l, o] of u(Qe, this)) l === e ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(u(Nn, this)), r.ondiscard(u(Rn, this));
    } else
      M && (this.anchor = I), u(Nn, this).call(this, r);
  }
};
function De(e, t, r = !1) {
  var n;
  M && (n = I, on());
  var i = new su(e), s = r ? an : 0;
  function a(l, o) {
    if (M) {
      var d = ui(n);
      if (l !== parseInt(d.substring(1))) {
        var h = Br();
        we(h), i.anchor = h, Ee(!1), i.ensure(l, o), Ee(!0);
        return;
      }
    }
    i.ensure(l, o);
  }
  vn(() => {
    var l = !1;
    t((o, d = 0) => {
      l = !0, a(d, o);
    }), l || a(-1, null);
  }, s);
}
var as = [...` 	
\r\f \v\uFEFF`];
function au(e, t, r) {
  var n = e == null ? "" : "" + e;
  if (t && (n = n ? n + " " + t : t), r) {
    for (var i of Object.keys(r)) if (r[i]) n = n ? n + " " + i : i;
    else if (n.length)
      for (var s = i.length, a = 0; (a = n.indexOf(i, a)) >= 0; ) {
        var l = a + s;
        (a === 0 || as.includes(n[a - 1])) && (l === n.length || as.includes(n[l])) ? n = (a === 0 ? "" : n.substring(0, a)) + n.substring(l + 1) : a = l;
      }
  }
  return n === "" ? null : n;
}
function lu(e, t) {
  return t;
}
function ou(e, t, r) {
  for (var n = [], i = t.length, s, a = 0; a < i; a++) {
    let h = t[a];
    rr(h, () => {
      if (s) {
        if (s.pending.delete(h), s.done.add(h), s.pending.size === 0) {
          var f = e.outrogroups;
          ei(e, nn(s.done)), f.delete(s), f.size === 0 && (e.outrogroups = null);
        }
      } else n.push(h);
    }, !1);
  }
  if (n.length === i) {
    var l = r !== null && e.pending.size === 0;
    if (l) {
      var o = r, d = ta(o);
      pi(d), Re(d, o), e.items.clear();
    }
    ei(e, t, !l);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const h of n) s.pending.delete(h);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function Ca(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values()) for (const n of r) t.add(e.items.get(n).e);
  return t;
}
function ei(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? Ca(e) : void 0, i = 0; i < t.length; i++) {
    var s = t[i];
    if (n?.has(s)) {
      s.f |= Mt;
      const a = qt();
      Si(s, a), s !== e.effect.last && (Te(e, s.prev, s.next), Te(e, e.effect.last, s), Te(e, s, null));
    } else de(t[i], r);
  }
}
function uu(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups) if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var ls = /* @__PURE__ */ new WeakMap(), os = {};
function us() {
  var e = ls.get(y ?? os);
  if (e) return e;
  var t = It();
  if (y) {
    var r = qt();
    Re(r, t);
  }
  return ls.set(y ?? os, t), t;
}
function ti(e, t, r, n, i, s = null) {
  var a = e, l = /* @__PURE__ */ new Map(), o = (t & 4) !== 0, d = y;
  if (o) {
    var h = e;
    a = M ? we(/* @__PURE__ */ st(h)) : Re(h, It());
  }
  M && on();
  var f = null, _ = /* @__PURE__ */ js(() => {
    var S = r();
    return Ss(S) ? S : S == null ? [] : nn(S);
  }), c = /* @__PURE__ */ new Map(), p = !0;
  function b(S) {
    if ((w.effect.f & 16384) === 0) {
      var $ = Y ? at(d) : null;
      try {
        w.pending.delete(S);
        var W = g(_);
        w.fallback = f, fu(w, W, a, t, n), f !== null && (W.length === 0 ? (f.f & 33554432) === 0 ? Qr(f) : (f.f ^= Mt, vr(f, null, a)) : rr(f, () => {
          f = null;
        }));
      } finally {
        Y && lt($);
      }
      m();
    }
  }
  function v(S) {
    w.pending.delete(S), (w.effect.f & 16384) === 0 && m();
  }
  function m() {
    for (var S, $ = w.effect.last; $ !== null; ) {
      var W = $.prev;
      if (($.f & 32) !== 0 && $ !== f) {
        if (($.f & 33554432) === 0) break;
        S ?? (S = Ca(w)), !S.has($) && !uu(w, $) && de($);
      }
      $ = W;
    }
  }
  var w = {
    effect: vn(() => {
      var S = g(_), $ = S.length;
      let W = !1;
      M && ui(a) === "[!" != ($ === 0) && (a = Br(), we(a), Ee(!1), W = !0);
      for (var H = /* @__PURE__ */ new Set(), A = E, J = Qs(), se = 0; se < $; se += 1) {
        M && Ge(I) === 8 && Dt(I) === "]" && (a = I, W = !0, Ee(!1));
        var ce = S[se], G = n(ce, se);
        if (0)
          var Ie;
        var te = p ? null : l.get(G);
        te ? (te.v && Vr(te.v, ce), te.i && Vr(te.i, se), J && A.unskip_effect(te.e)) : (te = cu(l, p ? a : us(), ce, G, se, i, t, r), p || (te.e.f |= Mt, J && A.unskip_new_effect(te.e)), l.set(G, te)), H.add(G);
      }
      if ($ === 0 && s && !f && (p ? f = be(() => s(a)) : (f = be(() => s(us())), f.f |= Mt, J && A.unskip_new_effect(f))), J && f !== null && ($ === 0 ? A.unskip_effect(f) : A.skip_effect(f)), $ > H.size && ml("", "", ""), M && $ > 0 && we(Br()), !p)
        if (c.set(A, H), J) {
          for (const [ut, zt] of l) H.has(ut) || A.skip_effect(zt.e);
          A.oncommit(b), A.ondiscard(v);
        } else b(A);
      W && Ee(!0), g(_);
    }),
    flags: t,
    items: l,
    pending: c,
    outrogroups: null,
    fallback: f
  };
  p = !1, M && (a = I);
}
function ur(e) {
  for (; e !== null && (e.f & 32) === 0; ) e = e.next;
  return e;
}
function fu(e, t, r, n, i) {
  var s = (n & 8) !== 0, a = t.length, l = e.items, o = ur(e.effect.first), d, h = null, f, _ = [], c = [], p, b, v, m;
  if (s) for (m = 0; m < a; m += 1)
    p = t[m], b = i(p, m), v = l.get(b).e, (v.f & 33554432) === 0 && (v.nodes?.a?.measure(), (f ?? (f = /* @__PURE__ */ new Set())).add(v));
  for (m = 0; m < a; m += 1) {
    if (p = t[m], b = i(p, m), v = l.get(b).e, e.outrogroups !== null) for (const G of e.outrogroups)
      G.pending.delete(v), G.done.delete(v);
    if ((v.f & 8192) !== 0 && (Qr(v), s && (v.nodes?.a?.unfix(), (f ?? (f = /* @__PURE__ */ new Set())).delete(v))), (v.f & 33554432) !== 0)
      if (v.f ^= Mt, v === o) vr(v, null, r);
      else {
        var w = h ? h.next : o;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Te(e, h, v), Te(e, v, w), vr(v, w, r), h = v, _ = [], c = [], o = ur(h.next);
        continue;
      }
    if (v !== o) {
      if (d !== void 0 && d.has(v)) {
        if (_.length < c.length) {
          var S = c[0], $;
          h = S.prev;
          var W = _[0], H = _[_.length - 1];
          for ($ = 0; $ < _.length; $ += 1) vr(_[$], S, r);
          for ($ = 0; $ < c.length; $ += 1) d.delete(c[$]);
          Te(e, W.prev, H.next), Te(e, h, W), Te(e, H, S), o = S, h = H, m -= 1, _ = [], c = [];
        } else
          d.delete(v), vr(v, o, r), Te(e, v.prev, v.next), Te(e, v, h === null ? e.effect.first : h.next), Te(e, h, v), h = v;
        continue;
      }
      for (_ = [], c = []; o !== null && o !== v; )
        (d ?? (d = /* @__PURE__ */ new Set())).add(o), c.push(o), o = ur(o.next);
      if (o === null) continue;
    }
    (v.f & 33554432) === 0 && _.push(v), h = v, o = ur(v.next);
  }
  if (e.outrogroups !== null) {
    for (const G of e.outrogroups) G.pending.size === 0 && (ei(e, nn(G.done)), e.outrogroups?.delete(G));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var A = [];
    if (d !== void 0)
      for (v of d) (v.f & 8192) === 0 && A.push(v);
    for (; o !== null; )
      (o.f & 8192) === 0 && o !== e.fallback && A.push(o), o = ur(o.next);
    var J = A.length;
    if (J > 0) {
      var se = (n & 4) !== 0 && a === 0 ? r : null;
      if (s) {
        for (m = 0; m < J; m += 1) {
          var ce = A[m].nodes?.a;
          ce?.measure(), ce?.capture_size();
        }
        for (m = 0; m < J; m += 1) A[m].nodes?.a?.set_position();
        for (m = 0; m < J; m += 1) A[m].nodes?.a?.set_transform();
      }
      ou(e, A, se);
    }
  }
  s && wt(() => {
    if (f !== void 0)
      for (v of f) v.nodes?.a?.apply();
  });
}
function cu(e, t, r, n, i, s, a, l) {
  var o = (a & 1) !== 0 ? (a & 16) === 0 ? /* @__PURE__ */ _i(r, !1, !1) : mr(r) : null, d = (a & 2) !== 0 ? mr(i) : null;
  return {
    v: o,
    i: d,
    e: be(() => (s(t, o ?? r, d ?? i, l), () => {
      e.delete(n);
    }))
  };
}
function vr(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, i = e.nodes.end, s = t && (t.f & 33554432) === 0 ? t.nodes.start : r; n !== null; ) {
      var a = /* @__PURE__ */ Ke(n);
      if (Wt(s, n), n === i) return;
      n = a;
    }
}
function Te(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function St(e, t, r, n, i, s) {
  var a = e[Bn];
  if (M || a !== r || a === void 0 || Y && y !== null) {
    var l = au(r, n, s);
    (!M || l !== yi(e, "class")) && (l == null ? ra(e, "class") : t ? e.className = l : Zs(e, "class", l)), e[Bn] = r;
  } else if (s && i !== s) for (var o in s) {
    var d = !!s[o];
    (i == null || d !== !!i[o]) && po(e, o, d);
  }
  return s;
}
var vu = /* @__PURE__ */ Symbol("is custom element"), du = /* @__PURE__ */ Symbol("is html"), hu = _l ? "link" : "LINK";
function Ci(e) {
  if (M) {
    var t = !1, r = () => {
      if (!t) {
        if (t = !0, Qi(e, "value")) {
          var n = e.value;
          pt(e, "value", null), e.value = n;
        }
        if (Qi(e, "checked")) {
          var i = e.checked;
          pt(e, "checked", null), e.checked = i;
        }
      }
    };
    e[dr] = r, wt(r), ua();
  }
}
function fs(e, t) {
  var r = Oa(e);
  r.value === (r.value = t ?? void 0) || y == null && typeof t == "string" && e.value === t || co(e, t);
}
function pt(e, t, r, n) {
  var i = Oa(e);
  if (M && (i[t] = yi(e, t), t === "src" || t === "srcset" || t === "href" && wi(e) === hu)) {
    n || void 0;
    return;
  }
  var s = i[t];
  s !== (i[t] = r) && (r == null ? ra(e, t) : typeof r != "string" && pu(e).has(t) ? e[t] = r : M && (typeof r == "number" || typeof r == "boolean") && s === String(r) || Zs(e, t, r));
}
function Oa(e) {
  return e[zn] ?? (e[zn] = {
    [vu]: wi(e).includes("-"),
    [du]: y == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
  });
}
var cs = /* @__PURE__ */ new Map(), _u = /* @__PURE__ */ new Set();
function pu(e) {
  if (y) return _u;
  var t = yi(e, "is"), r = t || wi(e), n = cs.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && cs.set(r, n);
  for (var i, s = e, a = Element.prototype; a !== s; ) {
    i = il(s);
    for (var l in i) i[l].set && l !== "innerHTML" && l !== "textContent" && l !== "innerText" && n.add(l);
    s = Es(s);
  }
  return n;
}
function Na(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  Ao(e, "input", async (i) => {
    var s = i ? e.defaultValue : e.value;
    if (s = Ln(e) ? In(s) : s, r(s), E !== null && n.add(E), await Do(), s !== (s = t())) {
      var a = e.selectionStart, l = e.selectionEnd, o = e.value.length;
      if (e.value = s ?? "", l !== null) {
        var d = e.value.length;
        a === l && l === o && d > o ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = a, e.selectionEnd = Math.min(l, d));
      }
    }
  }), (M && e.defaultValue !== e.value || pn(t) == null && e.value) && (r(Ln(e) ? In(e.value) : e.value), E !== null && n.add(E)), ki(() => {
    var i = t();
    e === document.activeElement && n.has(ee) || Ln(e) && i === In(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Ln(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function In(e) {
  return e === "" ? null : +e;
}
var Ra, Jt = /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), vs = /* @__PURE__ */ new WeakSet(), La = class {
  constructor(e) {
    vi(this, vs), P(this, Jt, /* @__PURE__ */ new WeakMap()), P(this, rn, void 0), P(this, qn, void 0), L(qn, this, e);
  }
  observe(e, t) {
    var r = u(Jt, this).get(e) || /* @__PURE__ */ new Set();
    return r.add(t), u(Jt, this).set(e, r), k(vs, this, gu).call(this).observe(e, u(qn, this)), () => {
      var n = u(Jt, this).get(e);
      n.delete(t), n.size === 0 && (u(Jt, this).delete(e), u(rn, this).unobserve(e));
    };
  }
};
Ra = La;
function gu() {
  return u(rn, this) ?? L(rn, this, new ResizeObserver((e) => {
    for (var t of e) {
      Ra.entries.set(t.target, t);
      for (var r of u(Jt, this).get(t.target) || []) r(t);
    }
  }));
}
R(La, "entries", /* @__PURE__ */ new WeakMap());
function jn(e, t) {
  return e === t || e?.[Nr] === t;
}
function wn(e = ci(), t, r, n) {
  var i = ne.r, s = O;
  return $o(() => {
    var a, l;
    return ki(() => {
      a = l, l = n?.() || [], pn(() => {
        jn(r(...l), e) || (t(e, ...l), a && jn(r(...a), e) && t(null, ...a));
      });
    }), () => {
      let o = s;
      for (; o !== i && o.parent !== null && o.parent.f & 33554432; ) o = o.parent;
      const d = () => {
        l && jn(r(...l), e) && t(null, ...l);
      }, h = o.teardown;
      o.teardown = () => {
        d(), h?.();
      };
    };
  }), e;
}
function Ia(e, t, r) {
  if (e == null)
    return t(void 0), r && r(void 0), Tt;
  const n = pn(() => e.subscribe(t, r));
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
var Ht = [];
function wu(e, t = Tt) {
  let r = null;
  const n = /* @__PURE__ */ new Set();
  function i(l) {
    if (Ps(e, l) && (e = l, r)) {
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
function mu(e) {
  let t;
  return Ia(e, (r) => t = r)(), t;
}
var ri = /* @__PURE__ */ Symbol("unmounted");
function yu(e, t, r) {
  const n = r[t] ?? (r[t] = {
    store: null,
    source: /* @__PURE__ */ _i(void 0),
    unsubscribe: Tt
  });
  if (n.store !== e && !(ri in r))
    if (n.unsubscribe(), n.store = e ?? null, e == null)
      n.source.v = void 0, n.unsubscribe = Tt;
    else {
      var i = !0;
      n.unsubscribe = Ia(e, (s) => {
        i ? n.source.v = s : N(n.source, s);
      }), i = !1;
    }
  return e && ri in r ? mu(e) : g(n.source);
}
function bu() {
  const e = {};
  function t() {
    bi(() => {
      for (var r in e) e[r].unsubscribe();
      sn(e, ri, {
        enumerable: !1,
        value: !0
      });
    });
  }
  return [e, t];
}
function ku(e) {
  return new $u(e);
}
var bt = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), $u = class {
  constructor(e) {
    P(this, bt, void 0), P(this, je, void 0);
    var t = /* @__PURE__ */ new Map(), r = (s, a) => {
      var l = /* @__PURE__ */ _i(a, !1, !1);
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
        return a === vl ? !0 : (g(t.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
      },
      set(s, a, l) {
        return N(t.get(a) ?? r(a, l), l), Reflect.set(s, a, l);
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
    L(je, this, e.hydrate ? nu(e.component, i) : Er(e.component, i)), !q && (!e?.props?.$$host || e.sync === !1) && hi(), L(bt, this, n.$$events);
    for (const s of Object.keys(u(je, this)))
      s === "$set" || s === "$destroy" || s === "$on" || sn(this, s, {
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
      iu(u(je, this));
    };
  }
  $set(e) {
    u(je, this).$set(e);
  }
  $on(e, t) {
    u(bt, this)[e] = u(bt, this)[e] || [];
    const r = (...n) => t.call(this, ...n);
    return u(bt, this)[e].push(r), () => {
      u(bt, this)[e] = u(bt, this)[e].filter((n) => n !== r);
    };
  }
  $destroy() {
    u(je, this).$destroy();
  }
}, Su;
typeof HTMLElement == "function" && (Su = class extends HTMLElement {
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
          const s = Xs("slot");
          n !== "default" && (s.name = n), K(i, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c) return;
      const t = {}, r = Eu(this);
      for (const n of this.$$s) n in r && (n === "default" && !this.$$d.children ? (this.$$d.children = e(n), t.default = !0) : t[n] = e(n));
      for (const n of this.attributes) {
        const i = this.$$g_p(n.name);
        i in this.$$d || (this.$$d[i] = Wn(i, n.value, this.$$p_d, "toProp"));
      }
      for (const n in this.$$p_d) !(n in this.$$d) && this[n] !== void 0 && (this.$$d[n] = this[n], delete this[n]);
      this.$$c = ku({
        component: this.$$ctor,
        target: this.$$shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: t,
          $$host: this
        }
      }), this.$$me = bo(() => {
        ki(() => {
          this.$$r = !0;
          for (const n of Wi(this.$$c)) {
            if (!this.$$p_d[n]?.reflect) continue;
            this.$$d[n] = this.$$c[n];
            const i = Wn(n, this.$$d[n], this.$$p_d, "toAttribute");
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
    this.$$r || (e = this.$$g_p(e), this.$$d[e] = Wn(e, r, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
  }
  disconnectedCallback() {
    this.$$cn = !1, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  $$g_p(e) {
    return Wi(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
  }
});
function Wn(e, t, r, n) {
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
function Eu(e) {
  const t = {};
  return e.childNodes.forEach((r) => {
    t[r.slot || "default"] = !0;
  }), t;
}
io();
if (typeof window < "u") {
  var ds, hs;
  ((ds = (hs = globalThis).__svelte ?? (hs.__svelte = {})).v ?? (ds.v = /* @__PURE__ */ new Set())).add("5");
}
var xu = /* @__PURE__ */ ie('<div class="jarvis-svelte-island svelte-1w4d19e" title="Jarvis Svelte island"><span class="dot svelte-1w4d19e"></span> <span class="label svelte-1w4d19e">Svelte ✓</span> <span class="sub svelte-1w4d19e"> </span></div>');
function Tu(e, t) {
  er(t, !0);
  let r = /* @__PURE__ */ Q(et(typeof window < "u" && window.useSqliteSessions?.()));
  _t(() => {
    const l = setInterval(() => {
      N(r, typeof window < "u" && window.useSqliteSessions?.(), !0);
    }, 2e3);
    return () => clearInterval(l);
  });
  var n = xu(), i = B(n), s = j(i, 4), a = tt(s, !0);
  z(n), Me(() => {
    pt(i, "data-on", g(r)), $e(a, g(r) ? "SQLite ON" : "SQLite off");
  }), K(e, n), tr();
}
var _s = (e) => document.querySelector(e)?.click(), Mu = (e) => {
  const t = document.querySelector(e);
  t && (t.checked = !t.checked, t.dispatchEvent(new Event("change", { bubbles: !0 })));
}, ps = [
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
    run: () => Mu("#toggle-search")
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
    run: () => _s("#btn-migrate-sqlite")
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
    run: () => _s("#tts-open-btn")
  },
  {
    id: "toggle-side-panel",
    title: "Mở/đóng Panel Ghi chú nhanh",
    hint: "Multi-pane",
    keywords: "panel ghi chú notes multi pane bảng phụ",
    run: () => window.JarvisUI?.toggleRightPanel?.()
  }
];
function Au(e) {
  const t = e.trim().toLowerCase();
  return t ? ps.filter((r) => `${r.title} ${r.keywords ?? ""}`.toLowerCase().includes(t)) : ps;
}
var Pu = /* @__PURE__ */ ie('<span class="cp-hint svelte-43etrz"> </span>'), Cu = /* @__PURE__ */ ie('<li><button role="option"><span class="cp-title"> </span> <!></button></li>'), Ou = /* @__PURE__ */ ie('<li class="cp-empty svelte-43etrz">Không có lệnh phù hợp</li>'), Nu = /* @__PURE__ */ ie('<div class="cp-overlay svelte-43etrz" role="dialog" aria-modal="true" aria-label="Command palette"><button class="cp-backdrop svelte-43etrz" aria-label="Đóng"></button> <div class="cp-panel svelte-43etrz"><input class="cp-input svelte-43etrz" placeholder="Gõ lệnh hoặc tìm hành động…" autocomplete="off" spellcheck="false"/> <ul class="cp-list svelte-43etrz" role="listbox"></ul> <div class="cp-footer svelte-43etrz">↑↓ chọn · Enter chạy · Esc đóng</div></div></div>');
function Ru(e, t) {
  er(t, !0);
  let r = /* @__PURE__ */ Q(!1), n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(0), s = /* @__PURE__ */ Q(void 0);
  const a = /* @__PURE__ */ At(() => Au(g(n)));
  function l() {
    N(r, !0), N(n, ""), N(i, 0), queueMicrotask(() => g(s)?.focus());
  }
  function o() {
    N(r, !1);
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
    g(r) && (p.key === "Escape" ? (p.preventDefault(), o()) : p.key === "ArrowDown" ? (p.preventDefault(), N(i, (g(i) + 1) % Math.max(g(a).length, 1))) : p.key === "ArrowUp" ? (p.preventDefault(), N(i, (g(i) - 1 + Math.max(g(a).length, 1)) % Math.max(g(a).length, 1))) : p.key === "Enter" && (p.preventDefault(), d(g(i))));
  }
  _t(() => (window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h)));
  var f = xa(), _ = cn(f), c = (p) => {
    var b = Nu(), v = B(b), m = j(v, 2), w = B(m);
    Ci(w), wn(w, ($) => N(s, $), () => g(s));
    var S = j(w, 2);
    ti(S, 23, () => g(a), ($) => $.id, ($, W, H) => {
      var A = Cu(), J = B(A);
      let se;
      var ce = B(J), G = tt(ce, !0), Ie = j(ce, 2), te = (ut) => {
        var zt = Pu(), mn = tt(zt, !0);
        Me(() => $e(mn, g(W).keywords)), K(ut, zt);
      };
      De(Ie, (ut) => {
        g(W).keywords && ut(te);
      }), z(J), z(A), Me(() => {
        se = St(J, 1, "cp-item svelte-43etrz", null, se, { active: g(H) === g(i) }), pt(J, "aria-selected", g(H) === g(i)), $e(G, g(W).title);
      }), Ko("mouseenter", J, () => N(i, g(H), !0)), U("click", J, () => d(g(H))), K($, A);
    }, ($) => {
      var W = Ou();
      K($, W);
    }), z(S), zr(2), z(m), z(b), U("click", v, o), U("input", w, () => N(i, 0)), Na(w, () => g(n), ($) => N(n, $)), K(p, b);
  };
  De(_, (p) => {
    g(r) && p(c);
  }), K(e, f), tr();
}
gn(["click", "input"]);
var Oi = wu([]), Lu = 0;
function gs(e, t, r) {
  return new Promise((n) => {
    Oi.update((i) => [...i, {
      id: ++Lu,
      type: e,
      message: t,
      defaultValue: r,
      resolve: n
    }]);
  });
}
function Iu(e) {
  Oi.update((t) => {
    const [, ...r] = t, n = t[0];
    return n && n.resolve(e), r;
  });
}
var qu = /* @__PURE__ */ ie('<input type="text" class="cm-input svelte-t7iaem" autocomplete="off" spellcheck="false"/>'), ju = /* @__PURE__ */ ie('<div class="cm-overlay svelte-t7iaem" role="dialog" aria-modal="true"><button class="cm-backdrop svelte-t7iaem" aria-label="Đóng"></button> <div class="cm-box svelte-t7iaem" role="document" tabindex="-1"><div class="cm-msg svelte-t7iaem"> </div> <!> <div class="cm-actions svelte-t7iaem"><button type="button" class="cm-btn cm-btn-secondary svelte-t7iaem">Hủy</button> <button type="button" class="cm-btn cm-btn-primary svelte-t7iaem">OK</button></div></div></div>');
function Wu(e, t) {
  er(t, !0);
  const r = () => yu(Oi, "$confirmQueue", n), [n, i] = bu();
  let s = /* @__PURE__ */ Q(""), a = /* @__PURE__ */ Q(void 0);
  const l = /* @__PURE__ */ At(() => r()[0] ?? null), o = /* @__PURE__ */ At(() => g(l)?.type === "prompt");
  _t(() => {
    g(l) && g(l).type === "prompt" && (N(s, g(l).defaultValue ?? "", !0), queueMicrotask(() => {
      g(a)?.focus(), g(a)?.select();
    }));
  });
  function d(v) {
    Iu(v), N(s, "");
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
  var c = xa(), p = cn(c), b = (v) => {
    var m = ju(), w = B(m), S = j(w, 2), $ = B(S), W = tt($, !0), H = j($, 2), A = (G) => {
      var Ie = qu();
      Ci(Ie), wn(Ie, (te) => N(a, te), () => g(a)), Na(Ie, () => g(s), (te) => N(s, te)), K(G, Ie);
    };
    De(H, (G) => {
      g(o) && G(A);
    });
    var J = j(H, 2), se = B(J), ce = j(se, 2);
    z(J), z(S), z(m), Me(() => {
      pt(m, "aria-label", g(l).message), $e(W, g(l).message);
    }), U("click", w, f), U("keydown", S, _), U("click", se, f), U("click", ce, h), K(v, m);
  };
  De(p, (v) => {
    g(l) && v(b);
  }), K(e, c), tr(), i();
}
gn(["click", "keydown"]);
var Du = /* @__PURE__ */ ie("<!> <!> <!>", 1);
function zu(e) {
  var t = Du(), r = cn(t);
  Tu(r, {});
  var n = j(r, 2);
  Ru(n, {});
  var i = j(n, 2);
  Wu(i, {}), K(e, t);
}
var ni = 280, ii = 560, qa = 360, ws = "jarvis_side_panel_width", ms = "jarvis_side_panel_open", si = /* @__PURE__ */ new Set();
function Bu(e, t, r, n) {
  try {
    const i = Number(localStorage.getItem(e));
    if (Number.isFinite(i) && i >= r && i <= n) return i;
  } catch {
  }
  return t;
}
function Hu(e, t) {
  try {
    const r = localStorage.getItem(e);
    return r === null ? t : r === "true";
  } catch {
    return t;
  }
}
function Fu() {
  const e = et({
    rightPanelOpen: Hu(ms, !1),
    rightPanelWidth: Bu(ws, qa, ni, ii),
    panelTab: "notes",
    composerSending: !1,
    agentTrace: []
  }), t = () => {
    const n = { ...e };
    si.forEach((i) => {
      try {
        i(n);
      } catch {
      }
    }), window.dispatchEvent(new CustomEvent("jarvis:ui-change", { detail: n }));
  }, r = () => {
    try {
      localStorage.setItem(ws, String(e.rightPanelWidth)), localStorage.setItem(ms, String(e.rightPanelOpen));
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
      e.rightPanelWidth = Math.min(ii, Math.max(ni, Math.round(n))), r(), t();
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
var V = Fu();
function ja(e) {
  return si.add(e), () => si.delete(e);
}
function Ju() {
  return { ...V.state };
}
var Uu = {
  min: ni,
  max: ii,
  default: qa
}, Ku = /* @__PURE__ */ ie("<span>Dừng</span> 🛑", 1), Gu = /* @__PURE__ */ ie('<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>', 1), Vu = /* @__PURE__ */ ie('<div class="composer-island svelte-1wgvafh"><textarea id="user-input" class="composer-input svelte-1wgvafh" rows="1" placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)" title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"></textarea> <button id="send-button" type="button" aria-label="Gửi tin nhắn"><!></button></div>');
function Yu(e, t) {
  er(t, !0);
  let r = /* @__PURE__ */ Q(null), n = /* @__PURE__ */ At(() => V.state.composerSending);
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
    const m = g(r);
    if (m && v.key === "Enter") {
      const w = m.value.trim();
      if (w.startsWith("/") && window.executeChatSlashCommand?.(w)) {
        v.preventDefault(), m.value = "", m.style.height = "auto";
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
  _t(() => {
    if (g(r)) {
      try {
        g(r).value = localStorage.getItem("jarvis_draft") || "";
      } catch {
      }
      i(), window.updateTokenCount?.();
    }
  }), _t(() => {
    const v = (m) => {
      const w = m.detail;
      typeof w != "string" || !g(r) || (g(r).value = w, g(r).focus(), s());
    };
    return window.addEventListener("jarvis:composer-set-text", v), () => window.removeEventListener("jarvis:composer-set-text", v);
  }), _t(() => {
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
  var d = Vu(), h = B(d);
  wn(h, (v) => N(r, v), () => g(r));
  var f = j(h, 2);
  let _;
  var c = B(f), p = (v) => {
    var m = Ku();
    zr(), K(v, m);
  }, b = (v) => {
    var m = Gu();
    zr(2), K(v, m);
  };
  De(c, (v) => {
    g(n) ? v(p) : v(b, -1);
  }), z(f), z(d), Me(() => _ = St(f, 1, "svelte-1wgvafh", null, _, { "send-danger": g(n) })), U("input", h, s), U("keydown", h, a), U("click", f, l), K(e, d), tr();
}
gn([
  "input",
  "keydown",
  "click"
]);
var Qu = /* @__PURE__ */ ie('<textarea class="panel-notes" placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)"></textarea> <div class="panel-foot"><span class="panel-count"> </span> <div class="panel-actions"><button class="btn" title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button> <button class="btn danger" title="Xoá ghi chú">🗑️</button></div></div>', 1), ys = /* @__PURE__ */ ie("<li><code> </code> </li>"), Xu = /* @__PURE__ */ ie('<li class="muted">Chưa tải được registry (thử mở lại panel).</li>'), Zu = /* @__PURE__ */ ie('<div class="agent-result"> </div>'), ef = /* @__PURE__ */ ie('<button class="link-btn">xoá</button>'), tf = /* @__PURE__ */ ie('<li class="muted">Chưa có bước nào.</li>'), rf = /* @__PURE__ */ ie('<div class="agent-body"><div class="agent-section"><div class="agent-label"> </div> <ul class="agent-tools"><!> <!></ul></div> <div class="agent-section"><div class="agent-label">Chạy thử tool <code>calculate</code></div> <div class="agent-calc"><input class="panel-input" aria-label="Biểu thức"/> <button class="btn primary">Tính</button></div> <!></div> <div class="agent-section agent-trace-section"><div class="agent-label"> <!></div> <ul class="agent-trace"><!> <!></ul></div></div>'), nf = /* @__PURE__ */ ie('<div><div role="separator" aria-orientation="vertical" aria-label="Kéo để đổi cỡ panel"></div> <div class="panel-head"><div class="panel-tabs" role="tablist"><button role="tab">📝 Ghi chú</button> <button role="tab">🤖 Agent</button></div> <button class="icon-btn panel-close" title="Đóng panel">×</button></div> <!></div>');
function sf(e, t) {
  er(t, !0);
  const r = "jarvis_side_notes";
  let n = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null), a = /* @__PURE__ */ Q(et([])), l = /* @__PURE__ */ Q("(12*8+5)/2"), o = /* @__PURE__ */ Q(0), d = /* @__PURE__ */ Q("");
  const h = /* @__PURE__ */ At(() => V.state.panelTab), f = /* @__PURE__ */ At(() => V.state.agentTrace);
  _t(() => {
    try {
      N(n, localStorage.getItem(r) || "", !0);
    } catch {
    }
  });
  const _ = /* @__PURE__ */ At(() => g(n).trim() ? g(n).trim().split(/\s+/).length : 0);
  function c(D) {
    N(n, D.currentTarget.value, !0);
    try {
      localStorage.setItem(r, g(n));
    } catch {
    }
  }
  function p() {
    const D = g(n).trim();
    D && window.dispatchEvent(new CustomEvent("jarvis:composer-set-text", { detail: D }));
  }
  function b() {
    N(n, "");
    try {
      localStorage.removeItem(r);
    } catch {
    }
  }
  function v() {
    const D = window.JarvisAgent;
    if (!D) {
      N(a, [], !0), N(o, 0);
      return;
    }
    try {
      N(a, D.listTools?.() || [], !0), N(o, (D.mcpServers?.() || []).length, !0);
    } catch {
      N(a, [], !0), N(o, 0);
    }
  }
  _t(() => {
    g(h) === "agent" && v();
  });
  async function m() {
    const D = window.JarvisAgent;
    if (!D) {
      N(d, "Agent chưa sẵn sàng (island chưa nạp xong?)");
      return;
    }
    N(d, "…");
    const he = await D.runTool("calculate", { expression: g(l) });
    N(d, he.ok ? `= ${he.result.value}` : `Lỗi: ${he.error}`, !0), V.pushAgentTrace({
      step: "tool:calculate",
      tool: "calculate",
      args: { expression: g(l) },
      result: g(d),
      ok: !!he.ok
    });
  }
  function w() {
    V.clearAgentTrace();
  }
  function S(D) {
    D.preventDefault(), N(i, !0), D.currentTarget.setPointerCapture(D.pointerId);
  }
  function $(D) {
    if (!g(i) || !g(s)) return;
    const he = g(s).parentElement;
    he && V.setRightPanelWidth(he.getBoundingClientRect().right - D.clientX);
  }
  function W(D) {
    N(i, !1), D.currentTarget.releasePointerCapture?.(D.pointerId);
  }
  var H = nf();
  St(H, 1, "side-panel", null, {}, { open });
  var A = B(H);
  let J;
  var se = j(A, 2), ce = B(se), G = B(ce);
  let Ie;
  var te = j(G, 2);
  let ut;
  z(ce);
  var zt = j(ce, 2);
  z(se);
  var mn = j(se, 2), Ua = (D) => {
    var he = Qu(), ft = cn(he);
    Mo(ft);
    var nr = j(ft, 2), xr = B(nr), Tr = tt(xr), ir = j(xr, 2), Mr = B(ir), yn = j(Mr, 2);
    z(ir), z(nr), Me(() => {
      fs(ft, g(n)), $e(Tr, `${g(_) ?? ""} từ`);
    }), U("input", ft, c), U("click", Mr, p), U("click", yn, b), K(D, he);
  }, Ka = (D) => {
    var he = rf(), ft = B(he), nr = B(ft), xr = tt(nr), Tr = j(nr, 2), ir = B(Tr);
    ti(ir, 17, () => g(a), (F) => F.name, (F, le) => {
      var qe = ys(), ar = B(qe), Ar = tt(ar, !0), Sn = j(ar);
      z(qe), Me(() => {
        $e(Ar, g(le).name), $e(Sn, ` — ${g(le).description ?? ""}`);
      }), K(F, qe);
    });
    var Mr = j(ir, 2), yn = (F) => {
      var le = Xu();
      K(F, le);
    };
    De(Mr, (F) => {
      g(a).length === 0 && F(yn);
    }), z(Tr), z(ft);
    var bn = j(ft, 2), kn = j(B(bn), 2), sr = B(kn);
    Ci(sr);
    var Ga = j(sr, 2);
    z(kn);
    var Va = j(kn, 2), Ya = (F) => {
      var le = Zu(), qe = tt(le, !0);
      Me(() => $e(qe, g(d))), K(F, le);
    };
    De(Va, (F) => {
      g(d) && F(Ya);
    }), z(bn);
    var Li = j(bn, 2), $n = B(Li), Ii = B($n), Qa = j(Ii), Xa = (F) => {
      var le = ef();
      U("click", le, w), K(F, le);
    };
    De(Qa, (F) => {
      g(f).length && F(Xa);
    }), z($n);
    var qi = j($n, 2), ji = B(qi);
    ti(ji, 17, () => g(f), lu, (F, le) => {
      var qe = ys();
      let ar;
      var Ar = B(qe), Sn = tt(Ar, !0), tl = j(Ar);
      z(qe), Me((rl) => {
        ar = St(qe, 1, "", null, ar, { err: g(le).ok === !1 }), $e(Sn, g(le).tool || g(le).step), $e(tl, ` → ${rl ?? ""}`);
      }, [() => String(g(le).result).slice(0, 120)]), K(F, qe);
    });
    var Za = j(ji, 2), el = (F) => {
      var le = tf();
      K(F, le);
    };
    De(Za, (F) => {
      g(f).length === 0 && F(el);
    }), z(qi), z(Li), z(he), Me(() => {
      $e(xr, `Tool đã đăng ký (${g(a).length ?? ""}) · MCP server: ${g(o) ?? ""}`), fs(sr, g(l)), $e(Ii, `Trace (${g(f).length ?? ""}) `);
    }), U("input", sr, (F) => N(l, F.currentTarget.value, !0)), U("keydown", sr, (F) => F.key === "Enter" && m()), U("click", Ga, m), K(D, he);
  };
  De(mn, (D) => {
    g(h) === "notes" ? D(Ua) : D(Ka, -1);
  }), z(H), wn(H, (D) => N(s, D), () => g(s)), Me(() => {
    J = St(A, 1, "panel-resize-handle", null, J, { dragging: g(i) }), pt(A, "title", `Kéo để đổi cỡ panel (hẹp nhất ${Uu.min ?? ""}px)`), Ie = St(G, 1, "panel-tab", null, Ie, { active: g(h) === "notes" }), pt(G, "aria-selected", g(h) === "notes"), ut = St(te, 1, "panel-tab", null, ut, { active: g(h) === "agent" }), pt(te, "aria-selected", g(h) === "agent");
  }), U("pointerdown", A, S), U("pointermove", A, $), U("pointerup", A, W), U("click", G, () => V.setPanelTab("notes")), U("click", te, () => V.setPanelTab("agent")), U("click", zt, () => V.setRightPanelOpen(!1)), K(e, H), tr();
}
gn([
  "pointerdown",
  "pointermove",
  "pointerup",
  "click",
  "input",
  "keydown"
]);
var Wa = class {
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
function af(e) {
  const t = [], r = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let n;
  for (; n = r.exec(e); ) t.push(n[1]);
  if (t.join("").replace(/[\s.]/g, "").length !== e.replace(/\s/g, "").length) throw new Error("Biểu thức không hợp lệ");
  return t;
}
function Da(e) {
  const t = af(String(e));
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
function za(e = {}) {
  const t = new Wa();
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
      value: Da(r)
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
  ToolRegistry: Wa,
  createDefaultRegistry: za,
  safeCalc: Da
});
function Ni(e = []) {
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
function Ba(e) {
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
async function Ha(e = {}) {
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
  const o = typeof n.list == "function" ? n.list() : [], d = a || Ni(o), h = [];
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
    const v = Ba(b);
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
    const m = v.name;
    if (!m) return {
      done: !1,
      answer: "JSON không có tên tool",
      steps: h
    };
    const w = await n.execute(m, v.arguments || {});
    _ = w.ok ? 0 : _ + 1;
    const S = {
      step: c,
      tool: m,
      args: v.arguments || {},
      ok: !!w.ok,
      result: w.ok ? w.result : w.error
    };
    if (h.push(S), s?.(S, { goal: t }), f += `
Kết quả công cụ [${m}]: ${JSON.stringify(w).slice(0, 4e3)}`, _ >= 3) return {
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
  buildSystemPrompt: Ni,
  extractJsonAction: Ba,
  runAgent: Ha
});
var Fa = "jarvis_mcp_servers";
function Ri() {
  try {
    const e = localStorage.getItem(Fa), t = JSON.parse(e || "[]");
    return Array.isArray(t) ? t.filter((r) => r && r.url) : [];
  } catch {
    return [];
  }
}
function Ja(e) {
  try {
    return localStorage.setItem(Fa, JSON.stringify(Array.isArray(e) ? e : [])), !0;
  } catch {
    return !1;
  }
}
function lf(e = {}) {
  const { getClient: t } = e, r = Ri();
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
  loadMcpServers: Ri,
  saveMcpServers: Ja,
  createMcpHandlers: lf
});
function bs(e) {
  const t = e ?? document.getElementById("svelte-root");
  return t ? Er(zu, { target: t }) : null;
}
function ks(e) {
  const t = e ?? document.getElementById("composer-root");
  return t ? Er(Yu, { target: t }) : null;
}
function $s(e) {
  const t = e ?? document.getElementById("side-panel-root");
  if (!t) return null;
  const r = Er(sf, { target: t }), n = () => {
    t.style.setProperty("--panel-width", V.state.rightPanelWidth + "px"), t.classList.toggle("panel-open", V.state.rightPanelOpen), t.setAttribute("aria-hidden", V.state.rightPanelOpen ? "false" : "true");
  };
  return n(), ja(n), r;
}
if (typeof window < "u") {
  let r = function() {
    const n = document.getElementById("btn-toggle-side-panel");
    if (!n) return;
    const i = () => {
      const s = V.state.rightPanelOpen;
      n.setAttribute("aria-pressed", s ? "true" : "false"), n.classList.toggle("active", s);
    };
    n.addEventListener("click", () => V.toggleRightPanel()), ja(i), i();
  };
  window.appConfirm = (n) => gs("confirm", String(n ?? "")).then((i) => i === !0), window.appPrompt = (n, i) => gs("prompt", String(n ?? ""), i).then((s) => typeof s == "string" ? s : null), window.JarvisUI = {
    toggleRightPanel: () => V.toggleRightPanel(),
    setRightPanelOpen: (n) => V.setRightPanelOpen(n),
    setRightPanelWidth: (n) => V.setRightPanelWidth(n),
    setPanelTab: (n) => V.setPanelTab(n),
    setComposerSending: (n) => V.setComposerSending(n),
    pushAgentTrace: (n) => V.pushAgentTrace(n),
    clearAgentTrace: () => V.clearAgentTrace(),
    getSnapshot: () => Ju()
  }, window.mountJarvisIsland = bs, window.mountJarvisComposer = ks, window.mountJarvisSidePanel = $s;
  const e = za({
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
    runAgent: (n) => Ha({
      registry: e,
      ...n
    }),
    systemPrompt: () => Ni(e.list()),
    mcpServers: () => Ri(),
    setMcpServers: (n) => Ja(n)
  };
  const t = () => {
    document.getElementById("svelte-root") && bs(), document.getElementById("composer-root") && ks(), document.getElementById("side-panel-root") && $s(), r();
  };
  document.getElementById("svelte-root") ? t() : document.addEventListener("DOMContentLoaded", () => t());
}
export {
  ks as mountJarvisComposer,
  bs as mountJarvisIsland,
  $s as mountJarvisSidePanel
};
